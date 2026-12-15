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
import { ALL_ITEMS } from './items';
import { questionByQid } from './quiz';
import { dayLabel, getStreak, isDone, loadExamLog, loadTutorialLog, solvedQuiz, todayKey } from './storage';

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
  /** 원본 300문장 마스터 — 작은 글씨로 함께 보여 준다 */
  sentences: MasterSummary;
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

export function dashboardSummary(): DashboardSummary {
  const today = todayKey();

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
  const exam = loadExamLog().filter((r) => dayOf(new Date(r.at).toISOString()) === today).length;

  const oldest = [oldestDay('word'), oldestDay('pattern')]
    .filter((d) => !!d)
    .sort()[0];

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
    sentences: { done: ALL_ITEMS.filter((it) => isDone(it.id)).length, total: ALL_ITEMS.length },
  };
}
