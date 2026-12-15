/**
 * 튜토리얼 학습 — 모드 > 카테고리 > 개념 > 연습 > 실전 5단계.
 * (v2.10.0 — 🎵 노래 정식 모드 추가: Queen 「Bohemian Rhapsody」)
 *
 * · 모드: 관광여행 / 느낌·경험 말하기 / OPIC 시험
 * · 카테고리: 관광여행은 10가지 상황, OPIC은 질문 유형 × 상황, 느낌·경험은 감정 흐름 · 아쉬움 · 주제 전환 3가지
 * · 개념: 역할명이 붙은 대화를 한 대사씩(Prev/Next) 보고, 끝나면 중요 표현·문법 설명이 열린다
 * · 연습: 표현·패턴·시제·관사를 묻는 객관식 3~4문항
 * · 실전: 응용 질문에 주관식으로 답하고 localStorage 에 쌓아 두었다가 피클에게 검토를 맡긴다
 *
 * 콘텐츠(레슨·대화 세트·단어·패턴)는 v3.0.0 부터 Supabase DB 에 있고,
 * lib/contentStore 가 불러와 ./lessons 보관함에 채운다. 이 파일에는 모드·카테고리 같은
 * 작은 이름표와 화면이 쓰는 함수만 남긴다.
 */

import { lessonsOf } from './lessons';
import { OPIC_SITUATIONS_NEW, OPIC_TYPES } from './opic-meta';
import { customSongCategories, customSongLessons, customVariantsFor, sharedSongCategories } from '../lib/customSongs';
import type { CustomItemMode } from '../lib/types';

/** 모든 모드 — 내가 추가한 다이얼로그를 넣는 모드와 같은 값이다 (v3.2.0) */
export type TutorialModeId = CustomItemMode;

export interface TutorialMode {
  id: TutorialModeId;
  label: string;
  icon: string;
  sub: string;
  /** 모드마다 5단계(모드 → 카테고리 → 개념 → 연습 → 실전)로 같다 */
  skipCategory: boolean;
  /**
   * 기본 콘텐츠(DB 레슨)가 있는 모드인지 — 영화 · 애니메이션 · 동화는 기본 콘텐츠 없이
   * 사용자가 추가한 다이얼로그로만 채운다 (v3.2.0)
   */
  builtin: boolean;
}

export interface TutorialCategory {
  id: string;
  label: string;
  icon: string;
  sub: string;
  /** 카드 위에 붙는 작은 배지 — '내 노래' · '공유된 다이얼로그 · 이름' (v3.2.0) */
  badge?: string;
  /** 내가 추가한 항목 */
  mine?: boolean;
  /** 다른 등록 계정이 공유한 항목 */
  shared?: boolean;
  /** 공유한 사람 이름 */
  owner?: string;
  /** 내가 만든 빈 카테고리(이름표)인지 — 항목 하나가 카테고리인 카드와 구분한다 (v3.3.0) */
  category?: boolean;
}

export interface TutorialLine {
  /** 'A' = 첫 역할(보통 나) · 'B' = 상대 역할 */
  who: 'A' | 'B';
  en: string;
  ko: string;
  /**
   * 이 대사에서 배울 점 한 줄 — 말풍선을 누르면 한글과 함께 펼쳐진다.
   * 없으면 lib/line-note.ts 가 문장에서 핵심 표현·문법을 찾아 만들어 준다.
   */
  note?: string;
  /** 긴 대화(노래 가사)에서 구간 이름 — 값이 바뀌는 자리에 구간 머리말을 그린다 */
  part?: string;
  /** 이 대사를 말하는 사람 — 내가 넣은 다이얼로그에서 화자 이름을 그대로 보여 준다 (v3.2.0) */
  speaker?: string;
}

/** 개념 단계 끝에 열리는 중요 표현·문법 설명 한 칸 */
export interface TutorialNote {
  /** 표현 · 패턴 · 시제 · 관사 · 어휘 중 하나 */
  tag: string;
  title: string;
  body: string;
}

export interface TutorialQuiz {
  q: string;
  options: string[];
  /** 정답 번호 (0부터) */
  answer: number;
  why: string;
}

export interface TutorialQuestion {
  qEn: string;
  qKo: string;
}

