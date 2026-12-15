import { checkGrammar, reviewAnswer } from './grammar';
import type { ExamFeedback, ExamRecord, LessonItem, QuestionType, WeakTagId } from './types';

/* ==================== 실전 모드 채점 ====================
   기존 즉시 문법 검사(checkGrammar)와 문장 검토(reviewAnswer)를 그대로 돌린 뒤,
   결과를 ① 잘한 점 ② 아쉬운 점 ③ 보완점 세 묶음으로 나눠 담는다.
   채점은 규칙 기반이라 서버 없이 그 자리에서 끝난다. */

const STOP = new Set([
  'the', 'your', 'you', 'would', 'could', 'should', 'what', 'when', 'where', 'which', 'this',
  'that', 'there', 'have', 'will', 'about', 'please', 'sorry', 'just', 'like', 'with', 'from',
  'they', 'are', 'and', 'for', 'how', 'long', 'much', 'many', 'does', 'did', 'was', 'were',
  'been', 'being', 'into', 'over', 'some', 'any', 'can', 'may', 'our', 'their', 'his', 'her',
  'its', 'not', 'but', 'then', 'than', 'them', 'these', 'those', 'here', 'very', 'also',
]);

const CONNECTOR = /\b(because|so|since|especially|actually|to be honest|though|although|but|which is why)\b/i;

const TYPE_NAME: Record<QuestionType, string> = {
  req: '실전 요청',
  past: '과거 경험',
  future: '미래·계획',
  feel: '느낌·감정',
  now: '현재·묘사',
};

/**
 * 실전 질문 은행의 질문 하나 → 질문 유형 (v3.3.0).
 * 은행 문항에는 type 칸이 없으므로 질문 문장에서 시제·표현을 보고 고른다.
 */
