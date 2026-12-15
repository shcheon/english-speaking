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
import { customSongCategories, customSongLessons } from '../lib/customSongs';

export type TutorialModeId = 'tour' | 'feel' | 'opic' | 'song';

export interface TutorialMode {
  id: TutorialModeId;
  label: string;
  icon: string;
  sub: string;
  /** 세 모드 모두 5단계(모드 → 카테고리 → 개념 → 연습 → 실전)로 같다 */
  skipCategory: boolean;
}

export interface TutorialCategory {
  id: string;
  label: string;
  icon: string;
  sub: string;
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
}

/** 같은 레슨의 다른 대화 세트 — 대화·중요 표현·연습·실전 질문을 한 묶음으로 바꾼다 */
export interface TutorialVariant {
  title: string;
  /** 어떤 장면인지 한 줄 */
  scene: string;
  art: SceneArtId;
  roles: { a: string; b: string };
  dialog: TutorialLine[];
  notes: TutorialNote[];
  quiz: TutorialQuiz[];
  real: TutorialQuestion;
}

export const TUTORIAL_MODES: TutorialMode[] = [
  {
    id: 'tour',
    label: '관광여행',
    icon: '✈️',
    sub: '공항·호텔·식당·길 찾기까지 여행에서 만나는 상황 대화',
    skipCategory: false,
  },
  {
    id: 'feel',
    label: '느낌·경험 말하기',
    icon: '💭',
    sub: '좋았던 일·아쉬웠던 일을 감정과 이유까지 붙여 말하기',
    skipCategory: false,
  },
  {
    id: 'opic',
    label: 'OPIC 시험',
    icon: '🎯',
    sub: 'IH 빈출 질문 유형 × 상황으로 답변 구조 잡기',
    skipCategory: false,
  },
  {
    id: 'song',
    label: '노래',
    icon: '🎵',
    sub: '명곡 가사를 한 줄씩 따라 부르며 표현 익히기',
    skipCategory: false,
  },
];

/**
 * 아직 콘텐츠가 없는 학습 방식 — 메뉴만 먼저 열어 둔다.
 * 고르면 다음 단계로 넘어가지 않고 준비 중 안내만 보여 준다.
 */
export interface TutorialSoonMode {
  id: string;
  label: string;
  icon: string;
  sub: string;
}

/** 모드 선택 목록에 이어 붙는 ‘다른 재미’ 3개 — 콘텐츠 준비 중 (노래는 v2.10.0 부터 정식 모드) */
export const TUTORIAL_SOON_MODES: TutorialSoonMode[] = [
  { id: 'movie', label: '영화', icon: '🎬', sub: '영화 장면의 대사를 따라 말하며 익히기' },
  { id: 'animation', label: '애니메이션', icon: '🎨', sub: '짧은 애니메이션 장면으로 듣고 말하기' },
  { id: 'story', label: '동화', icon: '📖', sub: '동화를 따라 읽으며 문장과 어휘 익히기' },
];

/** 준비 중 메뉴를 눌렀을 때 보여 주는 안내 */
export const TUTORIAL_SOON_NOTE = '콘텐츠를 준비 중이에요. 곧 추가될 예정입니다.';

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
 * 노래는 DB 에서 받은 원곡(등록된 계정만)과 내가 추가한 곡(+ 내 노래, v3.1.0)을 함께 보여 준다.
 * 원곡 콘텐츠를 못 받은 상태(로그인 전)면 원곡 카드는 넣지 않고 내 노래만 남긴다.
 */
export function categoriesForMode(mode: TutorialModeId | null): TutorialCategory[] {
  if (mode === 'tour') return TOUR_CATEGORIES;
  if (mode === 'opic') return OPIC_TYPE_CATEGORIES;
  if (mode === 'feel') return FEEL_CATEGORIES;
  if (mode === 'song') return [...(lessonsOf('song').length ? SONG_CATEGORIES : []), ...customSongCategories()];
  return [];
}

/** 한 모드의 모든 레슨 — contentStore 가 채운 보관함 + 내가 추가한 노래(노래 모드) */
export function lessonsForMode(mode: TutorialModeId): TutorialLesson[] {
  const own = lessonsOf(mode);
  if (mode !== 'song') return own;
  return [...own, ...customSongLessons()];
}

/** 모드·카테고리로 고른 레슨 — 없으면 그 모드의 첫 레슨 */
export function findLesson(mode: TutorialModeId | null, catId: string, opicSitId: string): TutorialLesson | null {
  if (!mode) return null;
  const list = lessonsForMode(mode);
  if (!list.length) return null;
  if (mode === 'opic') {
    return list.find((l) => l.catId === catId && l.id === opicLessonId(catId, opicSitId)) ?? list[0];
  }
  if (mode === 'feel') return list.find((l) => l.id === catId) ?? list[0];
  if (mode === 'song') return list.find((l) => l.catId === catId) ?? list[0];
  return list.find((l) => l.catId === catId) ?? list[0];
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
    title: lesson.title,
    scene: lesson.scene,
    art: lesson.art,
    roles: lesson.roles,
    dialog: lesson.dialog,
    notes: lesson.notes,
    quiz: lesson.quiz,
    real: lesson.real,
  };
  return [base, ...(lesson.variants || [])];
}
