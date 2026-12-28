/**
 * 내가 추가한 다이얼로그 — 붙여넣은 대사로 다이얼로그 · 한글 해석 · 학습 포인트를 만든다 (v3.2.0).
 *
 * 저작권: 앱 코드·공개 번들·기본 시드에는 다른 사람의 가사 전문을 싣지 않는다.
 * 사용자가 직접 넣은 대사는 그 사람의 저장 공간(localStorage · es_user_progress)에만 남고,
 * 등록된 구글 계정끼리는 es_shared_songs 표로만 주고받는다.
 *
 *  ① 붙여넣은 글을 줄 단위로 나눈다.
 *     - `[Intro]` · `[Verse 1]` 처럼 대괄호만 있는 줄은 구간(part) 머리말이 된다.
 *     - 대화 모드(v3.2.0)에서는 `직원: How can I help you?` 처럼 화자 이름을 앞에 붙이면
 *       그 이름을 화자(speaker)로 삼아 카톡형 말풍선으로 나눈다.
 *     - 빈 줄은 버리고, 영어 글자가 없는 줄도 버린다.
 *  ② 줄마다 한글 해석을 붙인다 — 웹은 구글 번역(gtx), 실패하면 MyMemory, 그래도 실패하면
 *     원문만 두고 pending 으로 남겨 '🔁 해석 다시'로 나중에 채운다.
 *  ③ 줄마다 배울 점(note)은 lib/line-note.ts 규칙이 그대로 만든다 — 말풍선을 누르면
 *     영어 · 한글 해석 · 파란 설명이 함께 펼쳐진다.
 *  ④ 연습(4단계) 문항과 실전(5단계) 질문도 여기서 바로 만든다.
 *  ⑤ 내가 넣은 항목은 그 모드(tour · feel · opic · song · movie · anime · fairytale)의
 *     카테고리 목록에만 뜨고, 다른 등록 계정이 공유한 항목은 '공유' 배지를 달고 함께 뜬다.
 */

import type {
  TutorialCategory,
  TutorialLesson,
  TutorialLine,
  TutorialQuestion,
  TutorialQuiz,
  TutorialVariant,
} from '../data/tutorial';
import { asCustomItemMode, type CustomItemMode } from './types';
import { lineNote } from './line-note';
import {
  loadCustomSongs,
  removeCustomSong,
  saveCustomSong,
  type CustomSong,
  type CustomSongLine,
} from './storage';

/** 한 항목에 넣을 수 있는 최대 줄 수 — 한 줄씩 번역하므로 너무 길면 오래 걸린다 */
export const MAX_SONG_LINES = 120;
/** 한 줄 최대 글자 수 (넘으면 잘라 낸다) */
const MAX_LINE_CHARS = 240;
/** 제목 최대 글자 수 */
const MAX_TITLE_CHARS = 40;

/** 해석을 붙이지 못한 줄에 말풍선이 보여 주는 안내 */
const MISSING_KO = '해석을 아직 붙이지 못했어요 — 목록에서 🔁 해석 다시를 눌러 채울 수 있어요.';

/** 붙여넣은 글에서 뽑아낸 한 줄 (번역 전) */
export interface SongDraftLine {
  en: string;
  /** [Verse 1] 처럼 그 줄 위에 있던 구간 이름 (없으면 null) */
  part: string | null;
  /** 대화 모드에서 이 줄을 말하는 사람 (없으면 앞 줄 화자를 그대로 잇는다) */
  speaker?: string;
}

const PART_LINE = /^\[([^\]]{1,40})\]$/;
const PART_INLINE = /^\[([^\]]{1,40})\]\s*(.+)$/;
/** `직원: 대사` · `Alice: line` — 콜론(전각 포함) 앞의 짧은 이름을 화자로 본다 */
const SPEAKER_LINE = /^([^:：]{1,16})[:：]\s*(.+)$/;

/** 모드마다 카테고리 카드에 쓰는 이름표 */
const MODE_ICON: Record<CustomItemMode, string> = {
  tour: '✈️',
  feel: '💭',
  opic: '🎯',
  song: '🎤',
  movie: '🎬',
  anime: '🎨',
  fairytale: '📖',
};

