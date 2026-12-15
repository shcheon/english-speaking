/**
 * 내 노래 — 사용자가 붙여넣은 가사로 다이얼로그 · 한글 해석 · 학습 포인트를 만든다 (v3.1.0).
 *
 * 저작권: 앱 코드·공개 번들·기본 시드에는 다른 사람의 가사 전문을 싣지 않는다.
 * 사용자가 직접 넣은 가사는 그 사람의 저장 공간(localStorage · es_user_progress)에만 남고,
 * 여기서는 입력을 줄 단위로 나눠 번역만 붙인다.
 *
 *  ① 사용자가 붙여넣은 가사를 줄 단위로 나눈다.
 *     - `[Intro]` · `[Verse 1]` · `[Chorus]` 처럼 대괄호만 있는 줄은 구간(part) 머리말이 된다.
 *     - 빈 줄은 버리고, 영어 글자가 없는 줄도 버린다.
 *  ② 줄마다 한글 해석을 붙인다 — 웹은 구글 번역(gtx), 실패하면 MyMemory, 그래도 실패하면
 *     원문만 두고 pending 으로 남겨 '🔁 해석 다시'로 나중에 채운다.
 *  ③ 줄마다 배울 점(note)은 lib/line-note.ts 규칙이 그대로 만든다 — 말풍선을 누르면
 *     영어 · 한글 해석 · 파란 설명이 함께 펼쳐진다.
 *  ④ 연습(4단계) 문항과 실전(5단계) 질문도 곡에서 바로 만든다.
 */

import type {
  TutorialCategory,
  TutorialLesson,
  TutorialLine,
  TutorialQuestion,
  TutorialQuiz,
} from '../data/tutorial';
import { lineNote } from './line-note';
import { loadCustomSongs, saveCustomSong, type CustomSong, type CustomSongLine } from './storage';

/** 한 곡에 넣을 수 있는 최대 줄 수 — 한 줄씩 번역하므로 너무 길면 오래 걸린다 */
export const MAX_SONG_LINES = 120;
/** 한 줄 최대 글자 수 (넘으면 잘라 낸다) */
const MAX_LINE_CHARS = 240;
/** 제목 최대 글자 수 */
const MAX_TITLE_CHARS = 40;

/** 해석을 붙이지 못한 줄에 말풍선이 보여 주는 안내 */
const MISSING_KO = '해석을 아직 붙이지 못했어요 — 🎵 노래 목록에서 🔁 해석 다시를 눌러 채울 수 있어요.';

/** 붙여넣은 가사에서 뽑아낸 한 줄 (번역 전) */
export interface SongDraftLine {
  en: string;
  /** [Verse 1] 처럼 그 줄 위에 있던 구간 이름 (없으면 null) */
  part: string | null;
}

const PART_LINE = /^\[([^\]]{1,40})\]$/;
const PART_INLINE = /^\[([^\]]{1,40})\]\s*(.+)$/;

/**
 * 붙여넣은 가사를 줄 단위로 나눈다.
 * 대괄호만 있는 줄은 구간 머리말로 삼켜 대사에서 빼고, 빈 줄과 영어가 없는 줄은 버린다.
 */
export function parseSongLyrics(raw: string): SongDraftLine[] {
  const out: SongDraftLine[] = [];
  let part: string | null = null;
  const rows = String(raw || '').split(/\r?\n/);
  for (let i = 0; i < rows.length; i += 1) {
    let text = rows[i].replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const head = text.match(PART_LINE);
    if (head) {
      part = head[1].replace(/\s+/g, ' ').trim();
      continue;
    }
    const inline = text.match(PART_INLINE);
    if (inline) {
      part = inline[1].replace(/\s+/g, ' ').trim();
      text = inline[2].trim();
      if (!text) continue;
    }
    /* 영어 글자가 하나도 없는 줄(한글만 적은 메모 등)은 대사로 쓰지 않는다 */
    if (!/[A-Za-z]/.test(text)) continue;
    if (text.length > MAX_LINE_CHARS) text = text.slice(0, MAX_LINE_CHARS).trim();
    out.push({ en: text, part });
    if (out.length >= MAX_SONG_LINES) break;
  }
  return out;
}

/** 제목 다듬기 — 비어 있으면 '내 노래' */
export function cleanSongTitle(title: string): string {
  const text = String(title || '').replace(/\s+/g, ' ').trim();
  if (!text) return '내 노래';
  return text.length > MAX_TITLE_CHARS ? text.slice(0, MAX_TITLE_CHARS).trim() : text;
}

