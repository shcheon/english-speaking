/**
 * 단어 — OPIC 빈출 + 일상·여행 필수 어휘.
 * 화면은 4지선다 객관식 퀴즈가 중심이다. 뜻(ko)이 보기로 쓰이므로 서로 확실히 구분되는 뜻으로 적는다.
 */

export type WordTag = 'opic' | 'daily';

export interface WordEntry {
  id: string;
  en: string;
  /** 품사 — n. / v. / adj. / adv. / phr. */
  pos: string;
  /** 발음기호 */
  pron: string;
  ko: string;
  exEn: string;
  exKo: string;
  tag: WordTag;
}

export const WORD_FILTERS: { id: 'all' | WordTag; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'opic', label: 'OPIc 빈출' },
  { id: 'daily', label: '일상·여행 필수' },
];

/**
 * 단어 72개 — 콘텐츠는 이제 Supabase `es_content_items`(kind='words') 에 있고,
 * 앱은 lib/contentStore 가 불러온 값을 여기에 채운다. (v3.0.0)
 * 그래서 번들에는 단어 데이터가 실리지 않는다.
 */
export const WORDS: WordEntry[] = [];

/** contentStore 가 DB(또는 캐시)에서 받은 단어를 이 자리에 채운다 */
export function setWords(list: WordEntry[]): void {
  WORDS.length = 0;
  WORDS.push(...list);
}
