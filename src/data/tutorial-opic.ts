/**
 * 튜토리얼 학습 — OPIC 시험 모드.
 * 카테고리 단계에서 질문 유형(6)과 상황(6)을 고르면, 상황 대화 + 유형별 패턴 해설/퀴즈 +
 * 그 조합의 실전 질문으로 레슨 하나를 만든다 (6 × 6 = 36가지).
 */

import type { TutorialCategory, TutorialLesson, TutorialLine, TutorialNote, TutorialQuestion, TutorialQuiz, TutorialVariant, SceneArtId } from './tutorial';
import { SITUATION_MORE, TYPE_MORE } from './tutorial-opic-more';
import { REAL_EXTRA, SITUATION_EXTRA, TYPE_EXTRA } from './tutorial-opic-variants';

export interface OpicType {
  id: string;
  label: string;
  icon: string;
  sub: string;
}

export const OPIC_TYPES: OpicType[] = [
  { id: 'desc', label: '묘사', icon: '🖼️', sub: '사진·공간·사물을 있는 그대로 옮기기' },
  { id: 'routine', label: '루틴·습관', icon: '🔁', sub: '빈도와 순서로 하루를 말하기' },
  { id: 'past', label: '과거 경험', icon: '🕰️', sub: '시간 표지와 감정으로 이야기하기' },
  { id: 'compare', label: '비교·변화', icon: '↔️', sub: '예전과 지금을 대비하기' },
  { id: 'roleplay', label: '롤플레이', icon: '📞', sub: '문제 상황에서 정중히 요청하기' },
  { id: 'issue', label: '돌발 이슈', icon: '⚡', sub: '예상 밖 상황에 대처 말하기' },
];

export const OPIC_SITUATIONS_NEW: TutorialCategory[] = [
  { id: 'home', label: '주거·동네', icon: '🏠', sub: '집 구조 · 동네 묘사 · 이웃' },
  { id: 'cafe', label: '카페·식당', icon: '☕', sub: '단골집 · 주문 습관 · 변화' },
  { id: 'leisure', label: '여가·취미', icon: '🎧', sub: '주말 루틴 · 시작한 계기' },
  { id: 'travel', label: '국내·해외여행', icon: '🧳', sub: '기억에 남는 여행 · 계획' },
  { id: 'tech', label: '테크·가전', icon: '💻', sub: '매일 쓰는 기기 · 달라진 생활' },
  { id: 'health', label: '건강·운동', icon: '🏃', sub: '운동 루틴 · 컨디션 관리' },
];

interface OpicSituationContent {
  scene: string;
  art: SceneArtId;
  dialog: TutorialLine[];
}

