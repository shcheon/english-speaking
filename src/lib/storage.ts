import type { ExamRecord, LessonItem, TutorialRecord } from './types';

/* ==================== localStorage / sessionStorage ====================
   기존 단일 파일 앱과 같은 키를 그대로 쓴다. 그래서 미니앱·웹 어느 쪽에서
   학습하던 기록(마스터·별표·답변·연속일수·최고 콤보)이 그대로 이어진다. */

const K_DONE = 'eng_done_';
const K_STAR = 'eng_star_';
const K_ANS = 'eng_ans_';
const K_FEEDBACK = 'eng_feedback_';
const K_EXAM_ANS = 'eng_exam_ans_';
const K_EXAM_LOG = 'eng_exam_log';
/** 단어·문장 패턴 퀴즈에서 한 번 맞힌 문제 — 다시 출제하지 않는다 */
const K_WORD_Q = 'eng_word_q_';
const K_PATTERN_Q = 'eng_pattern_q_';
/** 튜토리얼 5단계 실전 답변 */
const K_TUTORIAL_LOG = 'eng_tutorial_log';

export const isDone = (id: string): boolean => localStorage.getItem(K_DONE + id) === '1';
export const isStar = (id: string): boolean => localStorage.getItem(K_STAR + id) === '1';

export function setDone(id: string, on: boolean): void {
  if (on) localStorage.setItem(K_DONE + id, '1');
  else localStorage.removeItem(K_DONE + id);
}

export function setStar(id: string, on: boolean): void {
  if (on) localStorage.setItem(K_STAR + id, '1');
  else localStorage.removeItem(K_STAR + id);
}

/* ---------- 연속 학습일 ---------- */

