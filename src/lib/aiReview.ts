import type { AiReview } from './types';

/* ==================== AI 검토 — Codex·Claude·Gemini (리치봉봉 AI 연결 방식) ====================
   실전에서 낸 답변을 질문·모범 답안과 함께 고른 AI에 보내
   **잘한 점 / 못한 점 / 보완점 / 자연스러운 수정 문장** 을 한국어 JSON 으로 받는다.

   · 키와 모델은 **이 기기의 localStorage** 에만 둔다 (Gemini는 기존 eng_gemini_key · eng_gemini_model 그대로).
     계정(es_user_progress)·공유 표·git 어디에도 올리지 않는다 (exportProgress 목록에 없다).
   · 키가 없으면 호출하지 않고, 화면은 ⚙️ 설정 안내로 끝난다.
   · v3.4.1 — ① 키로 실제 쓸 수 있는 모델 목록을 받아오고(ListModels),
     ② 고른 모델이 404 면 다른 flash 계열로 **자동으로 다시 시도**하며,
     ③ Google 이 준 error.message 를 안내에 함께 보여 준다. */

export interface GeminiModel {
  id: string;
  /** 화면에 보이는 이름 */
  label: string;
  /** 한 줄 설명 — 무료 한도·속도 */
  note: string;
}

/** 기본 후보 — 키로 목록을 받아오기 전에도 이 중에서 고를 수 있다 */
export const GEMINI_MODELS: GeminiModel[] = [
  { id: 'gemini-2.5-flash', label: 'gemini-2.5-flash', note: '기본 · 추천' },
  { id: 'gemini-2.5-flash-lite', label: 'gemini-2.5-flash-lite', note: '빠름 · 무료 한도 넉넉' },
  { id: 'gemini-2.0-flash', label: 'gemini-2.0-flash', note: '2.0 세대 · 안정적' },
  { id: 'gemini-2.0-flash-lite', label: 'gemini-2.0-flash-lite', note: '2.0 세대 · 가벼움' },
  { id: 'gemini-1.5-flash', label: 'gemini-1.5-flash', note: '1.5 세대 · 넓은 호환' },
  { id: 'gemini-2.5-pro', label: 'gemini-2.5-pro', note: '정밀 · 무료 한도 적음' },
];

export const DEFAULT_MODEL = 'gemini-2.5-flash';
/** 404(모델 없음)·429(한도)일 때 차례로 시도하는 모델 — 가벼운 flash 계열부터 */
export const FALLBACK_MODELS = [
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-1.5-flash',
  'gemini-1.5-flash-8b',
];
/** 429·오류 때 마지막으로 기대는 모델 */
export const FALLBACK_MODEL = 'gemini-2.5-flash-lite';

/** API 키를 발급받는 곳 — 화면에 그대로 보여 준다 */
export const API_KEY_URL = 'https://aistudio.google.com/apikey';

const K_KEY = 'eng_gemini_key';
const K_MODEL = 'eng_gemini_model';
/** 키로 받아온 실제 모델 목록 (v3.4.1) */
const K_MODELS = 'eng_gemini_models';
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/';

/* ---------- AI 연결 (리치봉봉과 같은 제공자 선택) ---------- */

export type AiProvider = 'codex' | 'claude' | 'gemini';

export const AI_PROVIDERS: { id: AiProvider; label: string; keyLabel: string }[] = [
  { id: 'codex', label: 'Codex', keyLabel: 'Codex (OpenAI) API 키' },
  { id: 'claude', label: 'Claude', keyLabel: 'Claude (Anthropic) API 키' },
  { id: 'gemini', label: 'Gemini', keyLabel: 'Gemini API 키' },
];

export const providerLabel = (provider: AiProvider): string =>
  AI_PROVIDERS.find((item) => item.id === provider)?.label ?? provider;

export const DEFAULT_MODELS: Record<AiProvider, string> = {
  codex: 'gpt-5-codex',
  claude: 'claude-sonnet-4-5',
  gemini: DEFAULT_MODEL,
};

const PROVIDER_KEY = 'eng_ai_provider';
const KEY_STORE: Record<AiProvider, string> = {
  codex: 'eng_codex_key',
  claude: 'eng_claude_key',
  gemini: K_KEY,
};
const MODEL_STORE: Record<AiProvider, string> = {
  codex: 'eng_codex_model',
  claude: 'eng_claude_model',
  gemini: K_MODEL,
};

