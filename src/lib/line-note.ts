/**
 * 개념 화면의 ‘배울 수 있는 포인트’ — 대사마다 최소 한 줄.
 *
 * 손으로 쓴 note 가 있으면 그대로 쓰고(노래 모드는 전부 손으로 씀),
 * 없으면 문장에서 배울 거리를 찾아 만들어 준다. 순서는 이렇다.
 *   ① 45개 문장 패턴(data/patterns.ts)의 key 가 문장에 들어 있으면 → 그 패턴의 공식·설명
 *   ② 자주 쓰는 회화 덩어리 사전(PHRASES)에 걸리면 → 그 덩어리의 쓰임
 *   ③ 문법 규칙(GRAMMAR)에 걸리면 → 시제·조동사·의문문·관사 등
 *   ④ 그래도 없으면 → 문장에서 가장 긴 핵심 어구를 뽑아 ‘통째로 익히기’ 안내
 * 490세트(2,940대사)처럼 방대한 기존 데이터도 빈칸 없이 채우기 위한 장치다.
 */

import { PATTERNS } from '../data/patterns';
import type { TutorialLine } from '../data/tutorial';
import { WORDS } from '../data/words';
import { contentRevision } from './contentStore';

export interface LineNote {
  /** 표현 · 패턴 · 문법 · 시제 · 관용 · 단어 · 활용 중 하나 */
  tag: string;
  /** 한두 줄 설명 */
  text: string;
}

