/**
 * AI 자동생성 — 카테고리를 고르면 그 카테고리에 새 다이얼로그 스크립트를 만들어 넣는다.
 *
 * 중복 방지 두 겹:
 *  ① 프롬프트에 그 카테고리에 이미 있는 스크립트(제목·장면·대표 대사)를 전부 넣어,
 *     같은 상황·제목·대사 흐름·핵심 표현 나열을 다시 만들지 말라고 못 박는다.
 *  ② 그래도 제목이 같거나 대사 줄이 많이 겹치면 버리고, 겹친 결과를 금지 목록에
 *     더해 최대 3번까지 다시 생성한다. 끝까지 겹치면 저장하지 않고 알린다.
 */

import { requestAiText } from './aiReview';

/** 카테고리에 이미 있는 스크립트 하나 — 프롬프트 금지 목록과 겹침 검사에 쓴다 */
export interface ExistingScript {
  title: string;
  scene?: string;
  /** 영어 대사 줄들 */
  lines: string[];
}

export interface GeneratedLine {
  speaker?: string;
  part?: string;
  en: string;
  /** 한글 번역 */
  ko: string;
  /** 해설 — 이 대사에서 배울 점 */
  note: string;
}

export interface GeneratedQuiz {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface GeneratedScript {
  title: string;
  /** '화자: 영어 대사' 줄들을 이은 글 — 원문 보관용 */
  script: string;
  /** 대사 + 한글 번역 + 해설까지 갖춘 줄들 */
  lines: GeneratedLine[];
  /** 연습 문항 5개 */
  quiz: GeneratedQuiz[];
}

const MAX_ATTEMPTS = 3;
/** 프롬프트에 넣는 기존 스크립트 대표 대사 총량 상한 (제목은 전부 넣는다) */
const PROMPT_LINE_BUDGET = 9000;

const norm = (text: string): string =>
  String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, ' ')
    .trim();

/** 대사 줄에서 영어 본문만 (화자 접두사 제거) */
const lineBody = (line: string): string => {
  const at = line.indexOf(':');
  const body = at > 0 && at < 20 ? line.slice(at + 1) : line;
  return norm(body);
};

/** 생성 결과가 기존 스크립트와 겹치는지 — 제목 동일, 첫 대사 동일, 줄 겹침 1/3 이상 */
export function overlapsExisting(generated: GeneratedScript, existing: ExistingScript[]): boolean {
  const title = norm(generated.title);
  const genLines = generated.script
    .split(/\r?\n/)
    .map(lineBody)
    .filter((line) => /[a-z]/.test(line));
  if (!genLines.length) return true;
  const genSet = new Set(genLines);
  for (const item of existing) {
    if (title && norm(item.title) === title) return true;
    const oldLines = item.lines.map(lineBody).filter((line) => /[a-z]/.test(line));
    if (!oldLines.length) continue;
    if (oldLines[0] === genLines[0]) return true;
    const shared = oldLines.filter((line) => genSet.has(line)).length;
    if (shared >= 2 && shared / Math.min(oldLines.length, genLines.length) >= 1 / 3) return true;
  }
  return false;
}

/** 기존 스크립트 목록을 프롬프트용 글로 — 제목은 전부, 대사는 앞부분 위주로 예산 안에서 */
function existingBlock(existing: ExistingScript[], compact = false): string {
  if (!existing.length) return '(아직 이 카테고리에 있는 스크립트가 없어요)';
  let budget = PROMPT_LINE_BUDGET;
  return existing
    .map((item, i) => {
      const head = `${i + 1}. 제목: ${item.title}${item.scene ? ` — 장면: ${item.scene}` : ''}`;
      const lines: string[] = [];
      for (const line of item.lines.slice(0, compact ? 0 : 6)) {
        if (budget <= 0) break;
        const text = line.trim();
        budget -= text.length;
        lines.push('   ' + text);
      }
      return lines.length ? head + '\n' + lines.join('\n') : head;
    })
    .join('\n');
}

