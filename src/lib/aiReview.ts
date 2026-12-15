import type { AiReview } from './types';

/* ==================== AI 검토 — Google Gemini 무료 API ====================
   실전에서 낸 답변을 질문·모범 답안과 함께 제미나이에 보내
   **잘한 점 / 못한 점 / 보완점 / 자연스러운 수정 문장** 을 한국어 JSON 으로 받는다.

   · 키와 모델은 **이 기기의 localStorage(eng_gemini_key · eng_gemini_model)** 에만 둔다.
     계정(es_user_progress)·공유 표·git 어디에도 올리지 않는다 (exportProgress 목록에 없다).
   · 키가 없으면 호출하지 않고, 화면은 ⚙️ 설정 안내로 끝난다.
   · 429·오류면 한 번 더 gemini-2.5-flash-lite 로 시도하고, 그래도 안 되면 안내 문구를 돌려준다.
   · 사용자가 고른 모델(GEMINI_MODELS)로 부르고, 폴백만 flash-lite 로 내려간다. */

export interface GeminiModel {
  id: string;
  /** 화면에 보이는 이름 */
  label: string;
  /** 한 줄 설명 — 무료 한도·속도 */
  note: string;
}

export const GEMINI_MODELS: GeminiModel[] = [
  { id: 'gemini-2.5-flash', label: 'gemini-2.5-flash', note: '기본 · 추천' },
  { id: 'gemini-2.5-flash-lite', label: 'gemini-2.5-flash-lite', note: '빠름 · 무료 한도 넉넉' },
  { id: 'gemini-2.5-pro', label: 'gemini-2.5-pro', note: '정밀 · 무료 한도 적음' },
];

export const DEFAULT_MODEL = 'gemini-2.5-flash';
/** 429·오류 때 마지막으로 기대는 모델 */
export const FALLBACK_MODEL = 'gemini-2.5-flash-lite';

/** API 키를 발급받는 곳 — 화면에 그대로 보여 준다 */
export const API_KEY_URL = 'https://aistudio.google.com/apikey';

const K_KEY = 'eng_gemini_key';
const K_MODEL = 'eng_gemini_model';
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/';

/* ---------- 이 기기에만 두는 값 ---------- */

