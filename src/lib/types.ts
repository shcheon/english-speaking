/** 화면 — 리치봉봉처럼 사이드 서랍에서 고르는 화면들 */
export type AppView = 'course' | 'lesson' | 'exam' | 'examlog' | 'review' | 'stats';

/** 질문 유형 — 실전 요청 · 과거 경험 · 미래·계획 · 느낌·감정 · 현재·묘사 */
export type QuestionType = 'req' | 'past' | 'future' | 'feel' | 'now';

/** 생성기 슬롯에 들어가는 단어 (영어/한국어 쌍) */
export interface SlotWord {
  en: string;
  ko: string;
}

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

/** 생성기가 만든 문제 */
export interface GeneratedItem extends LessonItem {
  gen: true;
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
  qEn: string;
  qKo: string;
  answer: string;
  at: number;
  feedback: ExamFeedback;
  modelEn: string;
  modelKo: string;
}

/** 단어 블록 퍼즐의 한 조각 — 원래 문장에서의 위치(i)를 함께 들고 다닌다. */
export interface PuzzleWord {
  w: string;
  i: number;
}

/* ---------- 문제 생성기 데이터 ---------- */

export interface GenTemplate {
  id: string;
  type: QuestionType;
  pattern?: string;
  q: string;
  qKo: string;
  a: string;
  aKo: string;
  slots?: Record<string, string>;
  vocab: string[];
  tips: string[];
}

export interface GenCategory {
  pools: Record<string, SlotWord[]>;
  tails?: SlotWord[];
  templates: GenTemplate[];
}

export interface GenTypeInfo {
  label: string;
  short: string;
}

export interface GenData {
  types: Record<QuestionType, GenTypeInfo>;
  cats: Record<string, GenCategory>;
  otherTails?: Partial<Record<QuestionType, SlotWord[]>>;
}
