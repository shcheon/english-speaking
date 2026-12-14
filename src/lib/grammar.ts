import type { GrammarIssue, GrammarResult, LessonItem, ReviewResult } from './types';

/* ==================== 즉시 문법 검사기 & 문장 검토기 ==================== */

const CONTRACTIONS: Record<string, string> = {
  dont: "don't", cant: "can't", wont: "won't", didnt: "didn't", doesnt: "doesn't",
  isnt: "isn't", arent: "aren't", wasnt: "wasn't", werent: "weren't", couldnt: "couldn't",
  wouldnt: "wouldn't", shouldnt: "shouldn't", im: "I'm", ive: "I've", thats: "that's",
  theres: "there's", hes: "he's", shes: "she's", theyre: "they're", youre: "you're", weve: "we've",
};

const PAST_IRREG: Record<string, string> = {
  went: 'go', had: 'have', did: 'do', saw: 'see', took: 'take', made: 'make', got: 'get',
  ate: 'eat', bought: 'buy', came: 'come', said: 'say', told: 'tell', found: 'find',
  gave: 'give', knew: 'know', thought: 'think', felt: 'feel', left: 'leave', met: 'meet',
  paid: 'pay', ran: 'run', sat: 'sit', slept: 'sleep', spoke: 'speak', spent: 'spend',
  wrote: 'write', drank: 'drink', drove: 'drive', began: 'begin', became: 'become',
  brought: 'bring', caught: 'catch', chose: 'choose', flew: 'fly', forgot: 'forget',
  heard: 'hear', kept: 'keep', lost: 'lose', meant: 'mean', sent: 'send', stood: 'stand',
  swam: 'swim', taught: 'teach', understood: 'understand', wore: 'wear', won: 'win',
  sold: 'sell', built: 'build', broke: 'break', woke: 'wake',
};

const BASE_VERBS = ['go', 'come', 'do', 'make', 'take', 'have', 'eat', 'see', 'want', 'need',
  'know', 'think', 'work', 'study', 'play', 'watch', 'read', 'write', 'speak', 'talk', 'walk',
  'run', 'sleep', 'buy', 'pay', 'find', 'get', 'give', 'leave', 'meet', 'sit', 'stay', 'try',
  'use', 'help', 'visit', 'call', 'ask', 'tell', 'say', 'bring', 'put', 'start', 'finish',
  'wait', 'live', 'learn', 'practice', 'plan', 'cook', 'clean', 'drive', 'fly', 'travel',
  'move', 'change', 'check', 'book', 'order', 'agree', 'disagree', 'understand', 'fix',
  'send', 'keep', 'feel', 'smile', 'relax', 'enjoy'];

const EMOTIONS = ['happy', 'sad', 'glad', 'frustrated', 'relieved', 'excited', 'disappointed',
  'upset', 'nervous', 'worried', 'annoyed', 'grateful', 'surprised', 'exhausted', 'tired',
  'impressed', 'blown away', 'angry', 'uncomfortable', 'awkward', 'delighted', 'touched',
  'proud', 'lonely', 'overwhelmed', 'calm', 'scared', 'bored', 'amazing', 'lovely', 'awful',
  'wonderful', 'terrible', 'good mood', 'feel better', 'feel awful', 'wiped out', 'annoying',
  'frustrating', 'thankful', 'content', 'uneasy', 'happy about', 'sad about'];

