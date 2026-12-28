/**
 * 대시보드 첫 화면이 읽는 숫자 묶음.
 *
 * 화면(DashboardTab)은 이 함수 하나만 불러 한 번에 그린다.
 *  · 오늘의 현황 — 오늘 맞힌 단어·문장 패턴 문제 + 오늘 남긴 튜토리얼 답변·실전 기록
 *  · 장기기억 복습 알림 — 이미 맞혔지만 오늘 다시 보지 않은 문제(마지막 학습일이 오래된 순서 그대로)
 *  · 전체 진도 — 단어(72) · 문장 패턴(45) 중 맞힌 개수
 * 모두 localStorage 의 지금 저장 공간(로그인했으면 그 계정 칸)에서 센다.
 */

import { PATTERNS } from '../data/patterns';
import { WORDS } from '../data/words';
import { examQuestionsFor } from '../data/exam-bank';
import { categoriesForMode, lessonsForMode, TUTORIAL_MODES, type TutorialModeId } from '../data/tutorial';
import { customVariantsFor, getSharedSongs, mySongsOf, sharedOf } from './customSongs';
import { questionByQid } from './quiz';
import { dayLabel, getStreak, loadExamLog, loadTutorialLog, solvedQuiz, todayKey, tutDoneIds } from './storage';
import { tutorialProgress } from './tutorialProgress';
import { customModesFor } from './types';

/** 오늘 푼 문제·남긴 답변 수 */
export interface TodaySummary {
  /** 오늘 맞힌 단어 문제 수 */
  words: number;
  /** 오늘 맞힌 문장 패턴 문제 수 */
  patterns: number;
  /** 오늘 남긴 튜토리얼 5단계 실전 답변 */
  tutorial: number;
  /** 오늘 제출한 실전 모드 기록 */
  exam: number;
  /** 위 넷의 합 — 화면에 큰 숫자로 보인다 */
  total: number;
}

/** 복습 대기 — 이미 맞혔지만 오늘 다시 보지 않은 문제 */
export interface DueSummary {
  words: number;
  patterns: number;
  total: number;
  /** 가장 오래된 문제를 마지막으로 본 지 며칠 지났는지 (0이면 오늘) */
  oldestDays: number;
}

/** 전체 진도 한 줄 — 맞힌 개수 / 전체 */
export interface MasterSummary {
  done: number;
  total: number;
}

export interface DashboardSummary {
  streak: number;
  today: TodaySummary;
  due: DueSummary;
  /** 단어 72 · 문장 패턴 45 */
  words: MasterSummary;
  patterns: MasterSummary;
  /** 튜토리얼 레슨 완료 — 앱 전체 진도는 레슨 기준 (v3.5.3, 옛 300문장 마스터 자리) */
  lessons: MasterSummary;
  /** 실전 모드에 제출한 답변 수 (기록 화면 실전 답변 개수와 같은 기준) */
  examAnswers: number;
}

/** ISO 시각 → YYYY-MM-DD (storage.dayLabel 과 같은 규칙) */
const dayOf = (iso: string): string => dayLabel(iso);

/** 맞힌 문제를 단어/패턴 하나로 묶어 센다 — 한 단어는 문제 2개라 그대로 세면 두 번 세진다 */
function masteredTerms(prefix: 'word' | 'pattern'): number {
  const seen: string[] = [];
  solvedQuiz(prefix).forEach(({ qid }) => {
    const q = questionByQid(qid);
    const term = q ? q.term : qid;
    if (seen.indexOf(term) < 0) seen.push(term);
  });
  return seen.length;
}

/** 마지막 학습일이 오래된 순서로 정렬했을 때의 맨 앞 (없으면 '') */
function oldestDay(prefix: 'word' | 'pattern'): string {
  const days = solvedQuiz(prefix)
    .map(({ mark }) => dayOf(mark.lastReviewedAt || mark.masteredAt))
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort();
  return days[0] || '';
}