export interface GenerateArgs {
  /** 유형 이름 — 생활영어 · OPIC 시험 · 노래 … */
  modeLabel: string;
  /** 고른 카테고리 이름 */
  categoryLabel: string;
  /** 노래 모드인지 — 가사 형식으로 만든다 */
  song: boolean;
  /** OPIC 모드인지 — 배경 설문·난이도 기반 시험 세트 형식으로 만든다 */
  opic: boolean;
  /** OPIc 배경 설문 요약 (항목별 줄) — 없으면 일반 주제로 출제한다 */
  opicSurvey?: string;
  /** OPIc 난이도 1~6 — 문항 수와 질문·답변 수준을 정한다 */
  opicDifficulty?: number;
  /** 그 카테고리에 이미 있는 스크립트 전부 */
  existing: ExistingScript[];
}


/** OPIc 난이도별 답변 수준 — 앱 시험 세트(v3.6.38)와 같은 기준 */
const OPIC_LEVEL_SPEC: Record<number, string> = {
  1: '아주 쉬운 짧은 질문. 답변은 쉬운 단어 위주 짧은 문장 2개.',
  2: '쉬운 질문. 답변은 간단한 문장 3개.',
  3: '기본 질문. 답변은 간단한 문장을 연결한 4~5문장.',
  4: '기본 질문. 답변은 IM2~IH 수준으로 문장을 연결한 6~8문장. 구체적인 디테일과 이유를 넣어라.',
  5: '질문에 이유·대조를 묻는 후속 질문을 붙여라. 답변은 IM2~IH를 넘어 이유·예시·대조까지 확장한 8~10문장.',
  6: '질문에 이유·대조·의견을 묻는 후속 질문을 붙여라. 답변은 반대 관점·성찰·넓은 의견까지 담은 10~12문장.',
};

/**
 * OPIc 시험 세트 프롬프트 (v3.6.39) — 배경 설문·난이도를 넣고 실제 시험 순서대로
 * 면접관 질문(Ava)과 내 답변을 번갈아 만든다. 무료 모델 분량을 고려해
 * 연습문제는 5개만, 해설(note)은 짧게 쓴다.
 */
