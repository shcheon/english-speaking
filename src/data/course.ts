/**
 * 학습 모드 4단계 코스 — ① 모드 선택 ② 대화·문법 개념 ③ 연습문제 ④ 응용 실전문제.
 *
 * · 상황 모드: 실제 대화(A/B)와 해석, 핵심 표현, 그 대화에서 뽑은 연습 문장
 * · 문법 모드: 핵심 설명과 예문, 연습 문장
 * 4단계 문제는 기존 채점기(lib/exam.ts gradeAnswer)를 그대로 쓰도록 LessonItem 모양으로 만든다.
 */

import type { LessonItem, QuestionType } from '../lib/types';

export interface CourseLine {
  who: 'A' | 'B';
  en: string;
  ko: string;
}

export interface CoursePhrase {
  en: string;
  ko: string;
}

export interface CourseExam {
  qEn: string;
  qKo: string;
  modelEn: string;
  modelKo: string;
  pattern?: string;
  type: QuestionType;
}

export interface CourseSituation {
  id: string;
  label: string;
  icon: string;
  scene: string;
  dialog: CourseLine[];
  phrases: CoursePhrase[];
  /** 3단계 단어 블록에 쓸 문장 (대화에서 하나) */
  practice: { en: string; ko: string };
  /** 4단계 응용 문제 */
  exam: CourseExam;
}

export interface CourseGrammar {
  id: string;
  label: string;
  point: string;
  form: string;
  examples: CoursePhrase[];
  phrases: CoursePhrase[];
  practice: { en: string; ko: string };
  exam: CourseExam;
}