/** 모드마다 개념 화면 배경 그림 */
const MODE_ART: Record<CustomItemMode, TutorialLesson['art']> = {
  tour: 'talk',
  feel: 'memory',
  opic: 'phone',
  song: 'stage',
  movie: 'stage',
  anime: 'stage',
  fairytale: 'room',
};

/** 노래 모드에서만 '노래', 나머지는 '다이얼로그' */
export function itemNoun(mode: CustomItemMode): string {
  return mode === 'song' ? '노래' : '다이얼로그';
}

/** 내가 넣은 항목의 배지 — '내 노래' · '내 다이얼로그' */
export function mineBadge(mode: CustomItemMode): string {
  return '내 ' + itemNoun(mode);
}

/** 남이 공유한 항목의 배지 — '공유된 노래 · 이름' */
export function sharedBadge(mode: CustomItemMode, owner: string): string {
  const name = String(owner || '').trim() || '등록 계정';
  return '공유된 ' + itemNoun(mode) + ' · ' + name;
}

/** 곡의 모드 — v3.1.0 의 곡은 mode 칸이 없으므로 'song' */
export function itemModeOf(song: CustomSong): CustomItemMode {
  return asCustomItemMode(song.mode);
}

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

/** 콜론 앞 이름이 화자로 보이는지 — 한두 낱말짜리 짧은 이름만 (문장 속 콜론은 화자가 아니다) */
function looksLikeSpeaker(name: string): boolean {
  const text = name.replace(/\s+/g, ' ').trim();
  if (!text || text.length > 16) return false;
  if (/[.!?,;'"“”]$/.test(text)) return false;
  return text.split(' ').length <= 2;
}

/**
 * 붙여넣은 대사를 줄 단위로 나눈다 (대화 모드, v3.2.0).
 * `Alice: Hello there` 처럼 콜론 앞에 짧은 이름이 있으면 화자로 보고,
 * 화자 없이 이어지는 줄은 바로 앞 화자의 대사로 잇는다.
 */
export function parseDialogScript(raw: string): SongDraftLine[] {
  const out: SongDraftLine[] = [];
  let part: string | null = null;
  let speaker: string | undefined;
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
    const named = text.match(SPEAKER_LINE);
    if (named && looksLikeSpeaker(named[1])) {
      const next = named[2].trim();
      /* 콜론 뒤가 영어 대사일 때만 화자 표시로 인정한다 */
      if (/[A-Za-z]/.test(next)) {
        speaker = named[1].replace(/\s+/g, ' ').trim();
        text = next;
      }
    }
    if (!/[A-Za-z]/.test(text)) continue;
    if (text.length > MAX_LINE_CHARS) text = text.slice(0, MAX_LINE_CHARS).trim();
    if (speaker) out.push({ en: text, part, speaker });
    else out.push({ en: text, part });
    if (out.length >= MAX_SONG_LINES) break;
  }
  return out;
}

/** 모드에 맞는 줄 나누기 — 노래는 가사 그대로, 나머지 모드는 화자까지 읽는다 */
export function parseCustomLines(raw: string, mode: CustomItemMode = 'song'): SongDraftLine[] {
  return mode === 'song' ? parseSongLyrics(raw) : parseDialogScript(raw);
}

/** 제목 다듬기 — 비어 있으면 '내 노래' / '내 다이얼로그' */
export function cleanSongTitle(title: string, mode: CustomItemMode = 'song'): string {
  const text = String(title || '').replace(/\s+/g, ' ').trim();
  if (!text) return '내 ' + itemNoun(mode);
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

/** 줄에서 연습 문항을 만든다 — “이 줄의 뜻은?” 4지선다 (최대 5문항, v3.3.0) */
function quizFor(lines: CustomSongLine[], mode: CustomItemMode): TutorialQuiz[] {
  const pool = lines.filter((l) => l.ko);
  if (pool.length < 2) return [];
  const picks: CustomSongLine[] = [];
  const want = 5;
  const step = Math.max(1, Math.floor(pool.length / want));
  for (let i = 0; i < pool.length && picks.length < want; i += step) picks.push(pool[i]);
  const built: TutorialQuiz[] = [];
  const what = mode === 'song' ? '줄' : '대사';
  picks.forEach((line) => {
    const others: string[] = [];
    pool.forEach((other) => {
      if (other.ko !== line.ko && others.indexOf(other.ko) < 0) others.push(other.ko);
    });
    const options = [line.ko, ...others].slice(0, 4);
    if (options.length < 2) return;
    const en = line.en.length > 70 ? line.en.slice(0, 70).trim() + '…' : line.en;
    built.push({
      q: '이 ' + what + '의 뜻으로 알맞은 것은? “' + en + '”',
      options,
      answer: 0,
      why: lineNote({ who: 'A', en: line.en, ko: line.ko }).text,
    });
  });
  return built;
}

/** 5단계 실전 질문 — 노래는 가사에서, 대화는 대사에서 표현을 골라 말해 본다 */
function realQuestion(mode: CustomItemMode): TutorialQuestion {
  if (mode === 'song') {
    return {
      qEn: 'Which line from this song do you like the most? Say it out loud and tell me why you like it.',
      qKo: '이 노래에서 가장 마음에 드는 줄을 골라 소리 내어 읽고, 왜 좋은지 말해 보세요.',
    };
  }
  return {
    qEn: 'Pick one line from this dialogue you could use in real life, say it out loud, and tell me when you would use it.',
    qKo: '이 대화에서 실제로 써먹고 싶은 대사를 하나 골라 소리 내어 읽고, 언제 쓰면 좋을지 말해 보세요.',
  };
}

/** 구간 이름 모으기 (등장 순서 그대로) */
function partsOf(lines: CustomSongLine[]): string[] {
  const parts: string[] = [];
  lines.forEach((l) => {
    if (l.part && parts.indexOf(l.part) < 0) parts.push(l.part);
  });
  return parts;
}

/** 화자 이름 모으기 (등장 순서 그대로) */
function speakersOf(lines: CustomSongLine[]): string[] {
  const names: string[] = [];
  lines.forEach((l) => {
    if (l.speaker && names.indexOf(l.speaker) < 0) names.push(l.speaker);
  });
  return names;
}

/** 내가 추가한 항목 한 곡 → 튜토리얼 레슨 (개념 · 연습 · 실전이 같은 5단계를 그대로 쓴다) */
export function lessonOfSong(
  song: CustomSong,
  extra?: { owner?: string; shared?: boolean; catId?: string; catLabel?: string },
): TutorialLesson {
  const mode = itemModeOf(song);
  const parts = partsOf(song.lines);
  const catId = extra && extra.catId ? extra.catId : song.catId || song.id;
  const base = {
    id: song.id,
    mode,
    catId,
    catLabel: extra && extra.catLabel ? extra.catLabel : song.title,
    title: song.title,
    art: MODE_ART[mode],
    notes: [],
    /* AI 자동생성이 만든 연습 문항이 있으면 그대로, 없으면 줄에서 만든다 (v3.6.7) */
    quiz: song.quiz && song.quiz.length ? song.quiz : quizFor(song.lines, mode),
    real: realQuestion(mode),
    custom: true as const,
    shared: Boolean(extra && extra.shared),
    owner: extra && extra.owner ? extra.owner : '',
  };

  if (mode === 'song') {
    const dialog: TutorialLine[] = song.lines.map((line) => ({
      who: 'A',
      en: line.en,
      ko: line.ko || MISSING_KO,
      part: line.part,
      ...(line.note ? { note: line.note } : {}),
    }));
    return {
      ...base,
      scene:
        '내가 추가한 노래 · ' +
        song.lines.length +
        '줄' +
        (parts.length ? ' · ' + parts.join(' → ') : ''),
      roles: { a: '나(가사)', b: '노래' },
      dialog,
      mySide: 'A',
    };
  }

  /* 대화 모드 — 첫 화자가 왼쪽, 두 번째 화자가 내 쪽(오른쪽) 말풍선이 된다 */
  const speakers = speakersOf(song.lines);
  const mySide: 'A' | 'B' = speakers.length >= 2 ? 'B' : 'A';
  const roles = { a: speakers[0] || '나', b: speakers[1] || '나' };
  const dialog: TutorialLine[] = song.lines.map((line) => {
    const who: 'A' | 'B' = line.speaker && speakers.length >= 2 && line.speaker !== speakers[0] ? 'B' : 'A';
    return {
      who,
      en: line.en,
      ko: line.ko || MISSING_KO,
      part: line.part,
      ...(line.speaker ? { speaker: line.speaker } : {}),
      ...(line.note ? { note: line.note } : {}),
    };
  });
  return {
    ...base,
    scene:
      '내가 추가한 다이얼로그 · ' +
      song.lines.length +
      '줄' +
      (speakers.length ? ' · ' + speakers.join(' ↔ ') : ''),
    roles,
    dialog,
    mySide,
  };
}

/* ==================== 목록 — 내 것 + 다른 계정이 공유한 것 ==================== */

/** 다른 등록 계정이 공유한 항목 — 로그인·동기화할 때 App 이 채운다 */
export interface SharedEntry {
  song: CustomSong;
  ownerId: string;
  ownerName: string;
}

let sharedEntries: SharedEntry[] = [];

/** 공유 항목을 갈아 끼운다 (로그아웃·미등록 계정이면 빈 배열) */
export function setSharedSongs(list: SharedEntry[]): void {
  sharedEntries = Array.isArray(list) ? list.slice() : [];
  cache = null;
}

export function getSharedSongs(): SharedEntry[] {
  return sharedEntries.slice();
}

/** 지금 모드의 내 항목 — 빈 카테고리 칸은 뺀다. 최근에 만든 것이 앞 */
export function mySongsOf(mode: CustomItemMode): CustomSong[] {
  return loadCustomSongs().filter((song) => itemModeOf(song) === mode && !song.isCategory);
}

/** 지금 모드에서 내가 만든 카테고리 — 이름표만 있는 칸 (v3.3.0) */
export function myCategoriesOf(mode: CustomItemMode): CustomSong[] {
  return loadCustomSongs().filter((song) => itemModeOf(song) === mode && song.isCategory);
}

/** 지금 모드에서 남이 공유한 항목 — 내가 이미 가진 id 는 뺀다 */
export function sharedOf(mode: CustomItemMode): SharedEntry[] {
  const mine = loadCustomSongs().map((s) => s.id);
  return sharedEntries.filter(
    (entry) => itemModeOf(entry.song) === mode && !entry.song.isCategory && mine.indexOf(entry.song.id) < 0,
  );
}

/** 지금 모드에서 남이 공유한 카테고리 */
export function sharedCategoriesOf(mode: CustomItemMode): SharedEntry[] {
  const mine = loadCustomSongs().map((s) => s.id);
  return sharedEntries.filter(
    (entry) => itemModeOf(entry.song) === mode && entry.song.isCategory && mine.indexOf(entry.song.id) < 0,
  );
}

/** 카테고리 하나 + 그 안의 다이얼로그들 (카테고리 없이 만든 항목은 혼자 한 칸) */
interface ItemGroup {
  id: string;
  label: string;
  items: CustomSong[];
  shared?: boolean;
  owner?: string;
  /** 내가 만든 빈 카테고리에서 시작한 묶음인지 */
  category?: boolean;
}

/** 항목 목록을 카테고리별로 묶는다 — 카테고리가 없는 항목은 항목 id 가 카테고리 id */
function groupItems(
  items: { song: CustomSong; owner?: string; shared?: boolean }[],
  cats: { song: CustomSong; owner?: string; shared?: boolean }[],
): ItemGroup[] {
  const groups: ItemGroup[] = [];
  const catOf = new Map<string, ItemGroup>();
  cats.forEach((entry) => {
    const group: ItemGroup = {
      id: entry.song.id,
      label: entry.song.title,
      items: [],
      category: true,
      ...(entry.shared ? { shared: true } : {}),
      ...(entry.owner ? { owner: entry.owner } : {}),
    };
    catOf.set(group.id, group);
    groups.push(group);
  });
  items.forEach((entry) => {
    const catId = entry.song.catId;
    const known = catId ? catOf.get(catId) : undefined;
    if (known) {
      known.items.push(entry.song);
      return;
    }
    /* 기본 카테고리에 넣은 항목은 카드로 만들지 않는다 — 그 카테고리 안에서 대화로 붙는다 */
    if (catId) return;
    groups.push({
      id: entry.song.id,
      label: entry.song.title,
      items: [entry.song],
      ...(entry.shared ? { shared: true } : {}),
      ...(entry.owner ? { owner: entry.owner } : {}),
    });
  });
  return groups;
}

/** 묶음 하나 → 레슨 하나 (다이얼로그가 여럿이면 2번째부터 '다른 대화' 세트) */
function lessonOfGroup(group: ItemGroup): TutorialLesson {
  const first = group.items[0];
  const extra = {
    catId: group.id,
    catLabel: group.label,
    ...(group.owner ? { owner: group.owner } : {}),
    ...(group.shared ? { shared: true } : {}),
  };
  const base = lessonOfSong(first, extra);
  if (group.items.length < 2) return base;
  const variants = group.items.slice(1).map((item) => {
    const lesson = lessonOfSong(item, extra);
    return {
      id: item.id,
      title: lesson.title,
      scene: lesson.scene,
      art: lesson.art,
      roles: lesson.roles,
      dialog: lesson.dialog,
      notes: lesson.notes,
      quiz: lesson.quiz,
      real: lesson.real,
      ...(lesson.mySide ? { mySide: lesson.mySide } : {}),
    };
  });
  return { ...base, variants };
}

/** 카테고리 하나의 다이얼로그들 → 그 카테고리에 넣을 '다른 대화' 세트 (기본 카테고리용) */
export function customVariantsFor(mode: CustomItemMode, catId: string): TutorialVariant[] {
  const items = mySongsOf(mode).filter((song) => song.catId === catId);
  const shared = sharedOf(mode).filter((entry) => entry.song.catId === catId);
  const all = [...items.map((song) => ({ song })), ...shared];
  return all.map((entry) => {
    const lesson = lessonOfSong(entry.song, { catId, catLabel: entry.song.title });
    return {
      id: entry.song.id,
      title: lesson.title,
      scene: lesson.scene,
      art: lesson.art,
      roles: lesson.roles,
      dialog: lesson.dialog,
      notes: lesson.notes,
      quiz: lesson.quiz,
      real: lesson.real,
      ...(lesson.mySide ? { mySide: lesson.mySide } : {}),
    };
  });
}

/** 그 카테고리에 들어 있는 다이얼로그 수 — 빈 카테고리를 누르면 추가 팝업을 연다 (v3.3.0) */
export function customItemCountFor(mode: CustomItemMode, catId: string): number {
  return mySongsOf(mode).filter((song) => song.catId === catId).length;
}

/** 이 카테고리에 내가(또는 남이) 넣은 다이얼로그가 있는지 */
export function hasCustomInCat(mode: CustomItemMode, catId: string): boolean {
  return customVariantsFor(mode, catId).length > 0;
}

/** 내 카테고리 카드 + 카테고리 없이 만든 항목 카드 */
export function customSongCategories(mode: CustomItemMode = 'song'): TutorialCategory[] {
  const groups = groupItems(
    mySongsOf(mode).map((song) => ({ song })),
    myCategoriesOf(mode).map((song) => ({ song })),
  );
  return groups.map((group) => {
    const lines = group.items.reduce((n, song) => n + song.lines.length, 0);
    const pending = group.items.reduce((n, song) => n + song.pending, 0);
    return {
      id: group.id,
      label: group.label,
      icon: MODE_ICON[mode],
      sub:
        (group.items.length > 1 ? group.items.length + '개 다이얼로그 · ' : '') +
        lines +
        '줄' +
        (pending > 0 ? ' · 해석 ' + pending + '줄 남음' : ''),
      badge: mineBadge(mode),
      mine: true,
      ...(group.category ? { category: true } : {}),
    };
  });
}

/** 다른 등록 계정이 공유한 카테고리·항목 카드 — 작성자 이름을 배지로 보여 준다 */
export function sharedSongCategories(mode: CustomItemMode = 'song'): TutorialCategory[] {
  const asEntry = (entry: SharedEntry) => ({ song: entry.song, owner: entry.ownerName, shared: true });
  const groups = groupItems(sharedOf(mode).map(asEntry), sharedCategoriesOf(mode).map(asEntry));
  return groups.map((group) => {
    const lines = group.items.reduce((n, song) => n + song.lines.length, 0);
    return {
      id: group.id,
      label: group.label,
      icon: MODE_ICON[mode],
      sub: (group.items.length > 1 ? group.items.length + '개 다이얼로그 · ' : '') + lines + '줄',
      badge: sharedBadge(mode, group.owner || ''),
      shared: true,
      owner: group.owner || '',
      ...(group.category ? { category: true } : {}),
    };
  });
}

/** 레슨 목록 캐시 — 항목이 바뀌지 않았으면 줄마다 note 를 다시 만들지 않는다 */
let cache: { key: string; list: TutorialLesson[] } | null = null;

/** 지금 모드의 레슨 — 내 것 다음에 남이 공유한 것 */
export function customSongLessons(mode: CustomItemMode = 'song'): TutorialLesson[] {
  const asEntry = (entry: SharedEntry) => ({ song: entry.song, owner: entry.ownerName, shared: true });
  const groups = [
    ...groupItems(mySongsOf(mode).map((song) => ({ song })), myCategoriesOf(mode).map((song) => ({ song }))),
    ...groupItems(sharedOf(mode).map(asEntry), sharedCategoriesOf(mode).map(asEntry)),
  ];
  const key =
    mode +
    '|' +
    groups
      .map((g) => g.id + ':' + g.label + ':' + g.items.map((s) => s.id + ':' + s.updatedAt + ':' + s.pending + ':' + s.title).join(','))
      .join(';');
  if (cache && cache.key === key) return cache.list;
  const list = groups.filter((group) => group.items.length > 0).map((group) => lessonOfGroup(group));
  cache = { key, list };
  return list;
}

/** 지금 모드에서 내가 만든 카테고리·항목 id — 카드에 삭제·수정 단추를 달지 판단한다 */
export function customSongIds(mode: CustomItemMode = 'song'): string[] {
  return [...myCategoriesOf(mode), ...mySongsOf(mode)].map((s) => s.id);
}

/* ==================== 만들기 · 고치기 · 다시 해석 ==================== */

export interface BuildSongOptions {
  title: string;
  lyrics: string;
  /** 어느 모드에 넣는 항목인지 — 기본은 노래 (v3.2.0) */
  mode?: CustomItemMode;
  /** 이 항목을 넣을 카테고리 id (v3.3.0) — 없으면 항목 하나가 카테고리 하나 */
  catId?: string;
  /** 영어 줄 → 한국어. 시험·미니앱이 다른 번역기를 끼울 수 있게 열어 둔다 */
  translate?: (en: string) => Promise<string>;
  /** 진행 상태 — 해석 붙이는 중... (i / N) */
  onProgress?: (done: number, total: number) => void;
  /**
   * AI 자동생성이 이미 만든 줄·연습 문항 (v3.6.7) — 있으면 번역 단계를 건너뛰고
   * 대사·한글 번역·해설(note)·연습 문항을 그대로 저장한다.
   */
  prebuilt?: { lines: CustomSongLine[]; quiz: CustomSong['quiz'] };
}

/**
 * 제목·대사로 내 항목 하나를 만들어 저장한다.
 * 줄마다 번역을 붙이고, 실패한 줄은 빈 해석 + pending 으로 남긴다.
 * (번역이 다 끝나야 저장하므로, 만드는 동안에는 목록에 나타나지 않는다)
 */
export async function createCustomSong(opts: BuildSongOptions): Promise<CustomSong> {
  const mode = opts.mode || 'song';
  const title = cleanSongTitle(opts.title, mode);
  const drafts = parseCustomLines(opts.lyrics, mode);
  if (!drafts.length) {
    throw new Error(
      mode === 'song'
        ? '가사에 영어 줄이 없어요. 노래 가사를 한 줄씩 붙여넣어 주세요.'
        : '대사에 영어 줄이 없어요. ‘화자: 대사’ 형식으로 한 줄씩 붙여넣어 주세요.',
    );
  }
  const translate = opts.translate || translateEnToKo;
  const memo = new Map<string, string>();
  const lines: CustomSongLine[] = [];
  if (opts.prebuilt && opts.prebuilt.lines.length) {
    const now = Date.now();
    const song: CustomSong = {
      id: nextSongId(),
      title,
      mode,
      lyrics: String(opts.lyrics || ''),
      lines: opts.prebuilt.lines,
      createdAt: now,
      updatedAt: now,
      pending: opts.prebuilt.lines.filter((l) => !l.ko).length,
      ...(opts.catId ? { catId: opts.catId } : {}),
      ...(opts.prebuilt.quiz && opts.prebuilt.quiz.length ? { quiz: opts.prebuilt.quiz } : {}),
    };
    if (opts.onProgress) opts.onProgress(lines.length, opts.prebuilt.lines.length);
    saveCustomSong(song);
    cache = null;
    return song;
  }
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
    lines.push({
      en: draft.en,
      ko,
      ...(draft.part ? { part: draft.part } : {}),
      ...(draft.speaker ? { speaker: draft.speaker } : {}),
    });
    if (opts.onProgress) opts.onProgress(i + 1, drafts.length);
  }
  const now = Date.now();
  const song: CustomSong = {
    id: nextSongId(),
    title,
    mode,
    lyrics: String(opts.lyrics || ''),
    lines,
    createdAt: now,
    updatedAt: now,
    pending: lines.filter((l) => !l.ko).length,
    ...(opts.catId ? { catId: opts.catId } : {}),
  };
  saveCustomSong(song);
  cache = null;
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
    lines.push({
      en: line.en,
      ko,
      ...(line.part ? { part: line.part } : {}),
      ...(line.speaker ? { speaker: line.speaker } : {}),
    });
  }
  const next: CustomSong = {
    ...song,
    lines,
    updatedAt: Date.now(),
    pending: lines.filter((l) => !l.ko).length,
  };
  saveCustomSong(next);
  cache = null;
  return next;
}