const readStore = (name: string): string => {
  try { return (localStorage.getItem(name) || '').trim(); } catch { return ''; }
};
const writeStore = (name: string, value: string): void => {
  try {
    if (value.trim()) localStorage.setItem(name, value.trim());
    else localStorage.removeItem(name);
  } catch { /* 무시 */ }
};

export interface AiSettings {
  provider: AiProvider;
  keys: Record<AiProvider, string>;
  models: Record<AiProvider, string>;
}

const isProvider = (v: string): v is AiProvider => v === 'codex' || v === 'claude' || v === 'gemini';

export function readAiSettings(): AiSettings {
  const saved = readStore(PROVIDER_KEY);
  return {
    /* 예전에 Gemini 키만 넣어 둔 기기는 Gemini를 쓰는 것으로 본다 */
    provider: isProvider(saved) ? saved : 'gemini',
    keys: { codex: readStore(KEY_STORE.codex), claude: readStore(KEY_STORE.claude), gemini: readStore(KEY_STORE.gemini) },
    models: {
      codex: readStore(MODEL_STORE.codex) || DEFAULT_MODELS.codex,
      claude: readStore(MODEL_STORE.claude) || DEFAULT_MODELS.claude,
      gemini: readStore(MODEL_STORE.gemini) || DEFAULT_MODELS.gemini,
    },
  };
}

export function saveAiSettings(settings: AiSettings): void {
  writeStore(PROVIDER_KEY, settings.provider);
  (Object.keys(KEY_STORE) as AiProvider[]).forEach((provider) => {
    writeStore(KEY_STORE[provider], settings.keys[provider]);
    writeStore(MODEL_STORE[provider], settings.models[provider] || DEFAULT_MODELS[provider]);
  });
}

/** 지금 고른 AI의 키가 있는지 */
export function hasAiKey(): boolean {
  const settings = readAiSettings();
  return settings.keys[settings.provider].length > 0;
}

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

/** 고른 모델 — 저장된 값이 있으면 그대로 (키로 불러온 모델도 고를 수 있다) */
export function getModel(): string {
  let id = '';
  try {
    id = (localStorage.getItem(K_MODEL) || '').trim();
  } catch {
    id = '';
  }
  return id || DEFAULT_MODEL;
}

export function setModel(id: string): void {
  const value = String(id || '').trim() || DEFAULT_MODEL;
  try {
    localStorage.setItem(K_MODEL, value);
  } catch {
    /* 무시 */
  }
}

/** 화면에 보여 줄 모델 이름 — 설명까지 한 줄로 */
export function modelNote(id: string): string {
  const found = knownModels().find((m) => m.id === id);
  return found ? found.note : '';
}

/* ---------- 모델 목록 (v3.4.1 — ListModels) ---------- */

function isModelList(value: unknown): value is GeminiModel[] {
  return Array.isArray(value) && value.every((m) => m && typeof m.id === 'string');
}