/** 오늘 날짜와 그 날의 차이(일) — 시각을 빼지 않고 날짜끼리 계산한다 */
function daysBetween(from: string, to: string): number {
  if (!from || !to) return 0;
  const a = new Date(from + 'T00:00:00').getTime();
  const b = new Date(to + 'T00:00:00').getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  const diff = Math.round((b - a) / 86400000);
  return diff > 0 ? diff : 0;
}

export function dashboardSummary(): DashboardSummary {  const today = todayKey();

  /* 오늘 푼 단어·패턴 — 마지막으로 맞힌 시각이 오늘인 문제 */
  let todayWords = 0;
  let todayPatterns = 0;
  let dueWords = 0;
  let duePatterns = 0;
  (['word', 'pattern'] as const).forEach((prefix) => {
    solvedQuiz(prefix).forEach(({ mark }) => {
      const last = dayOf(mark.lastReviewedAt || mark.masteredAt);
      if (last === today) {
        if (prefix === 'word') todayWords += 1;
        else todayPatterns += 1;
      } else {
        // 맞혔지만 오늘 다시 보지 않았다 — 장기기억 복습 대기
        if (prefix === 'word') dueWords += 1;
        else duePatterns += 1;
      }
    });
  });

  /* 오늘 남긴 답변 — 튜토리얼 5단계 실전 답변 · 실전 모드 기록 */
  const tutorial = loadTutorialLog().filter((r) => dayOf(new Date(r.at).toISOString()) === today).length;
  const examLog = loadExamLog();
  const exam = examLog.filter((r) => dayOf(new Date(r.at).toISOString()) === today).length;

  const oldest = [oldestDay('word'), oldestDay('pattern')]
    .filter((d) => !!d)
    .sort()[0];

  /* 레슨 진행율 — 튜토리얼 레슨이 도착한 뒤 매번 그때그때 읽는다 (v3.5.3) */
  const tut = tutorialProgress();

  return {
    streak: getStreak(),
    today: {
      words: todayWords,
      patterns: todayPatterns,
      tutorial,
      exam,
      total: todayWords + todayPatterns + tutorial + exam,
    },
    due: {
      words: dueWords,
      patterns: duePatterns,
      total: dueWords + duePatterns,
      oldestDays: dueWords + duePatterns > 0 ? daysBetween(oldest, today) : 0,
    },
    words: { done: masteredTerms('word'), total: WORDS.length },
    patterns: { done: masteredTerms('pattern'), total: PATTERNS.length },
    lessons: { done: tut.done, total: tut.total },
    examAnswers: examLog.length,
  };
}

/* ==================== 학습 콘텐츠 총 개수 (v3.3.0) ====================
   대시보드·기록 화면이 늘 최신 숫자를 보여 주도록 한곳에서 센다.
   단어·패턴은 DB(콘텐츠 저장소)에서 온 값이고, 실전 질문은 카테고리별 질문 은행 크기다. */

export interface ModeContentRow {
  id: TutorialModeId;
  label: string;
  icon: string;
  /** 이 모드에서 지금 학습할 수 있는 항목(레슨) 수 */
  lessons: number;
  /** 내가 넣은 다이얼로그·노래 수 */
  mine: number;
  /** 다른 등록 계정이 공유한 항목 수 */
  shared: number;
  /** 기본 콘텐츠가 있는 모드인지 */
  builtin: boolean;
}

export interface ContentSummary {
  words: number;
  patterns: number;
  lessons: number;
  /** 카테고리별 실전 질문을 모두 더한 수 */
  examQuestions: number;
  /** 내가 추가한 항목(카테고리 포함) 전부 */
  mine: number;
  /** 공유 받은 항목 전부 */
  shared: number;
  modes: ModeContentRow[];
}

