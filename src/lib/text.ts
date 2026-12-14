import type { SlotWord } from './types';

/** 받침 유무 — 한국어 조사를 골라 붙이는 데 쓴다. */
export function hasBatchim(word: string): boolean {
  const w = String(word || '').replace(/[^0-9A-Za-z가-힣]/g, '');
  if (!w) return false;
  const code = w.charCodeAt(w.length - 1);
  if (code < 0xac00 || code > 0xd7a3) return false;
  return (code - 0xac00) % 28 !== 0;
}

/** 앞 단어의 받침에 맞는 조사를 돌려준다. (예: '체크인 카운터' + 을/를) */
export function josa(word: string, type: string): string {
  const b = hasBatchim(word);
  const w = String(word || '').replace(/[^0-9A-Za-z가-힣]/g, '');
  const code = w ? w.charCodeAt(w.length - 1) : 0;
  const jong = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 : -1;
  switch (type) {
    case '은':
    case '는':
      return b ? '은' : '는';
    case '이':
    case '가':
      return b ? '이' : '가';
    case '을':
    case '를':
      return b ? '을' : '를';
    case '와':
    case '과':
      return b ? '과' : '와';
    case '로':
    case '으로':
      return !b || jong === 8 ? '로' : '으로';
    case '에':
    case '에서':
    case '도':
    case '까지':
    case '부터':
    case '만':
      return type;
    default:
      return '';
  }
}

/**
 * 템플릿의 `{키}` / `{키:조사}` 슬롯을 채운다.
 * 한국어는 `{P:을}` 처럼 조사까지 붙여 문법에 맞는 문장을 만든다.
 */
export function fillTpl(tpl: string | undefined, slots: Record<string, SlotWord | null>, lang: 'en' | 'ko'): string {
  return String(tpl || '').replace(/\{(\w+)(?::([^}]+))?\}/g, (_m, key: string, jt: string | undefined) => {
    const v = slots[key];
    if (!v) return '';
    const base = String(v[lang] == null ? '' : v[lang]);
    if (lang === 'ko' && jt) return base + josa(base, jt);
    return base;
  });
}

export function pickOne<T>(arr: T[] | undefined): T | null {
  if (!arr || !arr.length) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}

/** 최근 생성 문제 중복 방지에 쓰는 짧은 해시 (djb2 → base36) */
export function strHash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36);
}
