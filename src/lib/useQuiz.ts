import { useCallback, useMemo, useState } from 'react';
import { isSolved, type QuizQuestion } from './quiz';
import { dayLabel, getQuizMark, markQuizSolved, touchQuiz } from './storage';

/**
 * 4지선다 문제 풀이 상태 — 단어·문장 패턴·복습 화면이 같은 규칙을 쓴다.
 * · 학습(learn): 아직 맞히지 못한 문제만 출제하고, 맞히면 맞힌 시각을 남긴다.
 * · 복습(review): 이미 맞힌 문제를 마지막 학습일이 오래된 순서로 다시 내고,
 *   다시 맞히면 lastReviewedAt 을 지금으로 갱신해 다음에는 뒤쪽 순번이 된다.
 * · 틀린 문제는 이번 판의 맨 뒤로 보내 다시 만나게 한다.
 */

function shuffle<T>(list: T[]): T[] {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

const timeOf = (q: QuizQuestion): number => {
  const mark = getQuizMark(q.kind, q.qid);
  const iso = mark?.lastReviewedAt || mark?.masteredAt || '';
  const t = iso ? new Date(iso).getTime() : 0;
  return Number.isNaN(t) ? 0 : t;
};

interface QuizState {
  queue: string[];
  index: number;
  picked: number | null;
  right: number;
  wrong: number;
}

export type QuizMode = 'learn' | 'review';

function initState(pool: QuizQuestion[], mode: QuizMode): QuizState {
  const queue =
    mode === 'review'
      ? // 가장 오래 전에 맞힌 문제부터 — 같은 시각이면 순서를 섞는다
        pool
          .slice()
          .map((q) => ({ q, t: timeOf(q) }))
          .sort((a, b) => a.t - b.t)
          .map((x) => x.q.qid)
      : shuffle(pool.filter((q) => !isSolved(q)).map((q) => q.qid));
  return { queue, index: 0, picked: null, right: 0, wrong: 0 };
}

export interface QuizEngine {
  /** 지금 문제 (없으면 판이 끝난 것) */
  q: QuizQuestion | null;
  picked: number | null;
  right: number;
  wrong: number;
  /** 이번 판이 끝났는지 */
  finished: boolean;
  /** 풀 전체 문항 수 · 그중 이미 맞힌 수 */
  total: number;
  solvedCount: number;
  /** 남은 문제 수 (이번 판 기준) */
  left: number;
  /** 복습 카드에 붙는 '마지막 학습일: YYYY-MM-DD' */
  meta: string;
  pick: (index: number) => void;
  next: () => void;
  restart: () => void;
}

export function useQuiz(pool: QuizQuestion[], resetKey: string, mode: QuizMode = 'learn'): QuizEngine {
  const byId = useMemo(() => {
    const map = new Map<string, QuizQuestion>();
    pool.forEach((q) => map.set(q.qid, q));
    return map;
  }, [pool]);

  const [state, setState] = useState<QuizState>(() => initState(pool, mode));
  /** 마지막으로 이 state 를 만든 resetKey — 바뀌면 렌더 중에 바로 새 판으로 갈아 끼운다 (v3.6.1) */
  const [stateKey, setStateKey] = useState(resetKey);

  /* v3.6.1 — 필터 칩(전체 · 관광·여행 · 일상·회화 · OPIc)을 바꿀 때 ‘이번 판 끝’(.quiz-done) 카드가
     한 프레임 번쩍이던 문제.
     예전에는 useEffect 로 커밋·페인트 뒤에야 setState(initState(...)) 해서, resetKey 가 바뀐 그 렌더
     동안 state.queue 에는 옛 pool 의 문제 id 가 남아 있었다. 새 pool 의 byId 에서 그 id 를 찾지
     못해 engine.q 가 null 이 되고, PatternsTab · WordsTab 이 빈 ‘끝’ 카드를 먼저 그렸다.
     렌더 중에 상태를 맞추는 React 파생 상태 조정 패턴으로 바꿔, 화면을 그리기 전에 새 판이 정해진다. */
  if (stateKey !== resetKey) {
    setStateKey(resetKey);
    setState(initState(pool, mode));
  }

  const pick = useCallback(
    (choice: number) => {
      setState((s) => {
        if (s.picked !== null) return s;
        const qid = s.queue[s.index];
        const q = qid ? byId.get(qid) : null;
        if (!q) return s;
        const correct = choice === q.answer;
        if (correct) {
          if (mode === 'review') touchQuiz(q.kind, q.qid);
          else markQuizSolved(q.kind, q.qid);
        }
        return {
          queue: correct ? s.queue : s.queue.concat([qid]),
          index: s.index,
          picked: choice,
          right: correct ? s.right + 1 : s.right,
          wrong: correct ? s.wrong : s.wrong + 1,
        };
      });
    },
    [byId, mode],
  );

  const next = useCallback(() => {
    setState((s) => {
      if (s.picked === null) return s;
      return { ...s, index: s.index + 1, picked: null };
    });
  }, []);

  const restart = useCallback(() => {
    setState(initState(pool, mode));
  }, [pool, mode]);

  const q = state.queue[state.index] ? byId.get(state.queue[state.index]) ?? null : null;
  const solvedCount = pool.filter((item) => isSolved(item)).length;
  const mark = q ? getQuizMark(q.kind, q.qid) : null;
  const meta = mark ? '마지막 학습일: ' + dayLabel(mark.lastReviewedAt || mark.masteredAt) : '';

  return {
    q,
    picked: state.picked,
    right: state.right,
    wrong: state.wrong,
    finished: q === null,
    total: pool.length,
    solvedCount,
    left: Math.max(state.queue.length - state.index, 0),
    meta,
    pick,
    next,
    restart,
  };
}