export function questionTypeOf(qEn: string): QuestionType {
  const text = String(qEn || '').toLowerCase();
  if (/\b(last|yesterday|ago|used to|when you were|in the past|back then)\b/.test(text)) return 'past';
  if (/\b(will|going to|plan|next (week|month|year)|tomorrow|looking forward)\b/.test(text)) return 'future';
  if (/\b(feel|felt|happy|sad|proud|grateful|annoying|disappointed|mood|like most|enjoy)\b/.test(text)) return 'feel';
  if (/\b(could you|could i|would you|can i|please|i need|i'd like|help me)\b/.test(text)) return 'req';
  return 'now';
}

/** 질문에서 뜻을 가진 낱말 3개까지 — 답변이 무엇을 묻는지에 답했는지 본다. */export function questionKeywords(qEn: string): string[] {
  const words = String(qEn)
    .toLowerCase()
    .replace(/[^a-z' -]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOP.has(w));
  const picked: string[] = [];
  words.forEach((w) => {
    if (picked.length < 3 && picked.indexOf(w) < 0) picked.push(w);
  });
  return picked;
}

/** 답변 하나를 채점해 세 묶음의 피드백으로 만든다. */
export function gradeAnswer(answer: string, item: LessonItem): ExamFeedback {
  const text = String(answer || '').trim();
  const grammar = checkGrammar(text);
  const review = reviewAnswer(text, item);
  const good: string[] = [];
  const weak: string[] = [];
  const fix: string[] = [];

  if (!text) {
    return {
      good: ['아직 답변이 비어 있어요.'],
      weak: ['제출하려면 영어로 한 문장이라도 적어 주세요.'],
      fix: [`이 문제의 핵심 패턴부터 써 보세요: ${item.pattern || item.en}`],
      wordCount: 0,
      errorCount: 0,
      warnCount: 0,
      corrected: '',
      at: Date.now(),
    };
  }

  const lower = text.toLowerCase();
  const keywords = questionKeywords(item.qEn);
  const hit = keywords.filter((k) => lower.indexOf(k) >= 0);
  const connector = CONNECTOR.test(text);
  // 시제·감정·요청 표현 중 하나라도 아쉬우면 '유형에 맞는 표현'이라고 말하지 않는다.
  const typeWarn = review.items.some(
    (i) => (i.badge === '시제' || i.badge === '감정' || i.badge === '표현') && i.level !== 'ok',
  );

  /* ---------- ① 잘한 점 ---------- */
  good.push(`질문에 영어로 끝까지 답했어요 — ${review.wordCount}단어.`);
  if (grammar.errorCount === 0) {
    good.push('문법 오류가 없어요 — 대문자·시제·관사가 깔끔합니다.');
  } else if (grammar.errorCount <= 2) {
    good.push(`고칠 곳이 ${grammar.errorCount}군데뿐이에요 — 문장 뼈대는 잡혀 있어요.`);
  }
  if (hit.length) {
    good.push(`질문의 핵심어(${hit.join(', ')})를 답에 살렸어요 — 무엇을 묻는지에 바로 답했어요.`);
  }
  review.items
    .filter((i) => i.level === 'ok')
    .slice(0, 2)
    .forEach((i) => good.push(`${i.title} — ${i.detail}`));
  if (!typeWarn) {
    good.push(`${TYPE_NAME[item.type]} 유형에 맞는 시제·표현을 썼어요.`);
  }
  if (connector) good.push('이유를 잇는 연결어를 써서 답이 자연스럽게 이어져요.');

  /* ---------- ② 아쉬운 점 ----------
     질문 의도(핵심어)와 유형 시제를 앞세우고, 문법 지적은 두 개까지만 뒤에 붙인다. */
  if (!hit.length && keywords.length) {
    weak.push(`질문의 핵심어(${keywords.join(', ')})가 답에 없어요 — 질문이 무엇을 묻는지부터 받아서 답해야 해요.`);
  }
  review.items
    .filter((i) => i.level === 'warn' && (i.badge === '시제' || i.badge === '감정'))
    .slice(0, 1)
    .forEach((i) => weak.push(`[${i.badge}] ${i.title} — ${i.detail}`));
  review.items
    .filter((i) => i.level === 'tip' && i.badge === '표현')
    .slice(0, 1)
    .forEach((i) => weak.push(`[${i.badge}] ${i.title} — ${i.detail}`));
  grammar.issues
    .filter((i) => i.level === 'error' || i.level === 'warn')
    .slice(0, 2)
    .forEach((i) => weak.push(`[${i.badge}] ${i.title} — ${i.detail}`));
  if (review.wordCount < 8) {
    weak.push(`${review.wordCount}단어로 짧아요 — 이유나 예시를 한 문장 더 붙이면 IH 답변에 가까워져요.`);
  }
  if (!connector) {
    weak.push('이유를 잇는 연결어(because, especially, To be honest)가 없어 답이 끊겨 들려요.');
  }

  /* ---------- ③ 보완점 ---------- */
  // 구두점만 붙은 경우는 '고친 문장'으로 보여 주지 않는다 — 실제로 달라졌을 때만.
  const bare = (v: string) => v.replace(/[.!?\s]+$/g, '');
  if (grammar.corrected && bare(grammar.corrected) !== bare(text)) {
    const label = grammar.errorCount > 0 ? '고친 문장(대문자·철자만 반영)' : '이렇게 고치면 자연스러워요';
    fix.push(`${label}: ${grammar.corrected}`);
  }
  // be동사 + 동사원형은 자동 교정이 어려워 규칙을 한 줄로 짚어 준다.
  const beIssue = grammar.issues.find((i) => i.badge === '시제' && /\b(am|is|are|was|were)\b/.test(i.title));
  if (beIssue) {
    fix.push('be동사 뒤에는 동사원형 대신 -ing 를 쓰세요 — I am going to ~ / I was waiting for ~ 처럼요.');
  }
  const patternUsed = review.items.some((i) => i.badge === '패턴' && i.level === 'ok');
  if (item.pattern && !patternUsed) {
    fix.push(`핵심 패턴을 그대로 넣어 보세요: ${item.pattern}`);
  }
  if (!connector) {
    fix.push('"I would like to ~ because ~" 처럼 이유를 붙이는 틀을 그대로 써 보세요.');
  }
  if (review.wordCount < 10) {
    fix.push('모범 답변에서 동사·형용사 하나씩만 골라 내 답 뒤에 붙여 보세요.');
  }
  if (item.vocab) {
    fix.push(`표현 챙기기 — ${item.vocab.split(' / ').slice(0, 2).join(' / ')}`);
  }
  if (!fix.length) {
    fix.push('지금 답을 소리 내어 두 번 읽고, 모범 답변과 바꿔 말해 보세요.');
  }

  const tagSet: WeakTagId[] = [];
  const addTag = (id: WeakTagId, hit: boolean) => {
    if (hit && tagSet.indexOf(id) < 0) tagSet.push(id);
  };
  const badges = grammar.issues.map((i) => i.badge);
  addTag('tense', badges.indexOf('시제') >= 0 || review.items.some((i) => i.badge === '시제' && i.level !== 'ok'));
  addTag('article', badges.indexOf('관사') >= 0);
  addTag('spelling', badges.indexOf('철자') >= 0 || badges.indexOf('축약') >= 0);
  addTag('form', badges.indexOf('형식') >= 0 || badges.indexOf('수일치') >= 0 || badges.indexOf('중복') >= 0);
  addTag('length', review.wordCount < 8);
  addTag('detail', !connector);
  addTag('intent', hit.length === 0 && keywords.length > 0);
  addTag('phrase', review.items.some((i) => i.badge === '표현' || i.badge === '패턴'));

  return {
    good: good.slice(0, 4),
    weak: weak.slice(0, 4),
    fix: fix.slice(0, 4),
    wordCount: review.wordCount,
    errorCount: grammar.errorCount,
    warnCount: grammar.warnCount,
    corrected: grammar.corrected,
    tags: tagSet,
    at: Date.now(),
  };
}

/* ==================== 약점 태그 ====================
   피드백에서 걸린 유형을 짧은 태그로 남겨, 실전 기록 전체에서 몇 번 걸렸는지 센다.
   각 태그는 바로 이어서 연습할 곳(학습 모드의 코스나 실전 모드)으로 연결된다. */

export const WEAK_TAG_LABEL: Record<WeakTagId, string> = {
  tense: '시제',
  article: '관사',
  spelling: '철자·축약',
  form: '문장 형식',
  length: '단문',
  detail: '구체성',
  intent: '질문 의도',
  phrase: '핵심 표현',
};

export const WEAK_TAG_HINT: Record<WeakTagId, string> = {
  tense: '과거·미래·완료 시제를 골라 다시 잡아 보세요.',
  article: 'a/an과 기본 문장 틀을 짧게 정리해 보세요.',
  spelling: '문장 첫 글자·아포스트로피를 한 번만 더 확인해 보세요.',
  form: '구두점·수일치 같은 형식을 정리해 보세요.',
  length: '10단어 이상으로, 이유를 한 문장 더 붙여 보세요.',
  detail: 'because·especially 로 이유나 예를 붙여 보세요.',
  intent: '질문의 핵심어를 먼저 받아서 답하는 연습을 해 보세요.',
  phrase: '문장 패턴에서 핵심 표현을 골라 그대로 써 보세요.',
};

/** 약점 태그를 누르면 이어서 연습할 곳 — 튜토리얼 레슨 · 문장 패턴 · 실전 모드 */
export type WeakTarget =
  | { view: 'exam'; track?: 'daily' | 'opic'; catId?: string }
  | { view: 'patterns' }
  | { view: 'course'; mode: 'tour' | 'feel' | 'opic'; catId?: string; sitId?: string; step?: number };

export const WEAK_TARGET: Record<WeakTagId, WeakTarget> = {
  tense: { view: 'course', mode: 'opic', catId: 'past', sitId: 'travel', step: 3 },
  article: { view: 'course', mode: 'opic', catId: 'desc', sitId: 'home', step: 3 },
  spelling: { view: 'course', mode: 'tour', catId: 'airport', step: 3 },
  form: { view: 'course', mode: 'tour', catId: 'hotel', step: 3 },
  length: { view: 'course', mode: 'feel', catId: 'feel-good', step: 3 },
  detail: { view: 'course', mode: 'tour', catId: 'restaurant', step: 3 },
  intent: { view: 'exam', track: 'opic', catId: 'opic-intro' },
  phrase: { view: 'patterns' },
};

/** 이 피드백에서 걸린 약점 태그 — 저장된 tags가 없으면 문구에서 되짚는다. */
export function feedbackTags(feedback: ExamFeedback | null | undefined): WeakTagId[] {
  if (!feedback) return [];
  if (feedback.tags && feedback.tags.length) return feedback.tags;
  const text = [...(feedback.weak ?? []), ...(feedback.fix ?? [])].join(' ');
  const tags: WeakTagId[] = [];
  const add = (id: WeakTagId, hit: boolean) => {
    if (hit && tags.indexOf(id) < 0) tags.push(id);
  };
  add('tense', /\[시제\]/.test(text));
  add('article', /\[관사\]/.test(text));
  add('spelling', /\[철자\]|\[축약\]/.test(text));
  add('form', /\[형식\]|\[수일치\]/.test(text));
  add('length', /짧아요/.test(text));
  add('detail', /연결어/.test(text));
  add('intent', /핵심어/.test(text));
  add('phrase', /\[표현\]|\[패턴\]/.test(text));
  return tags;
}

export interface WeaknessSummary {
  id: WeakTagId;
  label: string;
  hint: string;
  count: number;
}

/** 실전 기록 전체에서 약점 태그를 세어 많은 순으로 — 0회는 빼고. */
export function weaknessSummary(records: ExamRecord[]): WeaknessSummary[] {
  const counts = new Map<WeakTagId, number>();
  records.forEach((record) => {
    feedbackTags(record.feedback).forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1));
  });
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id, count]) => ({ id, label: WEAK_TAG_LABEL[id], hint: WEAK_TAG_HINT[id], count }));
}
