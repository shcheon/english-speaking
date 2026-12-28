/**
 * OPIc 배경 설문 (v3.6.10) — 실제 시험 전 설문처럼 직업·거주·여가·취미·운동·여행을 고르면
 * 그 답에 맞는 상황(주거·카페·여가·여행·테크·건강)과 질문이 우선 나온다.
 * 답은 이 기기에만 저장한다.
 */

export interface OpicSurveyOption {
  id: string;
  label: string;
  /** 이 답과 맞는 OPIC 상황 id */
  sits: string[];
  /** 질문 문장에서 찾을 영어 낱말 */
  keywords: string[];
}

export interface OpicSurveyQuestion {
  id: string;
  title: string;
  multi: boolean;
  options: OpicSurveyOption[];
}

export const OPIC_SURVEY_QUESTIONS: OpicSurveyQuestion[] = [
  {
    id: 'status',
    title: '지금 어떤 상태인가요?',
    multi: false,
    options: [
      { id: 'worker', label: '직장인', sits: ['tech'], keywords: ['work', 'office', 'job', 'desk', 'colleague'] },
      { id: 'student', label: '학생', sits: ['tech'], keywords: ['school', 'class', 'study', 'student', 'campus'] },
      { id: 'both', label: '직장인 + 학생', sits: ['tech'], keywords: ['work', 'school', 'study', 'office'] },
      { id: 'seeking', label: '구직 중 · 휴식 중', sits: ['leisure'], keywords: ['free time', 'weekend', 'day'] },
    ],
  },
  {
    id: 'living',
    title: '누구와 살고 있나요?',
    multi: false,
    options: [
      { id: 'alone', label: '혼자', sits: ['home'], keywords: ['apartment', 'room', 'home', 'live alone'] },
      { id: 'family', label: '가족과 함께', sits: ['home'], keywords: ['family', 'house', 'home', 'neighborhood'] },
      { id: 'roommate', label: '룸메이트와 함께', sits: ['home'], keywords: ['roommate', 'apartment', 'room'] },
      { id: 'dorm', label: '기숙사', sits: ['home'], keywords: ['dorm', 'room', 'campus'] },
    ],
  },
  {
    id: 'leisure',
    title: '여가 시간에 주로 뭘 하나요? (여러 개 선택)',
    multi: true,
    options: [
      { id: 'movie', label: '영화 보기', sits: ['leisure'], keywords: ['movie', 'film', 'theater'] },
      { id: 'cafe', label: '카페 가기', sits: ['cafe'], keywords: ['cafe', 'coffee'] },
      { id: 'restaurant', label: '맛집 가기', sits: ['cafe'], keywords: ['restaurant', 'food', 'eat'] },
      { id: 'shopping', label: '쇼핑', sits: ['leisure'], keywords: ['shop', 'shopping', 'market', 'store'] },
      { id: 'game', label: '게임', sits: ['tech', 'leisure'], keywords: ['game', 'phone', 'computer'] },
      { id: 'reading', label: '독서', sits: ['leisure'], keywords: ['book', 'read'] },
      { id: 'music', label: '음악 듣기', sits: ['leisure', 'tech'], keywords: ['music', 'song', 'listen'] },
      { id: 'homebody', label: '집에서 쉬기', sits: ['home', 'leisure'], keywords: ['home', 'relax', 'weekend'] },
    ],
  },
  {
    id: 'hobby',
    title: '취미·관심사가 있나요? (여러 개 선택)',
    multi: true,
    options: [
      { id: 'photo', label: '사진 찍기', sits: ['tech', 'travel'], keywords: ['photo', 'camera', 'picture'] },
      { id: 'cooking', label: '요리', sits: ['cafe', 'home'], keywords: ['cook', 'kitchen', 'food'] },
      { id: 'instrument', label: '악기 연주', sits: ['leisure'], keywords: ['instrument', 'music', 'play'] },
      { id: 'pet', label: '반려동물', sits: ['home', 'leisure'], keywords: ['pet', 'dog', 'cat'] },
      { id: 'camping', label: '캠핑·낚시', sits: ['travel', 'leisure'], keywords: ['camp', 'fishing', 'outdoor', 'beach', 'river'] },
      { id: 'none', label: '특별한 취미 없음', sits: ['leisure'], keywords: ['free time', 'weekend'] },
    ],
  },
  {
    id: 'sports',
    title: '어떤 운동을 하나요? (여러 개 선택)',
    multi: true,
    options: [
      { id: 'gym', label: '헬스', sits: ['health'], keywords: ['gym', 'exercise', 'workout'] },
      { id: 'running', label: '러닝·걷기', sits: ['health'], keywords: ['run', 'running', 'walk', 'park'] },
      { id: 'yoga', label: '요가·필라테스', sits: ['health'], keywords: ['yoga', 'stretch'] },
      { id: 'swim', label: '수영', sits: ['health'], keywords: ['swim', 'pool'] },
      { id: 'ball', label: '축구·농구 등 구기', sits: ['health', 'leisure'], keywords: ['soccer', 'basketball', 'sport', 'team'] },
      { id: 'bike', label: '자전거', sits: ['health', 'travel'], keywords: ['bike', 'bicycle', 'ride'] },
      { id: 'none', label: '운동 안 함', sits: [], keywords: ['health', 'tired'] },
    ],
  },
  {
    id: 'travel',
    title: '여행은 얼마나 가나요? (여러 개 선택)',
    multi: true,
    options: [
      { id: 'domestic', label: '국내여행 자주', sits: ['travel'], keywords: ['trip', 'travel', 'city', 'beach'] },
      { id: 'overseas', label: '해외여행 경험 있음', sits: ['travel'], keywords: ['trip', 'travel', 'country', 'flight', 'airport'] },
      { id: 'business', label: '출장 경험 있음', sits: ['travel', 'tech'], keywords: ['business trip', 'work', 'hotel'] },
      { id: 'rare', label: '여행 거의 안 감', sits: ['home'], keywords: ['home', 'neighborhood', 'weekend'] },
    ],
  },
];

