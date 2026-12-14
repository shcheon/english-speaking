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

/** 트랙 — 일상·여행용과 OPIc 시험 대비용 */
export type CourseTrack = 'daily' | 'opic';

export interface CourseSituation {
  /** 이 코스가 속한 트랙 */
  track: CourseTrack;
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
  /** both = 두 트랙 모두, opic = OPIc 트랙에만 */
  track: 'both' | 'opic';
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
    track: 'daily',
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
    track: 'daily',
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
    track: 'daily',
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
    track: 'daily',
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
    track: 'daily',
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
    track: 'both',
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
    track: 'both',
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
    track: 'both',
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
    track: 'both',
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
    track: 'both',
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

/* ==================== OPIc 트랙 — 상황 코스 ==================== */

export const COURSE_OPIC_SITUATIONS: CourseSituation[] = [
  {
    track: 'opic',
    id: 'opic-intro',
    label: '자기소개',
    icon: '🙋',
    scene: 'OPIc 첫 문제 — 면접관 질문(A)에 지원자 답변(B)으로 이어지는 자기소개',
    dialog: [
      { who: 'A', en: 'Tell me a little about yourself.', ko: '자기소개를 조금 해 주세요.' },
      {
        who: 'B',
        en: "I'm a product manager at a small software company in Seoul, and I've been there for about four years. In my free time I like hiking and taking photos, so I usually spend my weekends outdoors.",
        ko: '서울의 작은 소프트웨어 회사에서 4년쯤 일하는 프로덕트 매니저예요. 시간이 나면 등산과 사진 찍기를 좋아해서 주말은 주로 야외에서 보내요.',
      },
      { who: 'A', en: 'What do you do in your free time?', ko: '시간이 날 때 무엇을 하나요?' },
      {
        who: 'B',
        en: "These days I go bouldering after work. I started about a year ago, and now I go three times a week because it clears my head after a long day.",
        ko: '요즘은 퇴근 후에 볼더링을 해요. 1년쯤 전에 시작했고, 긴 하루 뒤 머리가 맑아져서 지금은 주 3회 가요.',
      },
    ],
    phrases: [
      { en: "I'm a ~ and I've been there for ~", ko: '~에서 ~동안 일하고 있어요' },
      { en: 'In my free time I like ~', ko: '시간이 나면 ~를 좋아해요' },
      { en: 'because it clears my head', ko: '머리가 맑아지거든요' },
    ],
    practice: {
      en: "I'm a product manager at a small software company in Seoul, and I've been there for about four years.",
      ko: '서울의 작은 소프트웨어 회사에서 4년쯤 일하는 프로덕트 매니저예요.',
    },
    exam: {
      qEn: 'Tell me a little about yourself.',
      qKo: '자기소개를 조금 해 주세요.',
      modelEn:
        "I'm a product manager at a small software company in Seoul, and I've been there for about four years. In my free time I like hiking and taking photos, so I usually spend my weekends outdoors.",
      modelKo:
        '서울의 작은 소프트웨어 회사에서 4년쯤 일하는 프로덕트 매니저예요. 시간이 나면 등산과 사진 찍기를 좋아해서 주말은 주로 야외에서 보내요.',
      pattern: "I'm a ~ and I've been there for ~",
      type: 'now',
    },
  },
  {
    track: 'opic',
    id: 'opic-home',
    label: '주거·동네',
    icon: '🏠',
    scene: 'OPIc 빈출 — 집·동네 묘사 질문에 디테일로 답하기',
    dialog: [
      { who: 'A', en: 'Describe the place where you live. What does it look like?', ko: '사는 곳을 묘사해 주세요. 어떻게 생겼나요?' },
      {
        who: 'B',
        en: "I live in a small apartment on the fifth floor. It's not big, but the living room gets a lot of sunlight in the afternoon, and there's a small balcony where I keep a few plants.",
        ko: '5층의 작은 아파트에 살아요. 넓지는 않지만 거실에 오후 햇빛이 잘 들고, 작은 식물 몇 개를 키우는 베란다가 있어요.',
      },
      { who: 'A', en: 'What do you like most about your neighborhood?', ko: '동네에서 가장 마음에 드는 점은 무엇인가요?' },
      {
        who: 'B',
        en: "What I like most is that everything is close. There's a market, a gym, and a park within ten minutes on foot, so I hardly ever need to take the subway on weekends.",
        ko: '가장 좋은 건 모든 게 가깝다는 점이에요. 시장, 헬스장, 공원이 걸어서 10분 안에 있어서 주말에는 지하철을 거의 안 타요.',
      },
    ],
    phrases: [
      { en: "There's ~ by the window", ko: '창가에 ~가 있어요' },
      { en: 'within ten minutes on foot', ko: '걸어서 10분 안에' },
      { en: 'What I like most is that ~', ko: '가장 마음에 드는 건 ~라는 점이에요' },
    ],
    practice: {
      en: "There's a market, a gym, and a park within ten minutes on foot, so I hardly ever need to take the subway on weekends.",
      ko: '시장, 헬스장, 공원이 걸어서 10분 안에 있어서 주말에는 지하철을 거의 안 타요.',
    },
    exam: {
      qEn: 'Describe the place where you live. What does it look like?',
      qKo: '사는 곳을 묘사해 주세요. 어떻게 생겼나요?',
      modelEn:
        "I live in a small apartment on the fifth floor. It's not big, but the living room gets a lot of sunlight in the afternoon, and there's a small balcony where I keep a few plants.",
      modelKo:
        '5층의 작은 아파트에 살아요. 넓지는 않지만 거실에 오후 햇빛이 잘 들고, 작은 식물 몇 개를 키우는 베란다가 있어요.',
      pattern: "I live in ~ and there's ~",
      type: 'now',
    },
  },
  {
    track: 'opic',
    id: 'opic-leisure',
    label: '여가·루틴',
    icon: '🎧',
    scene: 'OPIc 빈출 — 여가·주말 루틴을 빈도와 이유로 말하기',
    dialog: [
      { who: 'A', en: 'What do you usually do on weekends?', ko: '주말에 보통 무엇을 하나요?' },
      {
        who: 'B',
        en: 'On Saturdays I sleep in a little, then meet friends for lunch and walk around a nearby park. Sundays are quieter — I do laundry, plan the week, and watch a movie at home.',
        ko: '토요일에는 조금 늦게 일어나 친구들과 점심을 먹고 근처 공원을 걸어요. 일요일은 조용하게 빨래하고 한 주를 계획하고 집에서 영화를 봐요.',
      },
      { who: 'A', en: 'How often do you exercise, and what do you do?', ko: '운동은 얼마나 자주 하고, 무엇을 하나요?' },
      {
        who: 'B',
        en: 'I work out about four times a week. I mostly lift weights at a gym near my office, and I sometimes jog along the river on weekends when the weather is nice.',
        ko: '일주일에 네 번쯤 운동해요. 주로 회사 근처 헬스장에서 근력 운동을 하고, 날씨가 좋은 주말에는 강변에서 조깅을 해요.',
      },
    ],
    phrases: [
      { en: 'On Saturdays I ~, and Sundays are ~', ko: '토요일에는 ~하고, 일요일은 ~해요' },
      { en: 'I work out about ~ times a week', ko: '일주일에 ~번 운동해요' },
      { en: 'when the weather is nice', ko: '날씨가 좋을 때' },
    ],
    practice: {
      en: 'I work out about four times a week. I mostly lift weights at a gym near my office.',
      ko: '일주일에 네 번쯤 운동해요. 주로 회사 근처 헬스장에서 근력 운동을 해요.',
    },
    exam: {
      qEn: 'What do you usually do in your free time?',
      qKo: '시간이 날 때 보통 무엇을 하나요?',
      modelEn:
        'I usually go bouldering after work. I started about a year ago, and now I go three times a week because it clears my head after a long day at the office.',
      modelKo: '퇴근 후에 보통 볼더링을 해요. 1년쯤 전에 시작했고, 긴 하루를 보낸 뒤 머리가 맑아져서 지금은 주 3회 가요.',
      pattern: 'I usually ~ because ~',
      type: 'now',
    },
  },
  {
    track: 'opic',
    id: 'opic-experience',
    label: '기억에 남는 경험',
    icon: '🕰',
    scene: 'OPIc 빈출 — 과거 경험을 시간 순서와 감정으로 말하기',
    dialog: [
      { who: 'A', en: 'Tell me about the most memorable trip you have taken.', ko: '가장 기억에 남는 여행에 대해 말해 주세요.' },
      {
        who: 'B',
        en: 'The most memorable trip was a week in Kyoto three years ago. I went with my wife, and we walked through the old streets every morning. What made it special was that we had no plan at all.',
        ko: '3년 전 교토에서 보낸 일주일이 가장 기억에 남아요. 아내와 함께 매일 아침 옛 거리를 걸었는데, 계획이 전혀 없었다는 게 특별했어요.',
      },
      { who: 'A', en: 'Why was it so special to you?', ko: '왜 그렇게 특별했나요?' },
      {
        who: 'B',
        en: 'We usually plan everything, so that trip taught me how relaxing it can be to just wander. I still remember one rainy afternoon in a tiny tea shop.',
        ko: '우리는 보통 모든 걸 계획하는데, 그 여행 덕분에 그냥 걷는 게 얼마나 편안한지 배웠어요. 작은 찻집에서 보낸 비 오는 오후가 아직도 기억나요.',
      },
    ],
    phrases: [
      { en: 'The most memorable ~ was ~', ko: '가장 기억에 남는 ~는 ~였어요' },
      { en: 'What made it special was ~', ko: '특별했던 건 ~였어요' },
      { en: 'that trip taught me ~', ko: '그 여행으로 ~를 배웠어요' },
    ],
    practice: {
      en: 'What made it special was that we had no plan at all.',
      ko: '계획이 전혀 없었다는 게 특별했어요.',
    },
    exam: {
      qEn: 'Tell me about the most memorable trip you have taken.',
      qKo: '가장 기억에 남는 여행에 대해 말해 주세요.',
      modelEn:
        'The most memorable trip was a week in Kyoto three years ago. I went with my wife, and we walked through the old streets every morning. What made it special was that we had no plan at all.',
      modelKo:
        '3년 전 교토에서 보낸 일주일이 가장 기억에 남아요. 아내와 함께 매일 아침 옛 거리를 걸었는데, 계획이 전혀 없었다는 게 특별했어요.',
      pattern: 'The most memorable ~ was ~ and what made it special was ~',
      type: 'past',
    },
  },
  {
    track: 'opic',
    id: 'opic-roleplay',
    label: '롤플레이',
    icon: '📞',
    scene: 'OPIc 롤플레이 — 문제 상황에서 정중하게 요청하기',
    dialog: [
      {
        who: 'A',
        en: 'You are staying at a hotel and the room is too noisy. Call the front desk and ask for help.',
        ko: '호텔 방이 너무 시끄러워요. 프런트에 전화해 도움을 요청하세요.',
      },
      {
        who: 'B',
        en: "Hi, this is room 502. The room next door is really noisy, so I can't sleep. Could you ask them to keep it down, or move me to another room if that's possible?",
        ko: '안녕하세요, 502호인데요. 옆방이 너무 시끄러워서 잠을 못 자겠어요. 조용히 해 달라고 전해 주시거나, 가능하면 다른 방으로 옮겨 주실 수 있을까요?',
      },
      {
        who: 'A',
        en: "I'm sorry about that. I'll send someone up in five minutes.",
        ko: '죄송합니다. 5분 안에 직원을 올려 보내겠습니다.',
      },
      {
        who: 'B',
        en: 'Thank you, I appreciate it. If it gets loud again, could I call you back and change rooms?',
        ko: '감사합니다. 다시 시끄러우면 다시 전화해서 방을 바꿀 수 있을까요?',
      },
    ],
    phrases: [
      { en: 'Could you ~, or ~ if that’s possible?', ko: '~해 주시거나, 가능하면 ~해 주실 수 있나요?' },
      { en: 'I appreciate it', ko: '감사합니다' },
      { en: 'could I call you back?', ko: '다시 전화드려도 될까요?' },
    ],
    practice: {
      en: "Could you ask them to keep it down, or move me to another room if that's possible?",
      ko: '조용히 해 달라고 전해 주시거나, 가능하면 다른 방으로 옮겨 주실 수 있을까요?',
    },
    exam: {
      qEn: 'Call a restaurant to change your reservation from 6 p.m. to 7 p.m.',
      qKo: '레스토랑에 전화해 6시 예약을 7시로 바꿔 달라고 하세요.',
      modelEn:
        "Hello, I have a reservation for four people at six tonight under the name Kim. Something came up at work — could we move it to seven instead?",
      modelKo: '안녕하세요, 오늘 6시에 네 명 예약했는데 김이라고 합니다. 회사에 일이 생겨서 7시로 옮길 수 있을까요?',
      pattern: 'I have a reservation ~ Could we ~?',
      type: 'req',
    },
  },
];

/* ==================== OPIc 트랙 — 문법 코스 ==================== */

export const COURSE_OPIC_GRAMMAR: CourseGrammar[] = [
  {
    track: 'opic',
    id: 'desc',
    label: '묘사 현재진행',
    point: '사진·집·동네를 묘사할 때는 There is/are, be located, 현재진행형을 섞어 씁니다. 지금 보이는 것을 그대로 옮기듯 말하면 됩니다.',
    form: "There is/are + 명사 · It's located + 장소 · I'm currently ~ing",
    examples: [
      { en: 'There is a small table by the window, and a plant is sitting on it.', ko: '창가에 작은 탁자가 있고 그 위에 화분이 놓여 있어요.' },
      { en: 'The kitchen is located next to the living room.', ko: '주방은 거실 옆에 있어요.' },
      { en: "I'm looking at a photo of my neighborhood — people are walking along the river.", ko: '동네 사진을 보고 있어요 — 사람들이 강변을 걷고 있어요.' },
    ],
    phrases: [
      { en: 'There is/are ~ by/near ~', ko: '~ 옆에/~ 근처에 ~가 있어요' },
      { en: "It's located ~", ko: '~에 위치해 있어요' },
      { en: "people are ~ing", ko: '사람들이 ~하고 있어요' },
    ],
    practice: {
      en: 'There is a small table by the window, and a plant is sitting on it.',
      ko: '창가에 작은 탁자가 있고 그 위에 화분이 놓여 있어요.',
    },
    exam: {
      qEn: 'Describe your room in detail. What is in it?',
      qKo: '당신의 방을 자세히 묘사해 주세요. 무엇이 있나요?',
      modelEn:
        "My room is small and simple. There's a desk by the window, a bookshelf full of novels, and a bed with a gray blanket. I keep it tidy because I sleep better in a clean room.",
      modelKo: '제 방은 작고 단순해요. 창가에 책상, 소설이 가득한 책장, 회색 담요를 덮은 침대가 있어요. 깨끗한 방에서 잠이 잘 오기 때문에 정리정돈을 해 둬요.',
      pattern: "There's ~ and I keep it tidy because ~",
      type: 'now',
    },
  },
  {
    track: 'opic',
    id: 'compare',
    label: '비교·변화',
    point: '과거와 지금을 비교할 때는 used to + 동사원형, more ~ than, has become ~을 씁니다. 달라진 점과 그 느낌을 함께 말하면 좋습니다.',
    form: 'used to + 동사원형 · more ~ than ~ · has become ~',
    examples: [
      { en: 'I used to walk to school, but now I take the bus.', ko: '예전에는 걸어서 학교에 갔는데 지금은 버스를 타요.' },
      { en: 'My neighborhood is much busier than it was ten years ago.', ko: '우리 동네는 10년 전보다 훨씬 번화해졌어요.' },
      { en: "The city has become more convenient, though it's less quiet.", ko: '도시는 더 편리해졌지만 덜 조용해졌어요.' },
    ],
    phrases: [
      { en: 'I used to ~, but now ~', ko: '예전에는 ~했는데 지금은 ~해요' },
      { en: 'much busier than ~', ko: '~보다 훨씬 번화한' },
      { en: 'has become more ~', ko: '더 ~해졌어요' },
    ],
    practice: {
      en: 'My neighborhood is much busier than it was ten years ago.',
      ko: '우리 동네는 10년 전보다 훨씬 번화해졌어요.',
    },
    exam: {
      qEn: 'How has your hometown changed over the years?',
      qKo: '고향이 세월이 지나며 어떻게 변했나요?',
      modelEn:
        "My hometown has changed a lot. When I was a kid there were mostly small shops, but now there are big apartments and cafés everywhere. It's more convenient, though it feels a little less familiar.",
      modelKo: '고향은 많이 변했어요. 어릴 때는 작은 가게가 대부분이었는데 지금은 큰 아파트와 카페가 곳곳에 있어요. 편리해졌지만 조금 낯설게 느껴져요.',
      pattern: 'When I was a kid ~, but now ~',
      type: 'past',
    },
  },
];

/** 트랙에 맞는 상황 코스 */
export function situationsForTrack(track: CourseTrack): CourseSituation[] {
  return track === 'opic' ? COURSE_OPIC_SITUATIONS : COURSE_SITUATIONS;
}

/** 트랙에 맞는 문법 코스 — 공통 5개 + OPIc 전용 2개 */
export function grammarForTrack(track: CourseTrack): CourseGrammar[] {
  return track === 'opic' ? [...COURSE_GRAMMAR, ...COURSE_OPIC_GRAMMAR] : COURSE_GRAMMAR;
}