/** 키로 받아 두었던 목록 */
export function savedModels(): GeminiModel[] {
  try {
    const raw = localStorage.getItem(K_MODELS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return isModelList(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveModels(list: GeminiModel[]): void {
  try {
    localStorage.setItem(K_MODELS, JSON.stringify(list));
  } catch {
    /* 무시 */
  }
}

/** 화면의 드롭다운 — 키로 받아온 목록이 있으면 먼저, 그 뒤에 기본 후보 */
export function knownModels(): GeminiModel[] {
  const out: GeminiModel[] = [];
  [...savedModels(), ...GEMINI_MODELS].forEach((m) => {
    if (m && m.id && !out.some((x) => x.id === m.id)) out.push(m);
  });
  return out;
}

/** Google 오류 본문에서 error.message 만 뽑는다 */
export function googleMessage(body: string): string {
  const text = String(body || '').trim();
  if (!text) return '';
  try {
    const json = JSON.parse(text) as { error?: { message?: string; status?: string } };
    const message = json?.error?.message || '';
    return String(message).replace(/\s+/g, ' ').slice(0, 180);
  } catch {
    return text.replace(/\s+/g, ' ').slice(0, 180);
  }
}

interface ListModelsResponse {
  models?: { name?: string; displayName?: string; description?: string; supportedGenerationMethods?: string[] }[];
}

/**
 * 이 키로 generateContent 를 쓸 수 있는 모델 목록 (GET /v1beta/models).
 * 실패하면 Google 이 준 메시지를 담은 Error 를 던진다.
 */
export async function fetchModels(apiKey: string): Promise<GeminiModel[]> {
  const key = String(apiKey || '').trim();
  if (!key) throw new Error('⚙️ 설정에서 무료 Gemini API 키를 먼저 넣어 주세요.');
  const res = await fetch(`${ENDPOINT}?key=${encodeURIComponent(key)}&pageSize=200`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  const body = await res.text();
  if (!res.ok) {
    throw new Error(friendly(res.status, 'Gemini') + detailOf(body));
  }
  let json: ListModelsResponse = {};
  try {
    json = JSON.parse(body) as ListModelsResponse;
  } catch {
    json = {};
  }
  const list: GeminiModel[] = [];
  (json.models || []).forEach((m) => {
    const name = String(m.name || '');
    const id = name.indexOf('models/') === 0 ? name.slice('models/'.length) : name;
    const methods = m.supportedGenerationMethods || [];
    if (!id || methods.indexOf('generateContent') < 0) return;
    /* 텍스트 생성에 쓸 수 없는 임베딩·이미지 계열은 뺀다 */
    if (/embedding|aqa|imagen|veo|tts|audio/i.test(id)) return;
    list.push({ id, label: id, note: m.displayName ? String(m.displayName).slice(0, 40) : '내 키로 사용 가능' });
  });
  /* flash → 그 밖 → pro 순으로, 같은 계열은 최신 순서(문자열 큰 값)로 */
  list.sort((a, b) => {
    const rank = (id: string) => (/lite/.test(id) ? 0 : /flash/.test(id) ? 1 : /pro/.test(id) ? 3 : 2);
    if (rank(a.id) !== rank(b.id)) return rank(a.id) - rank(b.id);
    return b.id.localeCompare(a.id);
  });
  if (!list.length) throw new Error('이 키로 쓸 수 있는 모델이 없어요. 키를 다시 확인해 주세요.');
  saveModels(list);
  return list;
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
  if (status === 404) return `${model} 모델을 이 키로 쓸 수 없어요.`;
  if (status === 429) return '무료 사용량 한도에 걸렸어요. 잠시 뒤에 다시 누르거나 ⚙️ 설정에서 gemini-2.5-flash-lite 로 바꿔 보세요.';
  if (status >= 500) return '제미나이 쪽이 잠시 응답하지 않아요. 조금 뒤에 다시 눌러 주세요.';
  return `AI 검토에 실패했어요 (${status}). 잠시 뒤에 다시 눌러 주세요.`;
}

/** Google 이 준 error.message 를 안내 뒤에 붙인다 */
function detailOf(body: string): string {
  const message = googleMessage(body);
  return message ? ` (Google: ${message})` : '';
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
    const body = await res.text().catch(() => '');
    const err = new Error(friendly(res.status, model) + detailOf(body)) as Error & {
      status?: number;
      model?: string;
    };
    err.status = res.status;
    err.model = model;
    throw err;
  }
  const json = (await res.json()) as GeminiResponse;
  const review = parseReview(textOf(json), model);
  if (!review.good.length && !review.weak.length && !review.fix.length) {
    throw new Error('AI 가 검토 결과를 비워서 보냈어요. 다시 눌러 주세요.');
  }
  return review;
}

async function callCodex(model: string, apiKey: string, input: AiReviewInput): Promise<AiReview> {
  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      input: [{ role: 'user', content: [{ type: 'input_text', text: buildPrompt(input) }] }],
      text: { format: { type: 'json_object' } },
      max_output_tokens: 4096,
    }),
  });
  const body = await res.text().catch(() => '');
  if (!res.ok) throw new Error(providerFriendly(res.status, 'Codex', model) + providerDetail(body));
  let json: { output_text?: string; output?: { content?: { text?: string }[] }[] } = {};
  try { json = JSON.parse(body); } catch { /* 아래 빈 결과 처리 */ }
  const text = (json.output_text ?? (json.output ?? []).flatMap((i) => i.content ?? []).map((c) => c.text ?? '').join('')).trim();
  const review = parseReview(text, model);
  if (!review.good.length && !review.weak.length && !review.fix.length) throw new Error('AI 가 검토 결과를 비워서 보냈어요. 다시 눌러 주세요.');
  return review;
}

