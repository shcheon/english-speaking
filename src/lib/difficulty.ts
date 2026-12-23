/**
 * 튜토리얼 학습 난이도 — 초급 · 중급 · 고급 (v3.6.0)
 *
 * DB 스키마를 바꾸지 않고 프런트에서 모든 레슨(기본 콘텐츠 + 내 노래·다이얼로그)을
 * 빠짐없이 세 단계로 나눈다. 모드 안 레슨 순서(주제·표현 복잡도 순)를 3등분해
 * 앞쪽을 초급, 가운데를 중급, 뒤쪽을 고급으로 본다. 내가 추가한 항목은 초급이다.
 */

import { TUTORIAL_MODES, lessonsForMode, type TutorialLesson, type TutorialModeId } from '../data/tutorial';
import { displayModeOf } from './types';
import { tutDoneIds } from './storage';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type DifficultyFilter = Difficulty | 'all';

export const DIFFICULTIES: { id: Difficulty; label: string }[] = [
  { id: 'beginner', label: '초급' },
  { id: 'intermediate', label: '중급' },
  { id: 'advanced', label: '고급' },
];

export const DIFFICULTY_LABEL: Record<DifficultyFilter, string> = {
  all: '전체',
  beginner: '초급',
  intermediate: '중급',
  advanced: '고급',
};

/** 이 레슨의 난이도 — 모든 레슨에 빠짐없이 하나가 떨어진다 */
export function difficultyOf(lesson: TutorialLesson): Difficulty {
  if (lesson.custom) return 'beginner';
  /* v3.6.1 — 생활영어(life) 안에서는 관광(tour) + 느낌·경험(feel) 합산 목록을 3등분한다 */
  const list = lessonsForMode(displayModeOf(lesson.mode)).filter((item) => !item.custom);
  const idx = list.findIndex((item) => item.id === lesson.id);
  if (idx < 0) return 'beginner';
  if (list.length <= 2) return idx === 0 ? 'beginner' : 'intermediate';
  const ratio = idx / list.length;
  if (ratio < 1 / 3) return 'beginner';
  if (ratio < 2 / 3) return 'intermediate';
  return 'advanced';
}

export function matchesLevel(lesson: TutorialLesson, level: DifficultyFilter): boolean {
  return level === 'all' || difficultyOf(lesson) === level;
}

export interface DifficultyStat {
  done: number;
  total: number;
  pct: number;
}

export type DifficultyStats = Record<DifficultyFilter, DifficultyStat>;

/** 난이도별 완료·전체·진행률 — mode 를 주면 그 모드만, 없으면 모든 모드 합계 */
export function difficultyStats(mode?: TutorialModeId | null): DifficultyStats {
  const done = new Set(tutDoneIds());
  const stats: DifficultyStats = {
    all: { done: 0, total: 0, pct: 0 },
    beginner: { done: 0, total: 0, pct: 0 },
    intermediate: { done: 0, total: 0, pct: 0 },
    advanced: { done: 0, total: 0, pct: 0 },
  };
  const modes = mode ? [mode] : TUTORIAL_MODES.map((m) => m.id);
  modes.forEach((id) => {
    lessonsForMode(id).forEach((lesson) => {
      const level = difficultyOf(lesson);
      const isDone = done.has(lesson.id);
      stats.all.total += 1;
      stats[level].total += 1;
      if (isDone) {
        stats.all.done += 1;
        stats[level].done += 1;
      }
    });
  });
  (Object.keys(stats) as DifficultyFilter[]).forEach((key) => {
    stats[key].pct = stats[key].total ? Math.round((stats[key].done / stats[key].total) * 100) : 0;
  });
  return stats;
}

/* ==================== v3.6.1 — 고른 난이도 기억하기 · 등급 안에서 무작위 다이얼로그 ==================== */

/** 고른 난이도(전체 · 초급 · 중급 · 고급)를 기기에 남기는 키 — 화면을 옮겨도 '지금 고른 등급'을 유지한다 */
const LEVEL_KEY = 'eng_tut_level';

export function loadDifficultyFilter(): DifficultyFilter {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(LEVEL_KEY) : null;
    if (raw === 'beginner' || raw === 'intermediate' || raw === 'advanced') return raw;
  } catch {
    /* 저장소를 못 읽어도 전체로 */
  }
  return 'all';
}

export function saveDifficultyFilter(level: DifficultyFilter): void {
  try {
    localStorage.setItem(LEVEL_KEY, level);
  } catch {
    /* ignore */
  }
}

/**
 * 지금 고른 난이도(초급 · 중급 · 고급 · 전체) 안에서만 레슨(다이얼로그) 하나를 무작위로 고른다.
 * excludeIds 에 지금 보고 있는 레슨을 넣으면 그 레슨을 빼고 고르고,
 * 후보가 그것뿐이면(또는 빈 목록이면) 있는 것 중에서 그대로 돌려준다.
 */
export function pickRandomLesson(
  mode: TutorialModeId,
  level: DifficultyFilter,
  excludeIds?: string | string[],
): TutorialLesson | null {
  const all = lessonsForMode(mode).filter((lesson) => matchesLevel(lesson, level));
  if (!all.length) return null;
  const ex = Array.isArray(excludeIds) ? excludeIds : excludeIds ? [excludeIds] : [];
  const others = all.filter((lesson) => ex.indexOf(lesson.id) < 0);
  const pool = others.length ? others : all;
  return pool[Math.min(pool.length - 1, Math.floor(Math.random() * pool.length))];
}