/** 배경 일러스트 키 — SceneArt 가 이 키로 SVG 장면을 그린다 */
export type SceneArtId =
  | 'airport'
  | 'hotel'
  | 'restaurant'
  | 'cafe'
  | 'transit'
  | 'shopping'
  | 'tour'
  | 'taxi'
  | 'pharmacy'
  | 'street'
  | 'talk'
  | 'memory'
  | 'change'
  | 'room'
  | 'desk'
  | 'hobby'
  | 'travel'
  | 'phone'
  | 'stage';

export interface TutorialLesson {
  id: string;
  mode: TutorialModeId;
  /** 관광여행 = 카테고리 id, OPIC = 유형 id, 느낌·경험 = 'feel' */
  catId: string;
  catLabel: string;
  title: string;
  /** 어떤 장면인지 한 줄 */
  scene: string;
  art: SceneArtId;
  /** 대화에 나오는 두 역할의 이름 — A 와 B 대신 그대로 보여 준다 */
  roles: { a: string; b: string };
  dialog: TutorialLine[];
  notes: TutorialNote[];
  quiz: TutorialQuiz[];
  /** 5단계 실전 응용 질문 */
  real: TutorialQuestion;
  /** 첫 세트(레슨 자체) 말고 더 있는 대화 세트 — 개념·연습·실전이 함께 바뀐다 */
  variants?: TutorialVariant[];
  /** 내가 추가한 다이얼로그인지 (v3.2.0) */
  custom?: boolean;
  /** 다른 등록 계정이 공유한 항목인지 */
  shared?: boolean;
  /** 공유한 사람 이름 */
  owner?: string;
  /** 오른쪽(내 말풍선)이 어느 역할인지 — 없으면 이름으로 판단한다 */
  mySide?: 'A' | 'B';
}

/** 같은 레슨의 다른 대화 세트 — 대화·중요 표현·연습·실전 질문을 한 묶음으로 바꾼다 */
export interface TutorialVariant {
  /** 이 세트가 어느 항목에서 왔는지 — 내가 추가한 항목을 바로 펼칠 때 쓴다 (v3.3.0) */
  id?: string;
  title: string;
  /** 어떤 장면인지 한 줄 */
  scene: string;
  art: SceneArtId;
  roles: { a: string; b: string };
  dialog: TutorialLine[];
  notes: TutorialNote[];
  quiz: TutorialQuiz[];
  real: TutorialQuestion;
  /** 오른쪽(내 말풍선)이 어느 역할인지 — 없으면 이름으로 판단한다 */
  mySide?: 'A' | 'B';
}

export const TUTORIAL_MODES: TutorialMode[] = [
  {
    id: 'tour',
    label: '관광여행',
    icon: '✈️',
    sub: '공항·호텔·식당·길 찾기까지 여행에서 만나는 상황 대화',
    skipCategory: false,
    builtin: true,
  },
  {
    id: 'feel',
    label: '느낌·경험 말하기',
    icon: '💭',
    sub: '좋았던 일·아쉬웠던 일을 감정과 이유까지 붙여 말하기',
    skipCategory: false,
    builtin: true,
  },
  {
    id: 'opic',
    label: 'OPIC 시험',
    icon: '🎯',
    sub: 'IH 빈출 질문 유형 × 상황으로 답변 구조 잡기',
    skipCategory: false,
    builtin: true,
  },
  {
    id: 'song',
    label: '노래',
    icon: '🎵',
    sub: '명곡 가사를 한 줄씩 따라 부르며 표현 익히기',
    skipCategory: false,
    builtin: true,
  },
  {
    id: 'movie',
    label: '영화',
    icon: '🎬',
    sub: '영화 장면의 대사를 따라 말하며 익히기',
    skipCategory: false,
    builtin: false,
  },
  {
    id: 'anime',
    label: '애니메이션',
    icon: '🎨',
    sub: '짧은 애니메이션 장면으로 듣고 말하기',
    skipCategory: false,
    builtin: false,
  },
  {
    id: 'fairytale',
    label: '동화',
    icon: '📖',
    sub: '동화를 따라 읽으며 문장과 어휘 익히기',
    skipCategory: false,
    builtin: false,
  },
];