export function getApiKey(): string {
  try {
    return (localStorage.getItem(K_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function setApiKey(key: string): void {
  const value = String(key || '').trim();
  try {
    if (value) localStorage.setItem(K_KEY, value);
    else localStorage.removeItem(K_KEY);
  } catch {
    /* 저장 공간이 막혀 있으면 그냥 넘어간다 */
  }
}

export function clearApiKey(): void {
  try {
    localStorage.removeItem(K_KEY);
  } catch {
    /* 무시 */
  }
}

export const hasApiKey = (): boolean => getApiKey().length > 0;

/** 고른 모델 — 모르는 값이면 기본 모델 */
export function getModel(): string {
  let id = '';
  try {
    id = localStorage.getItem(K_MODEL) || '';
  } catch {
    id = '';
  }
  return GEMINI_MODELS.some((m) => m.id === id) ? id : DEFAULT_MODEL;
}

export function setModel(id: string): void {
  const value = GEMINI_MODELS.some((m) => m.id === id) ? id : DEFAULT_MODEL;
  try {
    localStorage.setItem(K_MODEL, value);
  } catch {
    /* 무시 */
  }
}

/** 화면에 보여 줄 모델 이름 — 설명까지 한 줄로 */
export function modelNote(id: string): string {
  const found = GEMINI_MODELS.find((m) => m.id === id);
  return found ? found.note : '';
}

/* ---------- 프롬프트 ---------- */

export interface AiReviewInput {
  question: string;
  modelAnswer: string;
  userAnswer: string;
}

const SYSTEM = [
  '너는 한국인 학습자의 영어 말하기(OPIc·일상 회화) 답변을 봐 주는 영어 코치다.',
  '질문과 모범 답안에 견주어 학습자의 답변을 한국어로 짧고 구체적으로 정리한다.',
  '잘한 점은 실제로 잘한 것만, 못한 점은 고칠 곳만, 보완점은 바로 따라 할 수 있는 표현으로 쓴다.',
  '설명은 모두 한국어로 쓰고, 영어 표현을 인용할 때만 영어를 그대로 둔다.',
  'corrected 에는 학습자 답변을 뜻을 바꾸지 않고 자연스럽게 다듬은 영어 문장 하나를 넣는다.',
].join(' ');

/** '질문·답변 프롬프트 복사' 버튼이 복사하는 글 — 다른 AI 에 붙여 넣어도 된다 */
export function buildPrompt(input: AiReviewInput): string {
  return [
    SYSTEM,
    '',
    '질문: ' + (input.question || ''),
    '모범 답안: ' + (input.modelAnswer || '(없음)'),
    '내 답변: ' + (input.userAnswer || ''),
    '',
    '위 답변을 잘한 점 · 못한 점 · 보완점 · 자연스러운 수정 문장으로 정리해 줘.',
    'JSON 만 출력: {"good": [], "weak": [], "fix": [], "corrected": ""}',
  ].join('\n');
}

/* ---------- 호출 ---------- */

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    good: { type: 'ARRAY', items: { type: 'STRING' } },
    weak: { type: 'ARRAY', items: { type: 'STRING' } },
    fix: { type: 'ARRAY', items: { type: 'STRING' } },
    corrected: { type: 'STRING' },
  },
  required: ['good', 'weak', 'fix', 'corrected'],
};

/** 제미나이가 보낸 상태 코드를 사람 말로 */
function friendly(status: number, model: string): string {
  if (status === 400 || status === 403) return 'API 키가 올바르지 않아요. ⚙️ 설정에서 키를 다시 확인해 주세요.';
  if (status === 404) return `${model} 모델을 이 키로 쓸 수 없어요. ⚙️ 설정에서 다른 모델을 골라 주세요.`;
  if (status === 429) return '무료 사용량 한도에 걸렸어요. 잠시 뒤에 다시 누르거나 ⚙️ 설정에서 gemini-2.5-flash-lite 로 바꿔 보세요.';
  if (status >= 500) return '제미나이 쪽이 잠시 응답하지 않아요. 조금 뒤에 다시 눌러 주세요.';
  return `AI 검토에 실패했어요 (${status}). 잠시 뒤에 다시 눌러 주세요.`;
}

interface GeminiResponse {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
}

function textOf(json: GeminiResponse): string {
  const parts = json?.candidates?.[0]?.content?.parts || [];
  return parts.map((p) => p.text || '').join('').trim();
}

/** JSON 본문 → AiReview (코드블록·앞뒤 잡음이 있어도 읽는다) */
export function parseReview(raw: string, model: string): AiReview {
  const text = String(raw || '')
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim();
  let obj: Partial<AiReview> = {};
  try {
    obj = JSON.parse(text) as Partial<AiReview>;
  } catch {
    /* JSON 이 아니면 아래에서 문단으로라도 나눈다 */
  }
  const lines = (value: unknown): string[] =>
    Array.isArray(value) ? value.map((v) => String(v).trim()).filter(Boolean).slice(0, 5) : [];
  const review: AiReview = {
    good: lines(obj.good),
    weak: lines(obj.weak),
    fix: lines(obj.fix),
    corrected: typeof obj.corrected === 'string' ? obj.corrected.trim() : '',
    model,
    at: Date.now(),
  };
  if (!review.good.length && !review.weak.length && !review.fix.length && text) {
    /* 모양이 깨져 왔을 때 최소한 AI 가 쓴 글은 보여 준다 */
    review.fix = [text.slice(0, 400)];
  }
  return review;
}

async function callModel(model: string, apiKey: string, input: AiReviewInput): Promise<AiReview> {
  const res = await fetch(`${ENDPOINT}${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: buildPrompt(input) }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
      },
    }),
  });
  if (!res.ok) {
    const err = new Error(friendly(res.status, model)) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  const json = (await res.json()) as GeminiResponse;
  const review = parseReview(textOf(json), model);
  if (!review.good.length && !review.weak.length && !review.fix.length) {
    throw new Error('AI 가 검토 결과를 비워서 보냈어요. 다시 눌러 주세요.');
  }
  return review;
}

/**
 * 고른 모델로 AI 검토를 받는다.
 * 실패하면(429·5xx·모델 문제) 고른 모델이 flash-lite 가 아닐 때만 flash-lite 로 한 번 더.
 */
export async function requestAiReview(args: AiReviewInput & { apiKey: string; model?: string }): Promise<AiReview> {
  const apiKey = String(args.apiKey || '').trim();
  if (!apiKey) throw new Error('⚙️ 설정에서 무료 Gemini API 키를 먼저 넣어 주세요.');
  const model = args.model && GEMINI_MODELS.some((m) => m.id === args.model) ? args.model : DEFAULT_MODEL;
  const input: AiReviewInput = {
    question: args.question,
    modelAnswer: args.modelAnswer,
    userAnswer: args.userAnswer,
  };
  try {
    return await callModel(model, apiKey, input);
  } catch (first) {
    const status = (first as { status?: number }).status;
    const keyProblem = status === 400 || status === 403 || status === 404;
    if (model === FALLBACK_MODEL || keyProblem) throw first;
    /* 한도·서버 문제 — 가벼운 모델로 한 번 더 */
    try {
      return await callModel(FALLBACK_MODEL, apiKey, input);
    } catch {
      throw first;
    }
  }
}
