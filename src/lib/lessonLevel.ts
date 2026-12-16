/*
 * 레슨 레벨 (v3.5.3)
 *
 * 앱의 진도 기준을 옛 '300문장 마스터'에서 튜토리얼 레슨으로 옮겼다.
 * 레벨 이름은 그대로 쓰되, 매기는 기준을 튜토리얼 레슨 완료 비율로 바꿨으므로
 * 기록 맨 위 레벨 카드 · 사이드 서랍 · 계정 요약(stats.level) · 다른 사람 기록이
 * 모두 이 함수 하나를 본다.
 *
 * 레슨 수는 콘텐츠가 늘면 같이 늘어나므로, 문턱을 레슨 개수가 아니라
 * 전체 레슨에 대한 비율(%)로 잡는다. 다음 레벨까지 몇 레슨이 남았는지는
 * 그 비율에 닿는 레슨 수를 지금 전체 레슨 수로 계산해 돌려준다.
 */

export interface LessonLevelDef {
  /** 이 레벨이 시작하는 튜토리얼 진행율(%) */
  min: number;
  name: string;
}

/** 낮은 레벨부터 차례대로 — min 이 커지는 순서를 지킨다 */
export const LESSON_LEVELS: LessonLevelDef[] = [
  { min: 0, name: '워밍업 🌱' },
  { min: 10, name: '말문 트임 💬' },
  { min: 30, name: '여행 프리패스 ✈️' },
  { min: 55, name: 'OPIc IH 근접 🔥' },
  { min: 80, name: 'IH 마스터 👑' },
];

export interface LessonLevelState {
  /** 지금 레벨의 순번 (0 = 워밍업) */
  index: number;
  /** 지금 레벨 이름 */
  name: string;
  /** 지금 레벨이 시작하는 비율(%) */
  min: number;
  /** 튜토리얼 진행율 — 완료 레슨 / 전체 레슨 (반올림) */
  pct: number;
  /** 다음 레벨 이름 — 맨 위 레벨이면 '' */
  nextName: string;
  /** 다음 레벨이 시작하는 비율(%) — 맨 위 레벨이면 100 */
  nextMin: number;
  /** 다음 레벨에 닿는 레슨 수 — 맨 위 레벨이거나 레슨이 없으면 0 */
  nextAt: number;
  /** 다음 레벨까지 남은 레슨 수 — 맨 위 레벨이면 0 */
  toNext: number;
}

/** 완료 레슨 수와 전체 레슨 수로 지금 레벨과 다음 레벨까지 남은 레슨을 낸다 */
export function lessonLevel(done: number, total: number): LessonLevelState {
  const safeTotal = total > 0 ? total : 0;
  const safeDone = Math.max(0, Math.min(done, safeTotal));
  const pct = safeTotal ? Math.round((safeDone / safeTotal) * 100) : 0;

  let index = 0;
  LESSON_LEVELS.forEach((level, i) => {
    if (pct >= level.min) index = i;
  });
  const current = LESSON_LEVELS[index];
  const next = LESSON_LEVELS[index + 1];

  /* 다음 레벨 문턱에 닿는 레슨 수 — 반올림 때문에 한 레슨 모자랄 수 있어 한 칸씩 올려 확인한다 */
  let nextAt = 0;
  if (next && safeTotal) {
    nextAt = Math.ceil((next.min * safeTotal) / 100);
    while (nextAt < safeTotal && Math.round((nextAt / safeTotal) * 100) < next.min) nextAt += 1;
  }

  return {
    index,
    name: current.name,
    min: current.min,
    pct,
    nextName: next ? next.name : '',
    nextMin: next ? next.min : 100,
    nextAt,
    toNext: next && safeTotal ? Math.max(0, nextAt - safeDone) : 0,
  };
}
