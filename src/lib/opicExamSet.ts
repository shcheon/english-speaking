/**
 * OPIc 튜토리얼 시험 세트 (v3.6.15)
 *
 * 질문 유형·상황을 골라 조합하던 방식을 없애고, 실제 시험처럼 배경 설문에 맞춰
 * 문제 유형을 순차 출제한다. 난이도 1~2는 12문항, 3~6은 15문항.
 *   1 자기소개 → 2~4 설문 주제 콤보(묘사·루틴·과거 경험)
 *   → 5~7 설문 주제 콤보 → 8~10 돌발 주제 콤보
 *   → 11~13 롤플레이(질문하기·문제 해결·관련 경험) → 14 비교·변화 → 15 사회 이슈
 * 주제는 설문에서 고른 항목 중에서 무작위로 뽑는다. 난이도 1~6에 따라 질문의 깊이와
 * 예시 답변의 길이·수준도 달라진다 (1~2 짧고 쉬운 문장, 3~4 IM2~IH, 5~6 후속 질문·확장 답변).
 * 다이얼로그·실전 모두 시작할 때마다 최신 배경 설문을 기준으로 다시 출제한다 (v3.6.16).
 */
import type { TutorialQuiz, TutorialVariant } from '../data/tutorial';
import { OPIC_SURVEY_QUESTIONS, type OpicSurveyAnswers, type OpicSurveyOption } from './opicSurvey';

export interface OpicExamItem {
  /** 문항 번호 (1부터) */
  no: number;
  /** 문제 유형 이름 — 자기소개 · 묘사 · 루틴 · 과거 경험 · 롤플레이 · 비교·변화 · 사회 이슈 */
  type: string;
  /** 주제 이름 (한글) */
  topic: string;
  qEn: string;
  qKo: string;
  /** 난이도에 맞춘 예시 답변 */
  aEn: string;
  aKo: string;
  /** 답변 구조 팁 한 줄 */
  tip: string;
  /** 출제 난이도 1~6 */
  level?: number;
}

const KEY = 'es_opic_exam_set';

