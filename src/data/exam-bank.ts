/**
 * 실전 질문 은행 (v3.3.0) — 실전 모드와 튜토리얼 5단계 실전이 함께 쓴다.
 *
 * · 지금 고른 카테고리의 질문만 뽑는다 — 다른 상황의 질문이 섞이지 않는다.
 * · 관광여행 10상황 × 50문항 · 느낌·경험 3흐름 × 50문항은 앱 번들에 들어 있다
 *   (DB 시드를 아직 실행하지 않아도 실전 화면이 비지 않게).
 * · OPIc은 질문 유형(6)마다 6상황 × 10세트의 실전 질문을 모아 60문항 이상을 쓴다
 *   — 레슨 콘텐츠(DB)에 이미 손으로 쓴 질문이 있으므로 그대로 모은다.
 * · 내가 추가한 카테고리는 은행이 없다 — 그 다이얼로그의 세트 질문을 그대로 쓴다.
 */
import { lessonSets, lessonsForMode, opicLessonId, OPIC_SITUATIONS_NEW, type TutorialModeId } from './tutorial';
import { FEEL_EXAM } from './exam-feel';
import { OPIC_EXTRA } from './exam-opic';
import { TOUR_EXAM_PART1 } from './exam-tour1';
import { TOUR_EXAM_PART2 } from './exam-tour2';
import { TOUR_EXAM_PART3 } from './exam-tour3';
import type { ExamQ } from './exam-types';
import { loadOpicSurvey, surveyQuestionScore } from '../lib/opicSurvey';

export type { ExamQ };

/** 관광여행 10상황 — 카테고리 id 별 50문항 */
export const TOUR_EXAM: Record<string, ExamQ[]> = {
  ...TOUR_EXAM_PART1,
  ...TOUR_EXAM_PART2,
  ...TOUR_EXAM_PART3,
};

/** 느낌·경험 3흐름 — 카테고리 id 별 50문항 */
export { FEEL_EXAM };

/** 카테고리 하나에 보장하는 질문 수 (화면·검사에서 안내로 쓴다) */
export const EXAM_PER_CATEGORY = 50;

/** OPIc 유형 하나의 질문 — 6상황 레슨의 실전 질문을 모두 모은다 (60문항 이상) */
function opicBank(typeId: string): ExamQ[] {
  const list: ExamQ[] = [];
  OPIC_SITUATIONS_NEW.forEach((sit) => {
    const lesson = lessonsForMode('opic').find((l) => l.id === opicLessonId(typeId, sit.id));
    if (!lesson) return;
    lessonSets(lesson).forEach((set) => {
      const q = set.real && set.real.qEn ? set.real.qEn.trim() : '';
      if (!q) return;
      if (list.some((item) => item.q === q)) return;
      list.push({ q, k: set.real.qKo || '', sit: sit.id });
    });
  });
  /* 레슨 질문이 유형마다 25개뿐이라, 보강 질문을 붙여 50개를 넘긴다 (v3.3.0) */
  (OPIC_EXTRA[typeId] || []).forEach((item) => {
    if (list.some((row) => row.q === item.q)) return;
    list.push(item);
  });
  return list;
}

/** 지금 고른 모드·카테고리의 실전 질문 — 없으면 빈 목록 (내가 추가한 카테고리) */
export function examQuestionsFor(mode: TutorialModeId, catId: string): ExamQ[] {
  if (mode === 'tour') return TOUR_EXAM[catId] || [];
  if (mode === 'feel') return FEEL_EXAM[catId] || [];
  /* v3.6.1 — 생활영어(life) 카테고리는 관광(tour) · 느낌·경험(feel) 은행을 합쳐 센다 */
  if (mode === 'life') return TOUR_EXAM[catId] || FEEL_EXAM[catId] || [];
  if (mode === 'opic') {
    const bank = opicBank(catId);
    /* 배경 설문 답이 있으면 그 유형에 맞는 질문만 남긴다 (v3.6.10).
       맞는 질문이 너무 적으면 맞는 것부터 앞에 두고 나머지를 뒤에 붙인다. */
    const survey = loadOpicSurvey();
    if (!survey) return bank;
    const scored = bank
      .map((item) => ({ item, score: surveyQuestionScore(item, survey) }))
      .sort((a, b) => b.score - a.score);
    const matched = scored.filter((row) => row.score > 0).map((row) => row.item);
    return matched.length >= 8 ? matched : scored.map((row) => row.item);
  }
  return [];
}

/** 카테고리에 질문이 몇 개 있는지 — 화면의 작은 안내에 쓴다 */
export function examCountFor(mode: TutorialModeId, catId: string): number {
  return examQuestionsFor(mode, catId).length;
}

/**
 * 지금 질문을 뺀 다른 질문 하나 — '질문 바꾸기'.
 * 같은 카테고리 안에서만 고르고, 가능하면 방금 본 질문은 피한다.
 */
export function pickExamQuestion(list: ExamQ[], avoid?: string, seed?: number): ExamQ | null {
  if (!list.length) return null;
  const others = avoid ? list.filter((item) => item.q !== avoid) : list.slice();
  const pool = others.length ? others : list;
  const n = typeof seed === 'number' && Number.isFinite(seed) ? Math.abs(Math.floor(seed)) : Math.floor(Math.random() * 1e9);
  return pool[n % pool.length];
}