const SITUATION_CONTENT: Record<string, OpicSituationContent> = {
  home: {
    scene: 'OPIc 시험장 — 면접관 Ava 의 주거·동네 질문에 답하는 장면',
    art: 'room',
    dialog: [
      { who: 'A', en: 'Tell me about the place where you live.', ko: '사는 곳에 대해 말해 주세요.' },
      { who: 'B', en: "I live in a small apartment on the fifth floor, and there's a balcony with a few plants.", ko: '5층의 작은 아파트에 살고, 식물 몇 개를 둔 베란다가 있어요.' },
      { who: 'A', en: 'What does your neighborhood look like?', ko: '동네는 어떻게 생겼나요?' },
      { who: 'B', en: "It's quiet during the week but busy on weekends — there's a market and a park within ten minutes on foot.", ko: '평일엔 조용한데 주말엔 붐벼요. 걸어서 10분 안에 시장과 공원이 있어요.' },
      { who: 'A', en: 'Is there anything you would change about it?', ko: '바꾸고 싶은 점이 있나요?' },
      { who: 'B', en: "I'd make the living room a little bigger, because it gets crowded when friends visit.", ko: '친구들이 오면 좁아져서 거실을 조금 넓히고 싶어요.' },
    ],
  },
  cafe: {
    scene: 'OPIc 시험장 — 카페·식당 습관을 묻는 질문에 답하는 장면',
    art: 'cafe',
    dialog: [
      { who: 'A', en: 'How often do you go to cafés?', ko: '카페에 얼마나 자주 가나요?' },
      { who: 'B', en: 'About three times a week, usually on my way to work.', ko: '일주일에 세 번쯤, 보통 출근길에 가요.' },
      { who: 'A', en: 'What do you usually order?', ko: '보통 뭘 주문하나요?' },
      { who: 'B', en: 'An iced americano in summer and a flat white in winter — I hardly ever order dessert.', ko: '여름엔 아이스 아메리카노, 겨울엔 플랫 화이트를 마셔요. 디저트는 거의 안 시켜요.' },
      { who: 'A', en: 'Tell me about a café you like.', ko: '좋아하는 카페에 대해 말해 주세요.' },
      { who: 'B', en: "There's a small place near my office with big windows and quiet music, so I often read there on Sundays.", ko: '회사 근처에 창이 크고 음악이 조용한 작은 카페가 있어서 일요일엔 거기서 책을 읽어요.' },
    ],
  },
  leisure: {
    scene: 'OPIc 시험장 — 여가·취미 이야기를 꺼내는 장면',
    art: 'hobby',
    dialog: [
      { who: 'A', en: 'What do you usually do in your free time?', ko: '시간이 날 때 보통 무엇을 하나요?' },
      { who: 'B', en: 'These days I go bouldering after work, about three times a week.', ko: '요즘은 퇴근 후에 볼더링을 해요, 일주일에 세 번쯤.' },
      { who: 'A', en: 'How did you start?', ko: '어떻게 시작했나요?' },
      { who: 'B', en: 'A friend took me once last year, and I liked it right away.', ko: '작년에 친구가 한 번 데려갔는데 바로 좋아졌어요.' },
      { who: 'A', en: 'What do you like about it?', ko: '뭐가 좋은가요?' },
      { who: 'B', en: 'It clears my head after a long day, and I can see my progress week by week.', ko: '긴 하루 뒤에 머리가 맑아지고, 주마다 늘어가는 게 보여요.' },
    ],
  },
  travel: {
    scene: 'OPIc 시험장 — 최근 여행을 시간 순서로 말하는 장면',
    art: 'travel',
    dialog: [
      { who: 'A', en: 'Tell me about your last trip.', ko: '마지막 여행에 대해 말해 주세요.' },
      { who: 'B', en: 'I went to Fukuoka for three nights last month with my wife.', ko: '지난달에 아내와 후쿠오카에 3박 다녀왔어요.' },
      { who: 'A', en: 'What did you do there?', ko: '거기서 무엇을 했나요?' },
      { who: 'B', en: 'We walked around the old streets, ate at tiny noodle shops, and took a day trip to a small island.', ko: '옛 거리를 걷고 작은 국숫집에서 먹고, 작은 섬으로 당일치기를 다녀왔어요.' },
      { who: 'A', en: 'What was the most memorable part?', ko: '가장 기억에 남는 건 무엇인가요?' },
      { who: 'B', en: 'There was a quiet tea shop on the island — we stayed there for two hours just talking.', ko: '섬에 조용한 찻집이 있었는데, 두 시간을 그냥 이야기하며 보냈어요.' },
    ],
  },
  tech: {
    scene: 'OPIc 시험장 — 매일 쓰는 기기 이야기를 하는 장면',
    art: 'desk',
    dialog: [
      { who: 'A', en: 'What devices do you use every day?', ko: '매일 어떤 기기를 쓰나요?' },
      { who: 'B', en: 'I use a laptop for work and a phone for almost everything else.', ko: '일할 때는 노트북, 나머지는 거의 다 휴대폰으로 해요.' },
      { who: 'A', en: 'How do you usually use them?', ko: '보통 어떻게 쓰나요?' },
      { who: 'B', en: 'I check messages in the morning and try not to look at my phone after ten at night.', ko: '아침에 메시지를 확인하고, 밤 10시 이후로는 휴대폰을 안 보려고 해요.' },
      { who: 'A', en: 'Tell me about a device you really like.', ko: '정말 좋아하는 기기에 대해 말해 주세요.' },
      { who: 'B', en: "I have a small e-reader that I take everywhere; it's light and the battery lasts for weeks.", ko: '어디든 들고 다니는 작은 전자책 단말기가 있는데, 가볍고 배터리가 몇 주 가요.' },
    ],
  },
  health: {
    scene: 'OPIc 시험장 — 운동 루틴과 건강 관리 이야기',
    art: 'street',
    dialog: [
      { who: 'A', en: 'How do you stay healthy?', ko: '건강은 어떻게 관리하나요?' },
      { who: 'B', en: 'I work out about four times a week and try to walk whenever I can.', ko: '일주일에 네 번쯤 운동하고, 될 수 있으면 걸으려고 해요.' },
      { who: 'A', en: 'What kind of exercise do you do?', ko: '어떤 운동을 하나요?' },
      { who: 'B', en: 'I mostly lift weights at a gym near my office, and I jog along the river on weekends.', ko: '주로 회사 근처 헬스장에서 근력 운동을 하고, 주말엔 강변에서 조깅해요.' },
      { who: 'A', en: 'How has your routine changed over the years?', ko: '세월이 지나며 루틴이 어떻게 바뀌었나요?' },
      { who: 'B', en: 'I used to play soccer in my twenties, but now I prefer quieter exercise.', ko: '20대엔 축구를 했는데 지금은 조용한 운동이 더 좋아요.' },
    ],
  },
};