function buildOpicPrompt(args: GenerateArgs, rejected: GeneratedScript[]): string {
  const level = Math.min(6, Math.max(1, Math.floor(args.opicDifficulty || 4)));
  const count = level <= 2 ? 12 : 15;
  const order =
    level <= 2
      ? 'Q1 자기소개 → Q2~4 설문 주제 A 콤보(묘사·루틴·과거 경험) → Q5~7 설문 주제 B 콤보(묘사·루틴·과거 경험) → Q8~10 돌발 주제 콤보(묘사·루틴·과거 경험) → Q11 롤플레이 질문하기 → Q12 롤플레이 문제 해결'
      : 'Q1 자기소개 → Q2~4 설문 주제 A 콤보(묘사·루틴·과거 경험) → Q5~7 설문 주제 B 콤보(묘사·루틴·과거 경험) → Q8~10 돌발 주제 콤보(묘사·루틴·과거 경험) → Q11 롤플레이 질문하기 → Q12 롤플레이 문제 해결 → Q13 롤플레이 관련 경험 → Q14 비교·변화 → Q15 사회 이슈';
  return [
    '너는 OPIc 시험 출제자이자 모범답변 작가다. 한국인 학습자를 위한 OPIc 시험 세트 1개를 만들어라.',
    '',
    '[배경 설문]',
    args.opicSurvey?.trim() || '(설문 답이 없음 — 일상에서 흔한 주제로 출제하라)',
    '',
    `[난이도] ${level}단계 — ${OPIC_LEVEL_SPEC[level]}`,
    '',
    '[출제 순서 — 실제 시험 그대로]',
    order,
    `- 설문 주제 A·B는 위 배경 설문 여가·취미·관심사·운동·휴가·출장에서 고른 항목 중 서로 다른 두 개를 골라라. 고른 적 없는 주제를 설문 주제인 것처럼 묻지 마라.`,
    '- 돌발 주제는 설문에 없는 주제로 골라라 (예: 날씨·명절·동네·교통·건강·쇼핑·집안일·은행 중 하나).',
    '- 롤플레이 상황은 호텔 예약·식당 예약·물건 구매/교환 중 하나를 골라, 질문하기 → 문제 해결' + (level <= 2 ? ' 순서로 이어라.' : ' → 관련 경험 순서로 이어라.'),
    '- 자기소개 답변에는 설문의 직업·거주·여가를 자연스럽게 반영하라.',
    '',
    '[형식]',
    `- 면접관 질문과 내 답변을 번갈아 총 ${count}쌍, lines ${count * 2}줄. 홀수 줄 speaker는 "Ava"(질문), 짝수 줄 speaker는 "나"(답변). 한 질문·한 답변은 각각 한 줄(en)에 다 쓴다.`,
    '- 질문은 실제 OPIc 면접관 말투로, 답변은 위 난이도 수준과 문장 수를 지켜라. 답변마다 구체적인 디테일·이유·예시를 넣어 시험에서 바로 쓸 수 있게 하라.',
    '- 제목은 "난이도 ' + level + ' · 주제A·주제B"처럼 세트 내용을 드러내는 짧은 한국어 제목으로 짓는다.',
    '- 각 줄마다 한글 번역(ko)을 쓰고, 해설(note)은 짧게: 질문 줄은 문제 유형(예: "설문 주제 · 묘사"), 답변 줄은 답변 구조·핵심 표현 한 줄.',
    '- 연습 문항(quiz)은 5개만 만들어라. 이 세트 답변의 핵심 표현·구조를 묻는 4지선다로, 보기 4개 중 정답 하나(answer는 0부터), 해설(why)을 한국어로 짧게 쓴다. 정답 위치는 문항마다 다르게 흩어라.',
    '',
    '[가장 중요 — 중복 금지]',
    '아래는 이미 있는 OPIc 스크립트 제목 전부다. 같은 주제 조합·롤플레이 상황·제목을 반복하지 말고, 설문 항목 중 아직 안 쓴 조합을 골라라.',
    '',
    '[이미 있는 스크립트 목록]',
    existingBlock(args.existing, true),
    ...(rejected.length
      ? ['', '[방금 만들었다가 기존과 겹쳐 버린 결과 — 이것과도 겹치지 마라]', ...rejected.map((item) => `- 제목: ${item.title}`)]
      : []),
    '',
    'JSON 만 출력: {"title": "한국어 제목", "lines": [{"speaker": "Ava", "en": "영어 질문", "ko": "한글 번역", "note": "문제 유형"}, {"speaker": "나", "en": "영어 답변", "ko": "한글 번역", "note": "답변 구조·핵심 표현"}], "quiz": [{"q": "문제", "options": ["보기1", "보기2", "보기3", "보기4"], "answer": 0, "why": "해설"}]}',
  ].join('\n');
}