export function nextSongId(): string {
  return 'custom-song-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/* ==================== 번역 (영어 → 한국어) ==================== */

const GTX_ENDPOINT = 'https://translate.googleapis.com/translate_a/single';
const MYMEMORY_ENDPOINT = 'https://api.mymemory.translated.net/get';

async function fetchJson(url: string, ms = 8000): Promise<unknown> {
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), ms) : null;
  try {
    const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
    if (!res.ok) throw new Error('status ' + res.status);
    return await res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function gtxText(body: unknown): string {
  const rows = Array.isArray(body) && Array.isArray((body as unknown[])[0]) ? ((body as unknown[])[0] as unknown[]) : [];
  return rows
    .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? (seg[0] as string) : ''))
    .join('')
    .trim();
}

function myMemoryText(body: unknown): string {
  const data = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const inner = data.responseData && typeof data.responseData === 'object'
    ? (data.responseData as Record<string, unknown>)
    : {};
  const text = typeof inner.translatedText === 'string' ? inner.translatedText : '';
  return text.trim();
}

/**
 * 영어 한 줄 → 한국어. 구글 번역(gtx)을 먼저 쓰고, 안 되면 MyMemory 로 한 번 더.
 * 둘 다 실패하면 빈 문자열을 돌려준다(그 줄은 pending 으로 남아 나중에 다시 시도한다).
 */
export async function translateEnToKo(text: string): Promise<string> {
  const q = String(text || '').trim();
  if (!q) return '';
  try {
    const body = await fetchJson(GTX_ENDPOINT + '?client=gtx&sl=en&tl=ko&dt=t&q=' + encodeURIComponent(q));
    const out = gtxText(body);
    if (out) return out;
  } catch {
    /* 아래 폴백으로 */
  }
  try {
    const body = await fetchJson(
      MYMEMORY_ENDPOINT + '?q=' + encodeURIComponent(q) + '&langpair=' + encodeURIComponent('en|ko'),
    );
    return myMemoryText(body);
  } catch {
    return '';
  }
}

/* ==================== 연습 · 실전 문항 만들기 ==================== */

/** 곡의 줄에서 연습 문항을 만든다 — “이 줄의 뜻은?” 4지선다 (최대 3문항) */
function quizFor(lines: CustomSongLine[]): TutorialQuiz[] {
  const pool = lines.filter((l) => l.ko);
  if (pool.length < 2) return [];
  const picks: CustomSongLine[] = [];
  const step = Math.max(1, Math.floor(pool.length / 3));
  for (let i = 0; i < pool.length && picks.length < 3; i += step) picks.push(pool[i]);
  const built: TutorialQuiz[] = [];
  picks.forEach((line) => {
    const others: string[] = [];
    pool.forEach((other) => {
      if (other.ko !== line.ko && others.indexOf(other.ko) < 0) others.push(other.ko);
    });
    const options = [line.ko, ...others].slice(0, 4);
    if (options.length < 2) return;
    const en = line.en.length > 70 ? line.en.slice(0, 70).trim() + '…' : line.en;
    built.push({
      q: '이 줄의 뜻으로 알맞은 것은? “' + en + '”',
      options,
      answer: 0,
      why: lineNote({ who: 'A', en: line.en, ko: line.ko }).text,
    });
  });
  return built;
}

/** 5단계 실전 질문 — 가사에서 고른 표현으로 내 이야기를 말해 본다 */
const REAL_QUESTION: TutorialQuestion = {
  qEn: 'Which line from this song do you like the most? Say it out loud and tell me why you like it.',
  qKo: '이 노래에서 가장 마음에 드는 줄을 골라 소리 내어 읽고, 왜 좋은지 말해 보세요.',
};

/** 구간 이름 모으기 (등장 순서 그대로) */
function partsOf(lines: CustomSongLine[]): string[] {
  const parts: string[] = [];
  lines.forEach((l) => {
    if (l.part && parts.indexOf(l.part) < 0) parts.push(l.part);
  });
  return parts;
}

/** 내 노래 한 곡 → 튜토리얼 레슨 (개념 · 연습 · 실전이 같은 5단계를 그대로 쓴다) */
export function lessonOfSong(song: CustomSong): TutorialLesson {
  const parts = partsOf(song.lines);
  const dialog: TutorialLine[] = song.lines.map((line) => ({
    who: 'A',
    en: line.en,
    ko: line.ko || MISSING_KO,
    part: line.part,
  }));
  return {
    id: song.id,
    mode: 'song',
    catId: song.id,
    catLabel: song.title,
    title: song.title,
    scene:
      '내가 추가한 노래 · ' +
      song.lines.length +
      '줄' +
      (parts.length ? ' · ' + parts.join(' → ') : ''),
    art: 'stage',
    roles: { a: '나(가사)', b: '노래' },
    dialog,
    notes: [],
    quiz: quizFor(song.lines),
    real: REAL_QUESTION,
  };
}

