import { asCustomItemMode, type AiReview, type CustomItemMode, type ExamRecord, type LessonItem, type TutorialRecord } from './types';
import { lessonLevel } from './lessonLevel';

/* ==================== localStorage / sessionStorage ====================
   기존 단일 파일 앱과 같은 키 이름을 그대로 쓴다. 그래서 미니앱·웹 어느 쪽에서
   학습하던 기록(마스터·별표·답변·연속일수·최고 콤보)이 그대로 이어진다.

   구글 로그인을 붙이면서 두 가지가 늘었다.
   · 사용자별 저장 공간 — 로그인하면 키 앞에 'u_<uuid>_' 가 붙어, 같은 브라우저를
     여러 사람이 써도 진행 상황이 섞이지 않는다. 로그아웃하면 예전 그대로(접두어 없음).
   · exportProgress / applyProgress — 계정(es_user_progress.progress)과 주고받는
     한 벌의 값. 로그인·동기화는 cloud.ts 가 이 두 함수만 쓴다.
   · setProgressListener — 기록이 바뀔 때마다 cloud.ts 가 서버 저장을 예약한다. */

/** 지금 저장 공간의 접두어 — '' 이면 이 기기의 비로그인 기록. */
let scope = '';

/** 로그인한 사람의 저장 공간으로 바꾼다. null 이면 이 기기의 비로그인 저장 공간. */
export function setUserScope(userId: string | null): void {
  scope = userId ? 'u_' + userId + '_' : '';
}

export const getUserScope = (): string => scope;

/** 접두어를 붙인 실제 저장 키 */
const K = (name: string): string => scope + name;

/** 해당 접두어로 시작하는 키만 골라낸다 (초기화·집계용) */
function ownKeys(prefix: string): string[] {
  const full = scope + prefix;
  const out: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.indexOf(full) === 0) out.push(key);
    }
  } catch {
    return [];
  }
  return out;
}

/* ---------- 기록이 바뀌었다는 신호 (cloud.ts 가 서버 저장을 예약한다) ---------- */

type ProgressListener = () => void;
let listener: ProgressListener | null = null;
/** applyProgress 처럼 대량으로 덮어쓰는 동안에는 신호를 잠시 끈다 */
let quiet = false;

export function setProgressListener(next: ProgressListener | null): void {
  listener = next;
}

function changed(): void {
  if (quiet) return;
  if (listener) listener();
}

/* ---------- OPIc 배경 설문 저장 (v3.6.17) ----------
   오프라인에서도 기기(localStorage, 로그인하면 사용자별 칸)에 남고,
   온라인·로그인 상태에서는 changed() 신호로 cloud 가 서버에 올린다.
   예전 단일 키(es_opic_survey)에 있던 답은 처음 읽을 때 그대로 이어받는다. */
export function loadStoredOpicSurvey(): Record<string, string[]> | null {
  try {
    const raw = localStorage.getItem(K(K_OPIC_SURVEY)) ?? (scope ? localStorage.getItem(K_OPIC_SURVEY) : null);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const out: Record<string, string[]> = {};
    Object.entries(parsed).forEach(([key, value]) => {
      if (Array.isArray(value)) out[key] = value.filter((v): v is string => typeof v === 'string');
    });
    return Object.keys(out).length ? out : null;
  } catch {
    return null;
  }
}

export function saveStoredOpicSurvey(answers: Record<string, string[]>): void {
  try {
    localStorage.setItem(K(K_OPIC_SURVEY), JSON.stringify(answers));
  } catch {
    /* 저장 실패해도 화면 흐름은 막지 않는다 */
  }
  changed();
}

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
/** 튜토리얼 학습 완료 — 실전 답변까지 낸 레슨 id (v3.5.2) */
const K_TUT_DONE = 'eng_tut_done_';
/** 내가 직접 추가한 노래 (v3.1.0) — 사용자별 칸에 저장되고 서버 progress 에도 함께 실린다 */
const K_CUSTOM_SONGS = 'eng_custom_songs';
/** OPIc 배경 설문 답 (v3.6.17) — 기기에 저장하고 로그인하면 서버 progress 에도 함께 올린다 */
const K_OPIC_SURVEY = 'es_opic_survey';