/** 중복 금지 목록을 담은 생성 프롬프트 */
export function buildScriptPrompt(args: GenerateArgs, rejected: GeneratedScript[] = []): string {
  if (args.opic) return buildOpicPrompt(args, rejected);
  const form = args.song
    ? [
        '형식: 직접 지은 오리지널 영어 노래 가사 12~16줄. 기존 곡의 가사를 베끼지 마라.',
        '[Verse 1] · [Chorus] 같은 구간 머리말 줄을 넣어도 좋다. 화자 표시는 붙이지 마라.',
      ]
    : [
          '형식: 두 사람이 주고받는 영어 대화 10~14줄. 모든 줄을 "화자: 영어 대사" 형식으로 쓴다.',
          '화자 이름은 장면에 맞는 짧은 한국어 역할명(예: 직원, 나, 친구)으로 쓰고, 두 화자가 번갈아 말한다.',
        ];
  return [
    `너는 한국인 영어 학습자를 위한 스크립트 작가다. 유형 "${args.modeLabel}"의 카테고리 "${args.categoryLabel}"에 넣을 새 스크립트 하나를 만들어라.`,
    '',
    ...form,
    '문장은 자연스러운 실제 영어 회화로 쓰고, 학습자가 따라 말하며 익힐 만한 핵심 표현을 골고루 넣어라.',
    '제목은 장면을 드러내는 짧은 한국어 제목으로 짓는다.',
    '각 줄마다 한글 번역(ko)과 해설(note — 그 대사에서 배울 핵심 표현·문법을 한국어로 한두 줄)을 함께 써라. 번역과 해설이 비어 있는 줄이 있으면 안 된다.',
    '연습 문항(quiz)도 5개 만들어라. 이 스크립트의 표현·뜻·문법을 묻는 4지선다로, 보기 4개 중 정답 하나(answer는 0부터), 해설(why)을 한국어로 쓴다. 정답 위치는 문항마다 다르게 흩어라.',
    '',
    '[가장 중요 — 중복 금지]',
    `아래는 카테고리 "${args.categoryLabel}"에 이미 있는 스크립트 전부다.`,
    '이 목록과 같은 스크립트를 다시 만들면 안 된다. 구체적으로:',
    '- 이미 있는 제목을 그대로 쓰거나 살짝만 바꿔 쓰지 마라.',
    '- 이미 있는 장면·상황·이야기의 흐름을 반복하지 마라. 같은 카테고리 안에서도 아직 다루지 않은 새로운 세부 상황·장소·목적·상대·문제를 골라라.',
    '- 이미 있는 대사를 그대로 또는 단어 몇 개만 바꿔 재사용하지 마라. 첫 대사부터 다르게 시작하라.',
    '- 핵심 표현도 기존 스크립트에 나온 것 위주로 나열하지 말고, 새 장면에 맞는 다른 표현을 써라.',
    '',
    '[이미 있는 스크립트 목록]',
    existingBlock(args.existing),
    ...(rejected.length
      ? [
          '',
          '[방금 만들었다가 기존과 겹쳐 버린 결과 — 이것과도 겹치지 마라]',
          ...rejected.map((item) => `- 제목: ${item.title}`),
        ]
      : []),
    '',
    'JSON 만 출력: {"title": "한국어 제목", "lines": [{"speaker": "화자", "en": "영어 대사", "ko": "한글 번역", "note": "해설"}], "quiz": [{"q": "문제", "options": ["보기1", "보기2", "보기3", "보기4"], "answer": 0, "why": "해설"}]}',
    '노래면 speaker 대신 part(구간 이름, 예: Verse 1)를 넣을 수 있다.',
  ].join('\n');
}

/** AI 답(JSON)에서 제목·줄(번역·해설 포함)·연습 문항을 뽑는다 — 코드블록·앞뒤 잡음이 있어도 읽는다 */
export function parseGenerated(raw: string): GeneratedScript {
  const text = String(raw || '').trim();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  let obj: { title?: unknown; lines?: unknown; quiz?: unknown } = {};
  if (start >= 0 && end > start) {
    try {
      obj = JSON.parse(text.slice(start, end + 1)) as typeof obj;
    } catch {
      /* 아래 빈 결과 처리 */
    }
  }
  const title = typeof obj.title === 'string' ? obj.title.replace(/\s+/g, ' ').trim().slice(0, 40) : '';
  const lines: GeneratedLine[] = [];
  if (Array.isArray(obj.lines)) {
    obj.lines.forEach((item) => {
      const row = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const en = typeof row.en === 'string' ? row.en.replace(/\s+/g, ' ').trim() : '';
      const ko = typeof row.ko === 'string' ? row.ko.trim() : '';
      const note = typeof row.note === 'string' ? row.note.trim() : '';
      if (!/[A-Za-z]/.test(en) || !ko || !note) return;
      const speaker = typeof row.speaker === 'string' && row.speaker.trim() ? row.speaker.trim().slice(0, 16) : undefined;
      const part = typeof row.part === 'string' && row.part.trim() ? row.part.trim().slice(0, 40) : undefined;
      lines.push({ en, ko, note, ...(speaker ? { speaker } : {}), ...(part ? { part } : {}) });
    });
  }
  const quiz: GeneratedQuiz[] = [];
  if (Array.isArray(obj.quiz)) {
    obj.quiz.forEach((item) => {
      const row = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const q = typeof row.q === 'string' ? row.q.trim() : '';
      const options = Array.isArray(row.options)
        ? row.options.map((v) => String(v).trim()).filter(Boolean)
        : [];
      const answer = typeof row.answer === 'number' ? row.answer : -1;
      const why = typeof row.why === 'string' ? row.why.trim() : '';
      if (!q || options.length !== 4 || new Set(options).size !== 4) return;
      if (answer < 0 || answer >= options.length || !why) return;
      quiz.push({ q, options, answer, why });
    });
  }
  if (!title || lines.length < 8 || quiz.length < 5) {
    throw new Error('AI 가 대사·번역·해설·연습문제를 다 만들지 못했어요. 생성하기를 다시 눌러 주세요.');
  }
  const script = lines.map((line) => (line.speaker ? line.speaker + ': ' + line.en : line.en)).join('\n');
  return { title, script, lines, quiz: quiz.slice(0, 5) };
}

