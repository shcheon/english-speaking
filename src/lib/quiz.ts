/**
 * 단어·문장 패턴 4지선다 퀴즈 엔진.
 *
 * · 단어: 뜻 고르기(영단어 → 한국어 뜻) / 예문 빈칸에 들어갈 단어 고르기
 * · 문장 패턴: 한글 뜻 → 영어 패턴 / 영어 패턴 → 한글 뜻 / 예문 빈칸에 들어갈 표현
 * 보기는 같은 풀의 다른 항목에서 결정적으로(같은 문제는 늘 같은 보기로) 골라 낸다.
 * 한 번 맞힌 문제는 localStorage 에 남겨 다음 출제에서 빼고, 복습 화면은 그 문제만 다시 낸다.
 */

import { PATTERNS, type PatternEntry, type PatternTag } from '../data/patterns';
import type { TutorialQuiz } from '../data/tutorial';
import { WORDS, type WordEntry, type WordTag } from '../data/words';
import { contentRevision } from './contentStore';
import { isPatternSolved, isWordSolved } from './storage';

export type QuizKind = 'word' | 'pattern';

export interface QuizQuestion {
  /** 문제 고유 id — 맞힌 문제를 기억하는 키 */
  qid: string;
  kind: QuizKind;
  /** 화면 위 작은 이름 — '뜻 고르기' 등 */
  label: string;
  /** 큰 글씨로 보이는 문제 */
  prompt: string;
  /** 그 아래 작은 안내·발음 */
  sub: string;
  options: string[];
  answer: number;
  /** 정답이 무엇이었는지 */
  answerText: string;
  /** 설명에 보여 줄 예문 */
  exEn: string;
  exKo: string;
  /** 해설 한 줄 (패턴 포인트 / 품사 등) */
  note: string;
  /** 🔊 로 읽어 줄 문장 — 없으면 예문을 읽는다 */
  speak: string;
  /** 목록에 보여 줄 이름 (단어는 영단어, 패턴은 공식) */
  term: string;
  /** 목록에 보여 줄 뜻 */
  gloss: string;
}

/** 같은 문제는 늘 같은 보기 순서가 되도록 — 문제 id 로 만든 작은 해시 */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function uniq(list: string[]): string[] {
  const out: string[] = [];
  list.forEach((v) => {
    if (v && out.indexOf(v) < 0) out.push(v);
  });
  return out;
}