export const isDone = (id: string): boolean => localStorage.getItem(K(K_DONE + id)) === '1';
export const isStar = (id: string): boolean => localStorage.getItem(K(K_STAR + id)) === '1';

export function setDone(id: string, on: boolean): void {
  if (on) localStorage.setItem(K(K_DONE + id), '1');
  else localStorage.removeItem(K(K_DONE + id));
  changed();
}

export function setStar(id: string, on: boolean): void {
  if (on) localStorage.setItem(K(K_STAR + id), '1');
  else localStorage.removeItem(K(K_STAR + id));
  changed();
}

/* ---------- 연속 학습일 ---------- */

export function todayKey(): string {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

export function bumpStreak(): void {
  const today = todayKey();
  const last = localStorage.getItem(K('eng_last_date'));
  let streak = Number(localStorage.getItem(K('eng_streak')) || 0);
  if (last === today) return;
  if (last) {
    const diff = (new Date(today).getTime() - new Date(last).getTime()) / 86400000;
    streak = diff === 1 ? streak + 1 : 1;
  } else streak = 1;
  localStorage.setItem(K('eng_streak'), String(streak));
  localStorage.setItem(K('eng_last_date'), today);
  changed();
}

export const getStreak = (): number => Number(localStorage.getItem(K('eng_streak')) || 0);

export const getBestCombo = (): number => Number(localStorage.getItem(K('eng_best_combo')) || 0);

export function saveBestCombo(combo: number): void {
  const best = getBestCombo();
  if (combo > best) {
    localStorage.setItem(K('eng_best_combo'), String(combo));
    changed();
  }
}

/* ---------- 답변 초안 ---------- */

export const getAnswer = (id: string): string => localStorage.getItem(K(K_ANS + id)) || '';

/** 입력할 때마다 저장하고, '피클 정밀 첨삭' 링크가 읽는 초안 키도 함께 남긴다. */
export function saveAnswer(item: LessonItem, value: string): void {
  localStorage.setItem(K(K_ANS + item.id), value);
  localStorage.setItem('eng_draft_id', item.id);
  localStorage.setItem('eng_draft_q', item.qEn);
  localStorage.setItem('eng_draft_a', value);
}

/** 피클이 남겨 둔 교정 노트 (없으면 빈 문자열) */
export const getFeedback = (id: string): string => localStorage.getItem(K(K_FEEDBACK + id)) || '';

/* ---------- 실전 모드: 문항별 마지막 답변 · 제출 기록 ---------- */

export const getExamAnswer = (id: string): string => localStorage.getItem(K(K_EXAM_ANS + id)) || '';

/** 실전 답변을 남긴다. 피클 정밀 첨삭 링크가 읽는 초안 키도 함께 갱신한다. */
export function saveExamAnswer(item: LessonItem, value: string): void {
  localStorage.setItem(K(K_EXAM_ANS + item.id), value);
  localStorage.setItem('eng_draft_id', item.id);
  localStorage.setItem('eng_draft_q', item.qEn);
  localStorage.setItem('eng_draft_a', value);
}

/** 제출 기록 — 최신이 앞. 40건까지만 남긴다. */
export function loadExamLog(): ExamRecord[] {
  try {
    const raw = localStorage.getItem(K(K_EXAM_LOG));
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? (arr as ExamRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveExamRecord(record: ExamRecord): void {
  const list = loadExamLog().filter((x) => x.id !== record.id);
  list.unshift(record);
  localStorage.setItem(K(K_EXAM_LOG), JSON.stringify(list.slice(0, 40)));
  changed();
}

export function removeExamRecord(id: string): void {
  localStorage.setItem(K(K_EXAM_LOG), JSON.stringify(loadExamLog().filter((x) => x.id !== id)));
  changed();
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
  const raw = localStorage.getItem(K(quizKey(prefix, qid)));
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
  localStorage.setItem(K(quizKey(prefix, qid)), JSON.stringify(mark));
  changed();
}

/** 복습에서 맞힌 문제는 마지막 학습 시각만 갱신한다 */
export function touchQuiz(prefix: QuizPrefix, qid: string): void {
  const now = new Date().toISOString();
  const prev = getQuizMark(prefix, qid);
  const mark: QuizMark = { masteredAt: prev?.masteredAt || now, lastReviewedAt: now };
  localStorage.setItem(K(quizKey(prefix, qid)), JSON.stringify(mark));
  changed();
}

export const isWordSolved = (qid: string): boolean => getQuizMark('word', qid) !== null;
export const isPatternSolved = (qid: string): boolean => getQuizMark('pattern', qid) !== null;

/** 맞힌 문제 전부 — internal key(record) 에도 id·시각이 들어 있다 */
export function solvedQuiz(prefix: QuizPrefix): { qid: string; mark: QuizMark }[] {
  const key = prefix === 'word' ? K_WORD_Q : K_PATTERN_Q;
  const out: { qid: string; mark: QuizMark }[] = [];
  ownKeys(key).forEach((k) => {
    const qid = k.slice((scope + key).length);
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
  ownKeys(K_WORD_Q).concat(ownKeys(K_PATTERN_Q)).forEach((k) => localStorage.removeItem(k));
  changed();
}

/** 한 종류만 초기화 — 단어/문장 패턴 화면의 '맞힌 문제 초기화' */
export function resetSolved(prefix: QuizPrefix): void {
  ownKeys(prefix === 'word' ? K_WORD_Q : K_PATTERN_Q).forEach((k) => localStorage.removeItem(k));
  changed();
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
    const raw = localStorage.getItem(K(K_TUTORIAL_LOG));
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
  localStorage.setItem(K(K_TUTORIAL_LOG), JSON.stringify(list.slice(0, 60)));
  localStorage.setItem('eng_draft_id', record.id);
  localStorage.setItem('eng_draft_q', record.qEn);
  localStorage.setItem('eng_draft_a', record.answer);
  changed();
}

export function removeTutorialRecord(id: string): void {
  localStorage.setItem(K(K_TUTORIAL_LOG), JSON.stringify(loadTutorialLog().filter((x) => x.id !== id)));
  changed();
}

/* ---------- 튜토리얼 학습 완료 ----------
   튜토리얼 5단계에서 실전 답변을 제출하면 그 레슨(mode+catId+sitId 의 lesson.id)을
   학습 완료로 남긴다. 같은 레슨을 다시 제출해도 한 번만 센다. */

export const isTutDone = (lessonId: string): boolean =>
  Boolean(lessonId) && localStorage.getItem(K(K_TUT_DONE + lessonId)) === '1';

/** 레슨 하나를 학습 완료로 남긴다 — 이미 완료였으면 false (중복 저장 방지) */
export function markTutDone(lessonId: string): boolean {
  if (!lessonId || isTutDone(lessonId)) return false;
  localStorage.setItem(K(K_TUT_DONE + lessonId), '1');
  changed();
  return true;
}

/** 완료한 레슨 id 전부 */
export const tutDoneIds = (): string[] => ownKeys(K_TUT_DONE).map((k) => k.slice((scope + K_TUT_DONE).length));

/** ✨ AI에게 검토 받은 결과를 그 답변 한 건에 붙인다 (v3.4.0) */
export function saveTutorialAiReview(id: string, review: AiReview): void {
  const list = loadTutorialLog();
  const i = list.findIndex((x) => x.id === id);
  if (i < 0) return;
  list[i] = { ...list[i], aiReview: review };
  localStorage.setItem(K(K_TUTORIAL_LOG), JSON.stringify(list.slice(0, 60)));
  changed();
}

/** ✨ AI에게 검토 받은 결과를 실전 기록 한 건에 붙인다 — 기록 메뉴에서 다시 본다 (v3.4.0) */
export function saveExamAiReview(id: string, review: AiReview): void {
  const list = loadExamLog();
  const i = list.findIndex((x) => x.id === id);
  if (i < 0) return;
  list[i] = { ...list[i], aiReview: review };
  localStorage.setItem(K(K_EXAM_LOG), JSON.stringify(list.slice(0, 40)));
  changed();
}

/* ---------- 내 노래 — 사용자가 직접 추가한 곡 (v3.1.0) ----------
   가사는 저작권이 있어 앱에 싣지 않는다. 사용자가 붙여넣은 곡만 이 사람의 저장 공간에
   남기고, 로그인하면 es_user_progress.progress.eng_custom_songs 로 함께 올려 다른
   기기에서도 같은 곡을 본다. */

/** 붙여넣은 가사·대사 한 줄 — 한글 해석(ko)은 자동으로 붙는다 */
export interface CustomSongLine {
  en: string;
  /** 자동으로 붙인 한글 해석 — 번역에 실패한 줄은 '' 이고 나중에 다시 시도한다 */
  ko: string;
  /** [Intro] · [Verse 1] 처럼 대괄호로 적은 구간 이름 */
  part?: string;
  /** 대화 모드에서 이 줄을 말하는 사람 — '직원: How can I help you?' 의 앞부분 (v3.2.0) */
  speaker?: string;
  /** AI 자동생성이 함께 만든 해설(배울 점) — 있으면 말풍선 해설로 그대로 쓴다 (v3.6.7) */
  note?: string;
}

/** AI 자동생성이 함께 만든 연습 문항 (v3.6.7) */
export interface CustomSongQuiz {
  q: string;
  options: string[];
  /** 정답 번호 (0부터) */
  answer: number;
  why: string;
}

/**
 * 내가 추가한 항목 한 곡 — TutorialLesson.id 이자 카테고리 id 로도 쓴다.
 * v3.2.0 부터 노래뿐 아니라 모든 모드의 다이얼로그도 같은 모양으로 담는다.
 */
export interface CustomSong {
  /** 'custom-song-…' */
  id: string;
  title: string;
  /** 사용자가 붙여넣은 가사·대사 원문 — 해석을 다시 붙일 때도 이 값을 쓴다 */
  lyrics: string;
  lines: CustomSongLine[];
  createdAt: number;
  updatedAt: number;
  /** 해석을 못 붙인 줄 수 (0 이면 다시 시도할 필요가 없다) */
  pending: number;
  /** 어느 모드에서 만든 항목인지 — 없으면 v3.1.0 의 노래 (v3.2.0) */
  mode?: CustomItemMode;
  /**
   * 이 항목이 들어가는 내 카테고리 id (v3.3.0).
   * 없으면 항목 하나가 카테고리 하나(v3.2.0 방식),
   * 기본 카테고리 id(airport 등)면 그 카테고리의 다른 대화로 붙는다.
   */
  catId?: string;
  /** 내가 만든 빈 카테고리 한 칸 (v3.3.0) — lines 가 비어 있고 대화는 따로 담긴다 */
  isCategory?: boolean;
  /** AI 자동생성이 함께 만든 연습 문항 — 없으면 줄에서 자동으로 만든다 (v3.6.7) */
  quiz?: CustomSongQuiz[];
}

/** 저장된 값 하나를 안전한 모양으로 — 깨진 항목은 버린다 */
function asCustomSong(raw: unknown): CustomSong | null {
  const o = asRecord(raw);
  const id = typeof o.id === 'string' ? o.id.trim() : '';
  const title = typeof o.title === 'string' ? o.title.trim() : '';
  if (!id || !title) return null;
  const lines: CustomSongLine[] = [];
  asArray(o.lines).forEach((item) => {
    const line = asRecord(item);
    const en = typeof line.en === 'string' ? line.en.trim() : '';
    if (!en) return;
    const ko = typeof line.ko === 'string' ? line.ko.trim() : '';
    const part = typeof line.part === 'string' && line.part.trim() ? line.part.trim() : undefined;
    const speaker = typeof line.speaker === 'string' && line.speaker.trim() ? line.speaker.trim() : undefined;
    const note = typeof line.note === 'string' && line.note.trim() ? line.note.trim() : undefined;
    lines.push({
      en,
      ko,
      ...(part ? { part } : {}),
      ...(speaker ? { speaker } : {}),
      ...(note ? { note } : {}),
    });
  });
  const quiz: CustomSongQuiz[] = [];
  asArray(o.quiz).forEach((item) => {
    const row = asRecord(item);
    const q = typeof row.q === 'string' ? row.q.trim() : '';
    const options = asArray(row.options).map((v) => String(v).trim()).filter(Boolean);
    const answer = typeof row.answer === 'number' ? row.answer : -1;
    if (!q || options.length < 2 || answer < 0 || answer >= options.length) return;
    quiz.push({ q, options, answer, why: typeof row.why === 'string' ? row.why.trim() : '' });
  });
  const isCategory = o.isCategory === true;
  if (!lines.length && !isCategory) return null;
  const createdAt = typeof o.createdAt === 'number' ? o.createdAt : Date.now();
  const catId = typeof o.catId === 'string' && o.catId.trim() ? o.catId.trim() : undefined;
  return {
    id,
    title,
    lyrics: typeof o.lyrics === 'string' ? o.lyrics : '',
    lines,
    createdAt,
    updatedAt: typeof o.updatedAt === 'number' ? o.updatedAt : createdAt,
    pending: lines.filter((l) => !l.ko).length,
    mode: asCustomItemMode(o.mode),
    ...(catId ? { catId } : {}),
    ...(isCategory ? { isCategory: true } : {}),
    ...(quiz.length ? { quiz } : {}),
  };
}

/** 지금 저장 공간의 내 노래 — 최근에 만든 곡이 앞 */
export function loadCustomSongs(): CustomSong[] {
  try {
    const raw = localStorage.getItem(K(K_CUSTOM_SONGS));
    const arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return [];
    return arr.map(asCustomSong).filter((s): s is CustomSong => s !== null);
  } catch {
    return [];
  }
}

/** 내 노래 한 곡을 저장한다 (같은 id 는 덮어쓴다). 바뀌면 계정으로도 올라간다. */
export function saveCustomSong(song: CustomSong): void {
  const list = loadCustomSongs().filter((s) => s.id !== song.id);
  list.unshift(song);
  localStorage.setItem(K(K_CUSTOM_SONGS), JSON.stringify(list.slice(0, 60)));
  changed();
}

/** 내 노래 한 곡을 지운다 — 되돌릴 수 없다 */
export function removeCustomSong(id: string): void {
  localStorage.setItem(K(K_CUSTOM_SONGS), JSON.stringify(loadCustomSongs().filter((s) => s.id !== id)));
  changed();
}

/* ---------- 탭 기억 (세션) ---------- */

/** 이번 판에서 마지막으로 보던 화면 — 처음 열면 대시보드부터. */
export const getSessionTab = (): string => sessionStorage.getItem('eng_tab') || 'dashboard';
export const setSessionTab = (tab: string): void => sessionStorage.setItem('eng_tab', tab);

/* ---------- 학습 기록 초기화 ---------- */

/** 초기화할 수 있는 학습 기록 항목 */
export type ResetItem =
  | 'tutorial'
  | 'words'
  | 'patterns'
  | 'exam'
  | 'tutorialLog'
  | 'sentences'
  | 'streak';

export const ALL_RESET_ITEMS: ResetItem[] = [
  'tutorial',
  'words',
  'patterns',
  'exam',
  'tutorialLog',
  'sentences',
  'streak',
];

/** 고른 항목만 초기화 — 기록 화면 체크박스 팝업이 쓴다 */
export function resetProgressItems(items: ResetItem[]): void {
  const want = new Set(items);
  const matches = (bare: string): boolean =>
    (want.has('tutorial') && bare.indexOf(K_TUT_DONE) === 0) ||
    (want.has('words') && bare.indexOf(K_WORD_Q) === 0) ||
    (want.has('patterns') && bare.indexOf(K_PATTERN_Q) === 0) ||
    (want.has('exam') && (bare.indexOf(K_EXAM_ANS) === 0 || bare === K_EXAM_LOG)) ||
    (want.has('tutorialLog') &&
      (bare === K_TUTORIAL_LOG ||
        bare === 'eng_draft_id' ||
        bare === 'eng_draft_q' ||
        bare === 'eng_draft_a')) ||
    (want.has('sentences') &&
      (bare.indexOf(K_DONE) === 0 ||
        bare.indexOf(K_STAR) === 0 ||
        bare.indexOf(K_ANS) === 0 ||
        bare.indexOf(K_FEEDBACK) === 0 ||
        bare === 'eng_gen_saved' ||
        bare === 'eng_gen_recent')) ||
    (want.has('streak') &&
      (bare === 'eng_streak' || bare === 'eng_last_date' || bare === 'eng_best_combo'));
  try {
    const drop: string[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || key.indexOf(scope) !== 0) continue;
      if (matches(key.slice(scope.length))) drop.push(key);
    }
    drop.forEach((k) => localStorage.removeItem(k));
  } catch {
    /* 저장소를 못 읽어도 화면은 그대로 돈다 */
  }
  changed();
}

export function resetProgress(): void {
  resetProgressItems(ALL_RESET_ITEMS);
}

/* ====================================================================
   계정(es_user_progress)과 주고받는 한 벌의 값
   ==================================================================== */

/** 로그인한 계정의 DB progress 칸에 담기는 모양 (jsonb) */
export interface ProgressBundle {
  /** 마스터한 문장 id */
  eng_done: string[];
  /** 별표한 문장 id */
  eng_stars: string[];
  /** 맞힌 단어 — qid 별 { masteredAt, lastReviewedAt } */
  eng_words_mastered: Record<string, QuizMark>;
  /** 맞힌 문장 패턴 — qid 별 { masteredAt, lastReviewedAt } */
  eng_patterns_mastered: Record<string, QuizMark>;
  /** 튜토리얼 실전 답변 (최신 30건) */
  eng_tutorial_log: TutorialRecord[];
  /** 튜토리얼 학습 완료 레슨 id (v3.5.2) */
  eng_tut_done: string[];
  /** 실전 모드 제출 기록 (최신 20건) */
  eng_exam_log: ExamRecord[];
  eng_streak: number;
  eng_last_date: string;
  eng_best_combo: number;
  /** 사용자가 직접 추가한 노래 (v3.1.0) — 다른 기기에서도 그대로 보이게 함께 올린다 */
  eng_custom_songs: CustomSong[];
  /** OPIc 배경 설문 답 (v3.6.17) — 없으면 null, 다른 기기에서도 같은 설문으로 출제하게 함께 올린다 */
  eng_opic_survey: Record<string, string[]> | null;
  /** 이 값 묶음의 판 (나중에 모양을 바꿀 때 쓴다) — 2 부터 eng_custom_songs, 3 부터 eng_tut_done 포함 */
  v: number;
}

/** 기록 화면·다른 사람 기록에 보이는 요약 — DB stats 칸에 담긴다 */
export interface ProgressStats {
  /** 원본 300문장 중 마스터한 수 — 옛 기준(남겨 둔다) */
  done: number;
  total: number;
  words: number;
  wordsTotal: number;
  patterns: number;
  patternsTotal: number;
  /** 튜토리얼 5단계 실전 답변 건수 */
  tutorial: number;
  /** 튜토리얼 레슨 완료 수 / 전체 레슨 수 — 레벨 기준 (v3.5.3) */
  tutDone: number;
  tutTotal: number;
  exam: number;
  streak: number;
  bestCombo: number;
  /** 마지막 학습일 YYYY-MM-DD (없으면 '') */
  lastStudyDay: string;
  /** 지금 레벨 — 튜토리얼 레슨 완료 비율로 매긴다 (v3.5.3) */
  level: string;
}

/** 지금 저장 공간의 기록을 한 벌로 뽑는다 (DB 로 보낼 때) */
export function exportProgress(): ProgressBundle {
  const words: Record<string, QuizMark> = {};
  solvedQuiz('word').forEach(({ qid, mark }) => {
    words[qid] = mark;
  });
  const patterns: Record<string, QuizMark> = {};
  solvedQuiz('pattern').forEach(({ qid, mark }) => {
    patterns[qid] = mark;
  });
  return {
    eng_done: ALL_DONE_IDS(),
    eng_stars: ALL_STAR_IDS(),
    eng_words_mastered: words,
    eng_patterns_mastered: patterns,
    eng_tutorial_log: loadTutorialLog().slice(0, 30),
    eng_tut_done: tutDoneIds(),
    eng_exam_log: loadExamLog().slice(0, 20),
    eng_streak: getStreak(),
    eng_last_date: localStorage.getItem(K('eng_last_date')) || '',
    eng_best_combo: getBestCombo(),
    eng_custom_songs: loadCustomSongs(),
    eng_opic_survey: loadStoredOpicSurvey(),
    v: 3,
  };
}

function ALL_DONE_IDS(): string[] {
  return ownKeys(K_DONE).map((k) => k.slice((scope + K_DONE).length));
}

function ALL_STAR_IDS(): string[] {
  return ownKeys(K_STAR).map((k) => k.slice((scope + K_STAR).length));
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

/**
 * 서버에서 받은 한 벌을 지금 저장 공간에 그대로 덮어쓴다.
 * (덮어쓰기 전에 그 공간의 기록을 지우므로 서버가 기준이 된다)
 */
export function applyProgress(raw: unknown): void {
  const p = asRecord(raw);
  /** 서버 기록에 내 노래가 들어 있었는지 — 없으면 이 기기의 곡을 올려 준다 */
  let serverHadSongs = false;
  let serverHadSurvey = false;
  quiet = true;
  try {
    clearScope();
    asArray(p.eng_done).forEach((id) => {
      if (typeof id === 'string' && id) localStorage.setItem(K(K_DONE + id), '1');
    });
    asArray(p.eng_stars).forEach((id) => {
      if (typeof id === 'string' && id) localStorage.setItem(K(K_STAR + id), '1');
    });
    const putMarks = (prefix: QuizPrefix, value: unknown) => {
      const marks = asRecord(value);
      Object.keys(marks).forEach((qid) => {
        const mark = asRecord(marks[qid]);
        const masteredAt = typeof mark.masteredAt === 'string' ? mark.masteredAt : '';
        const lastReviewedAt = typeof mark.lastReviewedAt === 'string' ? mark.lastReviewedAt : masteredAt;
        localStorage.setItem(K(quizKey(prefix, qid)), JSON.stringify({ masteredAt, lastReviewedAt }));
      });
    };
    putMarks('word', p.eng_words_mastered);
    putMarks('pattern', p.eng_patterns_mastered);
    localStorage.setItem(K(K_TUTORIAL_LOG), JSON.stringify(asArray(p.eng_tutorial_log).slice(0, 60)));
    asArray(p.eng_tut_done).forEach((id) => {
      if (typeof id === 'string' && id) localStorage.setItem(K(K_TUT_DONE + id), '1');
    });
    localStorage.setItem(K(K_EXAM_LOG), JSON.stringify(asArray(p.eng_exam_log).slice(0, 40)));
    if (typeof p.eng_streak === 'number') localStorage.setItem(K('eng_streak'), String(p.eng_streak));
    if (typeof p.eng_last_date === 'string' && p.eng_last_date) localStorage.setItem(K('eng_last_date'), p.eng_last_date);
    if (typeof p.eng_best_combo === 'number') localStorage.setItem(K('eng_best_combo'), String(p.eng_best_combo));
    /* 내 노래 — 서버 값이 있으면 그 곡들로 맞춘다. 없으면(옛 기록) 이 기기의 곡을 그대로 두고 올린다. */
    /* OPIc 배경 설문 — 서버 값이 있으면 그 설문으로 맞춘다. 없으면(옛 기록) 이 기기의 설문을 그대로 두고 올린다. */
    const survey = asRecord(p.eng_opic_survey);
    if (Object.keys(survey).length) {
      const clean: Record<string, string[]> = {};
      Object.entries(survey).forEach(([key, value]) => {
        if (Array.isArray(value)) clean[key] = value.filter((v): v is string => typeof v === 'string');
      });
      if (Object.keys(clean).length) {
        localStorage.setItem(K(K_OPIC_SURVEY), JSON.stringify(clean));
        serverHadSurvey = true;
      }
    }
    if (Array.isArray(p.eng_custom_songs)) {
      const songs = p.eng_custom_songs.map(asCustomSong).filter((s): s is CustomSong => s !== null);
      localStorage.setItem(K(K_CUSTOM_SONGS), JSON.stringify(songs));
      serverHadSongs = true;
    }
  } finally {
    quiet = false;
  }
  /* 서버 기록에 내 노래 칸이 아직 없으면, 이 기기에 있던 곡을 계정으로 올린다 */
  if (!serverHadSongs && loadCustomSongs().length) changed();
  /* 서버 기록에 설문 칸이 아직 없으면, 이 기기에 있던 설문을 계정으로 올린다 */
  if (!serverHadSurvey && loadStoredOpicSurvey()) changed();
}

/** 지금 저장 공간만 비운다(다른 사람·비로그인 공간은 건드리지 않는다) */
function clearScope(): void {
  const drop: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || key.indexOf(scope) !== 0) continue;
      const bare = key.slice(scope.length);
      if (
        bare.indexOf(K_DONE) === 0 ||
        bare.indexOf(K_STAR) === 0 ||
        bare.indexOf(K_WORD_Q) === 0 ||
        bare.indexOf(K_PATTERN_Q) === 0 ||
        bare.indexOf(K_TUT_DONE) === 0 ||
        bare === K_TUTORIAL_LOG ||
        bare === K_EXAM_LOG ||
        bare === 'eng_streak' ||
        bare === 'eng_last_date' ||
        bare === 'eng_best_combo'
      ) {
        drop.push(key);
      }
      /* 내 노래·OPIc 설문은 지우지 않는다 — 서버 값이 있으면 applyProgress 가 덮어쓴다 */
    }
  } catch {
    /* 무시 */
  }
  drop.forEach((k) => localStorage.removeItem(k));
}

/** 지금 저장 공간에 남은 학습 기록이 있는지 */
export function hasProgress(): boolean {
  if (ownKeys(K_DONE).length || ownKeys(K_STAR).length) return true;
  if (ownKeys(K_WORD_Q).length || ownKeys(K_PATTERN_Q).length) return true;
  if (ownKeys(K_TUT_DONE).length) return true;
  if (loadTutorialLog().length || loadExamLog().length) return true;
  return false;
}

/**
 * 비로그인으로 이 기기에 쌓인 기록을 지금(로그인) 공간으로 복사한다.
 * 처음 로그인한 사람이 "내 기록이 사라졌다"고 느끼지 않게 하는 한 번짜리 이사.
 * 비로그인 기록은 지우지 않는다(로그아웃하면 그대로 다시 보인다).
 */
export function copyGuestProgress(): boolean {
  if (scope === '') return false;
  let copied = 0;
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || key.indexOf('u_') === 0) continue;
      if (key.indexOf('eng_draft_') === 0) continue;
      const bare = key;
      const isProgressKey =
        bare.indexOf(K_DONE) === 0 ||
        bare.indexOf(K_STAR) === 0 ||
        bare.indexOf(K_WORD_Q) === 0 ||
        bare.indexOf(K_PATTERN_Q) === 0 ||
        bare.indexOf(K_TUT_DONE) === 0 ||
        bare === K_TUTORIAL_LOG ||
        bare === K_EXAM_LOG ||
        bare === K_CUSTOM_SONGS ||
        bare === K_OPIC_SURVEY ||
        bare === 'eng_streak' ||
        bare === 'eng_last_date' ||
        bare === 'eng_best_combo';
      if (!isProgressKey) continue;
      const value = localStorage.getItem(key);
      if (value !== null && localStorage.getItem(scope + key) === null) {
        localStorage.setItem(scope + key, value);
        copied += 1;
      }
    }
  } catch {
    return copied > 0;
  }
  return copied > 0;
}