export const COURSE_SITUATIONS: CourseSituation[] = [
  {
    id: 'tour',
    label: '관광',
    icon: '🗺️',
    scene: '여행지 안내소에서 하루 일정을 묻는 대화',
    dialog: [
      {
        who: 'A',
        en: 'Hi, I have one free day here. What would you recommend?',
        ko: '안녕하세요, 여기서 하루가 비어요. 뭐를 추천하시나요?',
      },
      {
        who: 'B',
        en: "If I were you, I'd start with the old town in the morning.",
        ko: '제가 당신이라면 아침에 옛 시가지부터 시작하겠어요.',
      },
      {
        who: 'A',
        en: 'That sounds great. How long does it take to walk around?',
        ko: '좋네요. 걸어서 둘러보는 데 얼마나 걸리나요?',
      },
      {
        who: 'B',
        en: 'About two hours, and you can grab lunch right by the river.',
        ko: '두 시간쯤이고, 강 바로 옆에서 점심을 드실 수 있어요.',
      },
    ],
    phrases: [
      { en: 'What would you recommend?', ko: '뭐를 추천하시나요?' },
      { en: "If I were you, I'd start with ~", ko: '제가 당신이라면 ~부터 시작하겠어요' },
      { en: 'How long does it take to ~?', ko: '~하는 데 얼마나 걸리나요?' },
    ],
    practice: {
      en: "If I were you, I'd start with the old town in the morning.",
      ko: '제가 당신이라면 아침에 옛 시가지부터 시작하겠어요.',
    },
    exam: {
      qEn: 'I have a free afternoon in this city. What do you think I should do?',
      qKo: '이 도시에서 오후가 비어요. 뭘 하면 좋을까요?',
      modelEn:
        "If I were you, I'd walk around the old town and grab coffee by the river, because it's the easiest way to see the city in one afternoon.",
      modelKo: '제가 당신이라면 옛 시가지를 걷고 강가에서 커피를 마실 거예요. 오후 한나절에 도시를 보는 가장 쉬운 방법이거든요.',
      pattern: "If I were you, I'd ~ because ~",
      type: 'now',
    },
  },
  {
    id: 'food',
    label: '식당',
    icon: '🍽️',
    scene: '레스토랑에서 메뉴를 묻고 주문하는 대화',
    dialog: [
      {
        who: 'A',
        en: 'Could you tell me what today’s special is?',
        ko: '오늘의 특선 메뉴가 뭔지 알려 주시겠어요?',
      },
      {
        who: 'B',
        en: "Sure. It's grilled salmon with lemon butter, and it comes with a salad.",
        ko: '물론이죠. 레몬 버터를 곁들인 구운 연어이고 샐러드가 함께 나와요.',
      },
      {
        who: 'A',
        en: "That sounds good. I'll have that, and could I get the dressing on the side?",
        ko: '좋네요. 그걸로 할게요, 그리고 드레싱은 따로 주시겠어요?',
      },
      {
        who: 'B',
        en: 'Of course. Would you like anything to drink with that?',
        ko: '물론이죠. 함께 드실 음료도 필요하세요?',
      },
    ],
    phrases: [
      { en: 'Could you tell me what ~ is?', ko: '~가 뭔지 알려 주시겠어요?' },
      { en: "I'll have ~, and could I get ~?", ko: '~로 할게요, 그리고 ~도 주시겠어요?' },
      { en: 'on the side', ko: '따로 (소스·드레싱을 따로)' },
    ],
    practice: {
      en: "I'll have that, and could I get the dressing on the side?",
      ko: '그걸로 할게요, 그리고 드레싱은 따로 주시겠어요?',
    },
    exam: {
      qEn: 'Are you ready to order, or do you need a few more minutes?',
      qKo: '주문하시겠어요, 아니면 조금 더 보시겠어요?',
      modelEn:
        "I'm ready. I'll have the pasta, and could I get the cheese on the side? I'm not a big fan of too much cheese.",
      modelKo: '준비됐어요. 파스타로 할게요, 그리고 치즈는 따로 주시겠어요? 치즈가 많은 건 별로 좋아하지 않거든요.',
      pattern: "I'll have ~, and could I get ~?",
      type: 'req',
    },
  },
  {
    id: 'shopping',
    label: '쇼핑',
    icon: '🛍️',
    scene: '옷 가게에서 사이즈와 교환을 묻는 대화',
    dialog: [
      {
        who: 'A',
        en: 'Excuse me, do you have this jacket in a smaller size?',
        ko: '실례합니다, 이 재킷 더 작은 사이즈 있나요?',
      },
      {
        who: 'B',
        en: "Let me check in the back. We might have one left in medium.",
        ko: '뒤쪽 재고를 확인해 볼게요. 미디엄이 하나 남아 있을지도 몰라요.',
      },
      {
        who: 'A',
        en: "Thanks. And if it doesn't fit, can I exchange it later?",
        ko: '고마워요. 그리고 안 맞으면 나중에 교환할 수 있나요?',
      },
      {
        who: 'B',
        en: 'Yes, you can exchange it within 30 days with the receipt.',
        ko: '네, 영수증이 있으면 30일 안에 교환하실 수 있어요.',
      },
    ],
    phrases: [
      { en: 'Do you have this in a smaller size?', ko: '이거 더 작은 사이즈 있나요?' },
      { en: 'Can I exchange it later?', ko: '나중에 교환할 수 있나요?' },
      { en: 'within 30 days with the receipt', ko: '영수증과 함께 30일 안에' },
    ],
    practice: {
      en: 'And if it doesn’t fit, can I exchange it later?',
      ko: '그리고 안 맞으면 나중에 교환할 수 있나요?',
    },
    exam: {
      qEn: "I'm sorry, but we don't have that color in your size right now. What would you like to do?",
      qKo: '죄송하지만 지금 그 색상은 손님 사이즈가 없어요. 어떻게 하시겠어요?',
      modelEn:
        "In that case, could I order it and pick it up next week? If that's not possible, I'd like to exchange this one for a different color.",
      modelKo: '그러면 주문하고 다음 주에 받을 수 있을까요? 그게 안 되면 이건 다른 색으로 교환하고 싶어요.',
      pattern: 'In that case, could I ~?',
      type: 'req',
    },
  },
  {
    id: 'hobby',
    label: '취미',
    icon: '🎧',
    scene: '친구와 주말 취미에 대해 이야기하는 대화',
    dialog: [
      {
        who: 'A',
        en: 'What do you usually do on weekends?',
        ko: '주말에는 보통 뭐 해?',
      },
      {
        who: 'B',
        en: 'I’ve been learning the guitar for about a year, so I practice a lot.',
        ko: '기타를 배운 지 1년쯤 됐어서 연습을 많이 해.',
      },
      {
        who: 'A',
        en: 'That’s cool. Was it hard to start?',
        ko: '멋있다. 시작하는 게 어려웠어?',
      },
      {
        who: 'B',
        en: 'A little, but it felt great when I could finally play a whole song.',
        ko: '조금은, 그런데 드디어 한 곡을 다 칠 수 있었을 때 정말 좋았어.',
      },
    ],
    phrases: [
      { en: "I've been learning ~ for about a year", ko: '~를 배운 지 1년쯤 됐어요' },
      { en: 'It felt great when ~', ko: '~했을 때 정말 좋았어요' },
      { en: 'Was it hard to start?', ko: '시작하는 게 어려웠나요?' },
    ],
    practice: {
      en: 'I’ve been learning the guitar for about a year, so I practice a lot.',
      ko: '기타를 배운 지 1년쯤 됐어서 연습을 많이 해.',
    },
    exam: {
      qEn: 'Tell me about a hobby you started recently. How is it going?',
      qKo: '최근에 시작한 취미에 대해 말해 주세요. 어떻게 되어 가고 있나요?',
      modelEn:
        "I've been learning to cook for a few months. At first it felt awkward, but now I really enjoy making simple pasta on weekends.",
      modelKo: '요리를 배운 지 몇 달 됐어요. 처음엔 어색했는데 지금은 주말에 간단한 파스타를 만드는 게 정말 즐거워요.',
      pattern: "I've been learning ~ for ~",
      type: 'feel',
    },
  },
  {
    id: 'prefer',
    label: '선호도',
    icon: '❤️',
    scene: '친구와 영화 취향을 비교하는 대화',
    dialog: [
      {
        who: 'A',
        en: 'Do you prefer watching movies at home or at the theater?',
        ko: '영화는 집에서 보는 걸 좋아해, 극장에서 보는 걸 좋아해?',
      },
      {
        who: 'B',
        en: 'I’d rather go to the theater, because the sound makes it more exciting.',
        ko: '나는 극장에 가는 편이 좋아. 사운드 덕분에 더 신나거든.',
      },
      {
        who: 'A',
        en: 'Really? I find it a bit expensive compared to streaming.',
        ko: '정말? 나는 스트리밍에 비해 좀 비싸다고 생각해.',
      },
      {
        who: 'B',
        en: 'That’s true, but I only go once a month, so it’s worth it for me.',
        ko: '그건 맞아, 그런데 한 달에 한 번만 가니까 나한테는 값어치가 있어.',
      },
    ],
    phrases: [
      { en: "I'd rather ~, because ~", ko: '~하는 편이 좋아요, 왜냐하면 ~' },
      { en: 'compared to ~', ko: '~에 비해' },
      { en: "it's worth it for me", ko: '나한테는 값어치가 있어요' },
    ],
    practice: {
      en: 'I’d rather go to the theater, because the sound makes it more exciting.',
      ko: '나는 극장에 가는 편이 좋아. 사운드 덕분에 더 신나거든.',
    },
    exam: {
      qEn: 'Which do you like better, eating out or cooking at home? Why?',
      qKo: '외식과 집밥 중 어느 쪽이 더 좋나요? 왜인가요?',
      modelEn:
        "I'd rather cook at home, because I can control the ingredients and it's much cheaper. I usually cook simple Korean food on weekdays.",
      modelKo: '저는 집에서 요리하는 편이 좋아요. 재료를 조절할 수 있고 훨씬 저렴하거든요. 평일에는 보통 간단한 한식을 해요.',
      pattern: "I'd rather ~, because ~",
      type: 'feel',
    },
  },
];