/** 내 노래 카테고리 카드 — 곡 하나가 카테고리 하나 */
export function customSongCategories(): TutorialCategory[] {
  return loadCustomSongs().map((song) => {
    const parts = partsOf(song.lines);
    return {
      id: song.id,
      label: song.title,
      icon: '🎤',
      sub:
        song.lines.length +
        '줄' +
        (parts.length ? ' · ' + parts.slice(0, 3).join(' · ') : '') +
        (song.pending > 0 ? ' · 해석 ' + song.pending + '줄 남음' : ' · 해석 완료'),
    };
  });
}

/** 레슨 목록 캐시 — 곡이 바뀌지 않았으면 줄마다 note 를 다시 만들지 않는다 */
let cache: { key: string; list: TutorialLesson[] } | null = null;

/** 내 노래 전부를 튜토리얼 레슨으로 */
export function customSongLessons(): TutorialLesson[] {
  const songs = loadCustomSongs();
  const key = songs.map((s) => s.id + ':' + s.updatedAt + ':' + s.pending).join(',');
  if (cache && cache.key === key) return cache.list;
  const list = songs.map(lessonOfSong);
  cache = { key, list };
  return list;
}

/** 내 노래 id 목록 — 카테고리 카드에 삭제·다시 해석 단추를 달지 판단한다 */
export function customSongIds(): string[] {
  return loadCustomSongs().map((s) => s.id);
}

/* ==================== 만들기 · 다시 해석 ==================== */

export interface BuildSongOptions {
  title: string;
  lyrics: string;
  /** 영어 줄 → 한국어. 시험·미니앱이 다른 번역기를 끼울 수 있게 열어 둔다 */
  translate?: (en: string) => Promise<string>;
  /** 진행 상태 — 해석 붙이는 중... (i / N) */
  onProgress?: (done: number, total: number) => void;
}

/**
 * 제목·가사로 내 노래 한 곡을 만들어 저장한다.
 * 줄마다 번역을 붙이고, 실패한 줄은 빈 해석 + pending 으로 남긴다.
 */
export async function createCustomSong(opts: BuildSongOptions): Promise<CustomSong> {
  const title = cleanSongTitle(opts.title);
  const drafts = parseSongLyrics(opts.lyrics);
  if (!drafts.length) {
    throw new Error('가사에 영어 줄이 없어요. 노래 가사를 한 줄씩 붙여넣어 주세요.');
  }
  const translate = opts.translate || translateEnToKo;
  const memo = new Map<string, string>();
  const lines: CustomSongLine[] = [];
  for (let i = 0; i < drafts.length; i += 1) {
    const draft = drafts[i];
    let ko = memo.get(draft.en) || '';
    if (!ko) {
      try {
        ko = (await translate(draft.en)).trim();
      } catch {
        ko = '';
      }
      if (ko) memo.set(draft.en, ko);
    }
    lines.push(draft.part ? { en: draft.en, ko, part: draft.part } : { en: draft.en, ko });
    if (opts.onProgress) opts.onProgress(i + 1, drafts.length);
  }
  const now = Date.now();
  const song: CustomSong = {
    id: nextSongId(),
    title,
    lyrics: String(opts.lyrics || ''),
    lines,
    createdAt: now,
    updatedAt: now,
    pending: lines.filter((l) => !l.ko).length,
  };
  saveCustomSong(song);
  return song;
}

/** 해석을 못 붙인 줄만 다시 번역한다 — '🔁 해석 다시' */
export async function fillMissingTranslations(
  song: CustomSong,
  translate: (en: string) => Promise<string> = translateEnToKo,
): Promise<CustomSong> {
  const missing = song.lines.filter((l) => !l.ko).length;
  if (!missing) return song;
  const memo = new Map<string, string>();
  const lines: CustomSongLine[] = [];
  for (let i = 0; i < song.lines.length; i += 1) {
    const line = song.lines[i];
    if (line.ko) {
      lines.push(line);
      continue;
    }
    let ko = memo.get(line.en) || '';
    if (!ko) {
      try {
        ko = (await translate(line.en)).trim();
      } catch {
        ko = '';
      }
      if (ko) memo.set(line.en, ko);
    }
    lines.push(line.part ? { en: line.en, ko, part: line.part } : { en: line.en, ko });
  }
  const next: CustomSong = {
    ...song,
    lines,
    updatedAt: Date.now(),
    pending: lines.filter((l) => !l.ko).length,
  };
  saveCustomSong(next);
  return next;
}