/** 자주 쓰는 회화 덩어리 — 앞에서부터 먼저 걸리는 것을 쓴다 (구체적인 것부터) */
const PHRASES: { tag: string; key: string; text: string }[] = [
  { tag: '표현', key: 'i was wondering', text: 'I was wondering (if) ~ — 부탁을 부드럽게 꺼내는 첫머리. 과거형으로 말해 한 발 물러선 느낌을 냅니다.' },
  { tag: '표현', key: "i'm looking for", text: 'I’m looking for ~ — “~을 찾고 있어요”. 물건·길·사람을 물을 때 가장 먼저 나오는 틀입니다.' },
  { tag: '표현', key: 'i have a reservation', text: 'I have a reservation — 예약을 밝히는 기본 문장. for + 인원, under the name + 이름을 붙이면 끝납니다.' },
  { tag: '표현', key: 'how long does it take', text: 'How long does it take (to ~)? — 걸리는 시간을 묻는 공식. take 는 “(시간이) 걸리다”라 주어가 it 입니다.' },
  { tag: '표현', key: 'how much is', text: 'How much is/are ~? — 값을 묻는 기본형. 셀 수 있는 복수면 are 로 받습니다.' },
  { tag: '표현', key: 'do you have', text: 'Do you have ~? — 있는지 묻는 가장 빠른 문장. 재고·자리·시간 모두 이 틀로 물을 수 있습니다.' },
  { tag: '표현', key: 'is there', text: 'Is there ~? / Are there ~? — “~가 있나요?”. 뒤에 오는 명사가 단수면 Is, 복수면 Are.' },
  { tag: '표현', key: 'would you mind', text: 'Would you mind ~ing? — “~해 주시겠어요?”. mind 뒤는 동명사, 승낙은 No, 거절은 I’d rather not.' },
  { tag: '표현', key: 'i would like', text: 'I would like ~ — 주문·요청의 정중한 기본형. 축약형 I’d like 가 회화에서 훨씬 흔합니다.' },
  { tag: '표현', key: "i'd like", text: 'I’d like ~ — 주문·요청의 정중한 기본형. 뒤에 to부정사를 붙이면 “~하고 싶어요”.' },
  { tag: '표현', key: 'make sure', text: 'make sure (that) ~ — “반드시 확인하다”. 상대에게 당부할 때 Please make sure you ~ 로 시작합니다.' },
  { tag: '표현', key: 'in case', text: 'in case ~ — “혹시 ~할 경우에 대비해”. if 와 달리 미리 대비한다는 뜻이 강합니다.' },
  { tag: '표현', key: 'as soon as', text: 'as soon as ~ — “~하자마자”. 미래 일도 뒤에는 현재형을 씁니다.' },
  { tag: '표현', key: 'at least', text: 'at least — “적어도”. 최소 조건을 말할 때 숫자·시간 앞에 붙입니다.' },
  { tag: '표현', key: 'look forward to', text: 'look forward to ~ing — “~을 기대하다”. to 뒤에는 동명사가 옵니다.' },
  { tag: '표현', key: 'be supposed to', text: 'be supposed to ~ — “~하기로 되어 있다”. 규정·약속이 예상과 다를 때 자주 씁니다.' },
  { tag: '표현', key: 'had better', text: 'had better + 동사원형 — “~하는 게 좋겠다”(강한 권고). 부정은 had better not.' },
  { tag: '표현', key: 'get used to', text: 'get used to ~ing — “~에 익숙해지다”. be used to(~에 익숙하다)보다 변화에 초점.' },
  { tag: '표현', key: "i'm not sure", text: 'I’m not sure (if/whether) ~ — 확신이 없을 때 부드럽게 말하는 첫머리. 바로 뒤에 if 절을 붙입니다.' },
  { tag: '표현', key: 'it turns out', text: 'It turns out (that) ~ — “알고 보니 ~더라”. 경험담의 반전을 만들 때 씁니다.' },
  { tag: '표현', key: 'as long as', text: 'as long as ~ — “~하는 한”. 조건과 기간 두 뜻이 있어 문맥으로 구분합니다.' },
  { tag: '표현', key: 'by the time', text: 'by the time ~ — “~할 때쯤에는”. 뒤 절은 완료형이 자주 옵니다.' },
  { tag: '표현', key: 'so that', text: 'so that ~ — “~하도록”. 목적을 말하는 연결어로, 뒤에 can/could 가 자주 붙습니다.' },
  { tag: '표현', key: 'even if', text: 'even if ~ — “설령 ~하더라도”. even though(비록 ~지만)와 뜻이 다릅니다.' },
  { tag: '표현', key: 'instead of', text: 'instead of ~ — “~ 대신에”. 뒤에는 명사·동명사가 옵니다.' },
  { tag: '표현', key: 'thank you for', text: 'Thank you for ~ing — 고마움은 for + 명사·동명사로 붙입니다.' },
  { tag: '표현', key: 'sorry to', text: 'Sorry to ~ — “~해서 죄송합니다”. Sorry to bother you(귀찮게 해서 죄송해요)처럼 짧게 씁니다.' },
  { tag: '표현', key: 'excuse me', text: 'Excuse me — 말을 걸기 전 한마디. 길을 물을 때, 지나갈 때 모두 이걸로 시작합니다.' },
  { tag: '표현', key: 'can i get', text: 'Can/Could I get ~? — 주문·요청의 가장 흔한 틀. please 를 뒤에 붙이면 공손해집니다.' },
  { tag: '표현', key: 'could you', text: 'Could you ~? — 부탁의 기본형. Can you 보다 한 단계 공손하고, 뒤에는 동사원형이 옵니다.' },
  { tag: '표현', key: 'can you', text: 'Can you ~? — 가까운 사이의 부탁. 공손하게 하려면 Could you 로 바꿉니다.' },
  { tag: '표현', key: 'may i', text: 'May I ~? — 허락을 구하는 가장 정중한 틀. May I ask ~? 처럼 질문 앞에도 씁니다.' },
  { tag: '표현', key: "i'm here to", text: 'I’m here to ~ — “~하러 왔어요”. 창구·안내데스크에서 용건을 밝히는 첫 문장입니다.' },
  { tag: '표현', key: 'i need to', text: 'I need to + 동사원형 — “~해야 해요”. 급한 용건을 먼저 말할 때 씁니다.' },
  { tag: '표현', key: 'right away', text: 'right away — “바로, 즉시”. right now(지금)보다 “곧바로 처리”의 느낌입니다.' },
  { tag: '표현', key: 'how about', text: 'How about ~? — 제안하는 틀. 뒤에는 명사나 동명사가 옵니다.' },
  { tag: '표현', key: 'what about', text: 'What about ~? — 빠뜨린 것을 되짚는 질문. “~는 어때요?”로 제안에도 씁니다.' },
  { tag: '표현', key: 'sounds good', text: 'Sounds good — “좋아요”라는 가장 짧은 동의. That sounds good to me 로 늘릴 수 있습니다.' },
  { tag: '표현', key: 'no problem', text: 'No problem — 가벼운 승낙·사과 응답. 격식 있는 자리에서는 That’s fine 으로 바꿉니다.' },
  { tag: '표현', key: 'a little bit', text: 'a little bit — “조금”. 형용사·비교급 앞에 붙여 정도를 부드럽게 만듭니다.' },
  { tag: '표현', key: 'kind of', text: 'kind of — 구어에서 “좀, 어느 정도”. 확신을 낮춰 말할 때 씁니다.' },
  { tag: '표현', key: 'at first', text: 'at first — “처음에는”. at first ~, but ~ 으로 대비를 만들면 이야기에 흐름이 생깁니다.' },
  { tag: '표현', key: 'in the end', text: 'in the end — “결국”. finally(마침내)와 달리 결과를 정리하는 느낌입니다.' },
  { tag: '표현', key: 'ended up', text: 'end up ~ing — “결국 ~하게 되다”. 계획과 달라진 결과를 말할 때 씁니다.' },
  { tag: '표현', key: 'used to', text: 'used to + 동사원형 — “예전에는 ~했다”. 지금은 아닌 일에만 씁니다.' },
  { tag: '표현', key: 'such a', text: 'such a + 형용사 + 명사 — “정말 ~한”. so + 형용사와 달리 명사를 함께 강조합니다.' },
  { tag: '표현', key: 'one of the', text: 'one of the + 최상급 + 복수명사 — “가장 ~한 것 중 하나”. 뒤 명사는 반드시 복수입니다.' },
  { tag: '표현', key: 'too much', text: 'too much + 셀 수 없는 명사 — “너무 많은”. 셀 수 있으면 too many.' },
  { tag: '표현', key: 'a couple of', text: 'a couple of ~ — “두어 개의”. 몇 개인지 정확히 말하지 않을 때 씁니다.' },
  { tag: '표현', key: 'by myself', text: 'by myself — “혼자서”. on my own 과 같은 뜻입니다.' },
  { tag: '표현', key: 'take my time', text: 'take one’s time — “서두르지 않고 천천히 하다”. 여유를 말할 때 좋은 표현입니다.' },
  { tag: '표현', key: 'worth', text: 'be worth ~ing — “~할 가치가 있다”. worth 뒤에는 동명사가 옵니다.' },
  { tag: '표현', key: 'feel like', text: 'feel like ~ing — “~하고 싶은 기분이다”. 명사를 붙이면 “~같은 느낌이다”.' },
];

