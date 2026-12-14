import type { ExamRecord, LessonItem } from './types';

/* ==================== localStorage / sessionStorage ====================
   기존 단일 파일 앱과 같은 키를 그대로 쓴다. 그래서 미니앱·웹 어느 쪽에서
   학습하던 기록(마스터·별표·답변·연속일수·최고 콤보)이 그대로 이어진다. */

const K_DONE = 'eng_done_';
const K_STAR = 'eng_star_';
const K_ANS = 'eng_ans_';
const K_FEEDBACK = 'eng_feedback_';
const K_EXAM_ANS = 'eng_exam_ans_';
const K_EXAM_LOG = 'eng_exam_log';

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

/* ---------- 생성 문제 보관함 (별표·마스터한 문제만) ---------- */

export function loadGenSaved(): LessonItem[] {
  try {
    const raw = localStorage.getItem('eng_gen_saved');
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? (arr as LessonItem[]) : [];
  } catch {
    return [];
  }
}

export function saveGenSaved(list: LessonItem[]): void {
  localStorage.setItem('eng_gen_saved', JSON.stringify(list.slice(0, 60)));
}

/** 별표를 누르거나 마스터한 생성 문제를 복습장에 남긴다. */
export function rememberGenItem(item: LessonItem): void {
  const list = loadGenSaved().filter((x) => x.id !== item.id);
  if (isDone(item.id) || isStar(item.id)) list.unshift(item);
  saveGenSaved(list);
}

/* ---------- 최근 생성 조합 (중복 방지) ---------- */

export function getGenRecent(): string[] {
  try {
    const raw = localStorage.getItem('eng_gen_recent');
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? (arr as string[]) : [];
  } catch {
    return [];
  }
}

export function pushGenRecent(sig: string): void {
  const list = getGenRecent();
  list.unshift(sig);
  localStorage.setItem('eng_gen_recent', JSON.stringify(list.slice(0, 40)));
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

/* ---------- 탭·상황 기억 (세션) ---------- */

export const getSessionTab = (): string => sessionStorage.getItem('eng_tab') || 'lesson';
export const getSessionCat = (): string => sessionStorage.getItem('eng_cat') || 'airport';
export const setSessionTab = (tab: string): void => sessionStorage.setItem('eng_tab', tab);
export const setSessionCat = (catId: string): void => sessionStorage.setItem('eng_cat', catId);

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
