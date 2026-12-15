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

/** 원본 300문장 + 상황 정보 — 복습장·기록 화면의 기준 목록 */
export let ALL_ITEMS: CuratedItem[] = [];

/**
 * 300문장이 바뀌었을 때(앱 시작·콘텐츠 다시 받기) 목록을 다시 만든다.
 * v3.0.0 부터 300문장은 DB 에서 늦게 도착하므로, 모듈을 읽을 때가 아니라
 * 콘텐츠가 채워진 뒤에 만든다. (lib/contentStore 가 부른다)
 */
export function refreshItems(): void {
  ALL_ITEMS = SITUATIONS.flatMap((c) => c.items.map((it) => ({ ...it, catId: c.id, catLabel: c.label })));
}