/** 단어 사전 — DB 에서 받은 72단어. 긴 표현(boarding pass)부터 찾는다 */
let wordListRevision = -1;
let WORD_LIST: { en: string; ko: string; exEn: string; pos: string }[] = [];

function ensureWordList(): void {
  if (wordListRevision === contentRevision()) return;
  wordListRevision = contentRevision();
  WORD_LIST = WORDS.map((w) => ({ en: w.en.toLowerCase(), ko: w.ko, exEn: w.exEn, pos: w.pos })).sort(
    (a, b) => b.en.length - a.en.length,
  );
}

function wordHit(low: string) {
  ensureWordList();
  for (const w of WORD_LIST) {
    const escaped = w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp('(^|[^a-z])' + escaped + '($|[^a-z])').test(low)) return w;
  }
  return null;
}

/** 말투·부사구 — 짧은 대답에 자주 붙는 첫머리와 수량·빈도 표현 */
const USAGE: { tag: string; test: RegExp; text: string }[] = [
  { tag: '표현', test: /^actually\b/i, text: 'Actually 는 “사실은” — 앞말을 살짝 정정하거나 덧붙일 때 문장 맨 앞에 둡니다. 대답이 애매할 때도 이 한 단어로 시작하면 자연스럽습니다.' },
  { tag: '표현', test: /^well\b/i, text: 'Well 은 대답을 바로 정하지 못했을 때 시간을 버는 첫머리 — “음, 글쎄” 정도의 느낌입니다.' },
  { tag: '표현', test: /^(honestly|to be honest)\b/i, text: 'Honestly / To be honest 는 “솔직히 말하면” — 내 속마음을 꺼내기 전에 쓰는 첫머리입니다.' },
  { tag: '표현', test: /^not really\b/i, text: 'Not really 는 “그렇게는 아닌데” — no 보다 부드러운 부정이라 대화가 끊기지 않습니다.' },
  { tag: '표현', test: /^(sure|of course|no problem)\b/i, text: 'Sure / Of course / No problem — 가벼운 승낙. 격식 있는 자리에서는 Certainly 로 바꿉니다.' },
  { tag: '표현', test: /^i mean\b/i, text: 'I mean 은 “그러니까 내 말은” — 앞말을 다시 풀어 설명할 때 씁니다.' },
  { tag: '표현', test: /^anyway\b/i, text: 'Anyway 는 “어쨌든” — 이야기를 정리하거나 화제를 돌릴 때 씁니다.' },
  { tag: '표현', test: /\b(once|twice|three times)\b.*\b(a|per)\s+(day|week|month|year)\b/i, text: 'once a week · twice a month 처럼 빈도는 once/twice/three times + a(per) + 기간으로 말합니다.' },
  { tag: '단어', test: /\babout\s+(\d|a hundred|half)/i, text: '숫자 앞 about 은 “대략” — 정확하지 않은 수량·시간을 부드럽게 말합니다.' },
  { tag: '단어', test: /\b(kilo|kilos|pound|pounds|dollars|minutes|hours)\b/i, text: '단위는 숫자 뒤에 바로 붙여 three kilos · twenty minutes 처럼 씁니다. 셀 수 있으면 복수형을 잊지 마세요.' },
];