/**
 * 기본 콘텐츠가 아직 없는 학습 방식 — 메뉴는 열려 있고, 내가 추가한 다이얼로그로 바로 학습한다.
 * (v3.2.0 부터 '준비 중'으로 막지 않고 2단계 카테고리로 들어간다)
 */
export interface TutorialSoonMode {
  id: string;
  label: string;
  icon: string;
  sub: string;
}

export const TUTORIAL_SOON_MODES: TutorialSoonMode[] = TUTORIAL_MODES.filter((m) => !m.builtin).map((m) => ({
  id: m.id,
  label: m.label,
  icon: m.icon,
  sub: m.sub,
}));

/** 기본 콘텐츠가 없는 모드의 카테고리 화면에 붙는 안내 */
export const TUTORIAL_SOON_NOTE = '콘텐츠를 준비 중이에요. 곧 추가될 예정입니다.';

/** 기본 콘텐츠가 없는 모드에서 내 다이얼로그로 시작하도록 안내하는 한 줄 (v3.2.0) */
export const TUTORIAL_USER_ONLY_NOTE = '기본 콘텐츠를 준비하는 동안, 오른쪽 아래 + 로 내 다이얼로그를 추가하면 바로 학습할 수 있어요.';

/** 이 모드에 기본 콘텐츠가 있는지 */
export function modeHasBuiltin(mode: TutorialModeId): boolean {
  const found = TUTORIAL_MODES.find((m) => m.id === mode);
  return Boolean(found && found.builtin);
}

/** 관광여행 10가지 상황 — 여행에서 접할 법한 순서대로 */
export const TOUR_CATEGORIES: TutorialCategory[] = [
  { id: 'airport', label: '공항·수하물', icon: '✈️', sub: '체크인 · 초과 수하물 · 탑승구 변경' },
  { id: 'hotel', label: '호텔 체크인·요청', icon: '🏨', sub: '체크인 · 방 요청 · 늦은 체크아웃' },
  { id: 'restaurant', label: '식당 주문·계산', icon: '🍽️', sub: '주문 · 알레르기 · 따로 계산' },
  { id: 'cafe', label: '카페·디저트', icon: '☕', sub: '커스텀 주문 · 포장 · 자리' },
  { id: 'transit', label: '길 찾기·교통', icon: '🚇', sub: '노선 · 환승 · 교통권' },
  { id: 'shopping', label: '쇼핑·환불·면세', icon: '🛍️', sub: '사이즈 · 교환 · 택스 리펀' },
  { id: 'tour', label: '투어·티켓 예매', icon: '🎟️', sub: '예약 · 집결 장소 · 우천 취소' },
  { id: 'taxi', label: '택시·렌터카', icon: '🚕', sub: '목적지 · 요금 · 카드 결제' },
  { id: 'emergency', label: '응급·분실·약국', icon: '🆘', sub: '분실 신고 · 약국 · 증상 설명' },
  { id: 'smalltalk', label: '현지인 스몰토크', icon: '💬', sub: '첫인상 · 추천 · 날씨 이야기' },
];

/** 느낌·경험 3가지 흐름 — 감정 흐름 · 아쉬움 · 주제 전환 */
export const FEEL_CATEGORIES: TutorialCategory[] = [
  { id: 'feel-good', label: '감정 흐름', icon: '😊', sub: '좋았던 일을 감정과 이유까지 붙여 말하기' },
  { id: 'feel-mixed', label: '아쉬움', icon: '😕', sub: '아쉬웠던 일을 반전과 함께 균형 있게 말하기' },
  { id: 'feel-switch', label: '주제 전환', icon: '🔁', sub: '내 이야기에서 상대 이야기로 자연스럽게 넘기기' },
];

export const OPIC_TYPE_CATEGORIES: TutorialCategory[] = OPIC_TYPES.map((t) => ({
  id: t.id,
  label: t.label,
  icon: t.icon,
  sub: t.sub,
}));

export { OPIC_SITUATIONS_NEW };

/**
 * 노래 모드의 카테고리 — 곡 하나가 카테고리 하나.
 * 곡 정보(제목·소개)는 저작권 콘텐츠가 아니므로 이름표만 앱에 둔다.
 */
export const SONG_CATEGORIES: TutorialCategory[] = [
  {
    id: 'queen-bohemian',
    label: 'Queen — Bohemian Rhapsody',
    icon: '🎵',
    sub: '1975 · A Night at the Opera · 발라드·오페라·하드록 6분',
  },
];