export function contentSummary(): ContentSummary {
  let lessons = 0;
  let examQuestions = 0;
  let mine = 0;
  let shared = 0;
  const modes: ModeContentRow[] = TUTORIAL_MODES.map((mode) => {
    const own = lessonsForMode(mode.id).length;
    /* v3.6.1 — 생활영어(life)는 저장 모드 tour + feel 의 내 항목·공유 항목을 합쳐 센다 */
    const storeModes = customModesFor(mode.id);
    const myItems = storeModes.reduce((n, m) => n + mySongsOf(m).length, 0);
    const sharedItems = storeModes.reduce((n, m) => n + sharedOf(m).length, 0);
    lessons += own;
    mine += myItems;
    shared += sharedItems;
    /* 카테고리마다 질문 수를 더한다 — 관광 10 · 느낌 3 · OPIc 6 */
    if (mode.builtin && mode.id !== 'song') {
      categoriesForMode(mode.id).forEach((cat) => {
        examQuestions += examQuestionsFor(mode.id, cat.id).length;
      });
    }
    return {
      id: mode.id,
      label: mode.label,
      icon: mode.icon,
      lessons: own,
      mine: myItems,
      shared: sharedItems,
      builtin: mode.builtin,
    };
  });
  return {
    words: WORDS.length,
    patterns: PATTERNS.length,
    lessons,
    examQuestions,
    mine,
    shared: shared + getSharedSongs().filter((entry) => entry.song.isCategory).length,
    modes,
  };
}

/* ==================== 카테고리별 다이얼로그 수 (v3.6.8) ====================
   기록 화면이 카테고리마다 총 몇 개 다이얼로그가 있는지 보여 준다.
   세는 기준은 카테고리 화면에서 실제로 열 수 있는 대화 세트 수다 —
   레슨 하나가 다이얼로그 1개, '다른 대화' 세트(variants)가 붙으면 그만큼 더한다.
   기본 카테고리에 내가(또는 공유로) 넣은 다이얼로그는 레슨 뒤에 세트로 붙으므로 함께 센다.
   내 카테고리·내 항목 카드는 레슨의 variants 에 이미 들어 있어 따로 더하지 않는다. */

export interface CategoryDialogueRow {
  id: string;
  label: string;
  icon: string;
  /** 이 카테고리에서 열 수 있는 다이얼로그 총 개수 */
  count: number;
  /** 푼 다이얼로그 수 — 완료한 레슨의 세트 수 (카테고리 화면 수치와 같은 기준) */
  done: number;
  mine: boolean;
  shared: boolean;
}

export interface ModeCategoryDialogues {
  id: TutorialModeId;
  label: string;
  icon: string;
  /** 이 유형 전체 다이얼로그 수 */
  total: number;
  /** 이 유형에서 푼 다이얼로그 수 */
  done: number;
  categories: CategoryDialogueRow[];
}

export function categoryDialogueCounts(): { total: number; done: number; modes: ModeCategoryDialogues[] } {
  let total = 0;
  let doneTotal = 0;
  const doneSet = new Set(tutDoneIds());
  const modes = TUTORIAL_MODES.map((mode) => {
    const lessons = lessonsForMode(mode.id);
    const categories = categoriesForMode(mode.id).map((cat) => {
      const catLessons = lessons.filter((lesson) => lesson.catId === cat.id || lesson.id === cat.id);
      let count = catLessons.reduce((n, lesson) => n + 1 + (lesson.variants ? lesson.variants.length : 0), 0);
      let done = catLessons
        .filter((lesson) => doneSet.has(lesson.id))
        .reduce((n, lesson) => n + 1 + (lesson.variants ? lesson.variants.length : 0), 0);
      if (!cat.mine && !cat.shared) {
        const extras = customModesFor(mode.id).flatMap((m) => customVariantsFor(m, cat.id));
        count += extras.length;
        done += extras.filter((set) => set.id && doneSet.has(set.id)).length;
      }
      return { id: cat.id, label: cat.label, icon: cat.icon, count, done, mine: Boolean(cat.mine), shared: Boolean(cat.shared) };
    });
    const modeTotal = categories.reduce((n, cat) => n + cat.count, 0);
    const modeDone = categories.reduce((n, cat) => n + cat.done, 0);
    total += modeTotal;
    doneTotal += modeDone;
    return { id: mode.id, label: mode.label, icon: mode.icon, total: modeTotal, done: modeDone, categories };
  });
  return { total, done: doneTotal, modes };
}