/** 문법 규칙 — 문장 모양으로 알아보는 배울 점 (위에서부터 먼저 걸리는 것) */
const GRAMMAR: { tag: string; test: RegExp; text: string }[] = [
  {
    tag: '문법',
    test: /\bhave you ever\b/i,
    text: 'Have you ever + p.p.? — 지금까지의 경험을 묻는 현재완료. 답은 I have / I’ve never ~ 로 받습니다.',
  },
  {
    tag: '시제',
    test: /\b(i've|you've|we've|they've|he's|she's)\s+\w+(ed|en|ne|wn|ne)\b/i,
    text: '현재완료(have + p.p.) — 과거의 일이 지금과 이어질 때 씁니다. when·yesterday 같은 과거 표지와는 함께 쓰지 않습니다.',
  },
  {
    tag: '시제',
    test: /\b(going to|gonna)\b/i,
    text: 'be going to + 동사원형 — 이미 정한 계획·예측. 그 자리에서 정한 일은 will 로 말합니다.',
  },
  {
    tag: '시제',
    test: /\b(would|'d)\b/i,
    text: 'would — 정중한 부탁(I’d like, Would you)이거나 과거의 습관·가정. 문맥으로 골라 읽습니다.',
  },
  {
    tag: '조동사',
    test: /\b(could|can)\b/i,
    text: 'can/could 뒤에는 동사원형만 옵니다. could 는 과거보다 “공손한 현재”로 더 자주 쓰입니다.',
  },
  {
    tag: '조동사',
    test: /\b(must|should|might|may)\b/i,
    text: '조동사 뒤는 동사원형 — must(반드시), should(하는 게 좋다), might/may(아마)로 확신의 강도가 다릅니다.',
  },
  {
    tag: '문법',
    test: /^(what|how|where|when|who|why|which)\b/i,
    text: '의문사가 먼저 오는 질문 — 의문사 뒤에 조동사·be 동사를 두고 주어를 세웁니다(Where do you ~? / How long does it take?).',
  },
  {
    tag: '문법',
    test: /\?$/,
    text: '의문문은 조동사·be 동사를 주어 앞으로 보냅니다. 대답할 때는 질문의 조동사를 그대로 받아 짧게 답합니다.',
  },
  {
    tag: '문법',
    test: /\b(don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't)\b/i,
    text: '축약 부정문 — 회화에서는 do not 보다 don’t 형태가 기본입니다. 주어가 3인칭 단수면 doesn’t.',
  },
  {
    tag: '시제',
    test: /\b(was|were|did|had)\b/i,
    text: '과거 시제 — 이미 끝난 일. yesterday · last week · ago 같은 표지와 함께 쓰면 자연스럽습니다.',
  },
  {
    tag: '문법',
    test: /\b(if|unless)\b/i,
    text: '조건문 — if 절은 미래 일도 현재형으로 씁니다. unless 는 “~하지 않으면”.',
  },
  {
    tag: '관사',
    test: /\b(a|an)\b[^.]*\bthe\b|\bthe\b/i,
    text: 'the 는 이미 정해진 것, a/an 은 처음 꺼내는 것. 같은 명사를 두 번째 말할 때 the 로 바뀝니다.',
  },
];

const STOP = new Set([
  "it's", "i'm", "you're", "we're", "they're", "that's", "there's", "let's", "isn't", "don't", "doesn't",
  "didn't", "can't", "won't", "couldn't", "wouldn't", 'actually', 'honestly', 'really', 'maybe', 'usually',
  'sometimes', 'probably', 'definitely',
  'the', 'and', 'you', 'that', 'this', 'have', 'with', 'for', 'from', 'your', 'just', 'very', 'really',
  'there', 'here', 'what', 'when', 'where', 'would', 'could', 'should', 'about', 'into', 'than', 'then',
  'them', 'they', 'some', 'like', 'want', 'need', 'much', 'many', 'make', 'made', 'been', 'were', 'will',
  'well', 'good', 'more', 'most', 'also', 'even', 'only', 'over', 'back', 'down', 'time', 'because',
]);

/** 문장에서 가장 긴 핵심 어구(2~3단어)를 고른다 — 마지막 안전장치 */
function keyPhrase(en: string): string {
  const words = en.replace(/[.,!?;:"]/g, ' ').split(/\s+/).filter(Boolean);
  let best = '';
  for (let i = 0; i < words.length; i += 1) {
    const w = words[i];
    const clean = w.replace(/[^A-Za-z']/g, '');
    if (clean.length < 4 || STOP.has(clean.toLowerCase())) continue;
    const chunk = words.slice(i, Math.min(words.length, i + 2)).join(' ').replace(/[.,!?;:"]/g, '');
    if (chunk.length > best.length) best = chunk;
    if (clean.length > best.length) best = clean;
  }
  return best;
}

/**
 * 대사 하나의 학습 포인트 — 손으로 쓴 note 가 있으면 그것, 없으면 문장에서 찾아 만든다.
 */
export function lineNote(line: TutorialLine): LineNote {
  const hand = (line.note || '').trim();
  if (hand) return { tag: '표현', text: hand };

  const en = line.en || '';
  const low = en.toLowerCase();

  // ① 문장 패턴 사전
  const pat = PATTERNS.find((p) => p.key && low.indexOf(p.key.toLowerCase()) >= 0);
  if (pat) return { tag: '패턴', text: pat.structure + ' — ' + pat.point };

  // ② 회화 덩어리 사전
  const phrase = PHRASES.find((p) => low.indexOf(p.key) >= 0);
  if (phrase) return { tag: phrase.tag, text: phrase.text };

  // ③ 단어 사전 — 이 대사에 들어 있는 핵심 단어 하나
  const word = wordHit(low);
  if (word) {
    return {
      tag: '단어',
      text: word.en + ' (' + word.pos + ') ' + word.ko + ' — 예: ' + word.exEn,
    };
  }

  // ④ 말투·부사구 규칙
  const usage = USAGE.find((g) => g.test.test(en));
  if (usage) return { tag: usage.tag, text: usage.text };

  // ⑤ 문법 규칙
  const rule = GRAMMAR.find((g) => g.test.test(en));
  if (rule) return { tag: rule.tag, text: rule.text };

  // ⑥ 마지막 안전장치 — 핵심 어구를 통째로 익히기
  const key = keyPhrase(en) || en.trim();
  const koShort = (line.ko || '').trim();
  return {
    tag: '활용',
    text:
      '「' + key + '」를 한 덩어리로 외워 두세요 — ' +
      (koShort ? '“' + koShort + '”' : '이 대사') +
      '에서 그 부분만 내 상황으로 바꾸면 같은 틀로 바로 쓸 수 있습니다.',
  };
}
