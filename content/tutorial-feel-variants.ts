/**
 * 튜토리얼 느낌·경험 — 레슨마다 다른 대화 세트 2개씩.
 */

import type { TutorialVariant } from '../src/data/tutorial';

export const FEEL_VARIANTS: Record<string, TutorialVariant[]> = {
  'feel-good': [
    {
      title: '힘들었지만 값진 등산을 이야기하기',
      scene: '친구 수진과 오랜만에 다녀온 등산 이야기',
      art: 'travel',
      roles: { a: '나', b: 'Sujin(친구)' },
      dialog: [
        { who: 'A', en: 'I went hiking with my old classmates last Sunday — first time in years.', ko: '지난 일요일에 옛 동기들이랑 등산했어, 몇 년 만에 처음.' },
        { who: 'B', en: 'How did it go?', ko: '어땠어?' },
        { who: 'A', en: 'Harder than I expected, honestly. I had to stop twice on the way up.', ko: '솔직히 생각보다 힘들었어. 올라가다 두 번은 쉬었어.' },
        { who: 'B', en: 'But was it worth it?', ko: '그래도 갈 만했어?' },
        { who: 'A', en: 'Definitely. We reached the top at sunset, and the whole valley turned orange.', ko: '완전히. 해질녘에 정상에 올랐는데 골짜기 전체가 주황색으로 물들었어.' },
        { who: 'B', en: 'That sounds unforgettable.', ko: '잊을 수 없겠는데.' },
      ],
      notes: [
        {
          tag: '비교',
          title: 'Harder than I expected',
          body: '형용사 비교급 + than I expected. "Harder than I expected." / "Easier than I thought."',
        },
        {
          tag: '패턴',
          title: 'I had to stop',
          body: '과거의 필요는 had to. "I had to stop twice." must 의 과거형이 없어 had to 로 대신합니다.',
        },
        {
          tag: '동사',
          title: 'turned orange',
          body: '상태 변화는 turn / become + 형용사. "The valley turned orange." 색 변화에는 turn 이 자연스럽습니다.',
        },
        {
          tag: '부사',
          title: 'Definitely.',
          body: '강하게 동의할 때 쓰는 한 단어 답입니다. Absolutely 도 같은 뜻입니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Harder ___ I expected."',
          options: ['than', 'then', 'as', 'that'],
          answer: 0,
          why: '비교급 뒤에는 than 이 옵니다.',
        },
        {
          q: '빈칸에 알맞은 형태: "I ___ stop twice on the way up."',
          options: ['had to', 'musted', 'have to', 'was have to'],
          answer: 0,
          why: '과거의 필요는 had to 입니다. must 에는 과거형이 없습니다.',
        },
        {
          q: '빈칸에 알맞은 동사: "The whole valley ___ orange at sunset."',
          options: ['turned', 'turned to be', 'changed orange color', 'became to orange'],
          answer: 0,
          why: 'turn + 색깔 형용사로 변화를 말합니다.',
        },
      ],
      real: {
        qEn: 'Tell me about a time you did something difficult that turned out to be worth it. How did you feel at the end?',
        qKo: '힘들었지만 결국 해 볼 만했던 일에 대해 말해 주세요. 끝나고 기분은 어땠나요?',
      },
    },
    {
      title: '동네 새 빵집에서 좋았던 아침 말하기',
      scene: '친구 제니와 동네 빵집 이야기',
      art: 'cafe',
      roles: { a: '나', b: 'Jenny(친구)' },
      dialog: [
        { who: 'A', en: 'There is a new bakery near my place, and I finally tried it this morning.', ko: '우리 집 근처에 새 빵집이 생겼는데 오늘 아침에 드디어 가 봤어.' },
        { who: 'B', en: 'Was it as good as people say?', ko: '사람들이 말하는 만큼 좋았어?' },
        { who: 'A', en: 'Better, actually. The bread was still warm when I got home.', ko: '사실 더 좋았어. 집에 왔을 때 빵이 아직 따뜻했어.' },
        { who: 'B', en: 'What did you get?', ko: '뭐 샀어?' },
        { who: 'A', en: 'A sourdough loaf and two cinnamon rolls. I ate one on the way and felt like a kid.', ko: '사워도우 한 덩이랑 시나몬롤 두 개. 오는 길에 하나 먹었는데 애 같았어.' },
        { who: 'B', en: 'I need that address.', ko: '주소 좀 줘야겠다.' },
      ],
      notes: [
        {
          tag: '비교',
          title: 'as good as people say',
          body: '원급 비교 as + 형용사 + as. 부정이면 not as good as. "Was it as good as people say?"',
        },
        {
          tag: '시제',
          title: 'was still warm',
          body: '과거의 상태는 be동사 과거형. still 은 "아직"이라는 뜻으로 동사 앞에 둡니다.',
        },
        {
          tag: '표현',
          title: 'felt like a kid',
          body: 'feel like + 명사 = ~처럼 느껴지다. "I felt like a kid." feel like -ing 는 "~하고 싶다"입니다.',
        },
        {
          tag: '전치사',
          title: 'on the way',
          body: '오는 길에 / 가는 길에. "I ate one on the way home."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Was it as good ___ people say?"',
          options: ['as', 'than', 'like', 'that'],
          answer: 0,
          why: '원급 비교는 as ~ as 입니다.',
        },
        {
          q: '"애 같았어" 에 맞는 말은?',
          options: ['I felt like a kid.', 'I felt as a kid.', 'I felt like kid.', 'I was feel a kid.'],
          answer: 0,
          why: 'feel like + 명사, 셀 수 있는 명사에는 a 를 붙입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "I ate one ___ the way home."',
          options: ['on', 'in', 'at', 'by'],
          answer: 0,
          why: '오는 길에는 on the way home 입니다.',
        },
      ],
      real: {
        qEn: 'Tell me about a small thing that made your day recently. Where were you and what happened?',
        qKo: '최근에 하루를 좋게 만든 작은 일에 대해 말해 주세요. 어디서 무슨 일이 있었나요?',
      },
    },
  ],

  'feel-mixed': [
    {
      title: '이사는 힘들었지만 새 집이 좋은 이야기',
      scene: '동료 미나와 새 아파트 이야기',
      art: 'room',
      roles: { a: '나', b: 'Mina(동료)' },
      dialog: [
        { who: 'B', en: "How's the new apartment?", ko: '새 아파트는 어때?' },
        { who: 'A', en: 'I love it, but moving was a nightmare.', ko: '마음에 들어, 그런데 이사는 지옥이었어.' },
        { who: 'B', en: 'What was the worst part?', ko: '제일 힘든 게 뭐였어?' },
        { who: 'A', en: 'The elevator broke on the day we moved, so we carried everything up six floors.', ko: '이사하는 날 엘리베이터가 고장 나서 모든 걸 6층까지 들고 올라갔어.' },
        { who: 'B', en: 'Ouch. Is it better now?', ko: '아이고. 지금은 나아?' },
        { who: 'A', en: 'Much better. The place is quieter, and I can see the river from the kitchen — that makes up for the stairs.', ko: '훨씬 나아. 더 조용하고 부엌에서 강이 보여. 계단은 그걸로 만회돼.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'a nightmare',
          body: '아주 힘들었던 일을 과장해서 말할 때 씁니다. "Moving was a nightmare."',
        },
        {
          tag: '시제',
          title: 'broke / carried',
          body: '이미 끝난 이사 날의 일은 모두 과거형. break-broke, carry-carried 처럼 불규칙·규칙 변화를 함께 씁니다.',
        },
        {
          tag: '비교',
          title: 'Much better',
          body: 'much 는 비교급을 강조합니다. "Much better than before."',
        },
        {
          tag: '표현',
          title: 'make up for ~',
          body: '아쉬운 점을 다른 장점이 덮어 준다는 뜻입니다. "The view makes up for the stairs."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 형태: "The elevator ___ on the day we moved."',
          options: ['broke', 'breaks', 'broken', 'breaking'],
          answer: 0,
          why: '과거의 사건이므로 과거형 broke 입니다.',
        },
        {
          q: '"계단은 그걸로 만회돼" 에 맞는 말은?',
          options: ['That makes up for the stairs.', 'That makes up the stairs.', 'That makes the stairs up for.', 'That covers up for stairs.'],
          answer: 0,
          why: 'make up for + 아쉬운 것 = 만회하다.',
        },
        {
          q: '비교급 강조로 알맞은 것은?',
          options: ['much better', 'very better', 'more better', 'much more good'],
          answer: 0,
          why: '비교급 강조는 much / far / a lot 입니다. very 는 비교급과 쓰지 않습니다.',
        },
      ],
      real: {
        qEn: 'Tell me about something you did recently that was hard work but ended well.',
        qKo: '최근에 힘들었지만 잘 끝난 일에 대해 말해 주세요.',
      },
    },
    {
      title: '좋은 결혼식이었지만 시간이 아쉬웠던 이야기',
      scene: '친구 다니엘과 제주 결혼식 이야기',
      art: 'change',
      roles: { a: '나', b: 'Daniel(친구)' },
      dialog: [
        { who: 'A', en: 'I went to my friend’s wedding in Jeju last weekend.', ko: '지난 주말에 친구 결혼식 때문에 제주에 다녀왔어.' },
        { who: 'B', en: 'How was it?', ko: '어땠어?' },
        { who: 'A', en: 'Beautiful, but the timing was awful — the ceremony started right when my flight landed.', ko: '아름다웠는데 시간이 최악이었어. 비행기가 착륙할 때쯤 예식이 시작했어.' },
        { who: 'B', en: 'Did you make it?', ko: '그래도 갔어?' },
        { who: 'A', en: 'I did, just barely. I arrived in sneakers and changed in the parking lot. Still, seeing her walk in made me tear up.', ko: '응, 간신히. 운동화 차림으로 도착해서 주차장에서 갈아입었어. 그래도 그 애가 들어오는 걸 보니 울컥했어.' },
        { who: 'B', en: "That's what you'll remember.", ko: '그게 기억에 남겠네.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'just barely',
          body: '간신히, 겨우. "I made it, just barely."',
        },
        {
          tag: '접속',
          title: 'right when ~',
          body: '바로 그때. "The ceremony started right when my flight landed." exactly when 도 같은 뜻입니다.',
        },
        {
          tag: '패턴',
          title: 'made me tear up',
          body: 'make + 목적어 + 동사원형 = ~하게 만들다. "Seeing her walk in made me tear up."',
        },
        {
          tag: '연결',
          title: 'Still, ~',
          body: '앞의 아쉬움에도 불구하고. "Still, seeing her walk in made me tear up."',
        },
      ],
      quiz: [
        {
          q: '"간신히 갔어" 에 맞는 말은?',
          options: ['I made it, just barely.', 'I made it, just hard.', 'I went it barely.', 'I barely made to go.'],
          answer: 0,
          why: 'just barely = 간신히, 겨우.',
        },
        {
          q: '빈칸에 알맞은 형태: "Seeing her walk in ___ me tear up."',
          options: ['made', 'make', 'making', 'was made'],
          answer: 0,
          why: '주어가 -ing 절이므로 단수 취급, 과거형 made 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "The ceremony started ___ when my flight landed."',
          options: ['right', 'justly', 'exactly more', 'very'],
          answer: 0,
          why: '바로 그때는 right when 입니다.',
        },
      ],
      real: {
        qEn: 'Tell me about an event you almost missed but were glad you attended.',
        qKo: '하마터면 놓칠 뻔했지만 참석하길 잘했다고 생각한 일에 대해 말해 주세요.',
      },
    },
  ],

  'feel-switch': [
    {
      title: '여행 계획을 말하다 상대 일정으로 넘기기',
      scene: '친구 다니엘과 후쿠오카 여행 계획 이야기',
      art: 'travel',
      roles: { a: '나', b: 'Daniel(친구)' },
      dialog: [
        { who: 'A', en: "I've been planning a short trip to Fukuoka for next month.", ko: '다음 달에 후쿠오카로 짧게 여행갈 계획을 세우고 있어.' },
        { who: 'B', en: 'Nice — what are you going to do there?', ko: '좋네. 거기서 뭐 할 거야?' },
        { who: 'A', en: "Mostly eat and walk. I'm not a big planner. Speaking of travel, are you going anywhere this year?", ko: '주로 먹고 걷기. 계획 세우는 편은 아니야. 여행 얘기 나온 김에, 너 올해 어디 가?' },
        { who: 'B', en: 'Actually, I am thinking about Japan too.', ko: '사실 나도 일본 생각하고 있어.' },
        { who: 'A', en: 'Then let us compare notes — I found a cheap flight on Tuesdays.', ko: '그럼 정보 좀 나누자. 화요일에 싼 항공편을 찾았어.' },
        { who: 'B', en: "Perfect, I'll send you my dates.", ko: '좋아, 내 날짜 보내 줄게.' },
      ],
      notes: [
        {
          tag: '시제',
          title: "I've been planning",
          body: '전부터 지금까지 이어지는 계획은 현재완료 진행. "I\'ve been planning a trip."',
        },
        {
          tag: '부사',
          title: 'Mostly ~',
          body: '대부분은 ~. 답변 첫머리에 두면 내용을 한 번에 정리해 줍니다. "Mostly eat and walk."',
        },
        {
          tag: '연결',
          title: 'Speaking of travel, ~',
          body: '앞 대화와 이어지는 새 화제를 꺼낼 때. 상대에게 자연스럽게 말을 넘깁니다.',
        },
        {
          tag: '표현',
          title: 'compare notes',
          body: '정보를 주고받으며 의견을 맞춘다는 뜻입니다. "Let\'s compare notes."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Speaking ___ travel, are you going anywhere?"',
          options: ['of', 'about', 'on', 'to'],
          answer: 0,
          why: '화제를 이을 때는 Speaking of + 명사입니다.',
        },
        {
          q: '빈칸에 알맞은 형태: "I\'m thinking about ___ Japan."',
          options: ['visiting', 'visit', 'to visit', 'visited'],
          answer: 0,
          why: 'think about 뒤에는 동명사가 옵니다.',
        },
        {
          q: '"주로 먹고 걷기야" 에 맞는 말은?',
          options: ['Mostly eat and walk.', 'Most eat and walk.', 'Almost eat and walk.', 'Mainly to eat and walk.'],
          answer: 0,
          why: 'Mostly 는 "대부분"이라는 부사로 문장 앞에 옵니다.',
        },
      ],
      real: {
        qEn: 'Talk about your next trip for a minute, then ask the interviewer about their travel plans.',
        qKo: '다음 여행에 대해 1분 정도 말하고, 이어서 면접관에게 여행 계획을 물어보세요.',
      },
    },
    {
      title: '운동 이야기에서 상대 취미로 넘기기',
      scene: '동료 미나와 수영 이야기',
      art: 'street',
      roles: { a: '나', b: 'Mina(동료)' },
      dialog: [
        { who: 'A', en: "I started swimming twice a week — it's easier on my knees than running.", ko: '일주일에 두 번 수영을 시작했어. 달리기보다 무릎에 부담이 덜해.' },
        { who: 'B', en: 'How long have you been doing it?', ko: '얼마나 했어?' },
        { who: 'A', en: "About three months. I still can't swim freestyle properly, though. Speaking of exercise, do you still go to that climbing gym?", ko: '석 달쯤. 그래도 자유형은 아직 제대로 못 해. 운동 얘기 나온 김에, 너 아직 그 클라이밍 짐 다녀?' },
        { who: 'B', en: 'I do, every Wednesday.', ko: '응, 수요일마다.' },
        { who: 'A', en: "Then maybe I'll join you one week.", ko: '그럼 언젠가 나도 같이 가 볼게.' },
        { who: 'B', en: 'Come along — the first visit is free.', ko: '와. 첫 방문은 무료야.' },
      ],
      notes: [
        {
          tag: '비교',
          title: 'easier on my knees than running',
          body: '신체 부위에 미치는 영향은 on 을 씁니다. "It\'s easier on my knees than running."',
        },
        {
          tag: '패턴',
          title: 'How long have you been ~ing?',
          body: '지금까지 이어 온 기간을 묻습니다. 답은 "For three months" / "About three months."',
        },
        {
          tag: '부사',
          title: 'properly',
          body: '제대로. "I can\'t swim freestyle properly." yet / still 과 함께 자주 씁니다.',
        },
        {
          tag: '표현',
          title: 'Come along',
          body: '같이 오라는 권유입니다. "Come along — the first visit is free."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 형태: "How long have you been ___?"',
          options: ['swimming', 'swim', 'to swim', 'swam'],
          answer: 0,
          why: '현재완료 진행은 have been + -ing 입니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "It\'s easier ___ my knees than running."',
          options: ['on', 'to', 'for', 'at'],
          answer: 0,
          why: '신체 부위에 대한 부담은 easier on ~ 으로 말합니다.',
        },
        {
          q: '문장 끝 though 의 뜻으로 알맞은 것은?',
          options: ['그렇긴 한데', '그래서', '왜냐하면', '게다가'],
          answer: 0,
          why: '문장 끝 though 는 앞 내용을 인정하며 뒤집는 "그렇긴 한데"입니다.',
        },
      ],
      real: {
        qEn: 'Describe an exercise you started recently, then ask the interviewer about the exercise they do.',
        qKo: '최근에 시작한 운동을 말하고, 이어서 면접관이 하는 운동을 물어보세요.',
      },
    },
  ],
};
