/**
 * OPIc 연습 문제 20문항 생성 (v3.6.40 리팩토링으로 opicExamSet.ts에서 분리)
 * 시험 세트 다이얼로그에서 핵심 표현·답변 구조·질문 뜻·문제 유형을 뽑아 만든다.
 */
import type { TutorialQuiz } from '../data/tutorial';
import type { OpicExamItem } from './opicExamSet';

/* ---------- 연습 문제 20문항 — 다이얼로그에서 학습 포인트를 뽑는다 (v3.6.34) ---------- */

/** 답변·질문에 실제로 등장하면 출제하는 핵심 표현과 뜻 */
const PHRASE_POINTS: { en: string; ko: string }[] = [
  { en: 'Let me introduce myself briefly', ko: '간단히 자기소개를 하겠다' },
  { en: 'In my free time', ko: '여가 시간에는' },
  { en: 'helps me relax', ko: '긴장을 풀게 해 준다' },
  { en: 'more confidently', ko: '더 자신 있게' },
  { en: 'in as much detail as you can', ko: '최대한 자세히' },
  { en: 'What I like most about it is that', ko: '가장 좋은 점은 ~라는 것이다' },
  { en: 'whenever I think about', ko: '~를 떠올릴 때마다' },
  { en: 'I would recommend it to anyone', ko: '누구에게나 추천하고 싶다' },
  { en: 'How often', ko: '얼마나 자주' },
  { en: 'Walk me through your routine', ko: '루틴을 순서대로 말해 달라' },
  { en: 'at least once or twice a week', ko: '일주일에 적어도 한두 번' },
  { en: "I don't like to rush", ko: '서두르는 것을 좋아하지 않는다' },
  { en: 'depending on my mood', ko: '기분에 따라' },
  { en: 'even when work gets busy', ko: '일이 바빠도' },
  { en: 'memorable experience', ko: '기억에 남는 경험' },
  { en: 'about a year ago', ko: '약 1년 전에' },
  { en: "things didn't go as planned", ko: '일이 계획대로 되지 않았다' },
  { en: 'At first', ko: '처음에는' },
  { en: 'By the evening', ko: '저녁이 되니' },
  { en: 'Since then', ko: '그 뒤로는' },
  { en: 'three or four questions', ko: '세네 가지 질문' },
  { en: 'I would like to ask', ko: '~를 여쭤보고 싶다' },
  { en: 'how much is', ko: '얼마인가요' },
  { en: 'what time can I check in', ko: '몇 시부터 체크인할 수 있나요' },
  { en: 'One more thing', ko: '한 가지 더' },
  { en: "I'm really sorry to bother you", ko: '번거롭게 해서 정말 죄송하다' },
  { en: 'Would it be possible to', ko: '~해 주실 수 있나요' },
  { en: 'if any guest cancels', ko: '취소하는 손님이 있으면' },
  { en: 'I would appreciate', ko: '~해 주시면 감사하겠다' },
  { en: 'Please let me know', ko: '알려 달라' },
  { en: "I'm thinking of", ko: '~할까 생각 중이다' },
  { en: 'do you take reservations', ko: '예약을 받나요' },
  { en: 'Could you put two tables together', ko: '테이블 두 개를 붙여 줄 수 있나요' },
  { en: 'until a bigger table opens up', ko: '큰 테이블이 날 때까지' },
  { en: 'What would work best for you', ko: '어떤 방법이 가장 좋을까요' },
  { en: "I'm interested in", ko: '~에 관심이 있다' },
  { en: 'is it on sale', ko: '세일 중인가요' },
  { en: 'what is it made of', ko: '소재가 무엇인가요' },
  { en: 'warm enough for winter', ko: '겨울에 입을 만큼 따뜻한' },
  { en: 'can I exchange it within two weeks', ko: '2주 안에 교환할 수 있나요' },
  { en: 'suggest two or three alternatives', ko: '두세 가지 대안을 제시하다' },
  { en: 'I still have the receipt', ko: '영수증을 아직 가지고 있다' },
  { en: 'if you have the same one in stock', ko: '같은 제품 재고가 있으면' },
  { en: 'which option is possible', ko: '어떤 방법이 가능한지' },
  { en: 'something similar happened to me', ko: '비슷한 일이 나에게 있었다' },
  { en: 'different from what I expected', ko: '예상과 달랐다' },
  { en: 'I had been looking forward to it', ko: '그것을 기대해 왔다' },
  { en: 'stayed calm', ko: '침착함을 유지했다' },
  { en: 'worked for both of us', ko: '우리 둘 다에게 맞았다' },
  { en: 'staying polite and suggesting alternatives', ko: '정중하게 대안을 제시하기' },
  { en: 'compared to the past', ko: '과거와 비교해' },
  { en: 'fewer choices', ko: '선택지가 더 적다' },
  { en: 'On the one hand', ko: '한편으로는' },
  { en: 'On the other hand', ko: '다른 한편으로는' },
  { en: 'Personally, I try to', ko: '개인적으로 나는 ~하려고 한다' },
  { en: 'in both good and bad ways', ko: '좋게도 나쁘게도' },
  { en: 'anywhere in the world', ko: '세계 어디에서나' },
  { en: 'even though we live far apart', ko: '멀리 떨어져 살아도' },
  { en: 'more attention to', ko: '~에 더 집중하다' },
  { en: 'In my opinion', ko: '내 생각에는' },
  { en: 'how we use it matters', ko: '어떻게 쓰느냐가 중요하다' },
  { en: 'without losing', ko: '잃지 않고' },
  { en: 'What do you think about this issue', ko: '이 문제에 대해 어떻게 생각하나요' },
];