const TYPE_CONTENT: Record<string, { notes: TutorialNote[]; quiz: TutorialQuiz[] }> = {
  desc: {
    notes: [
      {
        tag: '패턴',
        title: 'There is / are + 명사 + 위치',
        body: '공간 묘사의 기본 틀입니다. "There\'s a desk by the window, and a bookshelf next to it."',
      },
      {
        tag: '시제',
        title: '사진 속 움직임은 현재진행',
        body: '멈춰 있는 사진도 움직임을 묘사할 때는 현재진행을 씁니다. "People are walking along the river."',
      },
      {
        tag: '관사',
        title: 'a desk by the window',
        body: '여러 개 중 하나면 a, 방 안에서 유일한 창문은 the window. 처음 a, 특정 the 를 섞어야 자연스럽습니다.',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "There ___ a desk by the window."',
        options: ['is', 'are', 'have', 'be'],
        answer: 0,
        why: '뒤에 오는 명사 a desk 가 단수라 There is 입니다.',
      },
      {
        q: '사진 속 사람들을 묘사할 때 알맞은 것은?',
        options: ['People are walking along the river.', 'People walk along the river now picture.', 'People is walking along the river.', 'People walking along the river.'],
        answer: 0,
        why: '지금 사진 속 동작은 be + -ing. 주어 People 은 복수라 are 를 씁니다.',
      },
      {
        q: '빈칸에 알맞은 말: "The kitchen is ___ the living room."',
        options: ['next to', 'near of', 'beside of', 'close'],
        answer: 0,
        why: 'next to 는 "바로 옆에". near 와 close 는 of 없이 씁니다.',
      },
    ],
  },
  routine: {
    notes: [
      {
        tag: '어순',
        title: '빈도 부사는 일반동사 앞',
        body: 'usually · often · hardly ever 는 일반동사 앞, be동사 뒤에 둡니다. "I usually walk" / "I am usually busy".',
      },
      {
        tag: '패턴',
        title: '~ times a week',
        body: '횟수는 times a week / once a month 로 말합니다. "I work out about four times a week."',
      },
      {
        tag: '조건',
        title: 'when the weather is nice',
        body: '습관에 조건을 붙일 때 when + 현재형. 미래 일도 현재형으로 씁니다.',
      },
    ],
    quiz: [
      {
        q: '빈도 부사의 위치로 알맞은 것은?',
        options: ['I usually go to the gym after work.', 'I go usually to the gym after work.', 'I am usually go to the gym.', 'Usually I am go to the gym.'],
        answer: 0,
        why: 'usually 는 일반동사 go 앞에 옵니다.',
      },
      {
        q: '빈칸에 알맞은 말: "I work out about four ___ a week."',
        options: ['times', 'time', 'times of', 'day'],
        answer: 0,
        why: '횟수를 셀 때는 times. time 은 시간이라는 뜻의 불가산 명사입니다.',
      },
      {
        q: '빈칸에 알맞은 접속사: "I sometimes jog along the river ___ the weather is nice."',
        options: ['when', 'during', 'while', 'until'],
        answer: 0,
        why: '뒤에 절(주어+동사)이 오고 습관의 조건을 말하므로 when 입니다. during 은 명사만 받습니다.',
      },
    ],
  },
  past: {
    notes: [
      {
        tag: '시제',
        title: '끝난 일은 과거형',
        body: 'last month · ago · once 처럼 끝난 시점이 있으면 과거형. "I went to Fukuoka last month."',
      },
      {
        tag: '패턴',
        title: 'What made it special was ~',
        body: '경험의 의미를 한 문장으로 정리하는 틀입니다. "What made it special was that we had no plan."',
      },
      {
        tag: '감정',
        title: '-ed / -ing 구분',
        body: '내가 느낀 감정은 -ed (I was amazed), 감정을 준 대상은 -ing (The view was amazing).',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 형태: "I ___ to Jeju last summer."',
        options: ['went', 'go', 'have gone', 'am going'],
        answer: 0,
        why: 'last summer 라는 끝난 시점이 있으므로 과거형 went 입니다.',
      },
      {
        q: '빈칸에 알맞은 말: "What made it special ___ that we had no plan."',
        options: ['was', 'is', 'were', 'be'],
        answer: 0,
        why: '주어 What 절은 단수 취급하고, 과거 경험을 말하므로 was 입니다.',
      },
      {
        q: '빈칸에 알맞은 조동사: "We ___ have time, so we skipped the museum."',
        options: ["didn't", "don't", "weren't", "haven't"],
        answer: 0,
        why: '과거의 부정은 didn\'t + 동사원형입니다.',
      },
    ],
  },
  compare: {
    notes: [
      {
        tag: '패턴',
        title: 'used to + 동사원형',
        body: '예전에는 그랬지만 지금은 아닌 일. "I used to play soccer, but now I lift weights."',
      },
      {
        tag: '비교',
        title: 'much + 비교급 + than',
        body: '차이를 강조할 때 much / far 를 붙입니다. "much busier than it was ten years ago".',
      },
      {
        tag: '시제',
        title: 'has become + 형용사',
        body: '지금까지 변해 온 결과는 현재완료. "The city has become more convenient."',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I ___ walk to school, but now I take the bus."',
        options: ['used to', 'use to', 'am used to', 'was used'],
        answer: 0,
        why: '예전의 습관은 used to + 동사원형입니다. am used to 는 "익숙하다"로 뜻이 다릅니다.',
      },
      {
        q: '빈칸에 알맞은 비교급: "My neighborhood is much ___ than before."',
        options: ['busier', 'busy', 'more busy', 'busiest'],
        answer: 0,
        why: 'busy 처럼 자음+y 로 끝나는 형용사는 y 를 i 로 바꿔 -er 를 붙입니다.',
      },
      {
        q: '빈칸에 알맞은 형태: "The city ___ more convenient."',
        options: ['has become', 'is become', 'have become', 'becomes more already'],
        answer: 0,
        why: '변화의 결과는 has become. 주어 The city 가 단수라 has 입니다.',
      },
    ],
  },
  roleplay: {
    notes: [
      {
        tag: '패턴',
        title: "I'm calling about ~",
        body: '전화 롤플레이의 첫 문장입니다. "I\'m calling about my reservation for tonight."',
      },
      {
        tag: '요청',
        title: 'Could you ~? / Would it be possible to ~?',
        body: '부탁은 Could you 로 시작하고, 어려운 부탁이면 Would it be possible to 로 한 단계 올립니다.',
      },
      {
        tag: '대안',
        title: "If that's not possible, ~",
        body: '거절에 대비한 대안을 함께 말하면 롤플레이 점수가 올라갑니다.',
      },
    ],
    quiz: [
      {
        q: '가장 정중한 요청은?',
        options: ['Could you move me to another room?', 'Move me to another room.', 'You must move me.', 'I move to another room.'],
        answer: 0,
        why: 'Could you + 동사원형 이 롤플레이의 기본 요청 문형입니다.',
      },
      {
        q: '빈칸에 알맞은 전치사: "I\'m calling ___ my reservation."',
        options: ['about', 'for', 'to', 'on'],
        answer: 0,
        why: '용건을 밝힐 때는 call about + 용건입니다.',
      },
      {
        q: '빈칸에 알맞은 말: "___ that\'s not possible, could I get a refund?"',
        options: ['If', 'Unless', 'Because', 'During'],
        answer: 0,
        why: '대안을 제시하는 조건문은 If 로 시작합니다.',
      },
    ],
  },
  issue: {
    notes: [
      {
        tag: '패턴',
        title: "That's a bit of a problem",
        body: '돌발 상황을 차분히 알리는 첫 문장. "That\'s a bit of a problem — the room is too noisy."',
      },
      {
        tag: '요청',
        title: "I'd appreciate it if you could ~",
        body: '한 번 더 확인해 달라고 할 때 가장 공손한 틀입니다.',
      },
      {
        tag: '해결',
        title: 'First ~, and then ~',
        body: '당황한 상황일수록 순서대로 행동을 말합니다. "First I checked the bag, and then I called the front desk."',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I\'d appreciate it if you ___ check again."',
        options: ['could', 'can will', 'will could', 'are'],
        answer: 0,
        why: "I'd appreciate it if you could + 동사원형 이 정중한 요청의 표준형입니다.",
      },
      {
        q: '빈칸에 알맞은 말: "___ a bit of a problem — my bag hasn\'t arrived."',
        options: ["That's", "There's have", 'It have', 'That have'],
        answer: 0,
        why: '"그건 좀 문제인데요"는 That\'s a bit of a problem 입니다.',
      },
      {
        q: '빈칸에 알맞은 전치사: "What would you do ___ this situation?"',
        options: ['in', 'on', 'at', 'for'],
        answer: 0,
        why: '상황 안에서는 in this situation. on 은 특정 주제에 대한 의견을 말할 때 씁니다.',
      },
    ],
  },
};

