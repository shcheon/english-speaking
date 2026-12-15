/**
 * 튜토리얼 OPIC — 상황 대화 세트 3개 · 유형별 중요 표현 세트 3개 · 실전 질문 3개.
 * 대화(상황) × 해설(유형) × 실전 질문이 함께 바뀌어 36개 조합 모두 다른 세트를 갖는다.
 */

import type { SceneArtId, TutorialLine, TutorialNote, TutorialQuestion, TutorialQuiz } from '../src/data/tutorial';

export interface OpicSituationSet {
  scene: string;
  art: SceneArtId;
  dialog: TutorialLine[];
}

/** 상황별 추가 대화 세트 2개 (기본 세트가 1번) */
export const SITUATION_EXTRA: Record<string, OpicSituationSet[]> = {
  home: [
    {
      scene: 'OPIc 시험장 — 이사한 집의 구조를 묻는 질문에 답하는 장면',
      art: 'room',
      dialog: [
        { who: 'A', en: 'When did you move into your current place?', ko: '지금 집에는 언제 이사했나요?' },
        { who: 'B', en: 'About two years ago, and it was the first place I looked at.', ko: '2년쯤 전인데, 처음 본 집이었어요.' },
        { who: 'A', en: 'What is the layout like?', ko: '구조는 어떻게 되어 있나요?' },
        { who: 'B', en: "There's a small kitchen near the door, a living room in the middle, and two bedrooms at the back.", ko: '문 옆에 작은 부엌, 가운데 거실, 뒤쪽에 방 두 개가 있어요.' },
        { who: 'A', en: 'Which room do you use most?', ko: '어느 방을 가장 많이 쓰나요?' },
        { who: 'B', en: 'The living room, because the afternoon sun comes in and I read there every evening.', ko: '거실이요. 오후 햇살이 들어와서 저녁마다 거기서 책을 읽어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 함께 사는 사람과 이웃을 묻는 장면',
      art: 'room',
      dialog: [
        { who: 'A', en: 'Who do you live with?', ko: '누구와 함께 사나요?' },
        { who: 'B', en: 'I live with my wife and our dog, and my parents live ten minutes away.', ko: '아내와 강아지와 살고, 부모님은 10분 거리에 사세요.' },
        { who: 'A', en: 'Do you know your neighbors?', ko: '이웃과 아는 사이인가요?' },
        { who: 'B', en: 'I know the couple next door — we share packages and water the plants when one of us travels.', ko: '옆집 부부와 아는 사이예요. 택배를 대신 받아 주고, 여행 갈 때 식물에 물을 줘요.' },
        { who: 'A', en: 'Would you like to live somewhere else someday?', ko: '언젠가 다른 곳에 살고 싶나요?' },
        { who: 'B', en: 'Maybe a house with a small garden, but I would stay in this neighborhood.', ko: '작은 정원이 있는 집이면 좋겠지만 이 동네에는 계속 살고 싶어요.' },
      ],
    },
  ],
  cafe: [
    {
      scene: 'OPIc 시험장 — 단골 카페의 분위기를 묻는 장면',
      art: 'cafe',
      dialog: [
        { who: 'A', en: 'Tell me about your favorite café.', ko: '가장 좋아하는 카페에 대해 말해 주세요.' },
        { who: 'B', en: "It's a tiny place behind my office building with six tables and no music.", ko: '회사 건물 뒤의 작은 가게인데, 테이블이 여섯 개이고 음악이 없어요.' },
        { who: 'A', en: 'What do you usually do there?', ko: '거기서 보통 무엇을 하나요?' },
        { who: 'B', en: 'I go at three for an espresso and read for twenty minutes before I go back.', ko: '3시에 가서 에스프레소를 마시고 돌아가기 전에 20분 책을 읽어요.' },
        { who: 'A', en: 'Why do you like it so much?', ko: '왜 그렇게 좋아하나요?' },
        { who: 'B', en: 'The owner remembers my order, so I never have to explain it.', ko: '사장님이 제 주문을 기억해서 설명할 필요가 없어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 외식 습관과 최근 예약을 묻는 장면',
      art: 'restaurant',
      dialog: [
        { who: 'A', en: 'Do you usually eat out?', ko: '보통 외식을 하나요?' },
        { who: 'B', en: "Twice a week, mostly on Fridays when I'm too tired to cook.", ko: '일주일에 두 번, 주로 요리하기 싫은 금요일에요.' },
        { who: 'A', en: 'How do you choose a restaurant?', ko: '식당은 어떻게 고르나요?' },
        { who: 'B', en: 'I check the menu photos first, and if the tables look comfortable, I book.', ko: '메뉴 사진을 먼저 보고, 자리가 편해 보이면 예약해요.' },
        { who: 'A', en: 'Tell me about a restaurant you booked recently.', ko: '최근에 예약한 식당에 대해 말해 주세요.' },
        { who: 'B', en: "We booked a small pasta place for my wife's birthday, and they kept a corner table by the window.", ko: '아내 생일로 작은 파스타집을 예약했는데 창가 구석 자리를 잡아 주셨어요.' },
      ],
    },
  ],
  leisure: [
    {
      scene: 'OPIc 시험장 — 주말 루틴을 묻는 장면',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'What does a typical weekend look like for you?', ko: '보통 주말은 어떻게 보내나요?' },
        { who: 'B', en: 'Saturday morning is cleaning and groceries, and Sunday is for something outside.', ko: '토요일 아침은 청소와 장보기, 일요일은 밖에서 보내요.' },
        { who: 'A', en: 'What did you do last Sunday?', ko: '지난 일요일에는 무엇을 했나요?' },
        { who: 'B', en: 'I cycled along the river for two hours and stopped at a bakery on the way back.', ko: '강변을 두 시간 자전거로 달리고 오는 길에 빵집에 들렀어요.' },
        { who: 'A', en: 'Do you prefer being outdoors?', ko: '밖에 있는 걸 더 좋아하나요?' },
        { who: 'B', en: 'I do — I feel restless if I stay in all weekend.', ko: '네, 주말 내내 집에 있으면 안절부절못해요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 취미에 쓰는 시간과 비용을 묻는 장면',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'How much time do you spend on your hobby each week?', ko: '취미에 일주일에 얼마나 시간을 쓰나요?' },
        { who: 'B', en: 'About five hours, usually two evenings and one weekend morning.', ko: '5시간쯤이요. 보통 저녁 두 번과 주말 아침 한 번이에요.' },
        { who: 'A', en: 'Is it expensive?', ko: '돈이 많이 드나요?' },
        { who: 'B', en: "Not really — the shoes cost a lot once, but there's no monthly fee.", ko: '그렇게는 아니에요. 신발은 한 번 비쌌지만 매달 내는 돈은 없어요.' },
        { who: 'A', en: 'Would you recommend it to other people?', ko: '다른 사람에게 추천하고 싶나요?' },
        { who: 'B', en: 'To anyone who likes quiet sports, yes.', ko: '조용한 운동을 좋아하는 사람에게는 추천해요.' },
      ],
    },
  ],
  travel: [
    {
      scene: 'OPIc 시험장 — 여행 계획 세우는 방식을 묻는 장면',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'How do you usually plan a trip?', ko: '여행은 보통 어떻게 계획하나요?' },
        { who: 'B', en: 'I book the flight first, then find a place to stay near the station.', ko: '항공편을 먼저 예약하고, 그다음 역 근처 숙소를 찾아요.' },
        { who: 'A', en: 'Do you make a schedule?', ko: '일정표를 만드나요?' },
        { who: 'B', en: 'Only one thing a day — the rest I decide when I get there.', ko: '하루에 하나만 정해요. 나머지는 도착해서 정해요.' },
        { who: 'A', en: 'What do you always pack?', ko: '항상 챙기는 것은 무엇인가요?' },
        { who: 'B', en: 'Comfortable shoes and a small umbrella, and I always forget the adapter.', ko: '편한 신발과 작은 우산이요. 그리고 늘 어댑터를 잊어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 국내 여행 경험을 묻는 장면',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'Tell me about a trip you took in your country.', ko: '국내에서 다녀온 여행에 대해 말해 주세요.' },
        { who: 'B', en: 'We drove to the east coast for three days last spring.', ko: '지난봄에 동해안으로 사흘 동안 차를 몰고 갔어요.' },
        { who: 'A', en: 'What did you do there?', ko: '거기서 무엇을 했나요?' },
        { who: 'B', en: 'We watched the sunrise, ate raw fish at the harbor, and went to bed early.', ko: '일출을 보고, 항구에서 회를 먹고, 일찍 잤어요.' },
        { who: 'A', en: 'Would you go again?', ko: '다시 갈 생각인가요?' },
        { who: 'B', en: 'I would, in autumn, because it was crowded in spring.', ko: '가을에 다시 가고 싶어요. 봄에는 붐볐거든요.' },
      ],
    },
  ],
  tech: [
    {
      scene: 'OPIc 시험장 — 아침에 쓰는 기기를 묻는 장면',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'Which device do you use first in the morning?', ko: '아침에 가장 먼저 쓰는 기기는 무엇인가요?' },
        { who: 'B', en: 'My phone — I turn off the alarm, check the weather, and read the news in bed.', ko: '휴대폰이요. 알람을 끄고 날씨를 확인하고 침대에서 뉴스를 읽어요.' },
        { who: 'A', en: 'Is there a device you could not live without?', ko: '없으면 안 되는 기기가 있나요?' },
        { who: 'B', en: 'The washing machine, honestly. I do laundry almost every day.', ko: '솔직히 세탁기요. 거의 매일 빨래를 해요.' },
        { who: 'A', en: 'Has a device ever stopped working?', ko: '기기가 고장 난 적이 있나요?' },
        { who: 'B', en: 'My e-reader froze last year, and I had it fixed at the shop downstairs.', ko: '작년에 전자책 단말기가 멈춰서 아래층 가게에서 고쳤어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 일할 때 쓰는 도구를 묻는 장면',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'What do you use for work?', ko: '일할 때 무엇을 쓰나요?' },
        { who: 'B', en: 'A laptop with two monitors, and a paper notebook for meetings.', ko: '모니터 두 대가 달린 노트북과 회의용 종이 노트요.' },
        { who: 'A', en: 'Do you use any apps to stay organized?', ko: '정리하는 데 쓰는 앱이 있나요?' },
        { who: 'B', en: 'A calendar app and a checklist app — I add everything the moment I hear it.', ko: '캘린더 앱과 할 일 앱이요. 들은 즉시 다 넣어요.' },
        { who: 'A', en: 'Is there a device you want to buy next?', ko: '다음에 사고 싶은 기기가 있나요?' },
        { who: 'B', en: 'A second monitor for home, so I can work with the same setup.', ko: '집에 모니터를 하나 더 사서 같은 환경에서 일하고 싶어요.' },
      ],
    },
  ],
  health: [
    {
      scene: 'OPIc 시험장 — 수면과 식습관을 묻는 장면',
      art: 'street',
      dialog: [
        { who: 'A', en: 'How many hours do you sleep?', ko: '잠은 몇 시간 자나요?' },
        { who: 'B', en: 'About seven on weekdays and eight on weekends.', ko: '평일에는 7시간, 주말에는 8시간쯤 자요.' },
        { who: 'A', en: 'Do you eat healthy food?', ko: '건강한 음식을 먹나요?' },
        { who: 'B', en: 'I cook at home most nights — vegetables and rice, and I rarely order late at night.', ko: '대부분 저녁은 집에서 해 먹어요. 채소와 밥이고 늦은 밤 배달은 거의 안 시켜요.' },
        { who: 'A', en: 'What would you like to improve?', ko: '개선하고 싶은 점이 있나요?' },
        { who: 'B', en: "I'd like to drink less coffee after lunch, because I sleep badly.", ko: '점심 뒤에 커피를 줄이고 싶어요. 잠을 잘 못 자거든요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 병원에 갔던 경험을 묻는 장면',
      art: 'pharmacy',
      dialog: [
        { who: 'A', en: 'When did you last go to the hospital?', ko: '병원에 마지막으로 간 게 언제인가요?' },
        { who: 'B', en: 'Last winter, when I had a bad flu and a high fever.', ko: '지난겨울에 독감이 심하고 열이 높았을 때요.' },
        { who: 'A', en: 'What happened there?', ko: '병원에서 어떻게 됐나요?' },
        { who: 'B', en: 'I waited forty minutes, saw the doctor for five, and got three days of medicine.', ko: '40분 기다려서 5분 진료를 받고 사흘치 약을 받았어요.' },
        { who: 'A', en: 'Do you go often?', ko: '자주 가는 편인가요?' },
        { who: 'B', en: 'Only when I have a fever — I usually rest at home.', ko: '열이 날 때만 가요. 보통은 집에서 쉬어요.' },
      ],
    },
  ],
};

type TypeSet = { notes: TutorialNote[]; quiz: TutorialQuiz[] };

/** 유형별 추가 해설 세트 2개 (기본 세트가 1번) */
export const TYPE_EXTRA: Record<string, TypeSet[]> = {
  desc: [
    {
      notes: [
        {
          tag: '순서',
          title: 'from left to right / in the corner',
          body: '묘사는 눈이 움직이는 순서대로 말하면 듣는 사람이 그림을 그릴 수 있습니다. "From left to right, there\'s a sofa, a table, and a lamp in the corner."',
        },
        {
          tag: '패턴',
          title: 'The first thing you notice is ~',
          body: '가장 눈에 띄는 것부터 말해 답변의 중심을 잡습니다. "The first thing you notice is the big window."',
        },
        {
          tag: '전치사',
          title: 'in the corner / on the wall',
          body: '방의 구석은 in the corner, 벽에 걸린 것은 on the wall. 평면에 붙으면 on, 공간 안이면 in 입니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 전치사: "There\'s a lamp ___ the corner."',
          options: ['in', 'on', 'at', 'to'],
          answer: 0,
          why: '방의 구석은 공간 안이므로 in the corner 입니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "There are two pictures ___ the wall."',
          options: ['on', 'in', 'at', 'by'],
          answer: 0,
          why: '벽에 걸린 것은 on the wall 입니다.',
        },
        {
          q: '"가장 먼저 눈에 띄는 것은 ~" 에 맞는 말은?',
          options: ['The first thing you notice is the window.', 'The first thing you look is the window.', 'First you notice thing is window.', 'The thing first notice you is the window.'],
          answer: 0,
          why: 'notice 는 타동사라 목적어가 바로 옵니다.',
        },
      ],
    },
    {
      notes: [
        {
          tag: '패턴',
          title: 'be wearing (옷 묘사)',
          body: '사진 속 옷은 be wearing 으로 묘사합니다. "He\'s wearing a blue shirt and jeans."',
        },
        {
          tag: '구분',
          title: 'look like + 명사 / look + 형용사',
          body: 'look like 는 "~처럼 보인다"(명사), look 은 "~해 보인다"(형용사). "She looks like a student." / "She looks tired."',
        },
        {
          tag: '표현',
          title: 'talking to each other',
          body: '사람들 사이의 관계를 말할 때. "Two people are talking to each other by the door."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "He ___ a blue shirt."',
          options: ['is wearing', 'is wear', 'wears always', 'putting'],
          answer: 0,
          why: '지금 입고 있는 옷은 be + wearing 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "She looks ___ a student."',
          options: ['like', 'as', 'same', 'of'],
          answer: 0,
          why: '명사가 오면 look like 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "Two people are talking to ___."',
          options: ['each other', 'themself', 'each others', 'the other each'],
          answer: 0,
          why: '서로는 each other 입니다.',
        },
      ],
    },
  ],
  routine: [
    {
      notes: [
        {
          tag: '순서',
          title: 'First / After that / Finally',
          body: '하루의 순서를 말할 때 이 세 개면 충분합니다. "First I check email, after that I join a meeting, and finally I plan tomorrow."',
        },
        {
          tag: '접속',
          title: 'as soon as ~',
          body: '"~하자마자". "I check email as soon as I get to work." 주어가 달라도 시제는 현재형을 씁니다.',
        },
        {
          tag: '빈도',
          title: 'once in a while',
          body: '가끔은 once in a while / now and then. always · usually 보다 훨씬 드문 빈도입니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 접속사: "I check email ___ I get to work."',
          options: ['as soon as', 'during', 'while', 'until'],
          answer: 0,
          why: '"~하자마자"는 as soon as 이고 뒤에 절이 옵니다.',
        },
        {
          q: '순서를 잇는 말로 알맞은 것은?',
          options: ['After that, I join a meeting.', 'After that time, I join a meeting.', 'After then, I join a meeting.', 'After of that, I join a meeting.'],
          answer: 0,
          why: '순서 연결어는 After that 입니다.',
        },
        {
          q: '"once in a while" 의 뜻은?',
          options: ['가끔', '항상', '매일', '전혀'],
          answer: 0,
          why: 'once in a while 은 드물게, 가끔이라는 뜻입니다.',
        },
      ],
    },
    {
      notes: [
        {
          tag: '패턴',
          title: 'I tend to ~',
          body: '습관적인 경향을 부드럽게 말합니다. "I tend to wake up late on Sundays."',
        },
        {
          tag: '어순',
          title: 'hardly ever (거의 ~않다)',
          body: '일반동사 앞에 둡니다. "I hardly ever watch TV." 부정어지만 뒤에 not 을 쓰지 않습니다.',
        },
        {
          tag: '전치사',
          title: 'on weekends / on Sunday morning',
          body: '요일·주말은 on. "on weekends" / "on Sunday morning". in the morning 만 예외로 in 을 씁니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I ___ to wake up late on Sundays."',
          options: ['tend', 'trend', 'have tend', 'am tend'],
          answer: 0,
          why: 'tend to + 동사원형입니다.',
        },
        {
          q: 'hardly ever 의 위치로 알맞은 것은?',
          options: ['I hardly ever watch TV.', 'I watch hardly ever TV.', 'I watch TV hardly ever not.', 'Hardly ever I watching TV.'],
          answer: 0,
          why: '빈도 부사는 일반동사 앞에 옵니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "I sleep late ___ weekends."',
          options: ['on', 'in', 'at', 'to'],
          answer: 0,
          why: '주말에는 on weekends 입니다.',
        },
      ],
    },
  ],
  past: [
    {
      notes: [
        {
          tag: '연결',
          title: 'At first ~, but then ~',
          body: '처음과 그다음을 대비시켜 이야기에 반전을 만듭니다. "At first nobody came, but then the room filled up."',
        },
        {
          tag: '패턴',
          title: "I'll never forget ~ing",
          body: '그때 했던 일을 강조합니다. forget + 동명사는 "했던 일을 잊다", forget + to부정사는 "할 일을 잊다"입니다.',
        },
        {
          tag: '동사',
          title: 'ended up ~ing',
          body: '결국 ~하게 됐다는 결과를 말합니다. "We ended up walking home."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 형태: "We ___ up walking home."',
          options: ['ended', 'end', 'were ended', 'ending'],
          answer: 0,
          why: '과거의 결과이므로 ended up + -ing 입니다.',
        },
        {
          q: '빈칸에 알맞은 형태: "I\'ll never forget ___ there."',
          options: ['being', 'be', 'to be', 'been'],
          answer: 0,
          why: '과거에 있었던 일을 잊지 못한다는 뜻이므로 동명사 being 입니다.',
        },
        {
          q: '"At first" 의 뜻은?',
          options: ['처음에는', '마침내', '그러던 중', '결국에는'],
          answer: 0,
          why: 'At first 는 처음에는, 처음에라는 뜻입니다.',
        },
      ],
    },
    {
      notes: [
        {
          tag: '시간',
          title: 'a couple of years ago',
          body: '막연한 과거는 a couple of years ago / a few months ago. ago 는 과거 시제와만 씁니다.',
        },
        {
          tag: '시제',
          title: 'while I was ~ing',
          body: '어떤 일이 진행되는 동안 다른 일이 일어났을 때. "While I was cooking, the phone rang."',
        },
        {
          tag: '접속',
          title: 'as soon as (과거)',
          body: '과거의 연속된 두 사건은 as soon as + 과거형. "As soon as we arrived, it started raining."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 형태: "While I ___ dinner, the phone rang."',
          options: ['was cooking', 'cooked', 'cook', 'am cooking'],
          answer: 0,
          why: '진행 중이던 일은 was + -ing 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "I started this job two years ___."',
          options: ['ago', 'before', 'since', 'later'],
          answer: 0,
          why: '과거 시점에서 얼마 전은 ago 로 닫습니다.',
        },
        {
          q: '빈칸에 알맞은 접속사: "___ we arrived, it started raining."',
          options: ['As soon as', 'During', 'Until', 'While of'],
          answer: 0,
          why: '"~하자마자"는 as soon as 입니다.',
        },
      ],
    },
  ],
  compare: [
    {
      notes: [
        {
          tag: '표현',
          title: 'These days, ~',
          body: '요즘은 ~. 예전과 대비되는 지금을 말할 때 문장 앞에 둡니다. "These days, I walk to work."',
        },
        {
          tag: '비교',
          title: 'less ~ than I used to',
          body: '예전보다 덜 ~하다. "I go out less than I used to." 형용사·부사 앞에 less 를 씁니다.',
        },
        {
          tag: '전치사',
          title: 'compared to before',
          body: '예전과 비교하면. "Compared to before, it\'s much quieter."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I go out ___ than I used to."',
          options: ['less', 'little', 'fewer', 'least'],
          answer: 0,
          why: '정도가 줄었을 때는 less + 형용사/부사입니다.',
        },
        {
          q: '"These days" 의 뜻은?',
          options: ['요즘은', '그날은', '며칠 동안', '예전에는'],
          answer: 0,
          why: 'These days 는 요즘, 요즈음이라는 뜻입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "___ to before, it\'s quieter."',
          options: ['Compared', 'Comparing', 'Compare', 'Comparison'],
          answer: 0,
          why: 'Compared to ~ = ~와 비교하면. 과거분사로 시작하는 표현입니다.',
        },
      ],
    },
    {
      notes: [
        {
          tag: '패턴',
          title: 'There used to be ~',
          body: '예전에 있었지만 지금은 없는 것. "There used to be a small park here."',
        },
        {
          tag: '시제',
          title: 'has changed a lot',
          body: '지금까지 변해 온 결과는 현재완료. "The street has changed a lot."',
        },
        {
          tag: '패턴',
          title: 'Now there are ~ / but it is still ~',
          body: '변화와 남아 있는 점을 함께 말하면 답변이 균형을 이룹니다. "Now there are two cafés, but it is still quiet at night."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 형태: "There ___ to be a small park here."',
          options: ['used', 'use', 'uses', 'using'],
          answer: 0,
          why: '예전의 상태는 There used to be 입니다.',
        },
        {
          q: '빈칸에 알맞은 형태: "The street ___ a lot since then."',
          options: ['has changed', 'is change', 'have changed', 'change'],
          answer: 0,
          why: '주어 The street 이 단수라 has changed 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "Now there ___ two cafés on this street."',
          options: ['are', 'is', 'was', 'be'],
          answer: 0,
          why: 'two cafés 는 복수라 There are 입니다.',
        },
      ],
    },
  ],
  roleplay: [
    {
      notes: [
        {
          tag: '요청',
          title: 'Could I move it to ~?',
          body: '예약 시간·날짜를 옮길 때. "Could I move it to Friday evening?"',
        },
        {
          tag: '표현',
          title: 'I\'m sorry for the short notice',
          body: '갑작스러운 부탁에 대한 사과입니다. 전화 롤플레이 첫머리에 붙이면 인상이 좋아집니다.',
        },
        {
          tag: '확인',
          title: 'Does 7 p.m. work for you?',
          body: '상대 일정에 맞는지 확인합니다. "Does Friday work for you?"',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 전치사: "Could I move it ___ Friday?"',
          options: ['to', 'for', 'at', 'on'],
          answer: 0,
          why: '일정을 옮길 때는 move it to + 날짜입니다.',
        },
        {
          q: '"갑작스러워 죄송합니다" 에 맞는 말은?',
          options: ["I'm sorry for the short notice.", "I'm sorry for the short time notice.", 'I\'m sorry to short notice.', "I'm sorry because notice short."],
          answer: 0,
          why: 'short notice 는 갑작스러운 통보라는 뜻입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "Does 7 p.m. ___ you?"',
          options: ['work for', 'work to', 'suit for', 'fit to'],
          answer: 0,
          why: '일정이 맞는지 물을 때 Does ~ work for you? 를 씁니다.',
        },
      ],
    },
    {
      notes: [
        {
          tag: '요청',
          title: "I'd like to return this",
          body: '환불·교환의 첫 문장은 I\'d like to return / exchange this. I want 보다 정중합니다.',
        },
        {
          tag: '표현',
          title: 'Is it under warranty?',
          body: '보증 기간 안인지 물을 때 under warranty. 수리 요청 롤플레이에서 바로 점수를 주는 표현입니다.',
        },
        {
          tag: '패턴',
          title: 'How long will it take?',
          body: '수리·처리 기간을 묻습니다. "How long will the repair take?"',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 전치사: "Is it ___ warranty?"',
          options: ['under', 'in', 'on', 'at'],
          answer: 0,
          why: '보증 기간 안은 under warranty 입니다.',
        },
        {
          q: '빈칸에 알맞은 접속사: "I\'d like to return this, ___ it doesn\'t work."',
          options: ['because', 'although', 'so that', 'despite'],
          answer: 0,
          why: '이유를 붙일 때는 because 입니다.',
        },
        {
          q: '빈칸에 알맞은 형태: "How long will the repair ___?"',
          options: ['take', 'takes', 'taking', 'took'],
          answer: 0,
          why: 'will 뒤에는 동사원형이 옵니다.',
        },
      ],
    },
  ],
  issue: [
    {
      notes: [
        {
          tag: '패턴',
          title: 'It looks like ~',
          body: '상황을 단정하지 않고 짚습니다. "It looks like my booking was cancelled."',
        },
        {
          tag: '요청',
          title: 'What are my options?',
          body: '대안을 묻는 가장 효율적인 질문입니다. 롤플레이·돌발 모두에 씁니다.',
        },
        {
          tag: '전치사',
          title: 'I need to be there by noon',
          body: '기한은 by + 시점, 기간은 until. "by noon" / "until noon" 의 차이를 구분하세요.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "What are my ___?"',
          options: ['options', 'option', 'choices are', 'possibles'],
          answer: 0,
          why: '여러 선택지를 물으므로 복수 options 입니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "I need to be there ___ noon."',
          options: ['by', 'until', 'at to', 'till'],
          answer: 0,
          why: '늦어도 그 시점까지는 by 입니다.',
        },
        {
          q: '"It looks like ~" 의 뜻은?',
          options: ['~인 것 같다', '~처럼 보이게 하다', '~을 찾아보다', '~을 돌아보다'],
          answer: 0,
          why: 'It looks like 는 상황을 짚는 "~인 것 같다"입니다.',
        },
      ],
    },
    {
      notes: [
        {
          tag: '표현',
          title: "It says 'declined'",
          body: '기계·화면의 표시는 It says ~ 로 읽습니다. "The screen says \'declined\'."',
        },
        {
          tag: '요청',
          title: 'Could you check it again?',
          body: '한 번 더 확인해 달라는 짧은 요청입니다. check it once more 도 좋습니다.',
        },
        {
          tag: '대안',
          title: "I'll pay another way",
          body: '결제·이동 수단이 안 될 때 대안을 말합니다. "Could I pay another way?"',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 동사: "The screen ___ \'declined\'."',
          options: ['says', 'tells', 'speaks', 'talks'],
          answer: 0,
          why: '화면·표지판의 표시는 says 로 읽습니다.',
        },
        {
          q: '빈칸에 알맞은 말: "Could you check it ___?"',
          options: ['again', 'repeat', 'more', 'over'],
          answer: 0,
          why: '한 번 더는 check it again 입니다.',
        },
        {
          q: '"다른 방법으로 계산할게요" 에 맞는 말은?',
          options: ["I'll pay another way.", "I'll pay other way.", "I'll pay another road.", "I'll pay by another."],
          answer: 0,
          why: 'another way = 다른 방법.',
        },
      ],
    },
  ],
};

/** 유형 × 상황 추가 실전 질문 2개씩 (기본 질문이 1번) */
export const REAL_EXTRA: Record<string, Record<string, TutorialQuestion[]>> = {
  desc: {
    home: [
      { qEn: 'Describe your kitchen. What is on the counters and in the fridge?', qKo: '부엌을 묘사해 주세요. 조리대 위와 냉장고 안에는 무엇이 있나요?' },
      { qEn: 'Describe the view from your window at night.', qKo: '밤에 창밖으로 보이는 풍경을 묘사해 주세요.' },
    ],
    cafe: [
      { qEn: 'Describe a café where you would take a visitor from another country.', qKo: '외국에서 온 손님을 데려가고 싶은 카페를 묘사해 주세요.' },
      { qEn: 'Describe the inside of a restaurant you went to recently.', qKo: '최근에 간 식당의 내부를 묘사해 주세요.' },
    ],
    leisure: [
      { qEn: 'Describe the place where you do your hobby. What is in it?', qKo: '취미를 즐기는 장소를 묘사해 주세요. 무엇이 있나요?' },
      { qEn: 'Describe a park near your home and what people do there.', qKo: '집 근처 공원과 사람들이 그곳에서 무엇을 하는지 묘사해 주세요.' },
    ],
    travel: [
      { qEn: 'Describe a hotel room you stayed in recently.', qKo: '최근에 묵은 호텔 방을 묘사해 주세요.' },
      { qEn: 'Describe a street or market you saw on your last trip.', qKo: '마지막 여행에서 본 거리나 시장을 묘사해 주세요.' },
    ],
    tech: [
      { qEn: 'Describe the desk where you work or study.', qKo: '일하거나 공부하는 책상을 묘사해 주세요.' },
      { qEn: 'Describe a device you use in the kitchen and how it looks.', qKo: '부엌에서 쓰는 기기와 생김새를 묘사해 주세요.' },
    ],
    health: [
      { qEn: 'Describe a place where you like to walk or run.', qKo: '걷거나 뛰기 좋아하는 장소를 묘사해 주세요.' },
      { qEn: 'Describe the gym you go to, including the machines there.', qKo: '다니는 헬스장과 그곳의 기구를 묘사해 주세요.' },
    ],
  },
  routine: {
    home: [
      { qEn: 'What do you usually do before you go to bed?', qKo: '잠들기 전에 보통 무엇을 하나요?' },
      { qEn: 'How do you keep your home clean during the week?', qKo: '평일에는 집을 어떻게 깨끗하게 유지하나요?' },
    ],
    cafe: [
      { qEn: 'What is a typical Saturday morning for you, starting with breakfast?', qKo: '토요일 아침은 보통 어떻게 시작하나요? 아침 식사부터 말해 주세요.' },
      { qEn: 'How often do you meet friends, and where do you usually go?', qKo: '친구들을 얼마나 자주 만나고, 보통 어디로 가나요?' },
    ],
    leisure: [
      { qEn: 'How do you usually spend Sunday evenings?', qKo: '일요일 저녁은 보통 어떻게 보내나요?' },
      { qEn: 'What do you do to relax after a busy week?', qKo: '바쁜 한 주가 끝나면 쉬기 위해 무엇을 하나요?' },
    ],
    travel: [
      { qEn: 'What do you do on the first day of a trip?', qKo: '여행 첫날에는 무엇을 하나요?' },
      { qEn: 'How do you usually get to the airport?', qKo: '공항에는 보통 어떻게 가나요?' },
    ],
    tech: [
      { qEn: 'How do you use your computer after work?', qKo: '퇴근 후에는 컴퓨터를 어떻게 쓰나요?' },
      { qEn: 'What do you do when your phone battery is low?', qKo: '휴대폰 배터리가 부족할 때 어떻게 하나요?' },
    ],
    health: [
      { qEn: 'What do you usually eat for breakfast, and why?', qKo: '아침으로 보통 무엇을 먹고, 그 이유는 무엇인가요?' },
      { qEn: 'How do you manage stress during a busy week?', qKo: '바쁜 한 주에 스트레스는 어떻게 관리하나요?' },
    ],
  },
  past: {
    home: [
      { qEn: 'Tell me about the day you moved into your current home.', qKo: '지금 집으로 이사한 날에 대해 말해 주세요.' },
      { qEn: 'Tell me about a time a neighbor helped you.', qKo: '이웃이 도와줬던 때에 대해 말해 주세요.' },
    ],
    cafe: [
      { qEn: 'Tell me about a meal you still think about.', qKo: '아직도 생각나는 식사에 대해 말해 주세요.' },
      { qEn: 'Tell me about the first time you went to a café alone.', qKo: '처음 혼자 카페에 갔던 때에 대해 말해 주세요.' },
    ],
    leisure: [
      { qEn: 'Tell me about a hobby you once tried and stopped.', qKo: '시작했다가 그만둔 취미에 대해 말해 주세요.' },
      { qEn: 'Tell me about a weekend you really enjoyed.', qKo: '정말 즐거웠던 주말에 대해 말해 주세요.' },
    ],
    travel: [
      { qEn: 'Tell me about a trip where something went wrong.', qKo: '일이 잘못됐던 여행에 대해 말해 주세요.' },
      { qEn: 'Tell me about a place you visited that surprised you.', qKo: '가서 놀랐던 장소에 대해 말해 주세요.' },
    ],
    tech: [
      { qEn: 'Tell me about the first phone you ever had.', qKo: '처음 가졌던 휴대폰에 대해 말해 주세요.' },
      { qEn: 'Tell me about a time technology helped you at work.', qKo: '기술이 일에 도움이 됐던 경험에 대해 말해 주세요.' },
    ],
    health: [
      { qEn: 'Tell me about a time you started exercising and kept going.', qKo: '운동을 시작해서 계속하게 된 경험에 대해 말해 주세요.' },
      { qEn: 'Tell me about a time you were sick and someone looked after you.', qKo: '아팠을 때 누군가 돌봐 줬던 일에 대해 말해 주세요.' },
    ],
  },
  compare: {
    home: [
      { qEn: 'How is your home now different from the one you grew up in?', qKo: '지금 집은 자라던 집과 어떻게 다른가요?' },
      { qEn: 'How has the cost of housing changed in your area?', qKo: '사는 지역의 집값은 어떻게 변했나요?' },
    ],
    cafe: [
      { qEn: 'How are cafés in your country different from those abroad?', qKo: '우리나라 카페는 다른 나라 카페와 어떻게 다른가요?' },
      { qEn: 'How has your taste in food changed over the years?', qKo: '음식 취향은 세월이 지나며 어떻게 바뀌었나요?' },
    ],
    leisure: [
      { qEn: 'How did you spend your free time ten years ago compared to now?', qKo: '10년 전 여가 시간과 지금은 어떻게 다른가요?' },
      { qEn: 'How have the hobbies of people your age changed?', qKo: '또래 사람들의 취미는 어떻게 바뀌었나요?' },
    ],
    travel: [
      { qEn: 'How is travelling now different from travelling ten years ago?', qKo: '지금의 여행은 10년 전과 어떻게 다른가요?' },
      { qEn: 'How has your hometown changed for visitors?', qKo: '고향은 여행자 입장에서 어떻게 달라졌나요?' },
    ],
    tech: [
      { qEn: 'How did you communicate with friends before smartphones?', qKo: '스마트폰이 없던 시절 친구들과 어떻게 연락했나요?' },
      { qEn: 'How has the way you watch movies changed?', qKo: '영화를 보는 방식은 어떻게 바뀌었나요?' },
    ],
    health: [
      { qEn: 'How is your diet different from what you ate as a child?', qKo: '지금 식사는 어릴 때와 어떻게 다른가요?' },
      { qEn: 'How have people’s exercise habits changed in your country?', qKo: '우리나라 사람들의 운동 습관은 어떻게 바뀌었나요?' },
    ],
  },
  roleplay: {
    home: [
      { qEn: 'Your neighbor is playing loud music at midnight. Call and ask them to turn it down.', qKo: '자정에 옆집이 음악을 크게 틀고 있습니다. 전화해서 줄여 달라고 부탁하세요.' },
      { qEn: 'The water in your apartment is cold. Call the building manager and ask for a repair.', qKo: '집에 온수가 나오지 않습니다. 건물 관리인에게 전화해 수리를 요청하세요.' },
    ],
    cafe: [
      { qEn: 'You reserved a table for six but only four can come. Call the restaurant and change the booking.', qKo: '여섯 명으로 예약했는데 네 명만 갈 수 있습니다. 식당에 전화해 예약을 바꾸세요.' },
      { qEn: 'You left your umbrella at a café. Call and ask if they have it.', qKo: '카페에 우산을 두고 왔습니다. 전화해서 있는지 물어보세요.' },
    ],
    leisure: [
      { qEn: 'The climbing gym raised its monthly fee. Call and ask about the change.', qKo: '클라이밍 짐 월 회비가 올랐습니다. 전화해서 바뀐 내용을 물어보세요.' },
      { qEn: 'A class you signed up for was moved to another day. Call and ask for another time.', qKo: '신청한 수업이 다른 요일로 옮겨졌습니다. 전화해서 다른 시간을 문의하세요.' },
    ],
    travel: [
      { qEn: 'Your hotel room is not what you booked. Call reception and ask for a change.', qKo: '호텔 방이 예약한 것과 다릅니다. 프런트에 전화해 변경을 요청하세요.' },
      { qEn: 'You want to extend your stay by one night. Call the hotel and ask.', qKo: '하루 더 묵고 싶습니다. 호텔에 전화해 문의하세요.' },
    ],
    tech: [
      { qEn: 'Your laptop will not turn on. Call the repair shop and ask when you can bring it in.', qKo: '노트북이 켜지지 않습니다. 수리점에 전화해 언제 가져가면 되는지 물어보세요.' },
      { qEn: 'Your internet stopped working at home. Call the company and ask for a technician.', qKo: '집 인터넷이 끊겼습니다. 회사에 전화해 기사를 요청하세요.' },
    ],
    health: [
      { qEn: 'You need a prescription refill before a trip. Call the clinic and ask.', qKo: '여행 전에 처방약을 다시 받아야 합니다. 병원에 전화해 문의하세요.' },
      { qEn: 'You are waiting for test results. Call the clinic and ask when they will be ready.', qKo: '검사 결과를 기다리고 있습니다. 병원에 전화해 언제 나오는지 물어보세요.' },
    ],
  },
  issue: {
    home: [
      { qEn: 'You locked yourself out and your phone is dead. What do you do?', qKo: '문이 잠긴 채 휴대폰까지 꺼졌습니다. 어떻게 하시겠어요?' },
      { qEn: 'The power in your apartment suddenly went out. What do you do?', qKo: '집 전기가 갑자기 나갔습니다. 어떻게 하시겠어요?' },
    ],
    cafe: [
      { qEn: 'The café is closing in ten minutes and you are still waiting for your order. What do you do?', qKo: '카페가 10분 뒤 문을 닫는데 주문한 음식이 아직 안 나왔습니다. 어떻게 하시겠어요?' },
      { qEn: 'You realized you left your wallet at home after eating. What do you do?', qKo: '식사를 마치고 보니 지갑을 두고 왔습니다. 어떻게 하시겠어요?' },
    ],
    leisure: [
      { qEn: 'You injured your ankle during your hobby. What do you do?', qKo: '취미 활동 중 발목을 다쳤습니다. 어떻게 하시겠어요?' },
      { qEn: 'A friend cancels your plan one hour before. What do you do?', qKo: '친구가 한 시간 전에 약속을 취소했습니다. 어떻게 하시겠어요?' },
    ],
    travel: [
      { qEn: 'Your passport is missing the night before your flight. What do you do?', qKo: '비행기 출발 전날 밤 여권이 없어진 걸 알았습니다. 어떻게 하시겠어요?' },
      { qEn: 'A taxi dropped you at the wrong hotel. What do you do?', qKo: '택시가 다른 호텔에 내려줬습니다. 어떻게 하시겠어요?' },
    ],
    tech: [
      { qEn: 'Your presentation file will not open five minutes before the meeting. What do you do?', qKo: '회의 5분 전에 발표 파일이 열리지 않습니다. 어떻게 하시겠어요?' },
      { qEn: 'You sent an email to the wrong person. What do you do?', qKo: '잘못된 사람에게 메일을 보냈습니다. 어떻게 하시겠어요?' },
    ],
    health: [
      { qEn: 'You have a fever the day of an exam. What do you do?', qKo: '시험 당일 열이 납니다. 어떻게 하시겠어요?' },
      { qEn: 'You ran out of medicine while travelling. What do you do?', qKo: '여행 중에 약이 떨어졌습니다. 어떻게 하시겠어요?' },
    ],
  },
};
