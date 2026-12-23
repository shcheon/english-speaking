import { TUTORIAL_MODES, lessonsForMode, type TutorialLesson, type TutorialModeId } from '../data/tutorial';
import { tutDoneIds } from './storage';
import { difficultyOf, type DifficultyFilter } from './difficulty';

/*
 * 튜토리얼 학습 진행율 (v3.5.2)
 *
 * 기록 화면이 보여 주는 하나의 숫자 — 튜토리얼 학습에서 실전 답변까지 낸 레슨이
 * 전체 레슨 중 몇 개인지. 완료는 lib/storage 의 eng_tut_done_<lesson.id> 로 남고,
 * 레슨 하나를 다시 제출해도 한 번만 센다.
 */

export interface TutModeProgress {
  id: string;
  label: string;
  icon: string;
  done: number;
  total: number;
  pct: number;
}

export interface TutorialProgress {
  done: number;
  total: number;
  pct: number;
  /** 콘텐츠가 있는 모드만 — 모드별 완료/전체 */
  modes: TutModeProgress[];
}

/** 지금 앱에 있는 튜토리얼 레슨 기준 진행율 — 모드별로 나눠서 함께 돌려준다 */
export function tutorialProgress(): TutorialProgress {
  const doneSet = new Set(tutDoneIds());
  const modes: TutModeProgress[] = [];
  TUTORIAL_MODES.forEach((mode) => {
    const lessons = lessonsForMode(mode.id);
    if (!lessons.length) return;
    const done = lessons.filter((lesson) => doneSet.has(lesson.id)).length;
    modes.push({
      id: mode.id,
      label: mode.label,
      icon: mode.icon,
      done,
      total: lessons.length,
      pct: Math.round((done / lessons.length) * 100),
    });
  });
  const done = modes.reduce((sum, mode) => sum + mode.done, 0);
  const total = modes.reduce((sum, mode) => sum + mode.total, 0);
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0, modes };
}


/* ---------- v3.6.0 — 스픽(Speak) 스타일 '다음 수업 바로가기' ---------- */

export interface NextLessonInfo {
  mode: TutorialModeId;
  modeLabel: string;
  lesson: TutorialLesson;
  /** OPIC 은 레슨 id 에서 뽑은 상황 id, 다른 모드는 'home' */
  sitId: string;
}

/** 레슨을 열 때 findLesson 에 넘길 상황 id — OPIC 은 id 가 opic-<유형>-<상황> 이다 */
export function sitIdOfLesson(lesson: TutorialLesson): string {
  if (lesson.mode === 'opic') {
    const head = 'opic-' + lesson.catId + '-';
    if (lesson.id.indexOf(head) === 0) return lesson.id.slice(head.length);
  }
  return 'home';
}

/**
 * 다음에 이어서 할 레슨 하나 — 아직 완료하지 않은 레슨 중 맨 앞.
 * preferMode 를 주면 그 모드를 먼저 보고, preferCatId 를 주면 그 카테고리 레슨을 먼저 본다.
 * 모두 완료했으면 첫 레슨을 돌려줘 '복습'으로 다시 시작할 수 있게 한다.
 */
export function nextLesson(
  preferMode?: TutorialModeId | null,
  preferCatId?: string | null,
  level: DifficultyFilter = 'all',
): NextLessonInfo | null {
  const done = new Set(tutDoneIds());
  const modeIds: TutorialModeId[] = [];
  if (preferMode) modeIds.push(preferMode);
  TUTORIAL_MODES.forEach((m) => {
    if (modeIds.indexOf(m.id) < 0) modeIds.push(m.id);
  });
  const pick = (mode: TutorialModeId, lesson: TutorialLesson): NextLessonInfo => {
    const meta = TUTORIAL_MODES.find((m) => m.id === mode);
    return { mode, modeLabel: meta ? meta.label : mode, lesson, sitId: sitIdOfLesson(lesson) };
  };
  const inLevel = (lesson: TutorialLesson) => level === 'all' || difficultyOf(lesson) === level;

  /* ① 고른 카테고리 안에 아직 안 한 레슨이 있으면 그것부터 */
  if (preferMode && preferCatId) {
    const left = lessonsForMode(preferMode).find((l) => l.catId === preferCatId && inLevel(l) && !done.has(l.id));
    if (left) return pick(preferMode, left);
  }
  /* ② 모드 순서대로 아직 안 한 첫 레슨 */
  for (const id of modeIds) {
    const left = lessonsForMode(id).find((l) => inLevel(l) && !done.has(l.id));
    if (left) return pick(id, left);
  }
  /* ③ 전부 완료 — 그 난이도의 첫 레슨부터 다시 */
  for (const id of modeIds) {
    const first = lessonsForMode(id).find(inLevel);
    if (first) return pick(id, first);
  }
  return null;
}
