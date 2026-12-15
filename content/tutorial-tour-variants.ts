/**
 * 튜토리얼 관광여행 — 레슨마다 다른 대화 세트 2개씩.
 * 개념(대화 + 중요 표현) · 연습(객관식 3문항) · 실전(응용 질문)이 한 묶음으로 바뀐다.
 */

import type { TutorialVariant } from '../src/data/tutorial';

export const TOUR_VARIANTS: Record<string, TutorialVariant[]> = {
  'tour-airport': [
    {
      title: '게이트가 바뀌었을 때 환승까지 챙기기',
      scene: '출국장 안내 데스크 — 탑승구가 12번에서 24번으로 바뀌었다',
      art: 'airport',
      roles: { a: '여행객(나)', b: '게이트 직원' },
      dialog: [
        { who: 'A', en: 'Excuse me, the board says gate 24, but my boarding pass says gate 12.', ko: '실례합니다, 안내판에는 24번 게이트라고 나오는데 탑승권에는 12번이라고 되어 있어요.' },
        { who: 'B', en: "Let me check… Yes, the gate changed twenty minutes ago. You'll need to go to gate 24.", ko: '확인해 볼게요… 네, 20분 전에 게이트가 바뀌었어요. 24번 게이트로 가셔야 해요.' },
        { who: 'A', en: 'How long does it take to get there?', ko: '거기까지 얼마나 걸리나요?' },
        { who: 'B', en: 'About ten minutes on the airport train, so please hurry — boarding closes at six forty.', ko: '공항 열차로 10분쯤 걸리니 서두르세요. 탑승 수속은 6시 40분에 마감돼요.' },
        { who: 'A', en: 'I have a tight connection in Manila. If I miss it, can I be rebooked on the next flight?', ko: '마닐라에서 환승이 빠듯해요. 놓치면 다음 항공편으로 다시 예약할 수 있나요?' },
        { who: 'B', en: "Yes, come to this desk and we'll put you on the first available flight at no extra charge.", ko: '네, 이 데스크로 오시면 추가 요금 없이 가장 빠른 항공편으로 바꿔 드려요.' },
      ],
      notes: [
        {
          tag: '패턴',
          title: "You'll need to + 동사원형",
          body: '안내하면서 상대가 해야 할 일을 알려 줄 때 씁니다. must 보다 부드럽고, 직원이 손님에게 쓰기에 자연스럽습니다. "You\'ll need to go to gate 24."',
        },
        {
          tag: '표현',
          title: 'a tight connection',
          body: '환승 시간이 빠듯하다는 뜻입니다. "I have a tight connection in Manila." 반대는 a long layover.',
        },
        {
          tag: '조건',
          title: 'If I miss it, can I ~?',
          body: '조건의 if 절은 미래 일도 현재형으로 씁니다. "If I miss it, can I be rebooked?" will miss 로 쓰면 어색합니다.',
        },
        {
          tag: '표현',
          title: 'at no extra charge',
          body: '추가 요금 없이. "We can move you at no extra charge." free of charge 도 같은 뜻입니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "You\'ll need to ___ to gate 24."',
          options: ['go', 'going', 'to go', 'went'],
          answer: 0,
          why: 'need to 뒤에는 동사원형이 옵니다. You\'ll need to go 가 맞습니다.',
        },
        {
          q: '"환승 시간이 빠듯해요" 에 맞는 말은?',
          options: ['I have a tight connection.', 'I have a narrow connection.', 'My connection is short time.', 'I connect hardly.'],
          answer: 0,
          why: '환승이 빠듯할 때는 a tight connection 이라고 합니다.',
        },
        {
          q: '조건의 if 절에 알맞은 형태: "If I ___ my flight, can I be rebooked?"',
          options: ['miss', 'missed', 'will miss', 'am missing'],
          answer: 0,
          why: 'if 절에서 미래 일은 현재형으로 씁니다.',
        },
      ],
      real: {
        qEn: 'The gate for your flight changed and the new gate is far away. Ask the staff what you should do and whether you can still make your connection.',
        qKo: '탑승구가 바뀌었고 새 게이트는 멀리 있습니다. 직원에게 어떻게 해야 하는지, 환승을 할 수 있을지 물어보세요.',
      },
    },
    {
      title: '기내 반입 액체 규정 확인하고 맡기기',
      scene: '보안 검색대 — 자외선 차단제 200ml가 가방에서 나왔다',
      art: 'airport',
      roles: { a: '여행객(나)', b: '보안 요원' },
      dialog: [
        { who: 'A', en: 'Excuse me, is this bottle of sunscreen okay in my carry-on?', ko: '실례합니다, 이 자외선 차단제 병을 기내 가방에 넣어도 되나요?' },
        { who: 'B', en: 'It has to be under a hundred milliliters, and it needs to fit in one clear bag.', ko: '100밀리리터 미만이어야 하고, 투명한 비닐봉투 하나에 들어가야 해요.' },
        { who: 'A', en: 'This one is two hundred. Can I put it in my checked bag instead?', ko: '이건 200이에요. 대신 위탁 수하물에 넣을 수 있나요?' },
        { who: 'B', en: 'You can, but your bag has already gone through. We can hold it here until you come back.', ko: '그럴 수는 있지만 가방은 이미 넘어갔어요. 돌아오실 때까지 여기 보관해 드릴 수는 있어요.' },
        { who: 'A', en: "That's kind of you. Where do I pick it up on the way back?", ko: '친절하시네요. 돌아오는 길에 어디서 찾으면 되나요?' },
        { who: 'B', en: 'Right here at the lost and found counter, open until eleven at night.', ko: '바로 여기 분실물 보관소에서요, 밤 11시까지 열어요.' },
      ],
      notes: [
        {
          tag: '규정',
          title: 'has to be under ~',
          body: '정해진 규정을 말할 때는 have to / has to. "It has to be under a hundred milliliters." must 보다 일상적입니다.',
        },
        {
          tag: '연결',
          title: 'instead (대신에)',
          body: '앞의 방법이 안 될 때 다른 방법을 붙입니다. "Can I put it in my checked bag instead?"',
        },
        {
          tag: '패턴',
          title: 'Where do I pick it up?',
          body: '찾을 장소를 물을 때는 pick up. "Where do I pick it up?" / "You can pick it up at the counter."',
        },
        {
          tag: '표현',
          title: "That's kind of you",
          body: '상대의 호의에 감사할 때 쓰는 짧은 표현입니다. That\'s very kind of you 가 조금 더 정중합니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It ___ be under a hundred milliliters."',
          options: ['has to', 'have to', 'haves to', 'is have to'],
          answer: 0,
          why: '주어 It 이 단수라 has to 입니다.',
        },
        {
          q: '"대신 위탁 수하물에 넣을 수 있나요?" 에 맞는 말은?',
          options: ['Can I put it in my checked bag instead?', 'Can I put it in my checked bag instead of?', 'Can I instead put in my checked bag it?', 'Can I put instead it my checked bag?'],
          answer: 0,
          why: 'instead 는 문장 끝에 두어 "대신"을 나타냅니다.',
        },
        {
          q: '"어디서 찾으면 되나요?" 에 맞는 말은?',
          options: ['Where do I pick it up?', 'Where do I pick up it?', 'Where I pick it up?', 'Where do I pick up?'],
          answer: 0,
          why: '대명사 it 은 pick up 사이에 넣습니다. pick up it 은 틀립니다.',
        },
      ],
      real: {
        qEn: 'Security says your bottle is too large to carry on. Ask what your options are and where you can get it back later.',
        qKo: '보안 요원이 병이 커서 기내에 들고 갈 수 없다고 합니다. 어떤 선택지가 있는지, 나중에 어디서 찾을 수 있는지 물어보세요.',
      },
    },
  ],

  'tour-hotel': [
    {
      title: '조식 시간과 늦은 체크아웃 부탁하기',
      scene: '호텔 프런트 — 조식 시간과 늦은 체크아웃을 묻는다',
      art: 'hotel',
      roles: { a: '여행객(나)', b: '호텔 직원' },
      dialog: [
        { who: 'A', en: "Hi, I'm in room 812. What time is breakfast served?", ko: '안녕하세요, 812호인데요. 조식은 몇 시에 하나요?' },
        { who: 'B', en: 'From seven to ten on the second floor. Would you like a table by the window?', ko: '7시부터 10시까지 2층에서요. 창가 자리로 드릴까요?' },
        { who: 'A', en: 'Yes, please. And could I keep the room until two? My flight is in the evening.', ko: '네, 부탁해요. 그리고 두 시까지 방을 쓸 수 있을까요? 비행기가 저녁이에요.' },
        { who: 'B', en: "Late check-out is until one, and after that there's a small charge.", ko: '늦은 체크아웃은 1시까지이고, 그 뒤에는 약간의 요금이 있어요.' },
        { who: 'A', en: 'One is fine. Could I leave my bags with you after that?', ko: '1시면 괜찮아요. 그 뒤에 짐을 맡길 수 있나요?' },
        { who: 'B', en: 'Of course — the bell desk will give you a ticket for them.', ko: '물론이죠. 벨 데스크에서 짐표를 드릴 거예요.' },
      ],
      notes: [
        {
          tag: '패턴',
          title: 'What time is ~ served?',
          body: '서비스 시간을 물을 때 쓰는 수동태입니다. "What time is breakfast served?" / "What time is dinner served?"',
        },
        {
          tag: '전치사',
          title: 'until one / from seven to ten',
          body: '끝나는 시각까지는 until, 시작과 끝은 from A to B. "until two" 처럼 시각을 그대로 붙입니다.',
        },
        {
          tag: '표현',
          title: "there's a small charge",
          body: '요금이 조금 붙는다는 완곡한 말입니다. "There\'s a small charge after one." 곧바로 얼마인지 물어도 좋습니다.',
        },
        {
          tag: '패턴',
          title: 'leave my bags with you',
          body: '맡긴다는 뜻은 leave A with B. "Could I leave my bags with you until six?"',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "What time ___ breakfast served?"',
          options: ['is', 'are', 'does', 'do'],
          answer: 0,
          why: 'breakfast 는 셀 수 없는 명사라 단수 취급, 수동태 is served 입니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "Late check-out is ___ one."',
          options: ['until', 'by to', 'for', 'at to'],
          answer: 0,
          why: '"~까지"는 until 입니다.',
        },
        {
          q: '"짐을 맡길 수 있나요?" 에 맞는 말은?',
          options: ['Could I leave my bags with you?', 'Could I leave you my bags to?', 'Could I keep my bags to you?', 'Could I lend my bags you?'],
          answer: 0,
          why: 'leave A with B = A를 B에게 맡기다.',
        },
      ],
      real: {
        qEn: 'Your flight leaves late at night. Ask the front desk if you can stay in the room longer and keep your luggage after check-out.',
        qKo: '비행기가 밤늦게 출발합니다. 프런트에 방을 더 쓸 수 있는지, 체크아웃 뒤에 짐을 맡길 수 있는지 물어보세요.',
      },
    },
    {
      title: '방에 문제가 생겼을 때 방 바꾸기',
      scene: '호텔 프런트 — 512호 에어컨이 고장 나 방이 덥다',
      art: 'hotel',
      roles: { a: '여행객(나)', b: '프런트 직원' },
      dialog: [
        { who: 'A', en: "Hi, this is room 512. The air conditioner isn't working and the room is really warm.", ko: '안녕하세요, 512호인데요. 에어컨이 안 돼서 방이 너무 더워요.' },
        { who: 'B', en: "I'm sorry about that. Did you try the switch by the door?", ko: '죄송합니다. 문 옆 스위치를 눌러 보셨나요?' },
        { who: 'A', en: 'I did, and nothing happened. Would it be possible to change rooms?', ko: '해 봤는데 아무 반응이 없어요. 방을 바꿀 수 있을까요?' },
        { who: 'B', en: 'We have a room on the third floor. Would you like me to send someone to help with your bags?', ko: '3층에 방이 있어요. 짐을 옮겨 드릴 사람을 보내 드릴까요?' },
        { who: 'A', en: "That would help a lot. I'd appreciate it if you could check that the air conditioner works first.", ko: '그래 주시면 큰 도움이 돼요. 먼저 에어컨이 되는지 확인해 주시면 감사하겠습니다.' },
        { who: 'B', en: "I'll check it myself and call you in ten minutes.", ko: '제가 직접 확인하고 10분 뒤에 전화드릴게요.' },
      ],
      notes: [
        {
          tag: '시제',
          title: "isn't working (현재진행)",
          body: '기계가 지금 작동하지 않는 상태는 be + -ing. "The air conditioner isn\'t working." doesn\'t work 는 늘 그렇다는 뉘앙스입니다.',
        },
        {
          tag: '요청',
          title: "I'd appreciate it if you could ~",
          body: '한 번 더 확인해 달라는 가장 공손한 요청입니다. "I\'d appreciate it if you could check the room."',
        },
        {
          tag: '패턴',
          title: 'Would you like me to ~?',
          body: '내가 뭔가 해 줄지 물을 때 씁니다. "Would you like me to send someone?" Do you want me to 보다 정중합니다.',
        },
        {
          tag: '표현',
          title: 'That would help a lot',
          body: '제안을 받아들이며 고마움을 표현합니다. That would be great / That would help a lot 모두 좋습니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 형태: "The air conditioner ___ working."',
          options: ["isn't", "doesn't", "aren't", "not"],
          answer: 0,
          why: '지금 작동하지 않는 상태는 be동사 + -ing 이므로 isn\'t working 입니다.',
        },
        {
          q: '가장 공손한 요청은?',
          options: ["I'd appreciate it if you could check the room.", 'You check the room now.', 'Check the room again.', 'I want you check room.'],
          answer: 0,
          why: "I'd appreciate it if you could + 동사원형 이 가장 공손합니다.",
        },
        {
          q: '빈칸에 알맞은 말: "Would you like ___ to send someone?"',
          options: ['me', 'I', 'my', 'mine'],
          answer: 0,
          why: '동사 send 의 목적어 자리라 목적격 me 가 옵니다.',
        },
      ],
      real: {
        qEn: 'The hot water in your room is not working. Call the front desk, explain the problem, and ask for a solution.',
        qKo: '방에 온수가 나오지 않습니다. 프런트에 전화해 문제를 설명하고 해결을 요청하세요.',
      },
    },
  ],

  'tour-restaurant': [
    {
      title: '예약 없이 와서 자리 기다리기',
      scene: '레스토랑 입구 — 예약 없이 셋이 왔다',
      art: 'restaurant',
      roles: { a: '손님(나)', b: '서버' },
      dialog: [
        { who: 'A', en: "Hi, do you have a table for three? We don't have a reservation.", ko: '안녕하세요, 세 명 자리 있나요? 예약은 안 했어요.' },
        { who: 'B', en: "We're fully booked until eight. There's a wait of about twenty minutes.", ko: '8시까지 예약이 다 찼어요. 20분 정도 기다리셔야 해요.' },
        { who: 'A', en: 'That is fine. Could we wait at the bar and order a drink?', ko: '괜찮아요. 바에서 기다리면서 음료를 주문해도 될까요?' },
        { who: 'B', en: "Of course. I'll take your name and call you when the table is ready.", ko: '물론이죠. 성함을 적어 두고 자리가 준비되면 불러 드릴게요.' },
        { who: 'A', en: "It's Park. If a table by the window opens up, we'd prefer that.", ko: '박이라고 해요. 창가 자리가 나면 그쪽이 좋아요.' },
        { who: 'B', en: "I'll note that down. Would you like still or sparkling water while you wait?", ko: '적어 둘게요. 기다리시는 동안 물은 일반 물로 드릴까요, 탄산수로 드릴까요?' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'a table for three',
          body: '인원을 붙여 자리를 물을 때는 for + 숫자. "A table for two, please." 예약 여부는 have a reservation 으로 묻습니다.',
        },
        {
          tag: '패턴',
          title: "There's a wait of ~",
          body: '기다려야 하는 시간을 말합니다. "There\'s a wait of about twenty minutes." 기다리는 사람이 많다면 There\'s a long wait.',
        },
        {
          tag: '조건',
          title: 'If a table opens up, ~',
          body: '자리가 난다는 뜻은 open up. "If a table by the window opens up, we\'d prefer that." 가정이므로 would 를 씁니다.',
        },
        {
          tag: '표현',
          title: "I'll note that down",
          body: '적어 두겠다는 말입니다. 요청을 받았을 때 짧게 답하면 신뢰가 생깁니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Do you have a table ___ three?"',
          options: ['for', 'of', 'to', 'with'],
          answer: 0,
          why: '인원은 for + 숫자로 말합니다.',
        },
        {
          q: '"20분 정도 기다려야 해요" 에 맞는 말은?',
          options: ["There's a wait of about twenty minutes.", "There's waiting about twenty minutes.", 'It waits twenty minutes.', 'We wait you twenty minutes.'],
          answer: 0,
          why: '대기 시간은 There\'s a wait of ~ 로 표현합니다.',
        },
        {
          q: '빈칸에 알맞은 말: "If a table ___ up, we\'d prefer that."',
          options: ['opens', 'will open', 'opened', 'opening'],
          answer: 0,
          why: 'if 절의 미래 일은 현재형으로 씁니다.',
        },
      ],
      real: {
        qEn: 'You arrive at a busy restaurant without a reservation. Ask for a table and what you can do while you wait.',
        qKo: '예약 없이 붐비는 식당에 왔습니다. 자리를 물어보고 기다리는 동안 무엇을 할 수 있는지 물어보세요.',
      },
    },
    {
      title: '음식이 잘못 나왔을 때 정중히 바꾸기',
      scene: '레스토랑 테이블 — 주문한 것과 다른 파스타가 나왔다',
      art: 'restaurant',
      roles: { a: '손님(나)', b: '서버' },
      dialog: [
        { who: 'A', en: 'Excuse me, I think this is the wrong dish — I ordered the seafood pasta.', ko: '실례합니다, 음식이 잘못 나온 것 같아요. 해산물 파스타를 주문했어요.' },
        { who: 'B', en: "I'm so sorry. This is the chicken one. Let me take it back and fix it right away.", ko: '정말 죄송합니다. 이건 치킨 파스타예요. 가져가서 바로 바꿔 드릴게요.' },
        { who: 'A', en: "Thank you. Could you ask the kitchen not to add cheese? I'm not a big fan.", ko: '감사합니다. 주방에 치즈는 빼 달라고 해 주시겠어요? 별로 안 좋아해서요.' },
        { who: 'B', en: "Noted. It'll be about ten minutes. Can I bring you anything while you wait?", ko: '알겠습니다. 10분쯤 걸릴 거예요. 기다리시는 동안 뭐 좀 가져다드릴까요?' },
        { who: 'A', en: 'Just some more bread, please. And could we get the bill at the same time?', ko: '빵만 조금 더 주세요. 그리고 계산서도 같이 받을 수 있을까요?' },
        { who: 'B', en: "Sure — and I've taken the pasta off the bill.", ko: '네, 그리고 파스타는 계산서에서 뺐어요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'I think this is the wrong dish',
          body: '항의를 부드럽게 시작하는 문장입니다. I think 를 붙이면 단정하지 않아 서버도 편하게 응답합니다.',
        },
        {
          tag: '표현',
          title: "I'm not a big fan of ~",
          body: '싫다는 말을 부드럽게 만드는 공식입니다. 뒤에 요청을 붙이면 자연스러운 주문이 됩니다.',
        },
        {
          tag: '패턴',
          title: 'take it back / off the bill',
          body: '음식을 되돌려 보내는 것은 take it back, 계산서에서 빼는 것은 take ~ off the bill 입니다.',
        },
        {
          tag: '요청',
          title: 'Could you ask the kitchen not to ~?',
          body: '주방에 전달을 부탁할 때 씁니다. ask + 사람 + not to + 동사원형 형태를 기억하세요.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I\'m not a big ___ of cheese."',
          options: ['fan', 'like', 'favor', 'love'],
          answer: 0,
          why: 'not a big fan of ~ = ~을 그렇게 좋아하지 않는다.',
        },
        {
          q: '"계산서에서 빼 주세요" 에 맞는 말은?',
          options: ['Please take it off the bill.', 'Please take it out the bill.', 'Please remove it of the bill.', 'Please cut it the bill.'],
          answer: 0,
          why: 'take A off the bill = 계산서에서 A를 빼다.',
        },
        {
          q: '빈칸에 알맞은 형태: "Could you ask the kitchen ___ add cheese?"',
          options: ['not to', "don't", 'to not', 'not'],
          answer: 0,
          why: 'ask + 목적어 + not to + 동사원형 순서입니다.',
        },
      ],
      real: {
        qEn: 'Your steak came out well done, but you asked for medium. Explain the problem politely and ask for another one.',
        qKo: '스테이크를 미디엄으로 부탁했는데 웰던으로 나왔습니다. 정중히 설명하고 다시 요청하세요.',
      },
    },
  ],

  'tour-cafe': [
    {
      title: '자리와 와이파이, 텀블러 할인 묻기',
      scene: '카페 안 — 긴 테이블에 앉아 노트북을 쓰려 한다',
      art: 'cafe',
      roles: { a: '손님(나)', b: '바리스타' },
      dialog: [
        { who: 'A', en: 'Hi, is it okay to sit at the long table by the window?', ko: '안녕하세요, 창가 긴 테이블에 앉아도 될까요?' },
        { who: 'B', en: "Sure, but it's a shared table — other people may join you.", ko: '네, 다만 함께 쓰는 테이블이라 다른 분이 앉을 수도 있어요.' },
        { who: 'A', en: "That's fine. What's the wifi password?", ko: '괜찮아요. 와이파이 비밀번호가 뭐예요?' },
        { who: 'B', en: "It's on the receipt — all lowercase. Do you want a refill on the filter coffee?", ko: '영수증에 있어요, 전부 소문자예요. 필터 커피 리필 드릴까요?' },
        { who: 'A', en: 'Yes, please. And do you give a discount if I bring my own cup?', ko: '네, 부탁해요. 그리고 텀블러 가져오면 할인해 주나요?' },
        { who: 'B', en: 'We take fifty cents off any drink for a reusable cup.', ko: '재사용 컵을 가져오시면 모든 음료에서 50센트 빼 드려요.' },
      ],
      notes: [
        {
          tag: '패턴',
          title: 'Is it okay to ~?',
          body: '가벼운 허락을 구하는 공식입니다. 앉아도 되는지, 콘센트를 써도 되는지 물을 때 그대로 씁니다.',
        },
        {
          tag: '표현',
          title: "It's on the receipt",
          body: '비밀번호·가격·주문 내용이 영수증에 있다고 알려 줄 때 씁니다. all lowercase 는 전부 소문자라는 뜻입니다.',
        },
        {
          tag: '명사',
          title: 'a refill',
          body: '같은 음료를 다시 채워 주는 것. "Do you want a refill?" 셀 수 있으므로 a 를 붙입니다.',
        },
        {
          tag: '표현',
          title: 'take ~ off',
          body: '가격에서 빼 준다는 뜻입니다. "We take fifty cents off." 할인 폭을 말할 때 자주 씁니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Is it okay ___ at this table?"',
          options: ['to sit', 'sit', 'sitting', 'for sit'],
          answer: 0,
          why: 'Is it okay to + 동사원형 형태입니다.',
        },
        {
          q: '"영수증에 있어요" 에 맞는 말은?',
          options: ["It's on the receipt.", "It's in the receipt on.", 'The receipt has on it.', 'It is at receipt.'],
          answer: 0,
          why: '영수증 위에 적혀 있다는 뜻으로 on the receipt 를 씁니다.',
        },
        {
          q: '빈칸에 알맞은 말: "We take fifty cents ___ any drink."',
          options: ['off', 'out', 'down', 'from'],
          answer: 0,
          why: '가격을 빼 줄 때는 take ~ off 입니다.',
        },
      ],
      real: {
        qEn: 'You want to study at a café for two hours. Ask about seating, wifi and whether you can charge your laptop.',
        qKo: '카페에서 두 시간 공부하려 합니다. 자리, 와이파이, 노트북 충전이 되는지 물어보세요.',
      },
    },
    {
      title: '주문이 잘못 나와 포장으로 다시 받기',
      scene: '카페 카운터 — 디카페인을 부탁했는데 일반 라떼가 나왔다',
      art: 'cafe',
      roles: { a: '손님(나)', b: '바리스타' },
      dialog: [
        { who: 'A', en: 'Hi, I think this is a regular latte — I asked for decaf.', ko: '안녕하세요, 이게 일반 라떼인 것 같아요. 디카페인으로 부탁했거든요.' },
        { who: 'B', en: "Let me check the cup… you're right, I'm sorry. I'll make a decaf one now.", ko: '컵을 확인해 볼게요… 맞네요, 죄송합니다. 지금 디카페인으로 만들어 드릴게요.' },
        { who: 'A', en: "Thanks. Could I also get it to go? I'm running late.", ko: '고마워요. 포장으로 받을 수 있을까요? 시간이 촉박해서요.' },
        { who: 'B', en: 'Of course. Would you like a lid and a sleeve for the hot cup?', ko: '물론이죠. 뜨거우니까 뚜껑과 컵 홀더 챙겨 드릴까요?' },
        { who: 'A', en: 'Yes, please. How long will the new one take?', ko: '네, 부탁해요. 새로 만드는 데 얼마나 걸려요?' },
        { who: 'B', en: "Three or four minutes. I'll call your name when it's ready.", ko: '3~4분이요. 준비되면 이름을 부를게요.' },
      ],
      notes: [
        {
          tag: '시제',
          title: 'I asked for ~',
          body: '주문했던 내용을 다시 짚을 때 과거형을 씁니다. "I asked for decaf." 요청과 실제가 다를 때 첫 문장으로 좋습니다.',
        },
        {
          tag: '표현',
          title: 'to go / for here',
          body: '포장은 to go, 매장 식사는 for here. "Could I get it to go?" 한마디로 끝납니다.',
        },
        {
          tag: '표현',
          title: "I'm running late",
          body: '시간이 촉박하다는 뜻입니다. 다급함을 전하면서도 실례가 되지 않습니다.',
        },
        {
          tag: '패턴',
          title: 'How long will it take?',
          body: '걸리는 시간을 묻는 기본형입니다. "How long will the new one take?" 주어에 맞춰 will 을 씁니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 형태: "I ___ for decaf."',
          options: ['asked', 'ask', 'asking', 'have ask'],
          answer: 0,
          why: '이미 한 주문을 짚을 때는 과거형 asked 를 씁니다.',
        },
        {
          q: '"포장으로 주시겠어요?" 에 맞는 말은?',
          options: ['Could I get it to go?', 'Could I get it to take?', 'Could I get it go?', 'Could I get it for go?'],
          answer: 0,
          why: '포장은 to go 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "How long will it ___?"',
          options: ['take', 'takes', 'taking', 'took'],
          answer: 0,
          why: 'will 뒤에는 동사원형이 옵니다.',
        },
      ],
      real: {
        qEn: 'Your iced coffee has no ice and you asked for light ice. Ask the barista to fix it and to make it to go.',
        qKo: '얼음을 적게 부탁했는데 아이스 커피에 얼음이 없습니다. 바리스타에게 다시 만들어 달라고 하고 포장으로 부탁하세요.',
      },
    },
  ],

  'tour-transit': [
    {
      title: '교통카드 충전하고 막차 시간 확인하기',
      scene: '지하철역 — 카드 잔액이 없어 개찰구가 열리지 않는다',
      art: 'transit',
      roles: { a: '여행객(나)', b: '역무원' },
      dialog: [
        { who: 'A', en: "Excuse me, my card won't work at the gate. I think I'm out of money.", ko: '실례합니다, 카드가 개찰구에서 안 돼요. 잔액이 없는 것 같아요.' },
        { who: 'B', en: 'You can top it up at this machine — cash or card both work.', ko: '이 기계에서 충전할 수 있어요. 현금과 카드 모두 돼요.' },
        { who: 'A', en: 'How much should I put on it for three days in the city?', ko: '시내에서 사흘 쓰려면 얼마나 넣어야 해요?' },
        { who: 'B', en: 'Twenty dollars is plenty. The last train is at twelve thirty, by the way.', ko: '20달러면 충분해요. 참, 막차는 12시 30분이에요.' },
        { who: 'A', en: 'Good to know. Does this card work on the bus to the airport too?', ko: '알아 두면 좋겠네요. 이 카드로 공항 가는 버스도 탈 수 있나요?' },
        { who: 'B', en: 'It does, but the airport bus costs extra.', ko: '돼요, 다만 공항 버스는 요금이 더 들어요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'out of money / top it up',
          body: '잔액이 없다는 out of money, 충전은 top up. "I\'m out of money." / "You can top it up here."',
        },
        {
          tag: '패턴',
          title: 'How much should I put on it?',
          body: '충전 금액을 물을 때 씁니다. put ~ on a card 는 카드에 금액을 넣는다는 뜻입니다.',
        },
        {
          tag: '표현',
          title: 'by the way',
          body: '본론에서 벗어난 유용한 정보를 덧붙일 때 씁니다. "The last train is at twelve thirty, by the way."',
        },
        {
          tag: '표현',
          title: 'costs extra',
          body: '요금이 더 든다는 뜻입니다. 반대는 included. "The airport bus costs extra."',
        },
      ],
      quiz: [
        {
          q: '"잔액이 없어요" 에 맞는 말은?',
          options: ["I'm out of money.", "I'm out of the money.", 'I have no the money.', 'My money is out.'],
          answer: 0,
          why: 'out of money = 돈이 떨어졌다.',
        },
        {
          q: '빈칸에 알맞은 말: "You can top ___ at this machine."',
          options: ['it up', 'up it', 'it on', 'it off'],
          answer: 0,
          why: '대명사는 top 과 up 사이에 넣습니다.',
        },
        {
          q: '빈칸에 알맞은 말: "The airport bus costs ___."',
          options: ['extra', 'extras', 'more extra', 'an extra'],
          answer: 0,
          why: 'costs extra = 요금이 더 든다. extra 는 부사로 쓰입니다.',
        },
      ],
      real: {
        qEn: 'Your transit card stopped working in the middle of a trip. Ask station staff what to do and how to get to your hotel tonight.',
        qKo: '여행 중 교통카드가 작동하지 않습니다. 역무원에게 어떻게 해야 하는지, 오늘 밤 호텔까지 어떻게 가는지 물어보세요.',
      },
    },
    {
      title: '걸어갈지 지하철 탈지 길 묻기',
      scene: '지하철역 안내 데스크 — 대성당까지 가는 길을 묻는다',
      art: 'transit',
      roles: { a: '여행객(나)', b: '역무원' },
      dialog: [
        { who: 'A', en: 'Sorry, is the cathedral within walking distance from here?', ko: '죄송한데, 대성당이 여기서 걸어갈 거리인가요?' },
        { who: 'B', en: "It's about fifteen minutes on foot, or two stops on the green line.", ko: '걸어서 15분쯤이고, 초록색 노선으로 두 정거장이에요.' },
        { who: 'A', en: 'Which is easier with a suitcase?', ko: '캐리어를 끌고 가기엔 어느 쪽이 나아요?' },
        { who: 'B', en: 'The subway — there are elevators at both stations.', ko: '지하철이요. 두 역 모두 엘리베이터가 있어요.' },
        { who: 'A', en: 'Great. Do I need to change lines anywhere?', ko: '좋아요. 중간에 갈아타야 하나요?' },
        { who: 'B', en: "No, it's a straight ride. Get off at Cathedral Square.", ko: '아니요, 그대로 가면 돼요. 대성당 광장에서 내리세요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'within walking distance',
          body: '걸어갈 수 있는 거리라는 뜻입니다. "Is it within walking distance?" 시간으로는 on foot 을 붙여 fifteen minutes on foot.',
        },
        {
          tag: '패턴',
          title: 'two stops on the green line',
          body: '몇 정거장인지는 stops, 노선은 on the + 색/번호 line 으로 말합니다.',
        },
        {
          tag: '패턴',
          title: 'Do I need to change lines?',
          body: '갈아탄다는 change lines (또는 transfer). "Do I need to change anywhere?"',
        },
        {
          tag: '표현',
          title: 'Get off at ~',
          body: '내리는 곳은 get off at + 역 이름. 타는 곳은 get on at 입니다.',
        },
      ],
      quiz: [
        {
          q: '"걸어갈 수 있는 거리인가요?" 에 맞는 말은?',
          options: ['Is it within walking distance?', 'Is it in walking distance?', 'Is it walking distance within?', 'Is it by walking distance?'],
          answer: 0,
          why: '범위 안을 뜻하는 within 을 씁니다.',
        },
        {
          q: '빈칸에 알맞은 말: "It\'s two stops ___ the green line."',
          options: ['on', 'at', 'in', 'by'],
          answer: 0,
          why: '노선 위라는 뜻으로 on the green line 을 씁니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "Get ___ at Cathedral Square."',
          options: ['off', 'out', 'down', 'away'],
          answer: 0,
          why: '지하철·버스에서 내릴 때는 get off 입니다.',
        },
      ],
      real: {
        qEn: 'Ask station staff for the fastest way to the airport and whether your ticket covers the airport bus.',
        qKo: '역무원에게 공항까지 가장 빠른 길과, 표에 공항 버스가 포함되는지 물어보세요.',
      },
    },
  ],

  'tour-shopping': [
    {
      title: '택스 리펀 절차 확인하기',
      scene: '상점 계산대 — 관광객 세금 환급을 물어본다',
      art: 'shopping',
      roles: { a: '손님(나)', b: '점원' },
      dialog: [
        { who: 'A', en: 'Hi, do you do tax refunds for tourists?', ko: '안녕하세요, 관광객 세금 환급 되나요?' },
        { who: 'B', en: 'Yes, if you spend over fifty dollars in one store. Can I see your passport?', ko: '네, 한 가게에서 50달러 이상 쓰시면 돼요. 여권 좀 보여 주시겠어요?' },
        { who: 'A', en: 'Here it is. How much do I get back?', ko: '여기요. 얼마나 돌려받나요?' },
        { who: 'B', en: "About eight percent. You'll get the refund at the airport, not here.", ko: '8퍼센트 정도요. 환급은 여기가 아니라 공항에서 받으세요.' },
        { who: 'A', en: 'Do I need to keep the items in my luggage?', ko: '물건을 짐에 그대로 두어야 하나요?' },
        { who: 'B', en: 'Keep them in your carry-on until customs checks the form.', ko: '세관에서 서류를 확인할 때까지 기내 가방에 두세요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'do tax refunds',
          body: '가게가 환급을 처리해 주는지 물을 때 do tax refunds / offer tax refunds 를 씁니다.',
        },
        {
          tag: '전치사',
          title: 'spend over fifty dollars',
          body: '기준을 넘는다는 over. "over fifty dollars" / "over two hours". 이상은 and above 로 덧붙입니다.',
        },
        {
          tag: '패턴',
          title: 'How much do I get back?',
          body: '돌려받는 금액을 물을 때 get back 을 씁니다. 비율은 percent 로 말합니다.',
        },
        {
          tag: '시제',
          title: 'until customs checks the form',
          body: 'until 절의 미래 일은 현재형으로 씁니다. "until customs checks the form".',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 전치사: "if you spend ___ fifty dollars"',
          options: ['over', 'up', 'more', 'beyond of'],
          answer: 0,
          why: '기준을 넘을 때는 over 를 씁니다.',
        },
        {
          q: '"얼마나 돌려받나요?" 에 맞는 말은?',
          options: ['How much do I get back?', 'How much do I get again?', 'How many do I get back?', 'How much I get back?'],
          answer: 0,
          why: '금액은 How much, 의문문이므로 do I 순서입니다.',
        },
        {
          q: '빈칸에 알맞은 형태: "Keep them until customs ___ the form."',
          options: ['checks', 'will check', 'checked', 'checking'],
          answer: 0,
          why: 'until 절의 미래 일은 현재형으로 씁니다.',
        },
      ],
      real: {
        qEn: 'You bought a bag and want the tax refund. Ask the clerk what you need and what to do at the airport.',
        qKo: '가방을 사고 세금 환급을 받으려 합니다. 점원에게 무엇이 필요한지, 공항에서 무엇을 해야 하는지 물어보세요.',
      },
    },
    {
      title: '세일 상품 환불 규정 확인하고 교환하기',
      scene: '옷 가게 — 어제 산 재킷이 맞지 않는다',
      art: 'shopping',
      roles: { a: '손님(나)', b: '점원' },
      dialog: [
        { who: 'A', en: "I bought this jacket yesterday, but it doesn't fit. Can I get a refund?", ko: '어제 이 재킷을 샀는데 안 맞아요. 환불받을 수 있나요?' },
        { who: 'B', en: 'Was it on sale? Sale items can only be exchanged, not refunded.', ko: '세일 상품이었나요? 세일 상품은 교환만 되고 환불은 안 돼요.' },
        { who: 'A', en: 'It was thirty percent off. Could I exchange it for a bigger size, then?', ko: '30퍼센트 할인이었어요. 그러면 더 큰 사이즈로 교환할 수 있나요?' },
        { who: 'B', en: 'We have a large in the same color. Would you like to try it on?', ko: '같은 색상의 라지가 있어요. 입어 보시겠어요?' },
        { who: 'A', en: "Yes. If it still doesn't fit, can I use the money for something else?", ko: '네. 그래도 안 맞으면 다른 걸로 금액을 쓸 수 있나요?' },
        { who: 'B', en: "I can give you store credit — it's valid for six months.", ko: '상품권으로 드릴 수 있어요. 6개월 동안 쓸 수 있어요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'on sale / thirty percent off',
          body: '세일 중은 on sale, 할인 폭은 percent off. "It was thirty percent off."',
        },
        {
          tag: '패턴',
          title: 'exchange A for B',
          body: 'A를 B로 교환한다는 뜻입니다. "Could I exchange it for a bigger size?" 전치사가 for 인 점을 기억하세요.',
        },
        {
          tag: '명사',
          title: 'store credit',
          body: '현금 대신 가게에서 쓸 수 있는 금액입니다. 환불이 안 될 때 자주 제안받습니다.',
        },
        {
          tag: '형용사',
          title: 'valid for six months',
          body: '유효기간은 valid for + 기간. 표·상품권·비자 모두에 씁니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 전치사: "Could I exchange it ___ a bigger size?"',
          options: ['for', 'to', 'with', 'into'],
          answer: 0,
          why: 'exchange A for B = A를 B로 교환하다.',
        },
        {
          q: '"30퍼센트 할인이었어요" 에 맞는 말은?',
          options: ['It was thirty percent off.', 'It was thirty percent sale.', 'It was off thirty percent.', 'It had thirty percent discount off.'],
          answer: 0,
          why: '할인 폭은 percent off 로 말합니다.',
        },
        {
          q: '빈칸에 알맞은 말: "It\'s valid ___ six months."',
          options: ['for', 'during', 'in', 'until'],
          answer: 0,
          why: '기간에는 for 를 씁니다. until 은 특정 시점에 씁니다.',
        },
      ],
      real: {
        qEn: 'You bought shoes that hurt your feet. Ask the store what you can do — a refund, an exchange, or store credit.',
        qKo: '발이 아픈 신발을 샀습니다. 환불·교환·상품권 중 무엇이 가능한지 가게에 물어보세요.',
      },
    },
  ],

  'tour-ticket': [
    {
      title: '날씨가 나빠 투어가 취소될 때 선택지 묻기',
      scene: '투어 부스 — 바람이 세서 일몰 크루즈가 걱정된다',
      art: 'tour',
      roles: { a: '여행객(나)', b: '투어 안내원' },
      dialog: [
        { who: 'A', en: 'Hi, is the sunset cruise still going ahead with this wind?', ko: '안녕하세요, 이 바람에도 일몰 크루즈는 예정대로 하나요?' },
        { who: 'B', en: "We're watching the forecast. If it gets worse, we'll cancel by four.", ko: '예보를 보고 있어요. 더 나빠지면 4시까지 취소를 알려 드려요.' },
        { who: 'A', en: "If it's cancelled, do I get a refund or can I move to tomorrow?", ko: '취소되면 환불받나요, 아니면 내일로 옮길 수 있나요?' },
        { who: 'B', en: "You can choose. Tomorrow's cruise leaves at the same time.", ko: '고르시면 돼요. 내일 크루즈도 같은 시간에 출발해요.' },
        { who: 'A', en: "Let's move me to tomorrow, then. Do I need a new ticket?", ko: '그럼 내일로 옮겨 주세요. 새 티켓이 필요한가요?' },
        { who: 'B', en: 'No, your booking number is the same. Just show up twenty minutes early.', ko: '아니요, 예약 번호가 같아요. 20분 일찍 오시면 돼요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'going ahead',
          body: '예정대로 진행된다는 뜻입니다. "Is the tour still going ahead?" 취소되면 be cancelled, 연기되면 be postponed.',
        },
        {
          tag: '조건',
          title: 'If it gets worse, we will ~',
          body: '날씨·상황의 변화를 조건으로 말할 때 get + 형용사. if 절은 현재형, 결과 절은 will 입니다.',
        },
        {
          tag: '패턴',
          title: 'move me to tomorrow',
          body: '일정을 옮겨 달라고 할 때 move + 사람 + to + 날짜. "Could you move me to Friday?"',
        },
        {
          tag: '표현',
          title: 'show up early',
          body: '도착하다는 show up. "Just show up twenty minutes early." turn up 도 같은 뜻입니다.',
        },
      ],
      quiz: [
        {
          q: '"투어가 예정대로 진행되나요?" 에 맞는 말은?',
          options: ['Is the tour still going ahead?', 'Is the tour still going front?', 'Does the tour still ahead?', 'Is the tour go ahead still?'],
          answer: 0,
          why: '예정대로 진행은 go ahead 입니다.',
        },
        {
          q: '빈칸에 알맞은 형태: "If it ___ worse, we\'ll cancel."',
          options: ['gets', 'will get', 'got', 'getting'],
          answer: 0,
          why: 'if 절의 미래 일은 현재형 gets 입니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "Could you move me ___ tomorrow?"',
          options: ['to', 'for', 'at', 'in'],
          answer: 0,
          why: '일정을 옮길 때는 move A to + 날짜입니다.',
        },
      ],
      real: {
        qEn: 'Heavy rain is expected tomorrow and you have a tour booked. Call the tour desk and ask about cancelling or changing the date.',
        qKo: '내일 비가 많이 온다고 합니다. 투어를 예약했는데 취소나 날짜 변경이 가능한지 전화로 물어보세요.',
      },
    },
    {
      title: '예약 확인하고 집결 장소·가이드 찾기',
      scene: '투어 부스 — 내일 도보 투어 예약을 확인한다',
      art: 'tour',
      roles: { a: '여행객(나)', b: '투어 안내원' },
      dialog: [
        { who: 'A', en: 'Hi, I booked the walking tour online for two people tomorrow.', ko: '안녕하세요, 내일 두 명으로 도보 투어를 온라인 예약했어요.' },
        { who: 'B', en: "What's the booking name? I'll check.", ko: '예약 이름이 어떻게 되세요? 확인해 볼게요.' },
        { who: 'A', en: 'It is under Chun. We also asked for an English-speaking guide.', ko: '천이라고 했어요. 영어 가능한 가이드도 요청했어요.' },
        { who: 'B', en: 'I see it here. The group meets in front of the old post office at nine.', ko: '여기 있네요. 그룹은 9시에 옛 우체국 앞에서 만나요.' },
        { who: 'A', en: 'How will I recognize the guide?', ko: '가이드는 어떻게 알아볼 수 있나요?' },
        { who: 'B', en: "She'll be holding a yellow flag and wearing a name badge.", ko: '노란 깃발을 들고 이름표를 달고 있을 거예요.' },
      ],
      notes: [
        {
          tag: '패턴',
          title: 'book ~ for two people',
          body: '예약할 때 인원을 붙입니다. "I booked the tour for two people." 자리는 for, 날짜는 for tomorrow.',
        },
        {
          tag: '전치사',
          title: 'in front of the post office',
          body: '건물 앞은 in front of, 맞은편은 across from, 모퉁이는 at the corner of 입니다.',
        },
        {
          tag: '패턴',
          title: 'How will I recognize ~?',
          body: '사람을 찾는 방법을 물을 때 씁니다. "How will I recognize the guide?"',
        },
        {
          tag: '시제',
          title: "She'll be holding ~",
          body: '미래의 진행 중인 모습을 그릴 때 will be + -ing. "She\'ll be holding a yellow flag."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I booked the tour ___ two people."',
          options: ['for', 'of', 'to', 'by'],
          answer: 0,
          why: '인원은 for + 숫자로 말합니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "The group meets ___ front of the post office."',
          options: ['in', 'on', 'at', 'to'],
          answer: 0,
          why: 'in front of = ~ 앞에.',
        },
        {
          q: '빈칸에 알맞은 형태: "She\'ll ___ holding a flag."',
          options: ['be', 'is', 'been', 'being'],
          answer: 0,
          why: 'will be + -ing 형태입니다.',
        },
      ],
      real: {
        qEn: 'Book a walking tour for tomorrow morning and ask where the group meets and how you will find the guide.',
        qKo: '내일 오전 도보 투어를 예약하고, 어디서 모이는지와 가이드를 어떻게 찾는지 물어보세요.',
      },
    },
  ],

  'tour-taxi': [
    {
      title: '렌터카 반납하며 기름과 흠집 확인하기',
      scene: '렌터카 반납장 — 월요일에 빌린 차를 돌려준다',
      art: 'taxi',
      roles: { a: '여행객(나)', b: '렌터카 직원' },
      dialog: [
        { who: 'A', en: "Hi, I'm returning the car I picked up on Monday.", ko: '안녕하세요, 월요일에 받은 차를 반납하러 왔어요.' },
        { who: 'B', en: 'Could I have the keys and the contract? Did you fill the tank?', ko: '키와 계약서 주시겠어요? 기름은 채우셨나요?' },
        { who: 'A', en: "I filled it up this morning, but I don't have the receipt.", ko: '오늘 아침에 가득 채웠는데 영수증은 없어요.' },
        { who: 'B', en: "That's fine. There's a small scratch on the back door — did you notice it?", ko: '괜찮아요. 뒷문에 작은 흠집이 있는데, 알고 계셨나요?' },
        { who: 'A', en: "I didn't. It was already there when I picked the car up.", ko: '몰랐어요. 차를 받을 때부터 있었어요.' },
        { who: 'B', en: "I'll check the photos from Monday. Do you need a ride to the terminal?", ko: '월요일 사진을 확인해 볼게요. 터미널까지 태워 드릴까요?' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'fill the tank / fill it up',
          body: '기름을 가득 채우다는 fill the tank 또는 fill it up. 대명사는 fill it up 처럼 사이에 넣습니다.',
        },
        {
          tag: '시제',
          title: 'It was already there',
          body: '내가 하지 않은 일을 해명할 때 과거형과 already 를 씁니다. "It was already there when I picked it up."',
        },
        {
          tag: '명사',
          title: 'a small scratch',
          body: '차의 흠집은 scratch, 찌그러진 곳은 dent. 작은 흠집은 a small scratch 로 말합니다.',
        },
        {
          tag: '패턴',
          title: 'Do you need a ride to ~?',
          body: '태워 주겠다고 제안할 때 씁니다. "Do you need a ride to the terminal?"',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Did you fill ___?"',
          options: ['it up', 'up it', 'it on', 'it in'],
          answer: 0,
          why: 'fill it up = 기름을 가득 채우다. 대명사가 사이에 옵니다.',
        },
        {
          q: '"차를 받을 때부터 있었어요" 에 맞는 말은?',
          options: ['It was already there when I picked it up.', 'It is already there when I pick up it.', 'It was already there when I picked up it.', 'It already was there when I pick it up.'],
          answer: 0,
          why: '과거 시점의 상태는 was, pick up 의 대명사는 사이에 넣습니다.',
        },
        {
          q: '빈칸에 알맞은 말: "There\'s a small ___ on the back door."',
          options: ['scratch', 'scratches', 'scratching', 'scratched'],
          answer: 0,
          why: 'a small 뒤에는 단수 명사 scratch 가 옵니다.',
        },
      ],
      real: {
        qEn: 'You are returning a rental car and the staff says there is a new dent. Explain that it was already there and ask what happens next.',
        qKo: '렌터카를 반납하는데 직원이 새 찌그러진 곳이 있다고 합니다. 원래 있던 것이라고 설명하고 앞으로 어떻게 되는지 물어보세요.',
      },
    },
    {
      title: '택시 요금이 예상과 다를 때 확인하기',
      scene: '택시 안 — 앱 예상 요금과 미터기가 다르다',
      art: 'taxi',
      roles: { a: '승객(나)', b: '택시 기사' },
      dialog: [
        { who: 'A', en: 'Excuse me, the meter says eighteen, but the app quoted twelve.', ko: '저기요, 미터기에 18이라고 나오는데 앱에서는 12라고 했어요.' },
        { who: 'B', en: "There was a road closure, so I took the highway. There's a toll too.", ko: '도로가 막혀서 고속도로로 갔어요. 통행료도 있어요.' },
        { who: 'A', en: 'I understand, but could you show me the toll receipt?', ko: '이해해요, 그런데 통행료 영수증을 보여 주시겠어요?' },
        { who: 'B', en: "Here it is. I'll take three dollars off for the detour.", ko: '여기요. 우회한 것 때문에 3달러는 빼 드릴게요.' },
        { who: 'A', en: "That's fair. Can I pay by card?", ko: '그게 공정하네요. 카드로 계산해도 되나요?' },
        { who: 'B', en: 'The card reader is slow today, but it should work.', ko: '오늘 카드 단말기가 느린데, 될 거예요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'the meter says ~',
          body: '미터기에 찍힌 금액을 말할 때 says 를 씁니다. "The meter says eighteen."',
        },
        {
          tag: '명사',
          title: 'a road closure / a toll',
          body: '도로 통제는 road closure, 통행료는 toll. 고속도로는 the highway 입니다.',
        },
        {
          tag: '표현',
          title: "That's fair",
          body: '상대의 설명이나 제안이 합리적이라고 인정할 때 씁니다. 항의를 마무리하는 좋은 한마디입니다.',
        },
        {
          tag: '전치사',
          title: 'pay by card / in cash',
          body: '결제 수단은 by card 또는 in cash. "Can I pay by card?"',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The meter ___ eighteen."',
          options: ['says', 'tells', 'speaks', 'talks'],
          answer: 0,
          why: '계기·표지판에 적힌 내용은 says 로 표현합니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "Can I pay ___ card?"',
          options: ['by', 'with the', 'in', 'on'],
          answer: 0,
          why: '결제 수단은 by card 입니다. 현금은 in cash.',
        },
        {
          q: '"3달러는 빼 드릴게요" 에 맞는 말은?',
          options: ["I'll take three dollars off.", "I'll take off three dollars it.", 'I\'ll cut three dollars down off.', "I'll give three dollars off it."],
          answer: 0,
          why: '가격에서 빼는 것은 take + 금액 + off 입니다.',
        },
      ],
      real: {
        qEn: 'Your taxi driver took a long way around and the fare is much higher than usual. Ask about the fare politely and agree on a fair price.',
        qKo: '택시 기사가 멀리 돌아가서 요금이 평소보다 훨씬 많이 나왔습니다. 정중히 요금에 대해 묻고 합리적인 금액으로 정하세요.',
      },
    },
  ],

  'tour-pharmacy': [
    {
      title: '알레르기 반응 설명하고 약 복용법 묻기',
      scene: '약국 — 실수로 땅콩이 든 음식을 먹어 입술이 부었다',
      art: 'pharmacy',
      roles: { a: '여행객(나)', b: '약사' },
      dialog: [
        { who: 'A', en: 'Hi, I ate something with peanuts by mistake and my lips are swelling.', ko: '안녕하세요, 실수로 땅콩이 든 걸 먹었는데 입술이 부었어요.' },
        { who: 'B', en: 'How long ago? Do you have trouble breathing?', ko: '얼마나 지났나요? 숨쉬기 힘드신가요?' },
        { who: 'A', en: 'About twenty minutes ago, and no, I can breathe fine.', ko: '20분쯤 전이고, 숨은 괜찮아요.' },
        { who: 'B', en: 'Take one of these tablets now. If your throat feels tight, go to the hospital immediately.', ko: '이 약을 지금 한 알 드세요. 목이 조여 오면 바로 병원에 가세요.' },
        { who: 'A', en: 'How often can I take them?', ko: '얼마나 자주 먹어도 되나요?' },
        { who: 'B', en: "One every six hours, and don't drive after the first one.", ko: '6시간마다 한 알이고, 첫 알 뒤에는 운전하지 마세요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'by mistake',
          body: '실수로. "I ate it by mistake." 고의가 아니었음을 분명히 합니다.',
        },
        {
          tag: '패턴',
          title: 'How long ago?',
          body: '얼마나 지났는지 묻는 짧은 질문입니다. 답은 "About twenty minutes ago." 처럼 ago 로 닫습니다.',
        },
        {
          tag: '부사',
          title: 'immediately',
          body: '즉시. 응급 상황에서는 right away 보다 immediately 가 더 단호하게 들립니다.',
        },
        {
          tag: '패턴',
          title: 'one every six hours',
          body: '복용 간격은 every + 시간. "One every six hours." 하루 몇 번인지로도 말할 수 있습니다.',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I ate it ___ mistake."',
          options: ['by', 'in', 'on', 'with'],
          answer: 0,
          why: 'by mistake = 실수로.',
        },
        {
          q: '"얼마나 지났나요?" 에 맞는 말은?',
          options: ['How long ago?', 'How long before?', 'How much ago?', 'How ago long?'],
          answer: 0,
          why: '지난 시간을 물을 때 How long ago 를 씁니다.',
        },
        {
          q: '빈칸에 알맞은 말: "Take one ___ six hours."',
          options: ['every', 'each', 'all', 'per of'],
          answer: 0,
          why: '간격은 every + 시간입니다.',
        },
      ],
      real: {
        qEn: 'You are allergic to seafood and the restaurant served you a dish with shrimp. Explain the problem at a pharmacy and ask what you should take.',
        qKo: '해산물 알레르기가 있는데 식당에서 새우가 든 음식이 나왔습니다. 약국에서 상황을 설명하고 무슨 약을 먹어야 하는지 물어보세요.',
      },
    },
    {
      title: '택시에 두고 내린 휴대폰 찾기',
      scene: '관광안내소 — 한 시간 전 택시에 휴대폰을 두고 내렸다',
      art: 'phone',
      roles: { a: '여행객(나)', b: '안내소 직원' },
      dialog: [
        { who: 'A', en: 'Hi, I left my phone in a taxi about an hour ago. What should I do?', ko: '안녕하세요, 한 시간 전쯤 택시에 휴대폰을 두고 내렸어요. 어떻게 해야 하나요?' },
        { who: 'B', en: 'Do you have the receipt or the taxi number?', ko: '영수증이나 택시 번호가 있나요?' },
        { who: 'A', en: "I have the receipt, but I can't read the driver's name.", ko: '영수증은 있는데 기사님 이름을 못 읽겠어요.' },
        { who: 'B', en: 'We can call the company with this number. Meanwhile, try the lost and found at the station.', ko: '이 번호로 회사를 호출해 볼 수 있어요. 그동안 역 분실물 보관소도 확인해 보세요.' },
        { who: 'A', en: 'Could you write down the phone number for me?', ko: '전화번호를 적어 주시겠어요?' },
        { who: 'B', en: "Sure. If it's handed in, they'll call you within a day.", ko: '네. 접수되면 하루 안에 연락이 갈 거예요.' },
      ],
      notes: [
        {
          tag: '패턴',
          title: 'I left my phone in a taxi',
          body: '두고 내렸다는 left A in B. "I left my umbrella on the bus." 잃어버렸다는 lost 와 구분합니다.',
        },
        {
          tag: '패턴',
          title: 'What should I do?',
          body: '막막할 때 조언을 구하는 기본 문장입니다. Could you tell me what to do? 로 더 공손하게 할 수 있습니다.',
        },
        {
          tag: '구동사',
          title: 'write down',
          body: '적어 두다는 write down. 대명사는 write it down 처럼 사이에 넣습니다.',
        },
        {
          tag: '구동사',
          title: 'hand in',
          body: '분실물을 접수·제출하다는 hand in. "If it\'s handed in, they\'ll call you."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 전치사: "I left my phone ___ a taxi."',
          options: ['in', 'on', 'at', 'to'],
          answer: 0,
          why: '택시·차 안에 두고 내린 것은 in 을 씁니다.',
        },
        {
          q: '빈칸에 알맞은 말: "Could you write ___ for me?"',
          options: ['it down', 'down it', 'it off', 'it out down'],
          answer: 0,
          why: 'write down 의 대명사는 사이에 넣습니다.',
        },
        {
          q: '"분실물이 접수되면 연락이 갈 거예요" 에 맞는 말은?',
          options: ["If it's handed in, they'll call you.", "If it hands in, they call you.", "If it's hand in, they'll call you.", "If it handed, they call you."],
          answer: 0,
          why: '수동태 be handed in 과 미래 will 이 필요합니다.',
        },
      ],
      real: {
        qEn: 'You left your bag on a bus. Explain what happened at the lost and found and ask what you need to do to get it back.',
        qKo: '버스에 가방을 두고 내렸습니다. 분실물 보관소에서 상황을 설명하고 찾으려면 무엇을 해야 하는지 물어보세요.',
      },
    },
  ],

  'tour-smalltalk': [
    {
      title: '시장에서 말 걸고 음식 추천 받기',
      scene: '주말 시장 — 옆에서 장을 보는 현지인에게 말을 건다',
      art: 'street',
      roles: { a: '여행객(나)', b: '현지인' },
      dialog: [
        { who: 'A', en: 'Sorry to bother you — is this your first time at this market too?', ko: '실례지만, 여기 시장에 처음 오신 건가요?' },
        { who: 'B', en: 'No, I come every Saturday. Are you visiting?', ko: '아니요, 토요일마다 와요. 여행 오셨어요?' },
        { who: 'A', en: 'I am, for four days. Everyone says the food here is the best in the city.', ko: '네, 나흘 동안요. 다들 여기 음식이 시내에서 제일 맛있다고 해요.' },
        { who: 'B', en: 'It is. Try the grilled fish stall at the end — the line is long for a reason.', ko: '맞아요. 끝쪽 생선구이 가게를 가 보세요. 줄이 긴 데는 이유가 있어요.' },
        { who: 'A', en: 'Thanks. Is there anything I should avoid?', ko: '고마워요. 피해야 할 게 있을까요?' },
        { who: 'B', en: 'Skip the souvenirs in the middle — they cost twice as much.', ko: '가운데 기념품은 건너뛰세요. 두 배예요.' },
      ],
      notes: [
        {
          tag: '표현',
          title: 'Sorry to bother you',
          body: '낯선 사람에게 말을 걸 때 쓰는 첫마디입니다. Excuse me 보다 부담이 적습니다.',
        },
        {
          tag: '전치사',
          title: 'for four days',
          body: '머무는 기간은 for + 기간. "I\'m here for four days."',
        },
        {
          tag: '표현',
          title: 'the line is long for a reason',
          body: '줄이 긴 데는 이유가 있다는 관용적인 말입니다. 추천에 신뢰를 더합니다.',
        },
        {
          tag: '동사',
          title: 'Skip ~ / twice as much',
          body: '건너뛰다는 skip, 두 배는 twice as much. "Skip the middle aisle — it costs twice as much."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 전치사: "I\'m here ___ four days."',
          options: ['for', 'during', 'in', 'since'],
          answer: 0,
          why: '머무는 기간에는 for 를 씁니다.',
        },
        {
          q: '"두 배예요" 에 맞는 말은?',
          options: ['They cost twice as much.', 'They cost two times much.', 'They cost double much.', 'They cost twice more.'],
          answer: 0,
          why: '배수는 twice as much / twice as many 로 말합니다.',
        },
        {
          q: '빈칸에 알맞은 말: "___ the souvenirs in the middle."',
          options: ['Skip', 'Skipping', 'To skip', 'Skipped'],
          answer: 0,
          why: '명령형이므로 동사원형 Skip 으로 시작합니다.',
        },
      ],
      real: {
        qEn: 'Ask a friendly local for a restaurant that tourists usually do not know about, and what dish you should order.',
        qKo: '친절해 보이는 현지인에게 관광객이 잘 모르는 식당과 어떤 음식을 시켜야 하는지 물어보세요.',
      },
    },
    {
      title: '날씨 이야기로 시작해 옷 살 곳 묻기',
      scene: '거리 — 10월인데 예상보다 훨씬 춥다',
      art: 'street',
      roles: { a: '여행객(나)', b: '현지인' },
      dialog: [
        { who: 'A', en: "It's much colder than I expected for October, isn't it?", ko: '10월인데 생각보다 훨씬 춥네요, 그렇죠?' },
        { who: 'B', en: 'It is — we usually get this weather in November.', ko: '그러니까요. 보통 11월에 이런 날씨예요.' },
        { who: 'A', en: 'I packed for autumn, not winter. Where can I buy a warm jacket?', ko: '가을 옷만 챙겨 왔어요. 따뜻한 재킷을 어디서 살 수 있을까요?' },
        { who: 'B', en: "There's a market two blocks down with cheap coats.", ko: '두 블록 아래 시장에 싼 코트가 많아요.' },
        { who: 'A', en: 'Perfect. What would you do with a free afternoon like this?', ko: '딱이네요. 이런 날 오후가 비면 뭘 하시겠어요?' },
        { who: 'B', en: "I'd walk along the river and finish with coffee at the old bookshop.", ko: '강변을 걷고 옛 서점에서 커피로 마무리하겠어요.' },
      ],
      notes: [
        {
          tag: '비교',
          title: 'much colder than I expected',
          body: '차이를 강조하는 much + 비교급 + than. "much colder", "much busier".',
        },
        {
          tag: '패턴',
          title: "isn't it? (부가의문문)",
          body: '동의를 구하며 말을 걸 때 붙입니다. 앞이 긍정이면 isn\'t it?, 부정이면 is it? 입니다.',
        },
        {
          tag: '표현',
          title: 'two blocks down',
          body: '거리는 blocks, 방향은 down / up. "two blocks down" = 두 블록 아래로.',
        },
        {
          tag: '패턴',
          title: 'finish with ~',
          body: '일과의 마무리를 말할 때 finish with. "I\'d finish with coffee."',
        },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It\'s much colder ___ I expected."',
          options: ['than', 'then', 'as', 'that'],
          answer: 0,
          why: '비교 대상은 than 입니다.',
        },
        {
          q: '부가의문문으로 알맞은 것은?',
          options: ["It's cold, isn't it?", "It's cold, doesn't it?", "It's cold, is it?", "It's cold, isn't that?"],
          answer: 0,
          why: '앞 문장이 긍정이고 be동사이므로 isn\'t it? 입니다.',
        },
        {
          q: '빈칸에 알맞은 전치사: "I\'d finish ___ coffee at the bookshop."',
          options: ['with', 'by', 'to', 'on'],
          answer: 0,
          why: 'finish with ~ = ~로 마무리하다.',
        },
      ],
      real: {
        qEn: 'Start a conversation with a local about the weather, then ask where you can buy something warm.',
        qKo: '현지인에게 날씨 이야기로 말을 걸고, 따뜻한 옷을 어디서 살 수 있는지 물어보세요.',
      },
    },
  ],
};