/** 유형 × 상황 실전 질문 — 36가지 */
const REAL_QUESTIONS: Record<string, Record<string, TutorialQuestion>> = {
  desc: {
    home: {
      qEn: 'Describe the place where you live in detail. What is in each room?',
      qKo: '사는 곳을 자세히 묘사해 주세요. 각 방에 무엇이 있나요?',
    },
    cafe: {
      qEn: 'Describe a café you often visit. What does it look like inside?',
      qKo: '자주 가는 카페를 묘사해 주세요. 안이 어떻게 생겼나요?',
    },
    leisure: {
      qEn: 'Describe the place where you usually spend your free time.',
      qKo: '여가 시간을 주로 보내는 장소를 묘사해 주세요.',
    },
    travel: {
      qEn: 'Describe a place you visited recently. What was it like there?',
      qKo: '최근에 다녀온 곳을 묘사해 주세요. 그곳은 어땠나요?',
    },
    tech: {
      qEn: 'Describe the devices you use every day and where you keep them.',
      qKo: '매일 쓰는 기기와 그것을 어디에 두는지 묘사해 주세요.',
    },
    health: {
      qEn: 'Describe the place where you exercise. What equipment is there?',
      qKo: '운동하는 장소를 묘사해 주세요. 어떤 기구가 있나요?',
    },
  },
  routine: {
    home: {
      qEn: 'Tell me about a typical weekday evening at home.',
      qKo: '평일 저녁 집에서 보내는 보통의 저녁에 대해 말해 주세요.',
    },
    cafe: {
      qEn: 'How often do you go to cafés, and what do you usually order?',
      qKo: '카페에 얼마나 자주 가고, 보통 무엇을 주문하나요?',
    },
    leisure: {
      qEn: 'What do you usually do in your free time, and how often?',
      qKo: '시간이 날 때 보통 무엇을 하고, 얼마나 자주 하나요?',
    },
    travel: {
      qEn: 'How do you usually plan a trip? Walk me through it.',
      qKo: '여행은 보통 어떻게 계획하나요? 순서대로 말해 주세요.',
    },
    tech: {
      qEn: 'How do you use your phone on a normal day?',
      qKo: '평소 하루에 휴대폰을 어떻게 쓰나요?',
    },
    health: {
      qEn: 'Tell me about your exercise routine and how often you do it.',
      qKo: '운동 루틴과 얼마나 자주 하는지 말해 주세요.',
    },
  },
  past: {
    home: {
      qEn: 'Tell me about a memorable day you spent in your neighborhood.',
      qKo: '동네에서 보낸 기억에 남는 하루에 대해 말해 주세요.',
    },
    cafe: {
      qEn: 'Tell me about a time you had a great experience at a café or restaurant.',
      qKo: '카페나 식당에서 좋은 경험을 했던 때를 말해 주세요.',
    },
    leisure: {
      qEn: 'Tell me about a hobby you started in the past and how you began.',
      qKo: '예전에 시작한 취미와 시작하게 된 계기를 말해 주세요.',
    },
    travel: {
      qEn: 'Tell me about the most memorable trip you have taken.',
      qKo: '가장 기억에 남는 여행에 대해 말해 주세요.',
    },
    tech: {
      qEn: 'Tell me about a device you bought that you really liked.',
      qKo: '사서 정말 좋았던 기기에 대해 말해 주세요.',
    },
    health: {
      qEn: 'Tell me about a time you had to recover from being sick.',
      qKo: '아팠다가 회복했던 경험에 대해 말해 주세요.',
    },
  },
  compare: {
    home: {
      qEn: 'How has your neighborhood changed over the years?',
      qKo: '동네가 세월이 지나며 어떻게 변했나요?',
    },
    cafe: {
      qEn: 'How have cafés and restaurants in your area changed since you were younger?',
      qKo: '어릴 때와 비교해 동네 카페·식당은 어떻게 달라졌나요?',
    },
    leisure: {
      qEn: 'How have your hobbies changed over time?',
      qKo: '취미가 시간이 지나며 어떻게 바뀌었나요?',
    },
    travel: {
      qEn: 'How are your trips now different from trips you took as a child?',
      qKo: '지금의 여행은 어린 시절 여행과 어떻게 다른가요?',
    },
    tech: {
      qEn: 'How has technology changed the way you work or study?',
      qKo: '기술이 일하거나 공부하는 방식을 어떻게 바꿨나요?',
    },
    health: {
      qEn: 'How has your health routine changed over the years?',
      qKo: '건강 관리 방식이 세월이 지나며 어떻게 바뀌었나요?',
    },
  },
  roleplay: {
    home: {
      qEn: 'You are locked out of your apartment and the manager is not answering. Leave a message asking for help.',
      qKo: '집에 들어가지 못하는데 관리인이 전화를 받지 않습니다. 도움을 요청하는 메시지를 남기세요.',
    },
    cafe: {
      qEn: 'You ordered a decaf coffee but got a regular one. Call the café and ask them to fix it.',
      qKo: '디카페인을 주문했는데 일반 커피가 나왔습니다. 카페에 전화해 해결을 요청하세요.',
    },
    leisure: {
      qEn: 'A friend canceled your weekend plan. Call and suggest another plan.',
      qKo: '친구가 주말 계획을 취소했습니다. 전화해서 다른 계획을 제안하세요.',
    },
    travel: {
      qEn: 'Your flight was canceled at the airport. Ask the airline staff what your options are.',
      qKo: '공항에서 항공편이 취소됐습니다. 항공사 직원에게 어떤 선택지가 있는지 물어보세요.',
    },
    tech: {
      qEn: 'Your phone stopped charging. Call the repair shop and ask about a repair.',
      qKo: '휴대폰이 충전되지 않습니다. 수리점에 전화해 수리를 문의하세요.',
    },
    health: {
      qEn: 'You need to reschedule a doctor’s appointment. Call the clinic and ask.',
      qKo: '병원 예약 시간을 바꿔야 합니다. 병원에 전화해 요청하세요.',
    },
  },
  issue: {
    home: {
      qEn: 'Water is leaking from the apartment above yours. What do you do?',
      qKo: '윗집에서 물이 샙니다. 어떻게 하시겠어요?',
    },
    cafe: {
      qEn: 'You spilled a drink on your laptop at a café. What do you do?',
      qKo: '카페에서 노트북에 음료를 쏟았습니다. 어떻게 하시겠어요?',
    },
    leisure: {
      qEn: 'It suddenly started raining during your outdoor plan. What do you do?',
      qKo: '야외 계획 중 갑자기 비가 왔습니다. 어떻게 하시겠어요?',
    },
    travel: {
      qEn: 'Your luggage did not arrive at your destination. What do you do?',
      qKo: '목적지에 짐이 도착하지 않았습니다. 어떻게 하시겠어요?',
    },
    tech: {
      qEn: 'Your phone suddenly stopped working right before an important meeting. What do you do?',
      qKo: '중요한 회의 직전에 휴대폰이 갑자기 꺼졌습니다. 어떻게 하시겠어요?',
    },
    health: {
      qEn: 'You feel sick the night before an important presentation. What do you do?',
      qKo: '중요한 발표 전날 밤 몸이 아픕니다. 어떻게 하시겠어요?',
    },
  },
};