export function todayKey(): string {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

export function bumpStreak(): void {
  const today = todayKey();
  const last = localStorage.getItem('eng_last_date');
  let streak = Number(localStorage.getItem('eng_streak') || 0);
  if (last === today) return;
  if (last) {
    const diff = (new Date(today).getTime() - new Date(last).getTime()) / 86400000;
    streak = diff === 1 ? streak + 1 : 1;
  } else streak = 1;
  localStorage.setItem('eng_streak', String(streak));
  localStorage.setItem('eng_last_date', today);
}

export const getStreak = (): number => Number(localStorage.getItem('eng_streak') || 0);

export const getBestCombo = (): number => Number(localStorage.getItem('eng_best_combo') || 0);

export function saveBestCombo(combo: number): void {
  const best = getBestCombo();
  if (combo > best) localStorage.setItem('eng_best_combo', String(combo));
}

/* ---------- 답변 초안 ---------- */

export const getAnswer = (id: string): string => localStorage.getItem(K_ANS + id) || '';

/** 입력할 때마다 저장하고, '피클 정밀 첨삭' 링크가 읽는 초안 키도 함께 남긴다. */
export function saveAnswer(item: LessonItem, value: string): void {
  localStorage.setItem(K_ANS + item.id, value);
  localStorage.setItem('eng_draft_id', item.id);
  localStorage.setItem('eng_draft_q', item.qEn);
  localStorage.setItem('eng_draft_a', value);
}

/** 피클이 남겨 둔 교정 노트 (없으면 빈 문자열) */
export const getFeedback = (id: string): string => localStorage.getItem(K_FEEDBACK + id) || '';

/* ---------- 실전 모드: 문항별 마지막 답변 · 제출 기록 ---------- */

export const getExamAnswer = (id: string): string => localStorage.getItem(K_EXAM_ANS + id) || '';

/** 실전 답변을 남긴다. 피클 정밀 첨삭 링크가 읽는 초안 키도 함께 갱신한다. */
export function saveExamAnswer(item: LessonItem, value: string): void {
  localStorage.setItem(K_EXAM_ANS + item.id, value);
  localStorage.setItem('eng_draft_id', item.id);
  localStorage.setItem('eng_draft_q', item.qEn);
  localStorage.setItem('eng_draft_a', value);
}

/** 제출 기록 — 최신이 앞. 40건까지만 남긴다. */
export function loadExamLog(): ExamRecord[] {
  try {
    const raw = localStorage.getItem(K_EXAM_LOG);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? (arr as ExamRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveExamRecord(record: ExamRecord): void {
  const list = loadExamLog().filter((x) => x.id !== record.id);
  list.unshift(record);
  localStorage.setItem(K_EXAM_LOG, JSON.stringify(list.slice(0, 40)));
}

export function removeExamRecord(id: string): void {
  localStorage.setItem(K_EXAM_LOG, JSON.stringify(loadExamLog().filter((x) => x.id !== id)));
}

/* ---------- 단어·문장 패턴 퀴즈 ----------
   맞힌 문제는 맞힌 시각(masteredAt)과 마지막으로 다시 본 시각(lastReviewedAt)을 함께 남긴다.
   복습은 lastReviewedAt 이 오래된 문제부터 내서 단기기억을 장기기억으로 넘긴다. */

export type QuizPrefix = 'word' | 'pattern';

export interface QuizMark {
  /** 처음 맞힌 시각 (ISO) — 예전 '1' 기록은 빈 문자열 */
  masteredAt: string;
  /** 마지막으로 맞힌 시각 (ISO) */
  lastReviewedAt: string;
}

const quizKey = (prefix: QuizPrefix, qid: string): string => (prefix === 'word' ? K_WORD_Q : K_PATTERN_Q) + qid;

export function getQuizMark(prefix: QuizPrefix, qid: string): QuizMark | null {
  const raw = localStorage.getItem(quizKey(prefix, qid));
  if (!raw) return null;
  if (raw === '1') return { masteredAt: '', lastReviewedAt: '' };
  try {
    const obj = JSON.parse(raw) as Partial<QuizMark>;
    const mastered = obj.masteredAt || '';
    return { masteredAt: mastered, lastReviewedAt: obj.lastReviewedAt || mastered };
  } catch {
    return { masteredAt: '', lastReviewedAt: '' };
  }
}

/** 맞혔다고 기록한다. 복습에서 다시 맞히면 lastReviewedAt 만 새로워진다. */
export function markQuizSolved(prefix: QuizPrefix, qid: string): void {
  const now = new Date().toISOString();
  const prev = getQuizMark(prefix, qid);
  const mark: QuizMark = {
    masteredAt: prev && prev.masteredAt ? prev.masteredAt : now,
    lastReviewedAt: now,
  };
  localStorage.setItem(quizKey(prefix, qid), JSON.stringify(mark));
}

/** 복습에서 맞힌 문제는 마지막 학습 시각만 갱신한다 */
export function touchQuiz(prefix: QuizPrefix, qid: string): void {
  const now = new Date().toISOString();
  const prev = getQuizMark(prefix, qid);
  const mark: QuizMark = { masteredAt: prev?.masteredAt || now, lastReviewedAt: now };
  localStorage.setItem(quizKey(prefix, qid), JSON.stringify(mark));
}

export const isWordSolved = (qid: string): boolean => getQuizMark('word', qid) !== null;
export const isPatternSolved = (qid: string): boolean => getQuizMark('pattern', qid) !== null;

/** 맞힌 문제 전부 — internal key(record) 에도 id·시각이 들어 있다 */
export function solvedQuiz(prefix: QuizPrefix): { qid: string; mark: QuizMark }[] {
  const key = prefix === 'word' ? K_WORD_Q : K_PATTERN_Q;
  const out: { qid: string; mark: QuizMark }[] = [];
  Object.keys(localStorage).forEach((k) => {
    if (k.indexOf(key) !== 0) return;
    const qid = k.slice(key.length);
    const mark = getQuizMark(prefix, qid);
    if (mark) out.push({ qid, mark });
  });
  return out;
}

/** 맞힌 문제 수 — 진행률·마스터 표시가 읽는다 */
export function countSolved(prefix: QuizPrefix): number {
  return solvedQuiz(prefix).length;
}

/** 맞힌 문제의 id 목록 */
export function solvedIds(prefix: QuizPrefix): string[] {
  return solvedQuiz(prefix).map((x) => x.qid);
}

export function resetQuizProgress(): void {
  Object.keys(localStorage).forEach((k) => {
    if (k.indexOf(K_WORD_Q) === 0 || k.indexOf(K_PATTERN_Q) === 0) localStorage.removeItem(k);
  });
}

/** 한 종류만 초기화 — 단어/문장 패턴 화면의 '맞힌 문제 초기화' */
export function resetSolved(prefix: QuizPrefix): void {
  const key = prefix === 'word' ? K_WORD_Q : K_PATTERN_Q;
  Object.keys(localStorage).forEach((k) => {
    if (k.indexOf(key) === 0) localStorage.removeItem(k);
  });
}

/** ISO 시각 → YYYY-MM-DD (기록이 없으면 '기록 전') */
export function dayLabel(iso: string): string {
  if (!iso) return '기록 전';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '기록 전';
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

/* ---------- 튜토리얼 5단계 실전 답변 ---------- */

/** 최신이 앞. 60건까지만 남긴다. */
export function loadTutorialLog(): TutorialRecord[] {
  try {
    const raw = localStorage.getItem(K_TUTORIAL_LOG);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? (arr as TutorialRecord[]) : [];
  } catch {
    return [];
  }
}

/** 답변 한 건을 남기고, 피클 검토 링크가 읽는 초안 키도 함께 갱신한다. */
export function saveTutorialRecord(record: TutorialRecord): void {
  const list = loadTutorialLog().filter((x) => x.id !== record.id);
  list.unshift(record);
  localStorage.setItem(K_TUTORIAL_LOG, JSON.stringify(list.slice(0, 60)));
  localStorage.setItem('eng_draft_id', record.id);
  localStorage.setItem('eng_draft_q', record.qEn);
  localStorage.setItem('eng_draft_a', record.answer);
}

export function removeTutorialRecord(id: string): void {
  localStorage.setItem(K_TUTORIAL_LOG, JSON.stringify(loadTutorialLog().filter((x) => x.id !== id)));
}

/* ---------- 탭 기억 (세션) ---------- */

export const getSessionTab = (): string => sessionStorage.getItem('eng_tab') || 'course';
export const setSessionTab = (tab: string): void => sessionStorage.setItem('eng_tab', tab);

/* ---------- 학습 기록 초기화 ---------- */

export function resetProgress(): void {
  Object.keys(localStorage).forEach((k) => {
    if (
      k.indexOf(K_DONE) === 0 ||
      k.indexOf(K_STAR) === 0 ||
      k.indexOf(K_ANS) === 0 ||
      k.indexOf(K_FEEDBACK) === 0 ||
      k.indexOf(K_EXAM_ANS) === 0 ||
      k === K_EXAM_LOG ||
      k === K_TUTORIAL_LOG ||
      k.indexOf(K_WORD_Q) === 0 ||
      k.indexOf(K_PATTERN_Q) === 0 ||
      k === 'eng_gen_saved' ||
      k === 'eng_gen_recent' ||
      k === 'eng_streak' ||
      k === 'eng_last_date' ||
      k === 'eng_best_combo' ||
      k === 'eng_draft_id' ||
      k === 'eng_draft_q' ||
      k === 'eng_draft_a'
    ) {
      localStorage.removeItem(k);
    }
  });
}