function quizHash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** 정답 + 다른 보기 셋 — 정답 위치는 문제마다 달라진다 */
function quizOptions(correct: string, pool: string[], seed: string): { options: string[]; answer: number } {
  const others: string[] = [];
  pool.forEach((value) => {
    if (value && value !== correct && others.indexOf(value) < 0) others.push(value);
  });
  const h = quizHash(seed);
  const picked: string[] = [];
  for (let i = 0; i < others.length && picked.length < 3; i += 1) {
    const value = others[(h + i * Math.max(1, Math.floor(others.length / 3))) % others.length];
    if (value && picked.indexOf(value) < 0) picked.push(value);
  }
  const options = picked.slice();
  options.splice(h % (options.length + 1), 0, correct);
  return { options, answer: options.indexOf(correct) };
}

interface PickedQuiz {
  no: number;
  rank: number;
  quiz: TutorialQuiz;
}

/** 다이얼로그 전체에서 고르게 뽑히도록 인덱스를 펼친다 */
function spread<T>(list: T[], want: number, offset = 0): T[] {
  if (list.length <= want) return list.slice();
  const out: T[] = [];
  for (let i = 0; i < want; i += 1) {
    const row = list[Math.floor(((i + offset) * list.length) / want) % list.length];
    if (out.indexOf(row) < 0) out.push(row);
  }
  return out;
}

/**
 * 시험 세트 다이얼로그 기반 연습 20문항.
 * 핵심 표현 빈칸·뜻, 답변 구조, 질문 뜻, 문제 유형·순서를 섞어
 * 이번 세트의 주제·롤플레이가 바뀌면 문제도 함께 바뀐다.
 */
