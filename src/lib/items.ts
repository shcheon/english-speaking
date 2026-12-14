import { SITUATIONS } from '../data/situations';
import type { CuratedItem, QuestionType } from './types';

/** 유형별 이름 (예: '🙋 실전 요청') */
export const TYPE_LABELS: Record<QuestionType, string> = {
  req: '🙋 실전 요청',
  past: '🕰 과거 경험',
  future: '📅 미래·계획',
  feel: '💭 느낌·감정',
  now: '🌤 현재·묘사',
};

export function typeLabel(type: string | undefined): string {
  return (type && TYPE_LABELS[type as QuestionType]) || '질문';
}

/** 원본 300문장 + 상황 정보. 복습장·기록 화면의 기준 목록이다. */
export const ALL_ITEMS: CuratedItem[] = SITUATIONS.flatMap((c) =>
  c.items.map((it) => ({ ...it, catId: c.id, catLabel: c.label })),
);
