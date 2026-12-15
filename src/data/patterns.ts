/**
 * 문장 패턴 — OPIc IH·회화에서 그대로 꺼내 쓰는 문장 공식.
 * 화면은 3가지 유형(뜻→패턴 · 패턴→뜻 · 예문 빈칸)을 섞은 4지선다 퀴즈가 중심이다.
 * `key` 는 예문 안에 그대로 들어 있는 영어 덩어리로, 세 번째 유형(빈칸 채우기)의 정답이 된다.
 */

export type PatternTag = 'tour' | 'daily' | 'opic';

export interface PatternEntry {
  id: string;
  /** 문장 공식 — ~ 자리에 내 내용을 넣는다 */
  structure: string;
  /** 패턴의 한국어 뜻 — '패턴 → 뜻' 문제의 정답이자 보기로 쓰인다 */
  ko: string;
  /** 언제 왜 쓰는지, 무엇을 조심하는지 */
  point: string;
  exEn: string;
  exKo: string;
  /** 예문 안에 그대로 들어 있는 영어 덩어리 (빈칸 채우기 정답) */
  key: string;
  tag: PatternTag;
}

export const PATTERN_FILTERS: { id: 'all' | PatternTag; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'tour', label: '관광·여행' },
  { id: 'daily', label: '일상·회화' },
  { id: 'opic', label: 'OPIc' },
];

/**
 * 문장 패턴 45개 — 콘텐츠는 Supabase `es_content_items`(kind='patterns') 에 있고,
 * 앱은 lib/contentStore 가 불러온 값을 여기에 채운다. (v3.0.0)
 */
export const PATTERNS: PatternEntry[] = [];

/** contentStore 가 DB(또는 캐시)에서 받은 패턴을 이 자리에 채운다 */
export function setPatterns(list: PatternEntry[]): void {
  PATTERNS.length = 0;
  PATTERNS.push(...list);
}