/** 지금 저장 공간의 요약 — DB stats 칸·다른 사람 기록 카드가 읽는다 */
export function progressStats(totals: {
  total: number;
  wordsTotal: number;
  patternsTotal: number;
  /** 튜토리얼 레슨 진행 (v3.5.3) — 레벨을 레슨 비율로 매긴다 */
  lessons?: { done: number; total: number };
}): ProgressStats {
  const done = ALL_DONE_IDS().length;
  const words = countSolved('word');
  const patterns = countSolved('pattern');
  const tutorial = loadTutorialLog();
  const exam = loadExamLog();
  const days: string[] = [];
  const last = localStorage.getItem(K('eng_last_date')) || '';
  if (last) days.push(last);
  tutorial.forEach((r) => days.push(dayLabel(new Date(r.at).toISOString())));
  exam.forEach((r) => days.push(dayLabel(new Date(r.at).toISOString())));
  const lastStudyDay = days.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().pop() || '';
  /* v3.5.3 — 레벨은 옛 300문장 비율이 아니라 튜토리얼 레슨 비율로 매긴다 */
  const lessons = totals.lessons ?? { done: 0, total: 0 };
  return {
    done,
    total: totals.total,
    words,
    wordsTotal: totals.wordsTotal,
    patterns,
    patternsTotal: totals.patternsTotal,
    tutorial: tutorial.length,
    tutDone: lessons.done,
    tutTotal: lessons.total,
    exam: exam.length,
    streak: getStreak(),
    bestCombo: getBestCombo(),
    lastStudyDay,
    level: lessonLevel(lessons.done, lessons.total).name,
  };
}