/** 설문 답 — 질문 id → 고른 선택지 id 목록 */
export type OpicSurveyAnswers = Record<string, string[]>;

const KEY = 'es_opic_survey';

export function loadOpicSurvey(): OpicSurveyAnswers | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OpicSurveyAnswers;
    return parsed && typeof parsed === 'object' && Object.keys(parsed).length ? parsed : null;
  } catch {
    return null;
  }
}

export function saveOpicSurvey(answers: OpicSurveyAnswers): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(answers));
  } catch {
    /* 저장 실패해도 화면 흐름은 막지 않는다 */
  }
}

function pickedOptions(answers: OpicSurveyAnswers): OpicSurveyOption[] {
  const out: OpicSurveyOption[] = [];
  OPIC_SURVEY_QUESTIONS.forEach((q) => {
    (answers[q.id] || []).forEach((id) => {
      const opt = q.options.find((o) => o.id === id);
      if (opt) out.push(opt);
    });
  });
  return out;
}

/** 설문 답에 맞는 상황 id — 많이 겹치는 순 */
export function surveySituations(answers: OpicSurveyAnswers | null): string[] {
  if (!answers) return [];
  const score = new Map<string, number>();
  pickedOptions(answers).forEach((opt) => opt.sits.forEach((sit) => score.set(sit, (score.get(sit) || 0) + 1)));
  return [...score.entries()].sort((a, b) => b[1] - a[1]).map(([sit]) => sit);
}

/** 설문 답 요약 한 줄 — 고른 선택지 이름들 */
export function surveySummary(answers: OpicSurveyAnswers | null): string {
  if (!answers) return '';
  return pickedOptions(answers)
    .map((opt) => opt.label)
    .join(' · ');
}

/** 질문이 설문 답과 얼마나 맞는지 — 상황 일치 + 낱말 일치 */
export function surveyQuestionScore(
  question: { q: string; sit?: string },
  answers: OpicSurveyAnswers | null,
): number {
  if (!answers) return 0;
  const sits = surveySituations(answers);
  let score = question.sit && sits.indexOf(question.sit) >= 0 ? 3 : 0;
  const text = question.q.toLowerCase();
  pickedOptions(answers).forEach((opt) =>
    opt.keywords.forEach((word) => {
      if (text.indexOf(word) >= 0) score += 1;
    }),
  );
  return score;
}