/**
 * 모드에 따른 카테고리 목록.
 * 기본 콘텐츠가 있는 모드는 DB 레슨 카테고리를 먼저 보여 주고,
 * 그 뒤에 내가 추가한 항목(v3.2.0 — 모든 모드)과 다른 등록 계정이 공유한 항목을 잇는다.
 * 영화 · 애니메이션 · 동화는 기본 카테고리 없이 내 항목만으로 채운다.
 */
export function categoriesForMode(mode: TutorialModeId | null): TutorialCategory[] {
  const builtin = builtinCategories(mode);
  if (!mode) return builtin;
  return [...builtin, ...customSongCategories(mode), ...sharedSongCategories(mode)];
}

/** 기본 콘텐츠의 카테고리만 — DB 레슨이 없으면 노래 원곡 카드는 넣지 않는다 */
function builtinCategories(mode: TutorialModeId | null): TutorialCategory[] {
  if (mode === 'tour') return TOUR_CATEGORIES;
  if (mode === 'opic') return OPIC_TYPE_CATEGORIES;
  if (mode === 'feel') return FEEL_CATEGORIES;
  if (mode === 'song') return lessonsOf('song').length ? SONG_CATEGORIES : [];
  return [];
}

/** 한 모드의 모든 레슨 — contentStore 가 채운 보관함 + 내가 추가한 항목 + 공유 받은 항목 */
export function lessonsForMode(mode: TutorialModeId): TutorialLesson[] {
  const own = lessonsOf(mode);
  return [...own, ...customSongLessons(mode)];
}

/** 모드·카테고리로 고른 레슨 — 없으면 그 모드의 첫 레슨 */
export function findLesson(mode: TutorialModeId | null, catId: string, opicSitId: string): TutorialLesson | null {
  if (!mode) return null;
  const list = lessonsForMode(mode);
  if (!list.length) return null;
  /* 내가 만든 카테고리 — id 가 카테고리 id 이고, 그 안의 다이얼로그가 세트로 들어 있다 (v3.3.0) */
  const custom = list.find((l) => l.custom && (l.id === catId || l.catId === catId));
  if (custom) return custom;
  let found: TutorialLesson | undefined;
  if (mode === 'opic') {
    found = list.find((l) => l.catId === catId && l.id === opicLessonId(catId, opicSitId)) ?? list[0];
  } else if (mode === 'feel') found = list.find((l) => l.id === catId) ?? list[0];
  else if (mode === 'song') found = list.find((l) => l.catId === catId) ?? list[0];
  else found = list.find((l) => l.catId === catId) ?? list[0];
  if (!found) return null;
  /* 기본 카테고리에 내가 넣은 다이얼로그가 있으면 '다른 대화'로 이어 붙인다 (v3.3.0) */
  if (!found.custom) {
    const extra = customVariantsFor(mode, found.catId);
    if (extra.length) return { ...found, variants: [...(found.variants || []), ...extra] };
  }
  return found;
}

export function opicLessonId(typeId: string, sitId: string): string {
  return 'opic-' + typeId + '-' + sitId;
}

/** 대화에서 '나' 쪽 역할 — 이름이 '나' 이거나 '(나)' 가 붙은 쪽 (내 말풍선은 오른쪽) */
export function meSide(roles: { a: string; b: string }): 'A' | 'B' {
  const isMe = (name: string) => name === '나' || name.indexOf('(나)') >= 0;
  if (isMe(roles.a)) return 'A';
  if (isMe(roles.b)) return 'B';
  return 'A';
}

/** 레슨의 모든 대화 세트 — 0번은 레슨 자체, 그 뒤에 variants 가 이어진다 */
export function lessonSets(lesson: TutorialLesson): TutorialVariant[] {
  const base: TutorialVariant = {
    id: lesson.id,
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
  return [base, ...(lesson.variants || [])];
}

/** 이 대화 세트에서 오른쪽(내 말풍선)이 어느 역할인지 — 세트가 정해 두었으면 그 값을 쓴다 */
export function mySideOf(set: TutorialVariant): 'A' | 'B' {
  return set.mySide || meSide(set.roles);
}
