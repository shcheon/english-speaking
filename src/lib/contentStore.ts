/**
 * 학습 콘텐츠 저장소 (v3.0.0) — 앱 번들에서 빠진 단어·패턴·300문장·튜토리얼 490세트를
 * Supabase `es_content_items` 표에서 받아 화면 자리에 채운다.
 *
 * · 한 번 받으면 공개 콘텐츠만 `localStorage`(es_content_cache_v1)에 남겨 다음 진입을 빠르게 한다.
 * · 노래 가사 같은 비공개 콘텐츠(is_private = true)는 캐시에 남기지 않는다. 등록된
 *   계정으로 로그인했을 때만 DB 에서 바로 받는다 — 같은 기기를 다른 사람이 써도
 *   가사가 기기에 남아 있지 않게 하려는 것.
 * · 표가 아직 없거나(첫 설치) 네트워크가 막혔을 때는 앱을 깨뜨리지 않고
 *   '콘텐츠를 불러오지 못했어요' 상태로 두어 화면이 안내를 띄우게 한다.
 */

import { CONTENT_COLUMNS, type ContentRow } from '../data/content-types';
import { setLessons } from '../data/lessons';
import { OPIC_SITUATIONS, setOpicSituations } from '../data/opic';
import { PATTERNS, setPatterns, type PatternEntry } from '../data/patterns';
import { SITUATIONS, setSituations } from '../data/situations';
import { WORDS, setWords, type WordEntry } from '../data/words';
import type { TutorialLesson, TutorialVariant } from '../data/tutorial';
import { refreshItems } from './items';
import { supabase } from './supabase';
import type { CustomItemMode, SituationCategory } from './types';

export const CONTENT_TABLE = 'es_content_items';
/** 등록된 구글 계정 명단 — RLS 가 본인 이메일 행만 보여 준다 */
export const ALLOWED_TABLE = 'es_allowed_users';
export const CACHE_KEY = 'es_content_cache_v1';

export type ContentStatus = 'idle' | 'loading' | 'ready' | 'empty' | 'error';

export interface ContentState {
  status: ContentStatus;
  /** 어디서 받았는지 — db(방금 받음) · cache(기기에 있던 것) · none */
  source: 'db' | 'cache' | 'none';
  /** 화면에 안내로 띄울 한 줄 (실패·캐시 사용 안내) */
  note: string | null;
  /** 비공개 콘텐츠(노래)를 지금 볼 수 있는지 — 로그인 + 등록된 계정일 때만 true */
  privateAllowed: boolean;
  wordCount: number;
  patternCount: number;
  sentenceCount: number;
  lessonCount: number;
  updatedAt: number | null;
}

const EMPTY: ContentState = {
  status: 'idle',
  source: 'none',
  note: null,
  privateAllowed: false,
  wordCount: 0,
  patternCount: 0,
  sentenceCount: 0,
  lessonCount: 0,
  updatedAt: null,
};

let state: ContentState = { ...EMPTY };
const listeners = new Set<(s: ContentState) => void>();

/** 콘텐츠를 다시 채운 세대 — lib 쪽에서 만들어 둔 계산값(단어 사전 등)을 무효로 만든다 */
let revision = 0;

/** 시험(jsdom)이 끼우는 콘텐츠 — 있으면 네트워크 대신 이 행들을 쓴다 */
let injectedRows: ContentRow[] | null = null;
let inflight: Promise<ContentState> | null = null;

export function contentRevision(): number {
  return revision;
}

export function getContentState(): ContentState {
  return state;
}