async function callClaude(model: string, apiKey: string, input: AiReviewInput): Promise<AiReview> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({ model, max_tokens: 4096, messages: [{ role: 'user', content: buildPrompt(input) }] }),
  });
  const body = await res.text().catch(() => '');
  if (!res.ok) throw new Error(providerFriendly(res.status, 'Claude', model) + providerDetail(body));
  let json: { content?: { text?: string }[] } = {};
  try { json = JSON.parse(body); } catch { /* 아래 빈 결과 처리 */ }
  const text = (json.content ?? []).map((c) => c.text ?? '').join('').trim();
  const review = parseReview(text, model);
  if (!review.good.length && !review.weak.length && !review.fix.length) throw new Error('AI 가 검토 결과를 비워서 보냈어요. 다시 눌러 주세요.');
  return review;
}

function providerFriendly(status: number, label: string, model: string): string {
  if (status === 400 || status === 401 || status === 403) return `${label} API 키를 확인해 주세요. ⚙️ 설정 → AI 연결에서 다시 넣을 수 있어요.`;
  if (status === 404) return `${model} 모델을 쓸 수 없어요. ⚙️ 설정 → AI 연결에서 다른 모델로 바꿔 주세요.`;
  if (status === 429) return 'AI 사용 한도에 걸렸어요. 잠시 뒤에 다시 눌러 주세요.';
  if (status >= 500) return `${label} 쪽이 잠시 응답하지 않아요. 조금 뒤에 다시 눌러 주세요.`;
  return `AI 검토에 실패했어요 (${status}). 잠시 뒤에 다시 눌러 주세요.`;
}

function providerDetail(body: string): string {
  const message = googleMessage(body);
  return message ? ` (${message})` : '';
}

/** 이번 호출에 시도할 모델 순서 — 고른 모델 → 폴백 후보 → 키로 받아온 모델 */
export function modelChain(chosen: string): string[] {
  const out: string[] = [];
  const push = (id: string) => {
    const value = String(id || '').trim();
    if (value && out.indexOf(value) < 0) out.push(value);
  };
  push(chosen || DEFAULT_MODEL);
  FALLBACK_MODELS.forEach(push);
  savedModels().forEach((m) => push(m.id));
  return out;
}

/**
 * 고른 모델로 AI 검토를 받는다 (v3.4.1).
 * · 404(모델을 이 키로 못 씀) → 다른 flash 계열 모델로 **자동 재시도**
 * · 429·5xx → 다음 후보로 한 번 더
 * · 400·403(키 문제) → 바로 안내 (키를 바꿔야 하므로 재시도 무의미)
 * 모두 실패하면 마지막 오류를 Google 메시지와 함께 던진다.
 */
export async function requestAiReview(args: AiReviewInput): Promise<AiReview> {
  const settings = readAiSettings();
  const provider = settings.provider;
  const apiKey = settings.keys[provider].trim();
  if (!apiKey) throw new Error(`⚙️ 설정 → AI 연결에서 ${providerLabel(provider)} API 키를 먼저 넣어 주세요.`);
  const chosen = settings.models[provider].trim() || DEFAULT_MODELS[provider];
  const input: AiReviewInput = {
    question: args.question,
    modelAnswer: args.modelAnswer,
    userAnswer: args.userAnswer,
  };
  if (provider === 'codex') return callCodex(chosen, apiKey, input);
  if (provider === 'claude') return callClaude(chosen, apiKey, input);
  const chain = modelChain(chosen);
  let lastError: unknown = null;
  /** 404 가 아닌 오류(한도·서버)로 한 번 더 시도했는지 — 같은 오류를 계속 반복하지 않는다 */
  let retriedOther = false;
  for (const model of chain) {
    try {
      return await callModel(model, apiKey, input);
    } catch (thrown) {
      const status = (thrown as { status?: number }).status;
      lastError = thrown;
      if (status === 400 || status === 403) throw thrown;
      /* 404 는 이 키로 그 모델을 못 쓰는 것 — 다음 후보로 */
      if (status === 404) continue;
      /* 429·5xx·응답 문제는 다른 모델로 딱 한 번 더 */
      if (retriedOther) break;
      retriedOther = true;
      continue;
    }
  }
  const lastStatus = (lastError as { status?: number } | null)?.status;
  if (lastStatus === 404) {
    /* 마지막 모델이 준 Google 메시지도 함께 남긴다 */
    const detail = lastError instanceof Error ? lastError.message : '';
    const at = detail.indexOf(' (Google:');
    const google = at >= 0 ? detail.slice(at) : '';
    throw new Error(
      '이 키로 쓸 수 있는 Gemini 모델을 찾지 못했어요. ⚙️ 설정 → AI 연결에서 모델 불러오기를 눌러 쓸 수 있는 모델을 골라 주세요.' + google,
    );
  }
  throw lastError instanceof Error ? lastError : new Error('AI 검토에 실패했어요. 잠시 뒤에 다시 눌러 주세요.');
}

