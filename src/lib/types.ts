/** 실전 모드 트랙 — 일상·여행용과 OPIc 시험 대비용 */
export type CourseTrack = 'daily' | 'opic';

/** 화면 — 리치봉봉처럼 사이드 서랍에서 고르는 화면들 (실전 기록·튜토리얼 답변은 내 기록 안에서 본다) */
export type AppView = 'dashboard' | 'course' | 'words' | 'patterns' | 'exam' | 'review' | 'stats' | 'settings';

/** 튜토리얼 5단계 실전에서 제출한 답변 한 건 — 피클에게 검토를 맡길 때 함께 읽힌다. */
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
