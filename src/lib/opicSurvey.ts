import { loadStoredOpicSurvey, saveStoredOpicSurvey } from './storage';
import { OPIC_SURVEY_QUESTIONS, type OpicSurveyOption } from './opicSurveyQuestions';

/**
 * OPIc 배경 설문 + 난이도 선택 (v3.6.10, 실제 시험 구성으로 v3.6.14)
 * Part 1 직업 · Part 2 학생/수강 · Part 3 거주 · Part 4 여가(2+)·취미(1+)·운동(1+)·휴가/출장(1+), Part 4 총 12개 이상.
 * 난이도는 자가 평가 1~6단계. 답은 기기에 저장하고, 로그인하면 서버에도 함께 저장한다 (v3.6.17).
 */

export { OPIC_DIFFICULTY_LEVELS, OPIC_SURVEY_QUESTIONS } from './opicSurveyQuestions';
export type { OpicSurveyOption, OpicSurveyQuestion } from './opicSurveyQuestions';

/** 설문 답 — 질문 id → 고른 선택지 id 목록. difficulty 에는 ['1'~'6'] */
export type OpicSurveyAnswers = Record<string, string[]>;

/* 저장 자체는 storage.ts 가 맡는다 — 기기 저장 + 로그인 시 서버 동기화 신호 (v3.6.17) */
export function loadOpicSurvey(): OpicSurveyAnswers | null {
  return loadStoredOpicSurvey();
}

export function saveOpicSurvey(answers: OpicSurveyAnswers): void {
  saveStoredOpicSurvey(answers);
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

const SURVEY_GROUP_LABELS: Record<string, string> = {
  work: '직업',
  student: '학생',
  course: '수강',
  living: '거주',
  leisure: '여가',
  hobby: '취미·관심사',
  sports: '운동',
  vacation: '휴가·출장',
};

/** 설문 답을 항목별로 묶은 목록 — 카테고리 화면에서 정렬해 보여 준다 (v3.6.36) */
export function surveyGroups(answers: OpicSurveyAnswers | null): { label: string; values: string[] }[] {
  if (!answers) return [];
  const groups: { label: string; values: string[] }[] = [];
  const level = (answers.difficulty || [])[0];
  if (level) groups.push({ label: '난이도', values: [`${level}단계`] });
  OPIC_SURVEY_QUESTIONS.forEach((q) => {
    const values = (answers[q.id] || [])
      .map((id) => q.options.find((o) => o.id === id)?.label)
      .filter((v): v is string => Boolean(v));
    if (values.length) groups.push({ label: SURVEY_GROUP_LABELS[q.id] || q.title, values });
  });
  return groups;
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
