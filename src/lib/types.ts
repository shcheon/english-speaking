/** 실전 모드 트랙 — 일상·여행용과 OPIc 시험 대비용 */
export type CourseTrack = 'daily' | 'opic';

/**
 * 내가 직접 추가한 다이얼로그를 넣은 모드 (v3.2.0).
 * tour · feel · opic · song 은 기본 콘텐츠가 있는 모드, movie · anime · fairytale 은
 * 기본 콘텐츠 없이 내가 넣은 다이얼로그로만 채우는 모드다.
 * (lib/storage 의 CustomSong.mode · es_shared_songs.mode 와 같은 값)
 */
export type CustomItemMode = 'tour' | 'feel' | 'opic' | 'song' | 'movie' | 'anime' | 'fairytale';

/**
 * 튜토리얼 화면의 모드 (v3.6.1) — 생활영어 'life' 는 저장 모드 tour(관광여행) + feel(느낌·경험 말하기)을
 * 합쳐 보여 주는 화면 전용 모드다. DB · localStorage · es_shared_songs 에는 쓰지 않는다.
 */
export type TutorialModeId = CustomItemMode | 'life';

/** 화면 모드 하나가 읽는 저장 모드들 — 생활영어는 관광(tour) + 느낌·경험(feel) 둘 다 */
export function customModesFor(mode: TutorialModeId): CustomItemMode[] {
  return mode === 'life' ? ['tour', 'feel'] : [mode];
}

/** 레슨의 저장 모드 → 화면 모드. 관광 · 느낌·경험은 생활영어 하나로 묶는다 */
export function displayModeOf(mode: TutorialModeId): TutorialModeId {
  return mode === 'tour' || mode === 'feel' ? 'life' : mode;
}

/** 기본 콘텐츠 없이 내 다이얼로그로만 채우는 모드 */
export const USER_ONLY_MODES: CustomItemMode[] = ['movie', 'anime', 'fairytale'];

/** 어떤 값이든 안전하게 CustomItemMode 로 — 모르는 값(v3.1.0 의 곡)은 'song' */
export function asCustomItemMode(value: unknown): CustomItemMode {
  const text = typeof value === 'string' ? value.trim() : '';
  if (text === 'movie' || text === 'anime' || text === 'fairytale' || text === 'tour' || text === 'feel' || text === 'opic' || text === 'song') {
    return text;
  }
  /* v3.1.0 까지의 내 노래는 mode 칸이 없다 — 노래로 본다 */
  return 'song';
}

/** 화면 — 리치봉봉처럼 사이드 서랍에서 고르는 화면들 (실전 기록·튜토리얼 답변은 내 기록 안에서 본다) */
export type AppView = 'dashboard' | 'course' | 'words' | 'patterns' | 'exam' | 'review' | 'stats' | 'settings';

/** 튜토리얼 5단계 실전에서 제출한 답변 한 건 — AI 검토를 받으면 그 결과도 함께 남는다. */
export interface TutorialRecord {
  id: string;
  /** tutorial = 관광여행 / feel = 느낌·경험 / opic = OPIC 시험 */
  mode: string;
  modeLabel: string;
  catLabel: string;
  lessonTitle: string;
  qEn: string;
  qKo: string;
  answer: string;
  at: number;
  /** ✨ AI에게 검토 받기를 눌러 받은 결과 (받지 않았으면 없음) — v3.4.0 */
  aiReview?: AiReview | null;
}

/** 질문 유형 — 실전 요청 · 과거 경험 · 미래·계획 · 느낌·감정 · 현재·묘사 */
export type QuestionType = 'req' | 'past' | 'future' | 'feel' | 'now';

/** 원본 300문장의 한 항목 */
export interface Sentence {
  id: string;
  qEn: string;
  qKo: string;
  en: string;
  ko: string;
  vocab: string;
  tip: string;
  type: QuestionType;
  pattern?: string;
}

export interface SituationCategory {
  id: string;
  label: string;
  items: Sentence[];
}

/** 화면에서 다루는 문제 — 원본 300문장과 생성 문제를 같은 모양으로 쓴다. */
export interface LessonItem extends Sentence {
  catId: string;
  catLabel: string;
  gen?: boolean;
}

/** 원본 300문장에 상황 정보를 붙인 것 */
export interface CuratedItem extends LessonItem {
  gen?: false;
}

export interface GrammarIssue {
  level: 'error' | 'warn' | 'ok' | 'tip';
  badge: string;
  title: string;
  detail: string;
}

export interface GrammarResult {
  issues: GrammarIssue[];
  corrected: string;
  errorCount: number;
  warnCount: number;
}

export interface ReviewResult {
  wordCount: number;
  items: GrammarIssue[];
}

/** '즉시 문법·문장 검토'를 한 번 돌린 결과 묶음 */
export interface CheckResult {
  grammar: GrammarResult;
  review: ReviewResult;
}

/**
 * ✨ AI에게 검토 받기 — 제미나이가 쓴 검토 한 벌 (v3.4.0).
 * 규칙 기반 ExamFeedback 과 달리 화면에는 이 값만 3단으로 보여 준다.
 */
export interface AiReview {
  good: string[];
  /** 못한 점 — 규칙 기반의 '아쉬운 점'과 같은 자리 */
  weak: string[];
  fix: string[];
  /** 자연스럽게 다듬은 영어 문장 하나 */
  corrected: string;
  /** 부른 모델 id (gemini-2.5-flash 등) */
  model: string;
  at: number;
}

/** 자주 틀리는 약점 태그 — 실전 피드백에서 걸린 유형을 누적 집계한다 */
export type WeakTagId = 'tense' | 'article' | 'spelling' | 'form' | 'length' | 'detail' | 'intent' | 'phrase';

/** 실전 모드 채점 결과 — ① 잘한 점 ② 아쉬운 점 ③ 보완점 */
export interface ExamFeedback {
  good: string[];
  weak: string[];
  fix: string[];
  wordCount: number;
  errorCount: number;
  warnCount: number;
  /** 고친 문장 — 그대로 쓸 수 있게 함께 둔다 */
  corrected: string;
  /** 이번 답에서 걸린 약점 유형 */
  tags?: WeakTagId[];
  at: number;
}

/** 실전 모드에서 제출한 답변 한 건 — 기록 화면이 이걸 다시 보여 준다. */
export interface ExamRecord {
  id: string;
  itemId: string;
  catId: string;
  catLabel: string;
  /** 어느 모드에서 낸 답인지 — 관광 · 느낌 · OPIc (v3.3.0) */
  mode?: string;
  modeLabel?: string;
  qEn: string;
  qKo: string;
  answer: string;
  at: number;
  /** 규칙 기반 요약 — 기록의 단어·오류 숫자와 약점 태그에만 쓴다 (화면에 3단으로 띄우지 않는다) */
  feedback: ExamFeedback;
  modelEn: string;
  modelKo: string;
  /** ✨ AI에게 검토 받기를 눌러 받은 결과 — 기록에서 다시 본다 (v3.4.0) */
  aiReview?: AiReview | null;
}
