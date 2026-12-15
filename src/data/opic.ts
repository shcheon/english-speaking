/** OPIc 7묶음 × 3문항 = 21문항 — DB(kind='opic_situations') 에서 불러와 채운다 (v3.0.0). */
import type { SituationCategory } from '../lib/types';

export const OPIC_SITUATIONS: SituationCategory[] = [];

/** contentStore 가 DB(또는 캐시)에서 받은 OPIc 문항을 이 자리에 채운다 */
export function setOpicSituations(list: SituationCategory[]): void {
  OPIC_SITUATIONS.length = 0;
  OPIC_SITUATIONS.push(...list);
}
