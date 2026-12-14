import { checkGrammar, reviewAnswer } from './grammar';
import type { ExamFeedback, LessonItem, QuestionType } from './types';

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

/** 질문에서 뜻을 가진 낱말 3개까지 — 답변이 무엇을 묻는지에 답했는지 본다. */
export function questionKeywords(qEn: string): string[] {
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
  const typeWarn = review.items.some((i) => i.badge === '시제' || i.badge === '감정');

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
    fix.push(`이렇게 고치면 자연스러워요: ${grammar.corrected}`);
  }
  // be동사 + 동사원형은 자동 교정이 어려워 규칙을 한 줄로 짚어 준다.
  const beIssue = grammar.issues.find((i) => i.badge === '시제' && /\b(am|is|are|was|were)\b/.test(i.title));
  if (beIssue) {
    fix.push('be동사 뒤에는 동사원형 대신 -ing 를 쓰세요 — I am going to ~ / I was waiting for ~ 처럼요.');
  }
  if (item.pattern) {
    fix.push(`핵심 패턴을 그대로 넣어 보세요: ${item.pattern}`);
  }
  if (!connector) {
    fix.push('"I would like to ~ because ~" 처럼 이유를 붙이는 틀을 그대로 써 보세요.');
  }
  if (review.wordCount < 10) {
    fix.push('모범 답변에서 동사·형용사 하나씩만 골라 내 답 뒤에 붙여 보세요.');
  }
  if (item.vocab) {
    fix.push(`표현 챙기기 — ${item.vocab}`);
  }
  if (!fix.length) {
    fix.push('지금 답을 소리 내어 두 번 읽고, 모범 답변과 바꿔 말해 보세요.');
  }

  return {
    good: good.slice(0, 4),
    weak: weak.slice(0, 4),
    fix: fix.slice(0, 4),
    wordCount: review.wordCount,
    errorCount: grammar.errorCount,
    warnCount: grammar.warnCount,
    corrected: grammar.corrected,
    at: Date.now(),
  };
}