const PAST_MARK = /\b(was|were|had|did|went|saw|took|made|got|ate|bought|came|said|found|felt|met|paid|thought|knew|left|ran|slept|spoke|wrote|began|stayed|visited|worked|liked|loved|enjoyed|used to|yesterday|last (night|week|month|year|summer|winter|spring|fall)|ago|once|back when|remember)\b/i;
const FUT_MARK = /\b(will|going to|gonna|planning to|plan to|want to|hope to|looking forward to|next (week|month|year|time|spring|summer)|tomorrow|soon|later|intend to|might)\b/i;
const REQ_MARK = /\b(could you|would you|can i|may i|i'd like|i would like|please|would it be possible|is it possible|do you mind|i need|i want)\b/i;

function pastToBase(w: string): string | null {
  if (PAST_IRREG[w]) return PAST_IRREG[w];
  if (/ied$/.test(w)) {
    const y = w.slice(0, -3) + 'y';
    if (BASE_VERBS.indexOf(y) >= 0) return y;
  }
  if (/ed$/.test(w)) {
    const b2 = w.slice(0, -2);
    if (BASE_VERBS.indexOf(b2) >= 0) return b2;
    const b1 = w.slice(0, -1);
    if (BASE_VERBS.indexOf(b1) >= 0) return b1;
    if (BASE_VERBS.indexOf(b2 + 'e') >= 0) return b2 + 'e';
  }
  return null;
}

/** 문장을 검사해 오류·주의·안내를 모으고, 고친 문장을 함께 돌려준다. */
export function checkGrammar(text: string | null | undefined): GrammarResult {
  const raw = String(text == null ? '' : text);
  const issues: GrammarIssue[] = [];
  if (!raw.trim()) {
    return {
      issues: [{ level: 'tip', badge: '안내', title: '답변이 비어 있어요', detail: '한 문장이라도 적으면 바로 검토해 드려요.' }],
      corrected: '',
      errorCount: 0,
      warnCount: 0,
    };
  }
  const trimmed = raw.trim();
  if (/^[a-z]/.test(trimmed)) {
    issues.push({ level: 'error', badge: '형식', title: '문장 첫 글자는 대문자로', detail: "'" + trimmed.charAt(0) + "' 대신 '" + trimmed.charAt(0).toUpperCase() + "'로 시작하세요." });
  }
  if (/(^|[^A-Za-z])i([^A-Za-z]|$)/.test(raw)) {
    issues.push({ level: 'error', badge: '철자', title: "'i'는 항상 대문자 'I'", detail: '1인칭 대명사는 문장 어디에 있어도 대문자로 씁니다.' });
  }
  Object.keys(CONTRACTIONS).forEach((k) => {
    if (new RegExp('\\b' + k + '\\b', 'i').test(raw)) {
      issues.push({ level: 'error', badge: '축약', title: "'" + k + "' → '" + CONTRACTIONS[k] + "'", detail: '구어에서도 아포스트로피를 꼭 넣어 주세요.' });
    }
  });
  const rep = raw.match(/\b([A-Za-z']+)\s+\1\b/i);
  if (rep) {
    issues.push({ level: 'error', badge: '중복', title: "'" + rep[1] + ' ' + rep[1] + "'가 반복돼요", detail: '같은 단어가 연속으로 나오면 하나를 지우세요.' });
  }
  if (/ {2,}/.test(raw)) {
    issues.push({ level: 'warn', badge: '형식', title: '공백이 두 칸 이상', detail: '단어 사이는 한 칸만 띄워 주세요.' });
  }
  if (/\s+[,.?!]/.test(raw)) {
    issues.push({ level: 'warn', badge: '형식', title: '구두점 앞 공백', detail: '쉼표·마침표 앞에는 공백을 두지 않습니다.' });
  }
  const vowelEx = /^(uni|use|usu|eu|one|once|unit|union|unique|uniform|u-)/i;
  const hSilent = /^(hour|honest|honor|honour|heir)/i;
  const aBad: string[] = [];
  const aRe = /\ba\s+([A-Za-z][A-Za-z'-]*)/g;
  let am: RegExpExecArray | null;
  while ((am = aRe.exec(raw)) !== null) {
    const w = am[1];
    if (/^[aeiou]/i.test(w) && !vowelEx.test(w) && !hSilent.test(w)) aBad.push(w);
  }
  if (aBad.length) {
    issues.push({ level: 'error', badge: '관사', title: "'a " + aBad[0] + "' → 'an " + aBad[0] + "'", detail: '모음 소리로 시작하는 단어 앞에는 an을 씁니다.' });
  }
  const anBad: string[] = [];
  const anRe = /\ban\s+([A-Za-z][A-Za-z'-]*)/g;
  let anm: RegExpExecArray | null;
  while ((anm = anRe.exec(raw)) !== null) {
    const w = anm[1];
    const vowel = /^[aeiou]/i.test(w);
    if ((!vowel || vowelEx.test(w)) && !hSilent.test(w)) anBad.push(w);
  }
  if (anBad.length) {
    issues.push({ level: 'error', badge: '관사', title: "'an " + anBad[0] + "' → 'a " + anBad[0] + "'", detail: '자음 소리로 시작하는 단어 앞에는 a를 씁니다. 단 hour, honest는 예외예요.' });
  }
  const auxRe = /\b(didn't|did not|doesn't|does not|don't|do not)\s+([A-Za-z]+)\b/gi;
  let dm: RegExpExecArray | null;
  while ((dm = auxRe.exec(raw)) !== null) {
    const base = pastToBase(dm[2].toLowerCase());
    if (base) {
      issues.push({ level: 'error', badge: '시제', title: "'" + dm[1] + ' ' + dm[2] + "' → '" + dm[1] + ' ' + base + "'", detail: 'do/did 뒤에는 동사원형이 옵니다.' });
    }
  }
  const toRe = /\bto\s+([A-Za-z]+)\b/gi;
  let tm: RegExpExecArray | null;
  while ((tm = toRe.exec(raw)) !== null) {
    const w = tm[1].toLowerCase();
    if (PAST_IRREG[w]) {
      issues.push({ level: 'error', badge: '시제', title: "'to " + tm[1] + "' → 'to " + PAST_IRREG[w] + "'", detail: 'to 뒤에는 동사원형이 옵니다.' });
    }
  }
  const willRe = /\bwill\s+([A-Za-z]+)\b/gi;
  let wm: RegExpExecArray | null;
  while ((wm = willRe.exec(raw)) !== null) {
    const w = wm[1].toLowerCase();
    if (PAST_IRREG[w]) {
      issues.push({ level: 'error', badge: '시제', title: "'will " + wm[1] + "' → 'will " + PAST_IRREG[w] + "'", detail: 'will 뒤에는 동사원형이 옵니다.' });
    }
  }
  const beRe = /\b(am|is|are|was|were)\s+([A-Za-z]+)\b/gi;
  let bm: RegExpExecArray | null;
  while ((bm = beRe.exec(raw)) !== null) {
    const w = bm[2].toLowerCase();
    if (BASE_VERBS.indexOf(w) >= 0) {
      issues.push({ level: 'error', badge: '시제', title: "'" + bm[1] + ' ' + bm[2] + "'", detail: 'be동사 뒤에는 동사원형이 올 수 없어요. I am going to ~ 또는 I + 동사 형태로 고쳐 보세요.' });
      break;
    }
  }
  if (/\bthere is (many|several|a lot of|two|three|four|five|a few)\b/i.test(raw)) {
    issues.push({ level: 'warn', badge: '수일치', title: 'there is → there are', detail: '복수 명사와 함께 쓸 때는 there are가 맞습니다.' });
  }
  if (!/[.?!]\s*$/.test(trimmed)) {
    issues.push({ level: 'warn', badge: '형식', title: '문장 끝 구두점이 없어요', detail: "답변은 '.'나 '?'로 끝내면 훨씬 자연스러워요." });
  }
  if (/[.?!]\s+[a-z]/.test(raw)) {
    issues.push({ level: 'warn', badge: '형식', title: '마침표 뒤가 소문자', detail: '새 문장은 대문자로 시작하세요.' });
  }

  let corrected = trimmed;
  if (/^[a-z]/.test(corrected)) corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
  Object.keys(CONTRACTIONS).forEach((k) => {
    corrected = corrected.replace(new RegExp('\\b' + k + '\\b', 'gi'), CONTRACTIONS[k]);
  });
  corrected = corrected.replace(/(^|[^A-Za-z])i([^A-Za-z]|$)/g, (_m, a: string, b: string) => a + 'I' + b);
  corrected = corrected.replace(/ {2,}/g, ' ').replace(/\s+([,.?!])/g, '$1');
  corrected = corrected.replace(/\ba\s+([aeiou][A-Za-z'-]*)/gi, (m, w: string) => {
    return vowelEx.test(w) || hSilent.test(w) ? m : 'an ' + w;
  });
  corrected = corrected.replace(/\ban\s+([A-Za-z][A-Za-z'-]*)/gi, (m, w: string) => {
    return !/^[aeiou]/i.test(w) && !hSilent.test(w) ? 'a ' + w : m;
  });
  corrected = corrected.replace(auxRe, (m, aux: string, verb: string) => {
    const base = pastToBase(verb.toLowerCase());
    return base ? aux + ' ' + base : m;
  });
  corrected = corrected.replace(/\bto\s+([A-Za-z]+)\b/gi, (m, v: string) => {
    const base = PAST_IRREG[v.toLowerCase()];
    return base ? 'to ' + base : m;
  });
  corrected = corrected.replace(/\bwill\s+([A-Za-z]+)\b/gi, (m, v: string) => {
    const base = PAST_IRREG[v.toLowerCase()];
    return base ? 'will ' + base : m;
  });
  if (!/[.?!]\s*$/.test(corrected)) corrected += '.';

  const errorCount = issues.filter((i) => i.level === 'error').length;
  const warnCount = issues.filter((i) => i.level === 'warn').length;
  return { issues, corrected, errorCount, warnCount };
}

/** 답변이 문제 유형에 맞는지, 길이와 패턴을 살펴본다. */
export function reviewAnswer(text: string | null | undefined, item: LessonItem | null | undefined): ReviewResult {
  const t = String(text == null ? '' : text).trim();
  const lower = t.toLowerCase();
  const words = t ? t.split(/\s+/).filter(Boolean).length : 0;
  const out: GrammarIssue[] = [];
  const type = (item && item.type) || 'req';
  if (t) {
    if (type === 'past' && !PAST_MARK.test(t)) {
      out.push({ level: 'warn', badge: '시제', title: '과거 경험 문제예요', detail: '과거형 동사(went, was, felt)나 yesterday, last week, ago 같은 표현을 넣어 보세요.' });
    }
    if (type === 'future' && !FUT_MARK.test(t)) {
      out.push({ level: 'warn', badge: '시제', title: '미래·계획 문제예요', detail: 'will, going to, plan to, looking forward to 중 하나를 넣어 답해 보세요.' });
    }
    if (type === 'feel' && !EMOTIONS.some((e) => lower.indexOf(e) >= 0)) {
      out.push({ level: 'warn', badge: '감정', title: '느낌·감정 문제예요', detail: 'I felt ~, I was ~, It made me feel ~ 처럼 감정을 한 문장 넣어 보세요.' });
    }
    if (type === 'req' && !REQ_MARK.test(t)) {
      out.push({ level: 'tip', badge: '표현', title: '요청 상황이에요', detail: "Could you ~? / I'd like to ~ / please 같은 요청 표현을 넣으면 상황에 더 맞아요." });
    }
    if (words < 6) {
      out.push({ level: 'tip', badge: '길이', title: words + '단어로 조금 짧아요', detail: "IH 목표라면 이유를 붙여 10단어 이상으로 늘려 보세요. 예: I'd like to ~ because ~" });
    } else if (words < 10) {
      out.push({ level: 'tip', badge: '길이', title: words + '단어 — 한 문장만 더', detail: 'because, especially, To be honest 같은 연결어로 이유나 감정을 붙여 보세요.' });
    } else if (words > 40) {
      out.push({ level: 'warn', badge: '길이', title: words + '단어로 조금 길어요', detail: '두 문장으로 끊어 말하면 훨씬 듣기 좋아요.' });
    } else {
      out.push({ level: 'ok', badge: '길이', title: words + '단어 — 좋은 길이예요', detail: 'IH 답변으로 적절한 분량입니다.' });
    }
    if (!/\b(because|so|since|especially|actually|to be honest|though|although|which is why|but)\b/i.test(t)) {
      out.push({ level: 'tip', badge: '연결어', title: '연결어가 없어요', detail: 'because / especially / To be honest 중 하나를 넣으면 문장이 훨씬 자연스러워요.' });
    }
    const p = item && item.pattern ? String(item.pattern) : '';
    if (p) {
      const core = p.replace(/~/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      const key = core.split(' ').filter(Boolean).slice(0, 3).join(' ');
      if (key && key.length > 2 && lower.indexOf(key) >= 0) {
        out.push({ level: 'ok', badge: '패턴', title: '모범 패턴 활용 ✓', detail: "'" + p + "' 패턴을 답변에 썼어요." });
      } else {
        out.push({ level: 'tip', badge: '패턴', title: '모범 패턴을 써 보세요', detail: "이 문제의 핵심 패턴은 '" + p + "'예요. 답변에 그대로 넣어 연습해 보세요." });
      }
    }
  }
  return { wordCount: words, items: out };
}