export function subscribeContent(cb: (s: ContentState) => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function emit(patch: Partial<ContentState>): void {
  state = { ...state, ...patch };
  listeners.forEach((cb) => cb(state));
}

/* ---------- 캐시 ---------- */

interface CacheShape {
  v: 1;
  savedAt: number;
  rows: ContentRow[];
}

function readCache(): CacheShape | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheShape;
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.rows) || !parsed.rows.length) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** 공개 행만 저장한다 — 비공개(노래) 행은 기기에 남기지 않는다 */
function writeCache(rows: ContentRow[]): void {
  try {
    const pub = rows.filter((r) => !r.is_private);
    if (!pub.length) return;
    const shape: CacheShape = { v: 1, savedAt: Date.now(), rows: pub };
    localStorage.setItem(CACHE_KEY, JSON.stringify(shape));
  } catch {
    /* 저장 공간이 부족해도 앱은 그대로 돈다 */
  }
}

/** 콘텐츠 캐시를 지운다 — 계정에서 로그아웃했을 때 App 이 부른다 */
export function clearContentCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    /* 무시 */
  }
}

/* ---------- 행 → 화면 데이터 ---------- */

function payloadOf<T>(row: ContentRow): T | null {
  const p = row.payload as T | null;
  return p && typeof p === 'object' ? p : null;
}

/**
 * 'lesson_variants' 행의 payload — 레슨을 다시 올리지 않고 '다른 대화' 세트만 더한다 (v3.5.0).
 * { items: [{ catId, variants: [...] }] } — 같은 모드·카테고리의 레슨 뒤에 그대로 붙는다.
 */
export interface LessonVariantsPayload {
  items?: { catId?: string; lessonId?: string; variants?: TutorialVariant[] }[];
}

/**
 * 받은 행들을 화면 데이터 자리에 채운다.
 * 레슨은 sort_order(받은 순서)를 지켜 모드별로 나눠 넣는다.
 * v3.5.0 — 'lesson_variants' 행은 레슨을 다 모은 뒤에 붙인다(행 순서와 상관없이).
 */
export function applyContentRows(rows: ContentRow[]): void {
  const lessons: Record<string, TutorialLesson[]> = {
    tour: [],
    feel: [],
    opic: [],
    song: [],
    movie: [],
    anime: [],
    fairytale: [],
  };
  let privateAllowed = false;

  rows.forEach((row) => {
    if (row.is_private) privateAllowed = true;
    const payload = payloadOf<Record<string, unknown>>(row);
    if (!payload) return;

    if (row.kind === 'words' && Array.isArray(payload.items)) {
      setWords(payload.items as WordEntry[]);
    } else if (row.kind === 'patterns' && Array.isArray(payload.items)) {
      setPatterns(payload.items as PatternEntry[]);
    } else if (row.kind === 'situations' && Array.isArray(payload.items)) {
      setSituations(payload.items as SituationCategory[]);
    } else if (row.kind === 'opic_situations' && Array.isArray(payload.items)) {
      setOpicSituations(payload.items as SituationCategory[]);
    } else if (row.kind === 'lesson') {
      const lesson = payload as unknown as TutorialLesson;
      const mode = (lesson.mode || row.mode) as CustomItemMode | null;
      /* 레슨은 복사해 둔다 — 보강 세트를 붙여도 원본 payload(캐시·재적용)는 그대로 */
      if (mode && lessons[mode]) lessons[mode].push({ ...lesson, variants: [...(lesson.variants || [])] });
    }
  });

  /* v3.5.0 — 보강 '다른 대화' 세트를 레슨 뒤에 붙인다 */
  rows.forEach((row) => {
    if (row.kind !== 'lesson_variants') return;
    const payload = payloadOf<LessonVariantsPayload>(row);
    const mode = row.mode as CustomItemMode | null;
    if (!payload || !Array.isArray(payload.items) || !mode || !lessons[mode]) return;
    payload.items.forEach((item) => {
      const variants = Array.isArray(item.variants) ? item.variants : [];
      if (!item.catId || !variants.length) return;
      lessons[mode].forEach((lesson) => {
        if (lesson.catId !== item.catId) return;
        /* lessonId 가 있으면 그 레슨에만 (OPIc 은 카테고리 하나에 레슨이 6개다) */
        if (item.lessonId && lesson.id !== item.lessonId) return;
        lesson.variants = [...(lesson.variants || []), ...variants];
      });
    });
  });

  (Object.keys(lessons) as CustomItemMode[]).forEach((mode) => setLessons(mode, lessons[mode]));

  revision += 1;
  refreshItems();

  emit({
    privateAllowed,
    wordCount: WORDS.length,
    patternCount: PATTERNS.length,
    sentenceCount: SITUATIONS.length + OPIC_SITUATIONS.length,
    lessonCount: (Object.keys(lessons) as CustomItemMode[]).reduce((n, m) => n + lessons[m].length, 0),
    updatedAt: Date.now(),
  });
}