export const COURSE_GRAMMAR: CourseGrammar[] = [
  {
    id: 'present',
    label: '현재시제',
    point: '지금의 상태나 습관을 말할 때 씁니다. be동사는 am/is/are, 일반동사는 주어에 따라 -s를 붙입니다.',
    form: 'I + 동사 / He·She + 동사s · I am / He is / They are',
    examples: [
      { en: 'I usually walk to work, but today I’m taking the bus.', ko: '보통은 걸어서 출근하는데, 오늘은 버스를 타요.' },
      { en: 'She works at a small café near the station.', ko: '그녀는 역 근처 작은 카페에서 일해요.' },
      { en: 'Do you often cook at home?', ko: '집에서 요리 자주 하세요?' },
    ],
    phrases: [
      { en: 'I usually ~, but today I’m ~', ko: '보통 ~하는데 오늘은 ~해요' },
      { en: 'Do you often ~?', ko: '~ 자주 하세요?' },
      { en: 'She works at ~', ko: '그녀는 ~에서 일해요' },
    ],
    practice: {
      en: 'She works at a small café near the station.',
      ko: '그녀는 역 근처 작은 카페에서 일해요.',
    },
    exam: {
      qEn: 'What does your typical weekday look like?',
      qKo: '평일은 보통 어떻게 보내나요?',
      modelEn:
        'I usually start work at nine, and I often have lunch with my coworkers. After work I go to the gym, so I get home around eight.',
      modelKo: '보통 9시에 일을 시작하고, 자주 동료들과 점심을 먹어요. 퇴근 후에는 헬스장에 가서 8시쯤 집에 도착해요.',
      pattern: 'I usually ~, and I often ~',
      type: 'now',
    },
  },
  {
    id: 'past',
    label: '과거시제',
    point: '이미 끝난 일을 말할 때 씁니다. 규칙동사는 -ed, 불규칙동사는 went·saw·had처럼 모양이 바뀝니다.',
    form: '주어 + 동사 과거형 (went, saw, had) · did not + 동사원형',
    examples: [
      { en: 'I went to Busan last weekend and stayed for two nights.', ko: '지난 주말에 부산에 가서 이틀 묵었어요.' },
      { en: 'We didn’t have time, so we skipped the museum.', ko: '시간이 없어서 박물관은 건너뛰었어요.' },
      { en: 'Did you enjoy the trip?', ko: '여행은 즐거웠나요?' },
    ],
    phrases: [
      { en: 'I went to ~ last weekend and stayed for ~', ko: '지난 주말에 ~에 가서 ~동안 묵었어요' },
      { en: 'We didn’t have time, so we ~', ko: '시간이 없어서 ~했어요' },
      { en: 'Did you enjoy ~?', ko: '~은 즐거웠나요?' },
    ],
    practice: {
      en: 'I went to Busan last weekend and stayed for two nights.',
      ko: '지난 주말에 부산에 가서 이틀 묵었어요.',
    },
    exam: {
      qEn: 'Tell me about your last trip. Where did you go and what did you do?',
      qKo: '마지막 여행에 대해 말해 주세요. 어디에 갔고 무엇을 했나요?',
      modelEn:
        'I went to Jeju last month and stayed for three nights. I rented a car and drove along the coast, and I ate a lot of seafood.',
      modelKo: '지난달에 제주에 가서 3박 했어요. 차를 빌려 해안 도로를 달렸고, 해산물을 많이 먹었어요.',
      pattern: 'I went to ~ and stayed for ~',
      type: 'past',
    },
  },
  {
    id: 'future',
    label: '미래시제',
    point: '앞으로의 계획은 be going to, 그 자리에서 정한 일이나 예측은 will을 씁니다.',
    form: 'I am going to + 동사원형 · I will + 동사원형 · I’m planning to + 동사원형',
    examples: [
      { en: 'I’m going to visit my parents this weekend.', ko: '이번 주말에 부모님을 방문할 거예요.' },
      { en: 'It looks crowded, so I’ll wait outside.', ko: '사람이 많은 것 같으니 밖에서 기다릴게요.' },
      { en: 'I’m planning to study English every morning.', ko: '매일 아침 영어를 공부할 계획이에요.' },
    ],
    phrases: [
      { en: 'I’m going to ~ this weekend', ko: '이번 주말에 ~할 거예요' },
      { en: 'I’ll ~ (그 자리에서 정한 일)', ko: '제가 ~할게요' },
      { en: 'I’m planning to ~', ko: '~할 계획이에요' },
    ],
    practice: {
      en: 'I’m going to visit my parents this weekend.',
      ko: '이번 주말에 부모님을 방문할 거예요.',
    },
    exam: {
      qEn: 'What are your plans for next weekend?',
      qKo: '다음 주말 계획이 어떻게 되나요?',
      modelEn:
        "I'm going to meet a friend on Saturday and try a new pasta place. On Sunday I'm planning to stay home and clean my apartment.",
      modelKo: '토요일에는 친구를 만나 새로 생긴 파스타집에 가 볼 거예요. 일요일에는 집에서 청소하면서 쉴 계획이에요.',
      pattern: "I'm going to ~ and I'm planning to ~",
      type: 'future',
    },
  },
  {
    id: 'perfect',
    label: '현재완료',
    point: '과거에 시작해 지금까지 이어지는 일은 have + p.p.로 말합니다. for(기간), since(시점)와 자주 씁니다.',
    form: 'have/has + 과거분사 (been, worked, lived) + for/since',
    examples: [
      { en: 'I’ve lived in Seoul for five years.', ko: '서울에 산 지 5년 됐어요.' },
      { en: 'She has worked here since 2021.', ko: '그녀는 2021년부터 여기서 일했어요.' },
      { en: 'Have you ever tried surfing?', ko: '서핑을 해 본 적 있나요?' },
    ],
    phrases: [
      { en: "I've lived in ~ for ~", ko: '~에 산 지 ~됐어요' },
      { en: 'She has worked here since ~', ko: '그녀는 ~부터 여기서 일했어요' },
      { en: 'Have you ever tried ~?', ko: '~을 해 본 적 있나요?' },
    ],
    practice: {
      en: 'I’ve lived in Seoul for five years.',
      ko: '서울에 산 지 5년 됐어요.',
    },
    exam: {
      qEn: 'How long have you been studying English?',
      qKo: '영어를 공부한 지 얼마나 됐나요?',
      modelEn:
        "I've studied English for about ten years since middle school, but I've been practicing speaking seriously for only a year.",
      modelKo: '중학교 때부터 영어를 10년쯤 공부했는데, 말하기를 본격적으로 연습한 지는 1년밖에 안 됐어요.',
      pattern: "I've ~ for/since ~",
      type: 'past',
    },
  },
  {
    id: 'conditional',
    label: '가정법',
    point: '사실과 반대인 상황을 상상할 때 If + 과거형, 그 결과는 would + 동사원형으로 씁니다.',
    form: 'If + 주어 + 과거형, 주어 + would + 동사원형',
    examples: [
      { en: 'If I had more time, I would travel around Europe.', ko: '시간이 더 있다면 유럽을 여행할 텐데.' },
      { en: 'If I were you, I would ask for a refund.', ko: '제가 당신이라면 환불을 요청하겠어요.' },
      { en: 'What would you do if you won the lottery?', ko: '복권에 당첨되면 뭘 하시겠어요?' },
    ],
    phrases: [
      { en: 'If I had ~, I would ~', ko: '~이 있다면 ~할 텐데' },
      { en: 'If I were you, I would ~', ko: '제가 당신이라면 ~하겠어요' },
      { en: 'What would you do if ~?', ko: '~라면 뭘 하시겠어요?' },
    ],
    practice: {
      en: 'If I had more time, I would travel around Europe.',
      ko: '시간이 더 있다면 유럽을 여행할 텐데.',
    },
    exam: {
      qEn: 'If you had a free month and enough money, what would you do?',
      qKo: '한 달의 자유 시간과 충분한 돈이 있다면 무엇을 하시겠어요?',
      modelEn:
        "If I had a free month, I'd travel around Japan by train. I would stop in small towns and try local food, because that's what I enjoy most.",
      modelKo: '한 달이 비면 기차로 일본을 여행할 거예요. 작은 마을에 들러 현지 음식을 먹을 텐데, 그게 제일 좋아하는 일이거든요.',
      pattern: "If I had ~, I'd ~ because ~",
      type: 'now',
    },
  },
];

/** 4단계 채점에 넘길 LessonItem — 기존 gradeAnswer·모범 답변 표시용 */
export function courseExamItem(catLabel: string, exam: CourseExam, phases: CoursePhrase[]): LessonItem {
  return {
    id: 'course_' + catLabel,
    qEn: exam.qEn,
    qKo: exam.qKo,
    en: exam.modelEn,
    ko: exam.modelKo,
    vocab: phases.map((p) => p.en + ' · ' + p.ko).join(' / '),
    tip: '3단계에서 익힌 표현을 그대로 넣어 말해 보세요.',
    type: exam.type,
    pattern: exam.pattern,
    catId: 'course',
    catLabel,
  };
}