/**
 * 내 카테고리 하나 만들기 (v3.3.0) — 이름만 있는 빈 칸.
 * 대화는 '이 카테고리에 다이얼로그 추가'로 넣는다.
 */
export function createCustomCategory(title: string, mode: CustomItemMode = 'song'): CustomSong {
  const now = Date.now();
  const cat: CustomSong = {
    id: 'custom-cat-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    title: cleanSongTitle(title, mode),
    mode,
    lyrics: '',
    lines: [],
    createdAt: now,
    updatedAt: now,
    pending: 0,
    isCategory: true,
  };
  saveCustomSong(cat);
  cache = null;
  return cat;
}

/**
 * 내 카테고리 하나 지우기 — 안에 있던 다이얼로그는 지우지 않고
 * 각자 한 칸(카테고리 없이 만든 항목)으로 돌려보낸다.
 */
export function dropCustomCategory(id: string): void {
  loadCustomSongs()
    .filter((song) => song.catId === id)
    .forEach((song) => saveCustomSong({ ...song, catId: undefined, updatedAt: Date.now() }));
  dropCustomSong(id);
}

/**
 * 제목만 바꾼다 (v3.2.0 — 카드의 ✏️). 본문·해석·줄은 그대로 두고 title 만 갱신한다.
 * 빈 제목이면 바꾸지 않고 그대로 돌려준다.
 */
export function renameCustomSong(id: string, title: string, mode: CustomItemMode = 'song'): CustomSong | null {
  const song = loadCustomSongs().find((s) => s.id === id);
  if (!song) return null;
  const clean = cleanSongTitle(title, itemModeOf(song) || mode);
  const next: CustomSong = { ...song, title: clean, updatedAt: Date.now() };
  saveCustomSong(next);
  cache = null;
  return next;
}

/** 내 항목 하나 지우기 — 저장 공간에서 빼고 목록 캐시도 비운다 */
export function dropCustomSong(id: string): void {
  removeCustomSong(id);
  cache = null;
}