/* ---------- DB 에서 받기 ---------- */

function friendlyError(message: string): string {
  if (/Could not find the table|does not exist|schema cache/i.test(message)) {
    return '아직 학습 콘텐츠 표가 없어요. ⚙️ 설정 → 콘텐츠 안내에 있는 Supabase SQL(content_schema.sql → seed_content_1~3.sql)을 먼저 실행해 주세요.';
  }
  if (/fetch|network|Failed to fetch|Load failed/i.test(message)) {
    return '서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.';
  }
  return '학습 콘텐츠를 불러오지 못했어요.';
}

async function fetchRows(): Promise<ContentRow[]> {
  const { data, error } = await supabase
    .from(CONTENT_TABLE)
    .select(CONTENT_COLUMNS)
    .order('sort_order', { ascending: true })
    .limit(500);
  if (error) throw new Error(error.message || 'content fetch failed');
  return (data as unknown as ContentRow[]) || [];
}

/**
 * 콘텐츠를 준비한다. 기기에 캐시가 있으면 먼저 그려 두고(빠른 첫 화면),
 * 이어서 서버 값으로 맞춘다. force 면 캐시를 먼저 쓰지 않고 바로 서버를 본다
 * (로그인·로그아웃처럼 볼 수 있는 범위가 바뀐 뒤).
 */
export function loadContent(opts: { force?: boolean } = {}): Promise<ContentState> {
  if (injectedRows) {
    emit({ status: 'loading' });
    applyContentRows(injectedRows);
    emit({ status: 'ready', source: 'cache', note: null });
    return Promise.resolve(state);
  }
  if (inflight && !opts.force) return inflight;

  const cached = readCache();
  if (cached && !opts.force && state.status !== 'ready') {
    applyContentRows(cached.rows);
    emit({ status: 'ready', source: 'cache', note: null });
  }
  emit({ status: state.status === 'ready' ? state.status : 'loading' });

  const run = (async (): Promise<ContentState> => {
    try {
      const rows = await fetchRows();
      if (!rows.length) {
        emit({
          status: cached || state.status === 'ready' ? 'ready' : 'empty',
          note: '학습 콘텐츠가 아직 DB에 없어요. Supabase SQL(seed_content_1~3.sql)을 실행해 주세요.',
          privateAllowed: false,
        });
        return state;
      }
      writeCache(rows);
      applyContentRows(rows);
      emit({ status: 'ready', source: 'db', note: null });
      return state;
    } catch (thrown) {
      const message = thrown instanceof Error ? thrown.message : String(thrown);
      const haveSomething = state.wordCount > 0 || state.lessonCount > 0;
      if (haveSomething) {
        emit({ status: 'ready', source: 'cache', note: '서버에 연결하지 못해 기기에 있던 콘텐츠로 보는 중이에요.' });
        return state;
      }
      emit({ status: 'error', source: 'none', note: friendlyError(message) });
      return state;
    } finally {
      inflight = null;
    }
  })();

  inflight = run;
  return run;
}

/**
 * 시험용 — 네트워크 대신 이 행들을 콘텐츠로 쓴다. (jsdom 통합 시험의 목업 fetch 역할)
 * null 을 넘기면 다시 실제 DB 를 본다.
 */
export function useContentRows(rows: ContentRow[] | null): void {
  injectedRows = rows;
  if (rows) {
    applyContentRows(rows);
    emit({ status: 'ready', source: 'cache', note: null });
  }
}