/**
 * 유형 × 상황 36개 레슨 — 상황 대화 10세트 × 유형 흐름 10개로 대화를 바꿔 볼 수 있다.
 * 대화는 상황에서(상황 대화 10세트), 중요 표현·연습·실전 질문은 유형에서(유형 흐름 10개) 온다.
 */
export function opicLessons(): TutorialLesson[] {
  const list: TutorialLesson[] = [];
  OPIC_TYPES.forEach((type) => {
    OPIC_SITUATIONS_NEW.forEach((sit) => {
      const content = SITUATION_CONTENT[sit.id];
      const typeContent = TYPE_CONTENT[type.id];
      const real = REAL_QUESTIONS[type.id][sit.id];
      const title = sit.label + ' · ' + type.label;
      /* 상황 대화 10세트 — 기본 1 + 기존 추가 2 + 더 쓴 7 */
      const sitList = [content, ...(SITUATION_EXTRA[sit.id] || []), ...(SITUATION_MORE[sit.id] || [])];
      /* 유형 흐름 10개 — 기본 1 + 기존 추가 2(상황별 실전 질문 포함) + 더 쓴 7 */
      const realSets = (REAL_EXTRA[type.id] && REAL_EXTRA[type.id][sit.id]) || [];
      const flows = [
        { notes: typeContent.notes, quiz: typeContent.quiz, real },
        ...(TYPE_EXTRA[type.id] || []).map((set, k) => ({ notes: set.notes, quiz: set.quiz, real: realSets[k] || real })),
        ...(TYPE_MORE[type.id] || []),
      ];
      const variants: TutorialVariant[] = sitList.slice(1).map((set, k) => {
        const flow = flows[k + 1] || flows[flows.length - 1];
        return {
          title,
          scene: set.scene,
          art: set.art,
          roles: { a: 'Ava(면접관)', b: '응시자(나)' },
          dialog: set.dialog,
          notes: flow.notes,
          quiz: flow.quiz,
          real: flow.real,
        };
      });
      list.push({
        id: 'opic-' + type.id + '-' + sit.id,
        mode: 'opic',
        catId: type.id,
        catLabel: type.label,
        title,
        scene: content.scene,
        art: content.art,
        roles: { a: 'Ava(면접관)', b: '응시자(나)' },
        dialog: content.dialog,
        notes: typeContent.notes,
        quiz: typeContent.quiz,
        real,
        variants,
      });
    });
  });
  return list;
}