/** 정답 하나 + 다른 보기 셋. 정답 위치도 문제마다 달라진다. */
function buildOptions(correct: string, pool: string[], seedText: string): { options: string[]; answer: number } {
  const others = uniq(pool).filter((v) => v !== correct);
  const h = hash(seedText);
  const picked: string[] = [];
  let i = h % Math.max(others.length, 1);
  let guard = 0;
  while (picked.length < 3 && guard < others.length * 4) {
    const cand = others[i % others.length];
    if (cand && picked.indexOf(cand) < 0) picked.push(cand);
    i += 1 + (h % 3);
    guard += 1;
  }
  const answer = h % 4;
  const options = picked.slice(0, 3);
  options.splice(Math.min(answer, options.length), 0, correct);
  return { options, answer: options.indexOf(correct) };
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** 예문에서 낱말을 ____ 로 바꾼다 — 못 찾으면 null (그 유형은 내지 않는다) */
function blankOut(example: string, target: string): string | null {
  const re = new RegExp(escapeRegExp(target), 'i');
  if (!re.test(example)) return null;
  return example.replace(re, '____');
}

/* ==================== 단어 ==================== */

/**
 * 보기 풀은 콘텐츠가 (DB 에서) 채워진 뒤에 만든다 — v3.0.0 부터 단어·패턴은
 * 앱을 열 때 늦게 도착하므로, 모듈을 읽는 시점에 계산하면 빈 목록이 된다.
 */
let poolRevision = -1;
let WORD_MEANINGS: string[] = [];
let WORD_ENS: string[] = [];
let PATTERN_STRUCTURES: string[] = [];
let PATTERN_KOS: string[] = [];
let PATTERN_KEYS: string[] = [];
let ALL_WORD_QUESTIONS: QuizQuestion[] = [];
let ALL_PATTERN_QUESTIONS: QuizQuestion[] = [];

function ensurePools(): void {
  if (poolRevision === contentRevision()) return;
  poolRevision = contentRevision();
  WORD_MEANINGS = WORDS.map((w) => w.ko);
  WORD_ENS = WORDS.map((w) => w.en);
  PATTERN_STRUCTURES = PATTERNS.map((p) => p.structure);
  PATTERN_KOS = PATTERNS.map((p) => p.ko);
  PATTERN_KEYS = PATTERNS.map((p) => p.key);
  ALL_WORD_QUESTIONS = wordQuestions('all');
  ALL_PATTERN_QUESTIONS = patternQuestions('all');
}

function wordQuestion(w: WordEntry, type: 'meaning' | 'blank'): QuizQuestion | null {
  ensurePools();
  if (type === 'meaning') {
    const { options, answer } = buildOptions(w.ko, WORD_MEANINGS, w.id + '#meaning');
    return {
      qid: w.id + '#meaning',
      kind: 'word',
      label: '뜻 고르기',
      prompt: w.en,
      sub: w.pos + ' ' + w.pron,
      options,
      answer,
      answerText: w.ko,
      exEn: w.exEn,
      exKo: w.exKo,
      note: w.pos + ' ' + w.en + ' — ' + w.ko,
      speak: w.en,
      term: w.en,
      gloss: w.ko,
    };
  }
  const blanked = blankOut(w.exEn, w.en);
  if (!blanked) return null;
  const { options, answer } = buildOptions(w.en, WORD_ENS, w.id + '#blank');
  return {
    qid: w.id + '#blank',
    kind: 'word',
    label: '빈칸에 들어갈 단어',
    prompt: blanked,
    sub: '예문의 빈칸에 알맞은 단어를 고르세요',
    options,
    answer,
    answerText: w.en,
    exEn: w.exEn,
    exKo: w.exKo,
    note: w.pos + ' ' + w.pron + ' — ' + w.ko,
    speak: w.exEn,
    term: w.en,
    gloss: w.ko,
  };
}

export function wordQuestions(filter: 'all' | WordTag): QuizQuestion[] {
  ensurePools();
  const list: QuizQuestion[] = [];
  WORDS.filter((w) => filter === 'all' || w.tag === filter).forEach((w) => {
    const a = wordQuestion(w, 'meaning');
    const b = wordQuestion(w, 'blank');
    if (a) list.push(a);
    if (b) list.push(b);
  });
  return list;
}

/* ==================== 문장 패턴 ==================== */

function patternQuestion(p: PatternEntry, type: 'ko' | 'structure' | 'blank'): QuizQuestion | null {
  ensurePools();
  const base = {
    kind: 'pattern' as const,
    exEn: p.exEn,
    exKo: p.exKo,
    speak: p.exEn,
    note: p.structure + ' — ' + p.point,
    term: p.structure,
    gloss: p.ko,
  };
  if (type === 'ko') {
    const { options, answer } = buildOptions(p.structure, PATTERN_STRUCTURES, p.id + '#ko');
    return {
      ...base,
      qid: p.id + '#ko',
      label: '뜻에 맞는 패턴',
      prompt: p.ko,
      sub: '같은 뜻의 영어 문장 패턴을 고르세요',
      options,
      answer,
      answerText: p.structure,
    };
  }
  if (type === 'structure') {
    const { options, answer } = buildOptions(p.ko, PATTERN_KOS, p.id + '#structure');
    return {
      ...base,
      qid: p.id + '#structure',
      label: '패턴의 뜻',
      prompt: p.structure,
      sub: '이 패턴이 쓰이는 뜻을 고르세요',
      options,
      answer,
      answerText: p.ko,
    };
  }
  const blanked = blankOut(p.exEn, p.key);
  if (!blanked) return null;
  const { options, answer } = buildOptions(p.key, PATTERN_KEYS, p.id + '#blank');
  return {
    ...base,
    qid: p.id + '#blank',
    label: '예문 빈칸 채우기',
    prompt: blanked,
    sub: '빈칸에 들어갈 표현을 고르세요',
    options,
    answer,
    answerText: p.key,
  };
}

export function patternQuestions(filter: 'all' | PatternTag): QuizQuestion[] {
  ensurePools();
  const list: QuizQuestion[] = [];
  PATTERNS.filter((p) => filter === 'all' || p.tag === filter).forEach((p) => {
    (['ko', 'structure', 'blank'] as const).forEach((type) => {
      const q = patternQuestion(p, type);
      if (q) list.push(q);
    });
  });
  return list;
}

/* ==================== 맞힌 문제만 다시 (복습) ==================== */

/** 문제 id 로 그 문제를 다시 만든다 — 기록에는 id 만 남기기 때문 */
export function questionByQid(qid: string): QuizQuestion | null {
  ensurePools();
  if (qid.indexOf('w-') === 0) {
    return ALL_WORD_QUESTIONS.find((q) => q.qid === qid) ?? null;
  }
  return ALL_PATTERN_QUESTIONS.find((q) => q.qid === qid) ?? null;
}

export function isSolved(q: QuizQuestion): boolean {
  return q.kind === 'word' ? isWordSolved(q.qid) : isPatternSolved(q.qid);
}

/** 이미 맞힌 문제 전부 — 복습 화면의 문제 풀 */
export function solvedQuestions(): QuizQuestion[] {
  ensurePools();
  const list: QuizQuestion[] = [];
  ALL_WORD_QUESTIONS.forEach((q) => {
    if (isWordSolved(q.qid)) list.push(q);
  });
  ALL_PATTERN_QUESTIONS.forEach((q) => {
    if (isPatternSolved(q.qid)) list.push(q);
  });
  return list;
}

/** 단어·패턴 문제 총 개수 — 콘텐츠가 도착한 뒤에 부른다 */
export function totalWordQuestions(): number {
  ensurePools();
  return ALL_WORD_QUESTIONS.length;
}

export function totalPatternQuestions(): number {
  ensurePools();
  return ALL_PATTERN_QUESTIONS.length;
}

/* ==================== 튜토리얼 5단계 연습 (레슨 안 객관식) ====================
   보기 순서를 문제마다 돌려 정답이 늘 1번에 있지 않게 한다. 같은 문제는 늘 같은 순서. */

export function prepareTutorialQuiz(
  quiz: TutorialQuiz[],
): { q: string; options: string[]; answer: number; why: string }[] {
  return quiz.map((item) => {
    const n = item.options.length;
    const rot = hash(item.q) % n;
    const order = item.options.map((_, k) => (k + rot) % n);
    const options = order.map((i) => item.options[i]);
    return { q: item.q, options, answer: order.indexOf(item.answer), why: item.why };
  });
}
