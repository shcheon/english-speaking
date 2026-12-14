import { SITUATIONS } from '../data/situations';
import { GEN } from '../data/templates';
import type { CuratedItem, GenCategory, GeneratedItem, QuestionType, SlotWord } from './types';
import { fillTpl, pickOne, strHash } from './text';

/** 유형별 이름 (예: '🙋 실전 요청') */
export const TYPE_LABELS: Record<string, string> = {};
(Object.keys(GEN.types) as QuestionType[]).forEach((k) => {
  TYPE_LABELS[k] = GEN.types[k].label;
});

export function typeLabel(type: string | undefined): string {
  return (type && TYPE_LABELS[type]) || '⚡ 기습 질문';
}

/** 원본 300문장 + 상황 정보. 복습장·기록 화면의 기준 목록이다. */
export const ALL_ITEMS: CuratedItem[] = SITUATIONS.flatMap((c) =>
  c.items.map((it) => ({ ...it, catId: c.id, catLabel: c.label })),
);

/** 한 카테고리의 템플릿이 만들 수 있는 조합 수 (마무리 문장 포함) */
export function templatePoolSize(catId: string): number {
  const cat = GEN.cats[catId];
  if (!cat) return 0;
  let total = 0;
  const tails = (cat.tails || []).length + 1;
  cat.templates.forEach((t) => {
    let combos = 1;
    Object.keys(t.slots || {}).forEach((k) => {
      const pool = cat.pools[t.slots![k]] || [];
      combos *= Math.max(1, pool.length);
    });
    total += combos * tails;
  });
  return total;
}

/** 전체 조합 수 — 화면에는 6,041가지로 표시된다. */
export function generatorTotal(): number {
  return Object.keys(GEN.cats).reduce((sum, id) => sum + templatePoolSize(id), 0);
}

/**
 * 새 문제 한 개를 만든다.
 * 최근에 나온 조합(`recentSigs`)은 최대 40번 다시 뽑아 피한다.
 */
export function generateItem(
  catId: string,
  typeFilter: string,
  recentSigs: string[],
): { item: GeneratedItem; sig: string } {
  const cat: GenCategory = GEN.cats[catId] || GEN.cats.airport;
  const want = typeFilter && typeFilter !== 'all' ? typeFilter : null;
  let pool = cat.templates.filter((t) => !want || t.type === want);
  if (!pool.length) pool = cat.templates;
  const recent = Array.isArray(recentSigs) ? recentSigs : [];
  let tpl = pool[0];
  let slots: Record<string, SlotWord | null> = {};
  let sig = '';
  let tries = 0;
  do {
    tpl = pickOne(pool) || pool[0];
    slots = {};
    const usedByPool: Record<string, string[]> = {};
    const keys = Object.keys(tpl.slots || {});
    keys.forEach((k) => {
      const poolName = tpl.slots![k];
      const arr = cat.pools[poolName] || [];
      if (!arr.length) return;
      const seen = usedByPool[poolName] || (usedByPool[poolName] = []);
      let cand: SlotWord | null = null;
      let guard = 0;
      do {
        cand = pickOne(arr);
        guard++;
      } while (cand && seen.indexOf(cand.en) >= 0 && guard < 40);
      if (cand) seen.push(cand.en);
      slots[k] = cand;
    });
    sig =
      tpl.id +
      '|' +
      keys
        .slice()
        .sort()
        .map((k) => k + ':' + (slots[k] ? slots[k]!.en : ''))
        .join(',');
    tries++;
  } while (recent.indexOf(sig) >= 0 && tries < 40);

  const qEn = fillTpl(tpl.q, slots, 'en');
  const qKo = fillTpl(tpl.qKo, slots, 'ko');
  let en = fillTpl(tpl.a, slots, 'en');
  let ko = fillTpl(tpl.aKo, slots, 'ko');
  const tails: SlotWord[] =
    tpl.type === 'req' ? cat.tails || [] : (GEN.otherTails && GEN.otherTails[tpl.type as QuestionType]) || [];
  if (tails.length && Math.random() < 0.45) {
    const tail = pickOne(tails);
    if (tail) {
      const enWords = en.split(/\s+/).length;
      const tailWords = tail.en.split(/\s+/).length;
      if (enWords + tailWords <= 24) {
        en = en + ' ' + tail.en;
        ko = ko + ' ' + tail.ko;
        sig = sig + '|' + tail.en;
      }
    }
  }
  const catInfo = SITUATIONS.filter((c) => c.id === catId)[0];
  const item: GeneratedItem = {
    id: 'gen_' + catId + '_' + strHash(qEn + '|' + en),
    catId,
    catLabel: catInfo ? catInfo.label : catId,
    type: tpl.type,
    pattern: tpl.pattern || '',
    qEn,
    qKo,
    en,
    ko,
    vocab: pickOne(tpl.vocab) || '',
    tip: pickOne(tpl.tips) || '',
    gen: true,
  };
  return { item, sig };
}
