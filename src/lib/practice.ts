/**
 * 튜토리얼 5단계 연습 문항 만들기 (v3.3.0)
 *
 * · 기본 레슨은 세트마다 손으로 쓴 3문항이 있다.
 * · 사용자가 추가한 다이얼로그·노래는 줄에서 만든 3문항(또는 그 이하)이 있다.
 * · 연습 화면은 기본 5문항을 낸다 — 모자라면 대화의 대사·가사에서
 *   “이 대사의 뜻으로 알맞은 것은?” 문항을 만들어 채운다. 줄이 5개보다 적어도
 *   있는 줄 안에서 최대한 채운다(최소 2줄이면 1문항은 만들 수 있다).
 * · 긴 OPIc 시험 세트처럼 practiceCount 를 지정한 세트는 그 수만큼 낸다 (v3.6.34).
 */

import type { TutorialLine, TutorialQuiz } from '../data/tutorial';
import { lineNote } from './line-note';

/** 연습 화면이 내는 문항 수 */
export const PRACTICE_COUNT = 5;

/** 같은 문제는 늘 같은 보기 순서 — 문자열 해시(작은 결정적 함수) */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** 정답 + 다른 보기 셋 — 정답 위치는 문제마다 달라진다 */
function optionsFor(correct: string, pool: string[], seed: string): { options: string[]; answer: number } {
  const others: string[] = [];
  pool.forEach((value) => {
    if (value && value !== correct && others.indexOf(value) < 0) others.push(value);
  });
  const h = hash(seed);
  const picked: string[] = [];
  const step = Math.max(1, others.length - 1);
  for (let i = 0; i < others.length && picked.length < 3; i += 1) {
    const value = others[(h + i * step) % others.length];
    if (value && picked.indexOf(value) < 0) picked.push(value);
  }
  /* 보기가 모자라면(대사가 적은 짧은 대화) 있는 만큼만 쓴다 */
  const answer = h % (picked.length + 1);
  const options = picked.slice();
  options.splice(answer, 0, correct);
  return { options, answer };
}

/** 대사에서 “이 대사의 뜻” 문항을 만든다 — 대화 줄이 2개 이상일 때만 */
function lineQuizzes(lines: TutorialLine[], want: number, taken: string[]): TutorialQuiz[] {
  const pool = lines.filter((line) => line.en && line.ko && taken.indexOf(line.en) < 0);
  const meanings = lines.map((line) => line.ko).filter(Boolean);
  const built: TutorialQuiz[] = [];
  for (let i = 0; i < pool.length && built.length < want; i += 1) {
    const line = pool[i];
    const { options, answer } = optionsFor(line.ko, meanings, line.en + '#practice');
    if (options.length < 2) continue;
    const en = line.en.length > 70 ? line.en.slice(0, 70).trim() + '…' : line.en;
    built.push({
      q: '이 대사의 뜻으로 알맞은 것은? “' + en + '”',
      options,
      answer,
      why: lineNote(line).text,
    });
  }
  return built;
}

/**
 * 세트 하나의 연습 문항 — 기본 5개, practiceCount 를 지정한 세트는 그 수만큼.
 * 손으로 쓴 문항을 앞에 두고, 모자라면 대사에서 만든 문항으로 채운다.
 */
export function practiceQuizzes(
  set: { quiz?: TutorialQuiz[]; dialog?: TutorialLine[]; practiceCount?: number } | null,
): TutorialQuiz[] {
  if (!set) return [];
  const count = set.practiceCount && set.practiceCount > 0 ? set.practiceCount : PRACTICE_COUNT;
  const hand = Array.isArray(set.quiz) ? set.quiz.filter((q) => q && q.options && q.options.length >= 2) : [];
  const quiz = hand.slice(0, count);
  if (quiz.length >= count) return quiz;
  const lines = Array.isArray(set.dialog) ? set.dialog : [];
  const taken = quiz.map((q) => q.q);
  quiz.push(...lineQuizzes(lines, count - quiz.length, taken));
  return quiz;
}
