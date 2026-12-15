/** 6개 상황 × 50문장 = 300문장 — DB(kind='situations') 에서 불러와 채운다 (v3.0.0). */
import type { SituationCategory } from '../lib/types';

export const SITUATIONS: SituationCategory[] = [];

/** contentStore 가 DB(또는 캐시)에서 받은 300문장을 이 자리에 채운다 */
export function setSituations(list: SituationCategory[]): void {
  SITUATIONS.length = 0;
  SITUATIONS.push(...list);
}