function shuffle<T>(list: T[]): T[] {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

/** 설문에서 고른 선택지를 질문 id와 함께 */
function picked(answers: OpicSurveyAnswers): { qid: string; opt: OpicSurveyOption }[] {
  const out: { qid: string; opt: OpicSurveyOption }[] = [];
  OPIC_SURVEY_QUESTIONS.forEach((q) => {
    (answers[q.id] || []).forEach((id) => {
      const opt = q.options.find((o) => o.id === id);
      if (opt) out.push({ qid: q.id, opt });
    });
  });
  return out;
}

/** 주제 문구 — 영어 동명사구를 소문자로 (예: Watching movies → watching movies) */
function topicEn(opt: OpicSurveyOption): string {
  const raw = opt.labelEn.replace(/\s*\/\s*/g, ' or ');
  return raw.charAt(0).toLowerCase() + raw.slice(1);
}

interface Topic {
  ko: string;
  en: string;
}

/** 설문에 없는 돌발 주제 — 고른 항목과 겹치지 않는 것만 쓴다 */
const UNEXPECTED: Topic[] = [
  { ko: '날씨와 계절', en: 'the weather and the seasons in your country' },
  { ko: '명절과 기념일', en: 'holidays and celebrations in your country' },
  { ko: '동네와 이웃', en: 'your neighborhood and the people who live there' },
  { ko: '교통수단', en: 'the transportation people use in your city' },
  { ko: '건강 관리', en: 'how people take care of their health these days' },
  { ko: '쇼핑 습관', en: 'shopping habits in your country' },
  { ko: '집안일', en: 'household chores and how you handle them' },
  { ko: '은행과 돈 관리', en: 'banks and how people manage their money' },
];

const ROLEPLAYS = [
  {
    ko: '호텔 예약',
    askEn:
      'I would like to ask you a few questions about a hotel. Call the hotel and ask three or four questions to get the information you need.',
    askKo: '호텔에 대해 몇 가지 질문을 해 보세요. 호텔에 전화해서 필요한 정보를 얻기 위해 세네 가지 질문을 하세요.',
    askAnswer:
      "Hello, I'm calling to ask about a reservation for this weekend. First, do you have any rooms available on Saturday night? Second, how much is a double room, and does that price include breakfast? Also, what time can I check in, and is parking free for guests? One more thing — if I need to cancel, how many days before should I let you know? Thank you very much for your help.",
    askAnswerKo:
      '안녕하세요, 이번 주말 예약에 대해 문의드리려고 전화했어요. 먼저 토요일 밤에 빈 방이 있나요? 둘째, 더블룸은 얼마이고 조식이 포함되나요? 또 체크인은 몇 시부터 가능하고, 투숙객 주차는 무료인가요? 한 가지 더, 취소해야 하면 며칠 전에 알려야 하나요? 도와주셔서 감사합니다.',
    problemEn:
      "I'm sorry, but there is a problem. You arrive at the hotel, but they say your reservation was canceled by mistake and there are no rooms left. Explain the situation and suggest two or three alternatives.",
    problemKo:
      '죄송하지만 문제가 생겼어요. 호텔에 도착했는데 예약이 실수로 취소됐고 남은 방이 없다고 해요. 상황을 설명하고 두세 가지 대안을 제시하세요.',
    problemAnswer:
      "I'm really sorry to bother you, but I think there has been a mistake. I made a reservation last week and I even received a confirmation email, so I was surprised to hear that it was canceled. I understand that the hotel is fully booked, but I have nowhere else to stay tonight. Would it be possible to find me a room at a nearby hotel at the same price? Or, if any guest cancels later today, could you call me first? If neither works, I would appreciate a full refund and some help with transportation. Please let me know what you can do.",
    problemAnswerKo:
      '번거롭게 해서 죄송하지만 실수가 있었던 것 같아요. 지난주에 예약했고 확인 메일도 받았는데 취소됐다니 놀랐어요. 호텔이 만실인 건 이해하지만 오늘 밤 머물 곳이 없어요. 같은 가격으로 근처 호텔 방을 구해 주실 수 있나요? 아니면 오늘 나중에 취소하는 손님이 있으면 저에게 먼저 전화해 주실 수 있나요? 둘 다 안 되면 전액 환불과 이동 도움을 주시면 감사하겠어요. 어떻게 해 주실 수 있는지 알려 주세요.',
    pastEn: 'Tell me about a time when you had a problem with a reservation or a booking. What happened, and how did you solve it?',
    pastKo: '예약과 관련해 문제가 있었던 경험을 말해 보세요. 무슨 일이 있었고 어떻게 해결했나요?',
  },
  {
    ko: '식당 예약',
    askEn:
      'I would like to ask you a few questions about a restaurant. Call the restaurant and ask three or four questions to get the information you need.',
    askKo: '식당에 대해 몇 가지 질문을 해 보세요. 식당에 전화해서 필요한 정보를 얻기 위해 세네 가지 질문을 하세요.',
    askAnswer:
      "Hello, I'm thinking of having dinner at your restaurant this Friday with some friends. First, do you take reservations for a group of six? Second, what time does the kitchen close? Also, do you have any vegetarian dishes, because one of my friends doesn't eat meat? One more question — is there a parking lot nearby, or should we take the subway? Thank you, I'll call back to confirm.",
    askAnswerKo:
      '안녕하세요, 이번 금요일에 친구들과 그 식당에서 저녁을 먹을까 해요. 먼저 여섯 명 예약이 되나요? 둘째, 주방은 몇 시에 마감하나요? 또 친구 한 명이 고기를 안 먹는데 채식 메뉴가 있나요? 한 가지 더, 근처에 주차장이 있나요, 아니면 지하철을 타는 게 나을까요? 감사합니다, 다시 전화해서 확정할게요.',
    problemEn:
      "I'm sorry, but there is a problem. You made a reservation for six people, but the restaurant only prepared a table for two. Explain the situation and suggest two or three alternatives.",
    problemKo:
      '죄송하지만 문제가 생겼어요. 여섯 명으로 예약했는데 식당에서는 두 명 자리만 준비했어요. 상황을 설명하고 두세 가지 대안을 제시하세요.',
    problemAnswer:
      "Excuse me, I'm sorry, but I think there is a misunderstanding. I called yesterday and reserved a table for six people, not two, and my friends will arrive in ten minutes. I know the restaurant is busy tonight, but we came here to celebrate a birthday. Could you put two tables together for us? If that is not possible, we can wait at the bar until a bigger table opens up. Or, if you have a private room, we would be happy to use that instead. What would work best for you?",
    problemAnswerKo:
      '실례합니다, 죄송하지만 오해가 있는 것 같아요. 어제 전화해서 두 명이 아니라 여섯 명으로 예약했고, 친구들이 10분 뒤에 도착해요. 오늘 밤 식당이 바쁜 건 알지만 생일을 축하하러 왔거든요. 테이블 두 개를 붙여 주실 수 있나요? 안 되면 큰 테이블이 날 때까지 바에서 기다릴 수 있어요. 아니면 룸이 있으면 그걸 써도 좋아요. 어떤 방법이 가장 좋을까요?',
    pastEn: 'Tell me about a time when something went wrong at a restaurant. What happened, and how did you handle it?',
    pastKo: '식당에서 일이 잘못됐던 경험을 말해 보세요. 무슨 일이 있었고 어떻게 대처했나요?',
  },
  {
    ko: '물건 구매·교환',
    askEn:
      'I would like to ask you a few questions about a store. Go to the store and ask three or four questions about an item you want to buy.',
    askKo: '가게에 대해 몇 가지 질문을 해 보세요. 가게에 가서 사고 싶은 물건에 대해 세네 가지 질문을 하세요.',
    askAnswer:
      "Hi, I'm interested in this jacket, and I have a few questions. First, do you have it in a medium size and in black? Second, how much is it, and is it on sale this week? Also, what is it made of — is it warm enough for winter? One more thing, if the size doesn't fit my brother, can I exchange it within two weeks? Thanks a lot for your help.",
    askAnswerKo:
      '안녕하세요, 이 재킷에 관심이 있어서 몇 가지 여쭤볼게요. 먼저 미디엄 사이즈에 검은색이 있나요? 둘째, 얼마이고 이번 주에 세일하나요? 또 소재가 무엇인가요, 겨울에 입을 만큼 따뜻한가요? 한 가지 더, 동생에게 사이즈가 안 맞으면 2주 안에 교환할 수 있나요? 도와주셔서 감사합니다.',
    problemEn:
      "I'm sorry, but there is a problem. You bought the item, but when you got home, you found that it was damaged. Go back to the store, explain the situation, and suggest two or three alternatives.",
    problemKo:
      '죄송하지만 문제가 생겼어요. 물건을 사서 집에 왔는데 파손된 것을 발견했어요. 가게로 돌아가 상황을 설명하고 두세 가지 대안을 제시하세요.',
    problemAnswer:
      "Hello, I'm sorry to come back, but I bought this jacket yesterday and found a tear on the sleeve when I got home. I still have the receipt, and I haven't worn it at all. I really like the design, so if you have the same one in stock, I would like to exchange it. If not, could I get a refund instead? Or, if a new one is coming next week, I can wait and pick it up then. Please let me know which option is possible.",
    problemAnswerKo:
      '안녕하세요, 다시 오게 돼 죄송하지만 어제 이 재킷을 샀는데 집에 와서 소매가 찢어진 걸 발견했어요. 영수증도 있고 아직 입지 않았어요. 디자인이 마음에 들어서 같은 제품 재고가 있으면 교환하고 싶어요. 없으면 환불받을 수 있을까요? 아니면 다음 주에 새 제품이 들어오면 기다렸다가 그때 받을 수도 있어요. 어떤 방법이 가능한지 알려 주세요.',
    pastEn: 'Tell me about a time when you had to return or exchange something you bought. What happened?',
    pastKo: '산 물건을 반품하거나 교환해야 했던 경험을 말해 보세요. 무슨 일이 있었나요?',
  },
];

/** 콤보 한 묶음 — 묘사 → 루틴 → 과거 경험 */
function combo(topic: Topic, startNo: number, label: string): OpicExamItem[] {
  const en = topic.en;
  const ko = topic.ko;
  return [
    {
      no: startNo,
      type: '묘사',
      topic: ko,
      qEn: `You indicated in the survey that you are interested in ${en}. Tell me about it in as much detail as you can.`,
      qKo: `설문에서 ${ko}에 관심이 있다고 하셨어요. 최대한 자세히 말해 보세요.`,
      aEn: `Sure. ${en.charAt(0).toUpperCase() + en.slice(1)} is something I really enjoy, and it has become a regular part of my life. What I like most about it is that it helps me relax and forget about work for a while. Usually, I do it with people I feel comfortable with, so the atmosphere is warm and friendly. There are many small details that make it special — the people, the place, and the feeling I get while I'm doing it. Honestly, whenever I think about my free time, this is one of the first things that comes to mind, and I would recommend it to anyone who wants a simple way to recharge.`,
      aKo: `네. ${ko}은(는) 제가 정말 즐기는 일이고, 일상에서 빠질 수 없는 부분이 됐어요. 가장 좋은 점은 긴장이 풀리고 잠시 일을 잊을 수 있다는 거예요. 보통 편한 사람들과 함께해서 분위기가 따뜻하고 친근해요. 사람, 장소, 그때의 기분 같은 작은 디테일들이 특별하게 만들어 줘요. 솔직히 여가 시간을 떠올리면 가장 먼저 생각나는 것 중 하나이고, 간단히 재충전하고 싶은 누구에게나 추천하고 싶어요.`,
      tip: '묘사는 전체 인상 → 구체적인 디테일 → 느낌 순서로 넓혀 가세요.',
    },
    {
      no: startNo + 1,
      type: '루틴',
      topic: ko,
      qEn: `How often do you enjoy ${en}, and what do you usually do? Walk me through your routine.`,
      qKo: `${ko}은(는) 얼마나 자주 즐기고, 보통 어떻게 하나요? 루틴을 순서대로 말해 보세요.`,
      aEn: `I usually make time for it at least once or twice a week, mostly on weekends when I'm not too tired. First, I check my schedule and decide when to start, because I don't like to rush. Then I prepare everything I need and take my time enjoying it. Sometimes I go with a friend, and sometimes I prefer to do it alone, depending on my mood. Afterward, I often talk about what I liked or write down a few thoughts on my phone. It may sound simple, but this small routine keeps my week balanced, and I try not to skip it even when work gets busy.`,
      aKo: `보통 일주일에 한두 번은 시간을 내고, 너무 피곤하지 않은 주말에 주로 해요. 먼저 일정을 확인하고 언제 시작할지 정하는데, 서두르는 걸 좋아하지 않거든요. 그다음 필요한 걸 준비하고 천천히 즐겨요. 기분에 따라 친구와 함께할 때도 있고 혼자가 좋을 때도 있어요. 끝나면 좋았던 점을 이야기하거나 휴대폰에 생각을 적어 두곤 해요. 단순해 보여도 이 작은 루틴이 한 주의 균형을 잡아 주고, 일이 바빠도 거르지 않으려고 해요.`,
      tip: '루틴은 빈도 → 순서(first, then, after that) → 마무리 느낌으로 말하세요.',
    },
    {
      no: startNo + 2,
      type: '과거 경험',
      topic: ko,
      qEn: `Tell me about a memorable experience you had with ${en}. What happened, and why do you still remember it?`,
      qKo: `${ko}과(와) 관련해 기억에 남는 경험을 말해 보세요. 무슨 일이 있었고 왜 아직 기억하나요?`,
      aEn: `One experience I still remember happened about a year ago. I had been really stressed at work, so on a Saturday morning I decided to spend the whole day on it without checking my phone. At first, things didn't go as planned — the weather changed and I had to adjust my schedule. But actually, that small problem made the day even more fun, because I ended up discovering something new that I would never have tried otherwise. By the evening, I felt completely refreshed, and I realized how important it is to take a real break. Since then, I have tried to protect that time every week.`,
      aKo: `아직 기억나는 경험은 약 1년 전 일이에요. 일 때문에 스트레스가 심해서 토요일 아침, 휴대폰을 보지 않고 하루 종일 그 일에 쓰기로 했어요. 처음에는 계획대로 되지 않았어요. 날씨가 바뀌어 일정을 조정해야 했거든요. 그런데 그 작은 문제가 오히려 하루를 더 재미있게 만들었어요. 평소라면 시도하지 않았을 새로운 걸 발견했거든요. 저녁이 되니 완전히 재충전된 기분이었고, 제대로 쉬는 게 얼마나 중요한지 깨달았어요. 그 뒤로는 매주 그 시간을 지키려고 해요.`,
      tip: '과거 경험은 배경 → 사건 → 반전/깨달음 순서로, 과거 시제를 끝까지 유지하세요.',
    },
  ].map((item) => ({ ...item, type: `${label} · ${item.type}` }));
}


/* ---------- 난이도 1~6 — 질문 깊이와 답변 수준을 바꾼다 (v3.6.38) ---------- */

function sentences(text: string): string[] {
  return (text.match(/[^.!?]+[.!?]+["']?/g) || [text]).map((row) => row.trim()).filter(Boolean);
}

function firstSentences(text: string, count: number): string {
  return sentences(text).slice(0, count).join(' ');
}

/** 콤보 질문에 박힌 영어 주제 문구를 꺼낸다 */
function topicPhrase(item: OpicExamItem): string {
  const match =
    item.qEn.match(/interested in (.+?)\. Tell me/) ||
    item.qEn.match(/enjoy (.+?), and what/) ||
    item.qEn.match(/experience you had with (.+?)\. What/) ||
    item.qEn.match(/How has (.+?) changed/);
  return match ? match[1] : 'this topic';
}

function simpleQuestion(item: OpicExamItem, level: number): { qEn: string; qKo: string } {
  const en = topicPhrase(item);
  const ko = item.topic;
  if (item.type === '자기소개') {
    return level === 1
      ? { qEn: 'Please tell me your name and one thing you like.', qKo: '이름과 좋아하는 것 한 가지를 말해 보세요.' }
      : { qEn: 'Tell me a little about yourself. What do you do, and what do you like to do?', qKo: '자기소개를 간단히 해 보세요. 무슨 일을 하고, 무엇을 좋아하나요?' };
  }
  if (item.type.indexOf('묘사') >= 0) {
    return level === 1
      ? { qEn: `Tell me about ${en}. Do you like it?`, qKo: `${ko}에 대해 말해 보세요. 좋아하나요?` }
      : { qEn: `Tell me about ${en}. What do you like about it?`, qKo: `${ko}에 대해 말해 보세요. 어떤 점이 좋나요?` };
  }
  if (item.type.indexOf('루틴') >= 0) {
    return { qEn: `How often do you enjoy ${en}? What do you usually do?`, qKo: `${ko}은(는) 얼마나 자주 즐기나요? 보통 무엇을 하나요?` };
  }
  if (item.type.indexOf('과거 경험') >= 0) {
    return level === 1
      ? { qEn: `Tell me about one time with ${en}. What happened?`, qKo: `${ko}과(와) 관련된 한 가지 경험을 말해 보세요. 무슨 일이 있었나요?` }
      : { qEn: `Tell me about a good experience with ${en}. When was it, and what happened?`, qKo: `${ko}과(와) 관련해 좋았던 경험을 말해 보세요. 언제였고 무슨 일이 있었나요?` };
  }
  if (item.type.indexOf('질문하기') >= 0) {
    return { qEn: `${firstSentences(item.qEn, 1)} Please ask three simple questions.`, qKo: `${firstSentences(item.qKo, 1)} 간단한 질문 세 가지를 해 보세요.` };
  }
  if (item.type.indexOf('문제 해결') >= 0) {
    return { qEn: `${sentences(item.qEn).slice(0, 2).join(' ')} Please explain the problem and ask for help.`, qKo: `${sentences(item.qKo).slice(0, 2).join(' ')} 문제를 설명하고 도움을 요청해 보세요.` };
  }
  if (item.type.indexOf('관련 경험') >= 0) {
    return { qEn: 'Tell me about one problem you had. What happened, and what did you do?', qKo: '겪었던 문제 한 가지를 말해 보세요. 무슨 일이 있었고 어떻게 했나요?' };
  }
  return { qEn: item.qEn, qKo: item.qKo };
}

/** 난이도 5~6 후속 질문 — 이유·대조·가정·의견까지 묻는다 */
function advancedProbe(item: OpicExamItem, level: number): { en: string; ko: string } {
  let en = 'Please give specific reasons and examples to support your answer.';
  let ko = '구체적인 이유와 예를 들어 답해 보세요.';
  if (item.type === '자기소개') {
    en = 'Also, tell me how your background has shaped the person you are today, and what goals you are working toward.';
    ko = '또, 지금까지의 경험이 지금의 나를 어떻게 만들었는지와 이루려는 목표도 말해 보세요.';
  } else if (item.type.indexOf('묘사') >= 0) {
    en = 'Be as specific as you can, and explain why this matters to you personally rather than just describing what it is.';
    ko = '최대한 구체적으로 말하고, 단순한 묘사를 넘어 왜 나에게 중요한지도 설명해 보세요.';
  } else if (item.type.indexOf('루틴') >= 0) {
    en = 'How has this routine changed over time, and what do you do when your schedule makes it difficult to keep?';
    ko = '이 루틴은 시간이 지나며 어떻게 바뀌었고, 일정 때문에 지키기 어려울 때는 어떻게 하나요?';
  } else if (item.type.indexOf('과거 경험') >= 0) {
    en = 'What did you learn from that experience, and would you handle it differently if it happened again?';
    ko = '그 경험에서 무엇을 배웠고, 다시 일어난다면 다르게 대처하겠나요?';
  } else if (item.type.indexOf('질문하기') >= 0) {
    en = 'Ask about details such as policies, exceptions, and what happens if your plans change.';
    ko = '정책이나 예외, 계획이 바뀔 경우처럼 세부 사항까지 물어보세요.';
  } else if (item.type.indexOf('문제 해결') >= 0) {
    en = 'Explain how the problem affects your plans, and negotiate a solution that is fair to both sides.';
    ko = '그 문제가 계획에 어떤 영향을 주는지 설명하고, 양쪽 모두에게 공정한 해결책을 협상해 보세요.';
  } else if (item.type.indexOf('관련 경험') >= 0) {
    en = 'Explain what you learned from it and how it changed the way you handle similar situations now.';
    ko = '그 일에서 무엇을 배웠고, 비슷한 상황을 대하는 방식이 어떻게 바뀌었는지 설명해 보세요.';
  } else if (item.type.indexOf('비교') >= 0) {
    en = 'What do you predict will change in the next ten years, and what should people try to preserve?';
    ko = '앞으로 10년 동안 무엇이 바뀔 것으로 예상하고, 사람들이 무엇을 지켜야 한다고 생각하나요?';
  } else if (item.type.indexOf('사회 이슈') >= 0) {
    en = 'Consider the opposite point of view as well, and explain what individuals and society should do about it.';
    ko = '반대 관점도 고려하고, 개인과 사회가 이 문제에 어떻게 대처해야 하는지 설명해 보세요.';
  }
  if (level === 6) {
    en += ' I would also like to hear your broader opinion on this, not just your personal experience.';
    ko += ' 개인적인 경험을 넘어, 이 주제에 대한 폭넓은 의견도 듣고 싶어요.';
  }
  return { en, ko };
}

/** 난이도 5~6 확장 답변 — 이유·대조·성찰을 덧붙인다 */
function advancedExtension(item: OpicExamItem, level: number): { en: string; ko: string } {
  let en =
    'What makes this meaningful to me is not only the experience itself, but also what it says about my priorities and the kind of life I want to lead. That is why I try to be intentional about it instead of simply going through the motions.';
  let ko =
    '이것이 저에게 의미 있는 이유는 경험 자체만이 아니라, 제 우선순위와 살고 싶은 삶의 모습을 보여 주기 때문이에요. 그래서 단순히 습관처럼 하기보다 의식적으로 하려고 해요.';
  if (item.type.indexOf('롤플레이') >= 0) {
    en =
      'I completely understand that you have your own rules and limitations, which is exactly why I am suggesting a few options instead of insisting on only one. I am sure we can find something that works for both of us if we look at the situation together.';
    ko =
      '규정과 한계가 있다는 점은 충분히 이해해요. 그래서 하나만 고집하지 않고 몇 가지 방안을 제안드리는 거예요. 함께 상황을 살펴보면 서로에게 맞는 방법을 찾을 수 있을 거예요.';
  } else if (item.type.indexOf('과거') >= 0 || item.type.indexOf('관련 경험') >= 0) {
    en =
      'Looking back, the most valuable part was not that everything worked out perfectly, but that I learned how I react under pressure. If a similar situation came up again, I would still stay calm, but I would speak up earlier and be clearer about what I need.';
    ko =
      '돌이켜보면 가장 값진 부분은 모든 게 완벽하게 풀린 게 아니라, 압박 속에서 제가 어떻게 반응하는지 배운 거예요. 비슷한 상황이 다시 오면 여전히 침착하겠지만, 더 일찍, 필요한 것을 더 분명하게 말할 거예요.';
  } else if (item.type.indexOf('비교') >= 0 || item.type.indexOf('사회 이슈') >= 0) {
    en =
      'Of course, not everyone would agree with me, and I can understand why some people see it differently. Still, I believe the key is to keep the benefits of change without losing the human connection that made things valuable in the first place.';
    ko =
      '물론 모두가 제 의견에 동의하지는 않겠고, 다르게 보는 이유도 이해해요. 그래도 핵심은 변화의 이점은 누리되, 원래 가치를 만들던 사람 사이의 연결을 잃지 않는 것이라고 생각해요.';
  } else if (item.type === '자기소개') {
    en =
      'Looking ahead, my goal is not simply to collect more experiences, but to become more confident and thoughtful in both my work and my personal life. I think that mindset is what will help me grow over the next few years.';
    ko =
      '앞으로는 단순히 경험을 더 쌓는 게 아니라, 일과 일상 모두에서 더 자신감 있고 사려 깊어지는 게 목표예요. 그런 마음가짐이 앞으로 몇 년 동안 저를 성장시켜 줄 거라고 생각해요.';
  }
  if (level === 6) {
    en +=
      ' On a broader level, I think this also reflects a shift in my generation: people are less interested in doing things just because they are expected to, and more interested in choosing what genuinely fits their values. In that sense, my personal answer is part of a much larger conversation.';
    ko +=
      ' 더 넓게 보면, 이는 제 세대의 변화를 보여 주는 것 같아요. 사람들은 기대 때문에 하기보다 자기 가치관에 맞는 것을 고르는 데 더 관심이 많아졌거든요. 그런 의미에서 제 개인적인 답은 훨씬 큰 논의의 일부예요.';
  }
  return { en, ko };
}

/**
 * 난이도별 출제 — 개수만이 아니라 질문과 답변 수준을 바꾼다.
 * 1: 아주 쉬운 질문 + 2문장 / 2: 쉬운 질문 + 3문장
 * 3: 기본 질문 + 4~5문장 / 4: 기본 질문 + IM2~IH 전체 답변
 * 5: 후속 질문 추가 + 확장 답변 / 6: 의견까지 묻는 후속 질문 + 더 긴 확장 답변
 */
function applyDifficulty(items: OpicExamItem[], level: number): OpicExamItem[] {
  return items.map((item) => {
    if (level <= 2) {
      const q = simpleQuestion(item, level);
      const count = level === 1 ? 2 : 3;
      return {
        ...item,
        level,
        qEn: q.qEn,
        qKo: q.qKo,
        aEn: firstSentences(item.aEn, count),
        aKo: firstSentences(item.aKo, count),
        tip: `난이도 ${level} · 짧은 문장 ${count}개로 천천히 말하면 돼요. ${item.tip}`,
      };
    }
    if (level === 3) {
      return {
        ...item,
        level,
        qEn: item.qEn.replace(' in as much detail as you can', ''),
        qKo: item.qKo.replace('최대한 자세히 ', ''),
        aEn: firstSentences(item.aEn, 5),
        aKo: firstSentences(item.aKo, 5),
        tip: `난이도 3 · 간단한 문장을 연결해 4~5문장으로 말해 보세요. ${item.tip}`,
      };
    }
    if (level === 4) {
      return { ...item, level, tip: `난이도 4 · IM2~IH 수준으로 문장을 연결해 말해 보세요. ${item.tip}` };
    }
    const probe = advancedProbe(item, level);
    const ext = advancedExtension(item, level);
    return {
      ...item,
      level,
      qEn: `${item.qEn} ${probe.en}`,
      qKo: `${item.qKo} ${probe.ko}`,
      aEn: `${item.aEn} ${ext.en}`,
      aKo: `${item.aKo} ${ext.ko}`,
      tip: `난이도 ${level} · 이유·예시${level === 6 ? '·반대 관점과 의견' : '와 대조'}까지 확장해 말해 보세요. ${item.tip}`,
    };
  });
}

/** 설문 답으로 시험 세트 한 벌을 만든다 — 부를 때마다 주제·돌발·롤플레이가 무작위로 바뀐다 */
export function buildOpicExamSet(answers: OpicSurveyAnswers): OpicExamItem[] {
  const level = Number((answers.difficulty || [])[0] || 5);
  const all = picked(answers);
  const topicPool = shuffle(
    all.filter((row) => ['leisure', 'hobby', 'sports', 'vacation'].indexOf(row.qid) >= 0),
  );
  const fallback: Topic[] = [
    { ko: '주말 여가', en: 'spending free time on weekends' },
    { ko: '여행', en: 'traveling to new places' },
  ];
  const toTopic = (row: { opt: OpicSurveyOption } | undefined, fb: Topic): Topic =>
    row ? { ko: row.opt.label, en: topicEn(row.opt) } : fb;
  const topicA = toTopic(topicPool[0], fallback[0]);
  const topicB = toTopic(topicPool.find((row) => row.opt.id !== topicPool[0]?.opt.id), fallback[1]);
  const pickedLabels = all.map((row) => row.opt.label);
  const unexpected = pick(UNEXPECTED.filter((t) => pickedLabels.indexOf(t.ko) < 0)) || UNEXPECTED[0];
  const role = pick(ROLEPLAYS);

  const work = all.find((row) => row.qid === 'work');
  const living = all.find((row) => row.qid === 'living');
  const introEn = `Hello, nice to meet you. Let me introduce myself briefly. ${
    work ? `I currently work in the area of ${topicEn(work.opt)}, and I have been doing this for a few years. ` : ''
  }${
    living ? `As for where I live, ${living.opt.labelEn.charAt(0).toLowerCase() + living.opt.labelEn.slice(1)}. ` : ''
  }In my free time, I especially enjoy ${topicA.en}, which helps me relax after a busy week. I am generally a positive and curious person, so I like trying new things and meeting new people. These days, I am studying English because I want to communicate more confidently when I travel and at work. Thank you for listening, and I am ready to begin.`;

  const items: OpicExamItem[] = [
    {
      no: 1,
      type: '자기소개',
      topic: '자기소개',
      qEn: "Let's start the interview now. Tell me a little bit about yourself.",
      qKo: '이제 인터뷰를 시작하겠습니다. 자기소개를 간단히 해 보세요.',
      aEn: introEn,
      aKo: '안녕하세요, 만나서 반갑습니다. 간단히 자기소개를 할게요. 현재 하는 일과 사는 곳, 여가 시간에 즐기는 것을 말하고, 긍정적이고 호기심 많은 성격과 영어 공부를 하는 이유를 덧붙인 뒤 준비됐다고 마무리하는 구성이에요.',
      tip: '자기소개는 1분 안팎으로 — 일·사는 곳·취미·성격·공부 이유 순서면 충분해요.',
    },
    ...combo(topicA, 2, '설문 주제'),
    ...combo(topicB, 5, '설문 주제'),
    ...combo(unexpected, 8, '돌발 주제'),
    {
      no: 11,
      type: '롤플레이 · 질문하기',
      topic: role.ko,
      qEn: role.askEn,
      qKo: role.askKo,
      aEn: role.askAnswer,
      aKo: role.askAnswerKo,
      tip: '롤플레이 질문하기는 인사 뒤에 서로 다른 의문문을 3~4개 던지세요.',
    },
    {
      no: 12,
      type: '롤플레이 · 문제 해결',
      topic: role.ko,
      qEn: role.problemEn,
      qKo: role.problemKo,
      aEn: role.problemAnswer,
      aKo: role.problemAnswerKo,
      tip: '문제 해결은 사과 → 상황 설명 → 대안 2~3가지 → 상대 확인 순서예요.',
    },
    {
      no: 13,
      type: '롤플레이 · 관련 경험',
      topic: role.ko,
      qEn: role.pastEn,
      qKo: role.pastKo,
      aEn: `Actually, something similar happened to me last year. I had made plans in advance, but when the day came, everything was different from what I expected. At first I was a little upset, because I had been looking forward to it for weeks. However, I stayed calm and explained the situation politely, and the person I talked to was very understanding. In the end, we found a solution that worked for both of us, and the rest of the day went smoothly. That experience taught me that staying polite and suggesting alternatives works much better than getting angry.`,
      aKo: '사실 작년에 비슷한 일이 있었어요. 미리 계획을 세웠는데 막상 그날이 되니 예상과 전혀 달랐어요. 몇 주 동안 기대했던 일이라 처음에는 조금 속상했어요. 하지만 침착하게 상황을 정중히 설명했고, 상대도 잘 이해해 줬어요. 결국 서로에게 맞는 해결책을 찾았고 남은 하루는 순조로웠어요. 그 경험으로, 화를 내는 것보다 정중하게 대안을 제시하는 게 훨씬 낫다는 걸 배웠어요.',
      tip: '관련 경험은 12번 문제와 닮은 실제 일화를 과거 시제로 완결하세요.',
    },
    {
      no: 14,
      type: '비교·변화',
      topic: topicA.ko,
      qEn: `How has ${topicA.en} changed compared to the past? What is different now, and why do you think it changed?`,
      qKo: `과거와 비교해 ${topicA.ko}은(는) 어떻게 바뀌었나요? 지금은 무엇이 다르고, 왜 바뀌었다고 생각하나요?`,
      aEn: `I think it has changed quite a lot. In the past, people had fewer choices, so they usually did the same thing in the same place with the same people. These days, however, technology and social media have given us many more options, and people can easily find information or book everything on their phones. On the one hand, this is convenient and saves time. On the other hand, it sometimes feels less personal than before, because everything is planned and reviewed online. Personally, I try to enjoy the convenience while keeping the warm, face-to-face part that made it special in the first place.`,
      aKo: '꽤 많이 바뀐 것 같아요. 과거에는 선택지가 적어서 보통 같은 장소에서 같은 사람들과 같은 일을 했어요. 하지만 요즘은 기술과 SNS 덕분에 선택지가 훨씬 많아졌고, 휴대폰으로 정보를 찾거나 예약하는 게 쉬워졌어요. 한편으로는 편리하고 시간을 아껴 줘요. 다른 한편으로는 모든 게 온라인으로 계획되고 평가돼서 예전보다 덜 인간적으로 느껴질 때도 있어요. 개인적으로는 편리함을 누리면서도, 원래 특별하게 만들던 따뜻한 대면의 부분은 지키려고 해요.',
      tip: '비교·변화는 예전 → 지금 → 이유 → 내 생각 순서로 대비를 분명히 하세요.',
    },
    {
      no: 15,
      type: '사회 이슈',
      topic: '기술과 일상',
      qEn: 'Many people say technology has changed the way we communicate with each other. What do you think about this issue?',
      qKo: '기술이 우리가 소통하는 방식을 바꿨다고들 합니다. 이 문제에 대해 어떻게 생각하나요?',
      aEn: `I agree that technology has changed communication in both good and bad ways. On the positive side, we can talk to family and friends anywhere in the world instantly, which was impossible in the past. For example, I video-call my family every week even though we live far apart. On the negative side, however, people sometimes pay more attention to their phones than to the person sitting in front of them, and real conversations have become shorter. In my opinion, technology itself is not the problem; how we use it matters. If we set simple rules, like putting phones away during meals, we can enjoy the benefits without losing real connection.`,
      aKo: '기술이 소통을 좋게도 나쁘게도 바꿨다는 데 동의해요. 좋은 쪽으로는, 과거에는 불가능했던 전 세계 가족·친구와의 즉시 연락이 가능해졌어요. 예를 들어 멀리 살아도 매주 가족과 영상통화를 해요. 나쁜 쪽으로는, 앞에 앉은 사람보다 휴대폰에 더 집중할 때가 있고 실제 대화가 짧아졌어요. 제 생각에는 기술 자체가 문제가 아니라 어떻게 쓰느냐가 중요해요. 식사 중에는 휴대폰을 치워 두는 같은 간단한 규칙을 정하면, 진짜 연결을 잃지 않고 혜택을 누릴 수 있어요.',
      tip: '이슈는 양면(장점·단점) → 내 의견 → 근거 순서로 확장하세요.',
    },
  ];
  const sized = level <= 2 ? items.slice(0, 12) : items;
  return applyDifficulty(sized, Math.min(6, Math.max(1, level)));
}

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

/** 시험 세트를 다이얼로그 세트(질문 Ava · 답변 나)로 바꾼다 */
export function opicExamVariant(items: OpicExamItem[]): TutorialVariant {
  return {
    id: 'opic-exam-set',
    title: `OPIc 시험 세트 ${items.length}문항`,
    scene: `배경 설문에 맞춰 순차 출제되는 시험 세트 — 난이도 ${items[0]?.level || 5}에 맞춘 질문과 예시 답변이에요.`,
    art: 'talk',
    roles: { a: 'Ava(면접관)', b: '나' },
    mySide: 'B',
    dialog: items.flatMap((item) => [
      {
        who: 'A' as const,
        en: item.qEn,
        ko: item.qKo,
        note: `${item.type} · ${item.topic}`,
        part: `Q${item.no} · ${item.type}`,
        speaker: 'Ava(면접관)',
      },
      {
        who: 'B' as const,
        en: item.aEn,
        ko: item.aKo,
        note: item.tip,
        speaker: '나',
      },
    ]),
    notes: [],
    quiz: opicPracticeQuiz(items),
    practiceCount: 20,
    real: items[0] ? { qEn: items[0].qEn, qKo: items[0].qKo } : { qEn: '', qKo: '' },
  };
}

function surveySignature(answers: OpicSurveyAnswers): string {
  /* 키·선택 순서가 달라도 같은 설문이면 같은 서명이 되게 정렬한다 */
  const norm: Record<string, string[]> = {};
  Object.keys(answers).sort().forEach((key) => {
    norm[key] = (answers[key] || []).slice().sort();
  });
  return JSON.stringify(norm);
}

/** 저장된 세트 — 설문이 바뀌었으면 버린다 */
export function loadOpicExamSet(answers: OpicSurveyAnswers | null): OpicExamItem[] | null {
  if (!answers) return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { sig?: string; items?: OpicExamItem[] };
    if (!parsed || parsed.sig !== surveySignature(answers) || !Array.isArray(parsed.items) || !parsed.items.length) return null;
    return parsed.items;
  } catch {
    return null;
  }
}

export function saveOpicExamSet(answers: OpicSurveyAnswers, items: OpicExamItem[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ sig: surveySignature(answers), items }));
  } catch {
    /* 저장 실패해도 화면 흐름은 막지 않는다 */
  }
}