/* ---------- 범용 텍스트 생성 (AI 자동생성 스크립트 등) ---------- */

/** 고른 AI에 프롬프트를 보내고 답 텍스트만 받는다 — JSON 형식은 프롬프트가 정한다 */
async function callText(provider: AiProvider, model: string, apiKey: string, prompt: string): Promise<string> {
  if (provider === 'codex') {
    const res = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        input: [{ role: 'user', content: [{ type: 'input_text', text: prompt }] }],
        text: { format: { type: 'json_object' } },
        max_output_tokens: 4096,
      }),
    });
    const body = await res.text().catch(() => '');
    if (!res.ok) throw new Error(providerFriendly(res.status, 'Codex', model) + providerDetail(body));
    let json: { output_text?: string; output?: { content?: { text?: string }[] }[] } = {};
    try { json = JSON.parse(body); } catch { /* 빈 결과 처리 */ }
    return (json.output_text ?? (json.output ?? []).flatMap((i) => i.content ?? []).map((c) => c.text ?? '').join('')).trim();
  }
  if (provider === 'claude') {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({ model, max_tokens: 4096, messages: [{ role: 'user', content: prompt }] }),
    });
    const body = await res.text().catch(() => '');
    if (!res.ok) throw new Error(providerFriendly(res.status, 'Claude', model) + providerDetail(body));
    let json: { content?: { text?: string }[] } = {};
    try { json = JSON.parse(body); } catch { /* 빈 결과 처리 */ }
    return (json.content ?? []).map((c) => c.text ?? '').join('').trim();
  }
  const res = await fetch(`${ENDPOINT}${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.9, responseMimeType: 'application/json' },
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    const err = new Error(friendly(res.status, model) + detailOf(body)) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return textOf((await res.json()) as GeminiResponse);
}

/**
 * 설정에서 고른 AI로 텍스트를 생성한다 (AI 자동생성).
 * Gemini는 검토와 같은 폴백 체인(404면 다음 모델, 한도·서버 오류면 한 번 더)을 쓴다.
 */
export async function requestAiText(prompt: string): Promise<string> {
  const settings = readAiSettings();
  const provider = settings.provider;
  const apiKey = settings.keys[provider].trim();
  if (!apiKey) throw new Error(`⚙️ 설정 → AI 연결에서 ${providerLabel(provider)} API 키를 먼저 넣어 주세요.`);
  const chosen = settings.models[provider].trim() || DEFAULT_MODELS[provider];
  if (provider !== 'gemini') {
    const text = await callText(provider, chosen, apiKey, prompt);
    if (!text) throw new Error('AI 가 빈 결과를 보냈어요. 다시 눌러 주세요.');
    return text;
  }
  let lastError: unknown = null;
  let retriedOther = false;
  for (const model of modelChain(chosen)) {
    try {
      const text = await callText('gemini', model, apiKey, prompt);
      if (!text) throw new Error('AI 가 빈 결과를 보냈어요. 다시 눌러 주세요.');
      return text;
    } catch (thrown) {
      const status = (thrown as { status?: number }).status;
      lastError = thrown;
      if (status === 400 || status === 403) throw thrown;
      if (status === 404) continue;
      if (retriedOther) break;
      retriedOther = true;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('AI 생성에 실패했어요. 잠시 뒤에 다시 눌러 주세요.');
}
