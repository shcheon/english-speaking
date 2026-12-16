import { TUTORIAL_MODES, lessonsForMode } from '../data/tutorial';
import { tutDoneIds } from './storage';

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