/**
 * 카테고리에 없는 새 스크립트를 생성한다.
 * 기존과 겹치면 버리고 금지 목록을 늘려 다시 시도하며, 끝까지 겹치면 저장하지 않는다.
 */
export async function generateScript(args: GenerateArgs): Promise<GeneratedScript> {
  const rejected: GeneratedScript[] = [];
  let lastParseError: Error | null = null;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    let generated: GeneratedScript;
    try {
      generated = parseGenerated(await requestAiText(buildScriptPrompt(args, rejected)));
      if (args.opic) {
        /* 시험 세트는 질문·답변 쌍이 다 있어야 한다 — 모자라면 버리고 다시 생성 */
        const level = Math.min(6, Math.max(1, Math.floor(args.opicDifficulty || 4)));
        const expected = (level <= 2 ? 12 : 15) * 2;
        if (generated.lines.length < expected) {
          throw new Error('AI 가 시험 세트 문항을 다 만들지 못했어요. 생성하기를 다시 눌러 주세요.');
        }
        generated.lines = generated.lines.slice(0, expected).map((line, i) => ({
          ...line,
          speaker: i % 2 === 0 ? 'Ava' : '나',
        }));
        generated.script = generated.lines.map((line) => line.speaker + ': ' + line.en).join('\n');
        generated.quiz = generated.quiz.slice(0, 5);
      }
    } catch (thrown) {
      /* 번역·해설·연습문제가 빠진 결과는 저장하지 않고 다시 생성한다 */
      lastParseError = thrown instanceof Error ? thrown : new Error('AI 생성에 실패했어요.');
      continue;
    }
    const rejectedAsExisting = rejected.map((item) => ({ title: item.title, lines: item.script.split(/\r?\n/) }));
    if (!overlapsExisting(generated, args.existing) && !overlapsExisting(generated, rejectedAsExisting)) {
      return generated;
    }
    rejected.push(generated);
  }
  if (!rejected.length && lastParseError) throw lastParseError;
  throw new Error('기존 스크립트와 겹치지 않는 새 스크립트를 만들지 못했어요. 생성하기를 다시 눌러 주세요.');
}

/** 한 번에 만들 수 있는 최대 개수 */
export const MAX_GENERATE_COUNT = 5;

/**
 * 지정한 개수만큼 스크립트를 차례로 만든다.
 * 뒤에 만드는 것은 기존 스크립트뿐 아니라 이번에 먼저 만든 것과도 겹치지 않게 한다.
 * 일부만 성공하면 성공한 것만 돌려주고, 하나도 못 만들면 마지막 오류를 던진다.
 */
export async function generateScripts(
  args: GenerateArgs,
  count: number,
  onProgress?: (done: number, total: number) => void,
): Promise<GeneratedScript[]> {
  const total = Math.max(1, Math.min(MAX_GENERATE_COUNT, Math.floor(count) || 1));
  const made: GeneratedScript[] = [];
  let lastError: Error | null = null;
  for (let i = 0; i < total; i += 1) {
    if (onProgress) onProgress(i, total);
    const existing = [
      ...args.existing,
      ...made.map((item) => ({ title: item.title, lines: item.lines.map((line) => line.en) })),
    ];
    try {
      made.push(await generateScript({ ...args, existing }));
    } catch (thrown) {
      lastError = thrown instanceof Error ? thrown : new Error('AI 생성에 실패했어요.');
      break;
    }
  }
  if (onProgress) onProgress(made.length, total);
  if (!made.length) throw lastError || new Error('AI 생성에 실패했어요. 잠시 뒤에 다시 눌러 주세요.');
  return made;
}