export function opicPracticeQuiz(items: OpicExamItem[]): TutorialQuiz[] {
  const pickedQuiz: PickedQuiz[] = [];
  const used = new Set<string>();
  const add = (no: number, rank: number, quiz: TutorialQuiz) => {
    if (used.has(quiz.q) || quiz.options.length < 4) return;
    used.add(quiz.q);
    pickedQuiz.push({ no, rank, quiz });
  };

  /* ① 핵심 표현 — 질문·답변 문장에서 실제로 찾은 표현만 */
  interface FoundPhrase {
    item: OpicExamItem;
    en: string;
    ko: string;
    sentence: string;
    fromAnswer: boolean;
  }
  const found: FoundPhrase[] = [];
  items.forEach((item) => {
    [item.aEn, item.qEn].forEach((text, textIdx) => {
      PHRASE_POINTS.forEach((point) => {
        const at = text.toLowerCase().indexOf(point.en.toLowerCase());
        if (at < 0 || found.some((row) => row.en === point.en)) return;
        const start = Math.max(text.lastIndexOf('. ', at), text.lastIndexOf('? ', at)) + 1;
        const endDot = text.indexOf('. ', at);
        const endQ = text.indexOf('? ', at);
        const ends = [endDot, endQ].filter((n) => n >= 0);
        const end = ends.length ? Math.min(...ends) + 1 : text.length;
        found.push({ item, en: point.en, ko: point.ko, sentence: text.slice(start, end).trim(), fromAnswer: textIdx === 0 });
      });
    });
  });
  /* 문항마다 하나씩, 전체 다이얼로그에 고르게 펼친다 */
  const phraseOrder: FoundPhrase[] = [];
  items.forEach((item) => {
    found.filter((row) => row.item.no === item.no).forEach((row) => phraseOrder.push(row));
  });
  const itemsWithPhrase = items.filter((item) => found.some((row) => row.item.no === item.no));
  spread(itemsWithPhrase, 10).forEach((item, i) => {
    const rows = found.filter((row) => row.item.no === item.no);
    const row = rows[item.no % rows.length];
    const blanked = row.sentence.replace(new RegExp(row.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '____');
    /* 빈칸 뒤에 남는 문맥이 너무 짧으면 뜻 문제로 바꾼다 */
    const blankWords = blanked.replace('____', '').split(/\s+/).filter(Boolean).length;
    if (i % 2 === 0 && blankWords >= 4) {
      const { options, answer } = quizOptions(row.en, PHRASE_POINTS.map((p) => p.en), row.en + '#blank');
      add(row.item.no, 0, {
        q: `Q${row.item.no} ${row.fromAnswer ? '답변' : '질문'}의 빈칸에 들어갈 핵심 표현은? “${blanked}”`,
        options,
        answer,
        why: `「${row.en}」 — ${row.ko}. ${row.item.tip}`,
      });
    } else {
      const { options, answer } = quizOptions(row.ko, PHRASE_POINTS.map((p) => p.ko), row.en + '#meaning');
      add(row.item.no, 0, {
        q: `Q${row.item.no}에서 쓴 「${row.en}」의 뜻으로 알맞은 것은?`,
        options,
        answer,
        why: `「${row.en}」는 “${row.ko}”예요. 원문: “${row.sentence}”`,
      });
    }
  });

  /* ② 답변 구조 — 이 문항 답변의 구조 포인트(tip) */
  const tips = items.map((item) => item.tip).filter((tip, i, all) => all.indexOf(tip) === i);
  spread(items, 4, 0.5).forEach((item) => {
    const { options, answer } = quizOptions(item.tip, tips, item.no + '#tip');
    add(item.no, 1, {
      q: `Q${item.no} (${item.type} · ${item.topic}) 답변의 구조 포인트는?`,
      options,
      answer,
      why: item.tip,
    });
  });

  /* ③ 질문 뜻 — 면접관 질문을 정확히 읽었는지 */
  spread(items, 3, 0.34).forEach((item) => {
    const { options, answer } = quizOptions(item.qKo, items.map((row) => row.qKo), item.no + '#qko');
    add(item.no, 2, {
      q: `면접관 질문의 뜻으로 알맞은 것은? “${item.qEn}”`,
      options,
      answer,
      why: `Q${item.no} (${item.type} · ${item.topic}) — ${item.qKo}`,
    });
  });

  /* ④ 문제 유형·순서 — 시험 흐름 파악 */
  const types = items.map((item) => item.type).filter((type, i, all) => all.indexOf(type) === i);
  spread(items.slice(0, -1), 3, 0.67).forEach((item, i) => {
    if (i % 2 === 0) {
      const { options, answer } = quizOptions(item.type, types, item.no + '#type');
      add(item.no, 3, {
        q: `“${item.qEn}” — 이 질문은 어떤 문제 유형인가요?`,
        options,
        answer,
        why: `Q${item.no}는 ${item.type} (${item.topic}) 문항이에요. ${item.tip}`,
      });
    } else {
      const next = items[item.no];
      if (!next) return;
      const { options, answer } = quizOptions(next.type, types, item.no + '#next');
      add(item.no, 3, {
        q: `Q${item.no} (${item.type}) 다음에 오는 Q${next.no}의 문제 유형은?`,
        options,
        answer,
        why: `출제 순서는 자기소개 → 설문 주제 콤보 → 돌발 콤보 → 롤플레이 → 비교·이슈예요. Q${next.no}는 ${next.type} (${next.topic})입니다.`,
      });
    }
  });

  /* 모자라면 남은 핵심 표현으로 채워 20문항을 맞춘다 */
  phraseOrder.forEach((row) => {
    if (pickedQuiz.length >= 20) return;
    const { options, answer } = quizOptions(row.ko, PHRASE_POINTS.map((p) => p.ko), row.en + '#fill');
    add(row.item.no, 0, {
      q: `다이얼로그에서 쓴 「${row.en}」의 뜻으로 알맞은 것은?`,
      options,
      answer,
      why: `「${row.en}」는 “${row.ko}”예요. 원문: “${row.sentence}”`,
    });
  });

  return pickedQuiz
    .sort((a, b) => a.no - b.no || a.rank - b.rank)
    .slice(0, 20)
    .map((row) => row.quiz);
}

