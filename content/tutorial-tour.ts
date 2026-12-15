/**
 * 튜토리얼 학습 — 관광여행 10가지 상황.
 * 대화는 6대사, 역할명은 실제 이름표(여행객(나) / 체크인 직원)로 붙는다.
 */

import type { TutorialLesson } from '../src/data/tutorial';
import { TOUR_MORE } from './tutorial-tour-more';
import { TOUR_VARIANTS } from './tutorial-tour-variants';

const TOUR_BASE: TutorialLesson[] = [
  {
    id: 'tour-airport',
    mode: 'tour',
    catId: 'airport',
    catLabel: '공항·수하물',
    title: '체크인 카운터에서 초과 수하물 해결하기',
    scene: '오사카행 체크인 카운터 — 가방이 3kg 초과라고 한다',
    art: 'airport',
    roles: { a: '여행객(나)', b: '체크인 직원' },
    dialog: [
      { who: 'A', en: "Hi, I'm checking in for the flight to Osaka.", ko: '안녕하세요, 오사카행 항공편 체크인하려고요.' },
      { who: 'B', en: 'May I see your passport and booking number?', ko: '여권과 예약 번호를 보여 주시겠어요?' },
      { who: 'A', en: 'Here you go. Is my bag within the weight limit?', ko: '여기요. 제 가방이 무게 제한 안에 들어오나요?' },
      {
        who: 'B',
        en: "Actually, it's three kilos over. You'll need to pay a fee or move some items.",
        ko: '사실 3kg 초과예요. 요금을 내시거나 물건을 좀 옮기셔야 해요.',
      },
      {
        who: 'A',
        en: "I'd rather move a few things to my carry-on. Could I borrow a bag?",
        ko: '차라리 몇 개를 기내 가방으로 옮길게요. 봉투 하나 빌릴 수 있나요?',
      },
      { who: 'B', en: 'Of course. There are packing bags at the counter right behind you.', ko: '물론이죠. 바로 뒤 카운터에 포장 봉투가 있어요.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: "I'd rather + 동사원형",
        body: "차라리 ~하겠다 — 두 가지 선택지 중 내 선택을 먼저 밝히고 요청을 붙이면 협상이 빨라집니다. 'I'd rather move a few things, so could I borrow a bag?'",
      },
      {
        tag: '표현',
        title: 'within / over the weight limit',
        body: '제한 안에 있으면 within, 넘으면 over. 한도·예산·시간 모두에 그대로 씁니다. "It\'s three kilos over (the limit)."',
      },
      {
        tag: '관사',
        title: 'a fee vs the weight limit',
        body: '처음 꺼내는 불특정한 요금은 a fee, 항공사가 정해 둔 기준은 the weight limit 처럼 the 를 씁니다.',
      },
      {
        tag: '시제',
        title: '규정은 현재형',
        body: '정해진 규정·상태는 현재형으로 말합니다. "You need to pay a fee." / "It starts at six." 미래형을 쓰면 어색해집니다.',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I\'d rather ___ a few things to my carry-on."',
        options: ['move', 'moving', 'to move', 'moved'],
        answer: 0,
        why: "would rather 뒤에는 동사원형이 옵니다. to 를 붙이지 않는 것이 핵심입니다.",
      },
      {
        q: '"제 가방이 무게 제한 안에 있나요?" 에 맞는 말은?',
        options: ['Is my bag within the weight limit?', 'Is my bag inside of weight limit?', 'My bag is under the weight?', 'Does my bag in the limit?'],
        answer: 0,
        why: "범위 안을 뜻할 때는 within 을 씁니다. inside of 는 물리적 내부, under 는 아래라는 뜻입니다.",
      },
      {
        q: '빈칸에 알맞은 관사: "You\'ll need to pay ___ fee at the counter."',
        options: ['a', 'an', 'the', '(관사 없음)'],
        answer: 0,
        why: '처음 언급하는 불특정한 요금이라 a fee 입니다. 두 번째 언급부터 the fee 가 됩니다.',
      },
    ],
    real: {
      qEn: 'Your flight is delayed by three hours and you have a tight connection. What do you say to the airline staff?',
      qKo: '항공편이 세 시간 지연됐고 환승 시간이 빠듯합니다. 항공사 직원에게 뭐라고 말하시겠어요?',
    },
  },
  {
    id: 'tour-hotel',
    mode: 'tour',
    catId: 'hotel',
    catLabel: '호텔 체크인·요청',
    title: '체크인하며 조용한 방과 짐 보관을 부탁하기',
    scene: '호텔 프런트 — 예약 확인 후 방과 체크아웃 시간을 묻는다',
    art: 'hotel',
    roles: { a: '여행객(나)', b: '호텔 직원' },
    dialog: [
      { who: 'A', en: 'Hi, I have a reservation under the name Kim for two nights.', ko: '안녕하세요, 김이라는 이름으로 이틀 예약했어요.' },
      { who: 'B', en: 'Welcome. Could I see your ID and a card for incidentals?', ko: '환영합니다. 신분증과 부대비용용 카드를 보여 주시겠어요?' },
      { who: 'A', en: 'Sure. Would it be possible to get a room away from the elevator?', ko: '네. 엘리베이터에서 떨어진 방으로 받을 수 있을까요?' },
      {
        who: 'B',
        en: 'Let me check… I have a quiet room on the eighth floor with a city view.',
        ko: '확인해 볼게요… 8층에 도시 전망이 보이는 조용한 방이 있어요.',
      },
      { who: 'A', en: 'That sounds perfect. What time is check-out, and could I leave my bag after that?', ko: '딱 좋네요. 체크아웃은 몇 시이고, 그 뒤에 짐을 맡길 수 있나요?' },
      { who: 'B', en: 'Check-out is at eleven, and we can keep your luggage until six.', ko: '체크아웃은 11시이고, 6시까지 짐을 보관해 드릴 수 있어요.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'Would it be possible to ~?',
        body: '가장 정중한 요청 공식입니다. 부탁이 거절당할 수도 있는 자리(방 변경·좌석 변경)에서 could 보다 한 단계 공손합니다.',
      },
      {
        tag: '표현',
        title: 'under the name Kim',
        body: '예약자 이름을 밝힐 때는 under the name + 이름. "a reservation for two nights" 처럼 숙박 기간은 for 로 붙입니다.',
      },
      {
        tag: '전치사',
        title: 'on the eighth floor',
        body: '층은 on, 건물 안 위치는 in, 특정 지점은 at. "on the eighth floor" / "at the front desk".',
      },
      {
        tag: '관사',
        title: 'a quiet room',
        body: '여러 방 중 하나를 원하므로 a quiet room. 특정 방을 지목하면 the room by the pool 이 됩니다.',
      },
    ],
    quiz: [
      {
        q: '가장 정중한 요청은?',
        options: ['Would it be possible to change rooms?', 'Change my room.', 'You change my room.', 'I want other room.'],
        answer: 0,
        why: 'Would it be possible to ~? 는 상대의 사정을 먼저 존중하는 요청 표현입니다.',
      },
      {
        q: '빈칸에 알맞은 말: "I have a reservation ___ the name Kim."',
        options: ['under', 'on', 'at', 'in'],
        answer: 0,
        why: '예약자 이름은 under the name ~ 으로 씁니다. 이름 아래에 등록되어 있다는 감각입니다.',
      },
      {
        q: '빈칸에 알맞은 전치사: "My room is ___ the eighth floor."',
        options: ['on', 'in', 'at', 'to'],
        answer: 0,
        why: '층에는 on 을 씁니다. in 은 건물·도시, at 은 특정 지점에 씁니다.',
      },
    ],
    real: {
      qEn: 'The room next to yours is noisy at midnight. Call the front desk and ask for help.',
      qKo: '자정에 옆방이 시끄럽습니다. 프런트에 전화해 도움을 요청해 보세요.',
    },
  },
  {
    id: 'tour-restaurant',
    mode: 'tour',
    catId: 'restaurant',
    catLabel: '식당 주문·계산',
    title: '알레르기를 확인하고 따로 계산 부탁하기',
    scene: '레스토랑 — 주문 전 알레르기를 확인하고 계산 방식을 묻는다',
    art: 'restaurant',
    roles: { a: '손님(나)', b: '서버' },
    dialog: [
      { who: 'A', en: 'Could we start with two glasses of sparkling water, please?', ko: '먼저 탄산수 두 잔 주시겠어요?' },
      { who: 'B', en: 'Of course. Are you ready to order, or do you need a few more minutes?', ko: '물론이죠. 주문하시겠어요, 아니면 조금 더 보시겠어요?' },
      { who: 'A', en: "I'll have the mushroom pasta. Does it have any nuts in it? I'm allergic.", ko: '버섯 파스타로 할게요. 견과류가 들어가나요? 알레르기가 있어서요.' },
      { who: 'B', en: 'The pasta is nut-free, but the sauce has a little cream.', ko: '파스타에는 견과류가 없지만 소스에 크림이 조금 들어가요.' },
      { who: 'A', en: "That's fine. Could we also get the bill split separately?", ko: '괜찮아요. 계산은 따로따로 할 수 있을까요?' },
      { who: 'B', en: "No problem. I'll bring two checks at the end.", ko: '문제없어요. 마지막에 계산서 두 장으로 드릴게요.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: "I'll have ~",
        body: '주문의 기본형은 I\'ll have + 음식. "I\'d like ~" 도 좋지만 식당에서는 I\'ll have 가 가장 자연스럽습니다.',
      },
      {
        tag: '표현',
        title: 'Does it have any ~ in it?',
        body: '재료를 확인할 때 그대로 쓰는 문장입니다. any 를 넣어야 "혹시 들어 있나요"의 뉘앙스가 살아납니다.',
      },
      {
        tag: '관사',
        title: 'the bill / a little cream',
        body: '우리 테이블의 계산서는 정해진 것이라 the bill. cream 은 셀 수 없는 명사라 a little cream 입니다.',
      },
      {
        tag: '수량',
        title: 'two glasses of sparkling water',
        body: '셀 수 없는 음료는 단위를 붙입니다. two glasses of water / three cups of coffee.',
      },
    ],
    quiz: [
      {
        q: '주문할 때 가장 자연스러운 말은?',
        options: ["I'll have the mushroom pasta.", 'I take mushroom pasta.', 'Give me pasta.', 'I am mushroom pasta.'],
        answer: 0,
        why: "식당 주문은 I'll have ~ 가 표준입니다. I take 는 '가지고 간다'에 가깝습니다.",
      },
      {
        q: '빈칸에 알맞은 말: "Does it have ___ nuts in it?"',
        options: ['any', 'some', 'a', 'many'],
        answer: 0,
        why: '의문문에서 "혹시 들어 있나요"를 물을 때는 any 를 씁니다.',
      },
      {
        q: '빈칸에 알맞은 관사: "Could we get ___ bill split separately?"',
        options: ['the', 'a', 'an', '(관사 없음)'],
        answer: 0,
        why: '우리 테이블의 특정한 계산서이므로 the bill 입니다.',
      },
    ],
    real: {
      qEn: 'Your pasta came out cold. Call the server over and ask politely for a new one.',
      qKo: '파스타가 식어서 나왔습니다. 서버를 불러 정중히 새로 달라고 해 보세요.',
    },
  },
  {
    id: 'tour-cafe',
    mode: 'tour',
    catId: 'cafe',
    catLabel: '카페·디저트',
    title: '커스텀 주문하고 포장으로 받기',
    scene: '카페 카운터 — 우유 종류와 당도를 정해 포장으로 주문한다',
    art: 'cafe',
    roles: { a: '손님(나)', b: '바리스타' },
    dialog: [
      { who: 'A', en: 'One iced latte, please — with oat milk if you have it.', ko: '아이스 라떼 한 잔 주세요. 귀리 우유가 있으면 그걸로요.' },
      { who: 'B', en: 'We do. Would you like it sweetened?', ko: '있어요. 당도는 넣어 드릴까요?' },
      { who: 'A', en: 'Just a little, please. And could I get it in a paper cup to go?', ko: '아주 조금만요. 그리고 종이컵에 포장해 주실 수 있나요?' },
      { who: 'B', en: "Sure. It'll be about five minutes. Are you staying or leaving?", ko: '네. 5분쯤 걸려요. 드시고 가시나요, 가져가시나요?' },
      { who: 'A', en: "I'm waiting — is it okay to sit at the window table?", ko: '기다릴 거예요. 창가 테이블에 앉아도 될까요?' },
      { who: 'B', en: "Go ahead. I'll call your name when it's ready.", ko: '그러세요. 준비되면 이름을 부를게요.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'with / without + 재료',
        body: '커스텀 주문은 with 로 붙입니다. "with oat milk", "without sugar", "with an extra shot".',
      },
      {
        tag: '표현',
        title: 'to go',
        body: '포장은 to go, 매장에서 먹는 것은 for here. "A latte to go, please." 한마디면 끝납니다.',
      },
      {
        tag: '시제',
        title: "I'm waiting (현재진행)",
        body: '지금 하고 있는 일은 현재진행형으로. "I\'m waiting for a friend." 단순현재 I wait 는 습관이 됩니다.',
      },
      {
        tag: '패턴',
        title: 'Is it okay to ~?',
        body: '가벼운 허락을 구할 때 씁니다. "Is it okay to sit here?" / "Is it okay if I pay by card?"',
      },
    ],
    quiz: [
      {
        q: '포장을 뜻하는 말은?',
        options: ['to go', 'for here', 'to take out side', 'with me go'],
        answer: 0,
        why: '카페에서 포장은 to go, 매장 식사는 for here 입니다.',
      },
      {
        q: '"지금 친구를 기다리는 중이에요" 에 맞는 말은?',
        options: ["I'm waiting for a friend.", 'I wait a friend.', 'I am wait friend.', 'I waited a friend.'],
        answer: 0,
        why: '지금 하는 일은 현재진행 be + -ing, 기다리는 대상은 for 를 붙입니다.',
      },
      {
        q: '빈칸에 알맞은 말: "Could I get it ___ a paper cup?"',
        options: ['in', 'on', 'at', 'with'],
        answer: 0,
        why: '컵 안에 담기는 것이므로 in a paper cup 입니다.',
      },
    ],
    real: {
      qEn: 'Order a decaf drink without sugar and ask how long it will take.',
      qKo: '설탕 없이 카페인 없는 음료를 주문하고 얼마나 걸리는지 물어보세요.',
    },
  },
  {
    id: 'tour-transit',
    mode: 'tour',
    catId: 'transit',
    catLabel: '길 찾기·교통',
    title: '환승과 교통권을 역무원에게 묻기',
    scene: '지하철역 안내 데스크 — 항구까지 가는 길과 표를 묻는다',
    art: 'transit',
    roles: { a: '여행객(나)', b: '역무원' },
    dialog: [
      { who: 'A', en: 'Excuse me, how do I get to the harbor from here?', ko: '실례합니다, 여기서 항구까지 어떻게 가나요?' },
      { who: 'B', en: 'Take line two and transfer at Central Station to the blue line.', ko: '2호선을 타고 센트럴역에서 파란 노선으로 갈아타세요.' },
      { who: 'A', en: 'How many stops is that, and do I need a different ticket?', ko: '몇 정거장인가요? 그리고 표를 따로 사야 하나요?' },
      { who: 'B', en: 'Six stops, and one ticket covers the whole trip.', ko: '여섯 정거장이고, 표 한 장으로 전 구간이 됩니다.' },
      { who: 'A', en: "Great. Is there a day pass that's cheaper than single rides?", ko: '좋네요. 편도로 여러 번 타는 것보다 싼 1일권이 있나요?' },
      { who: 'B', en: 'Yes — a day pass pays off if you ride more than three times.', ko: '네 — 세 번 넘게 타면 1일권이 본전을 뽑아요.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'How do I get to ~?',
        body: '길을 물을 때 가장 많이 쓰는 문장입니다. 걸어서라면 How do I get to ~ on foot? 처럼 붙입니다.',
      },
      {
        tag: '표현',
        title: 'transfer at ~ to the blue line',
        body: '환승은 transfer at + 역, 갈아탈 노선은 to + 노선. "transfer at City Hall to line three".',
      },
      {
        tag: '표현',
        title: 'pays off',
        body: '"본전을 뽑는다, 이득이다"라는 뜻입니다. 시간·돈 모두에 씁니다. "It pays off to buy a pass."',
      },
      {
        tag: '관사',
        title: 'a day pass / the whole trip',
        body: '여러 권종 중 하나는 a day pass, 이미 정해진 전 구간은 the whole trip 입니다.',
      },
    ],
    quiz: [
      {
        q: '환승을 말하는 올바른 표현은?',
        options: ['transfer at Central Station to the blue line', 'change at Central Station for blue line', 'transfer Central Station the blue line', 'get off at Central Station to blue line'],
        answer: 0,
        why: 'transfer at + 역, to + 노선이 기본형입니다. change 는 구어에서 쓰지만 to 를 빠뜨리면 어색합니다.',
      },
      {
        q: '"1일권이 본전을 뽑는다"에 맞는 말은?',
        options: ['A day pass pays off.', 'A day pass pays money.', 'A day pass is cheap money.', 'A day pass earns me.'],
        answer: 0,
        why: 'pay off 는 투자한 만큼 이득이 된다는 뜻의 구동사입니다.',
      },
      {
        q: '빈칸에 알맞은 말: "___ ticket covers the whole trip."',
        options: ['One', 'A one', 'The one of', 'Some'],
        answer: 0,
        why: '표 한 장이면 충분하다는 뜻으로 One ticket 이 자연스럽습니다. a one 은 쓰지 않습니다.',
      },
    ],
    real: {
      qEn: 'Ask station staff for the fastest way to the airport and whether your ticket covers the bus.',
      qKo: '역무원에게 공항까지 가장 빠른 길과, 표가 버스에도 되는지 물어보세요.',
    },
  },
  {
    id: 'tour-shopping',
    mode: 'tour',
    catId: 'shopping',
    catLabel: '쇼핑·환불·면세',
    title: '사이즈 교환과 택스 리펀 확인하기',
    scene: '옷 가게 — 재킷이 tight 해서 사이즈와 면세 환급을 묻는다',
    art: 'shopping',
    roles: { a: '손님(나)', b: '점원' },
    dialog: [
      { who: 'A', en: 'Do you have this jacket in a medium? This one is a bit tight.', ko: '이 재킷 미디엄 사이즈 있나요? 이건 조금 끼네요.' },
      { who: 'B', en: 'Let me check the stock in the back.', ko: '뒤쪽 재고를 확인해 볼게요.' },
      { who: 'A', en: 'Thanks. Also, can I get a tax refund on this if I show my passport?', ko: '고마워요. 그리고 여권을 보여 주면 세금 환급을 받을 수 있나요?' },
      { who: 'B', en: 'Yes, purchases over fifty dollars qualify. The desk is on the second floor.', ko: '네, 50달러 넘는 구매가 대상이에요. 데스크는 2층에 있어요.' },
      { who: 'A', en: "Perfect. And if it doesn't fit, can I exchange it for a larger size?", ko: '좋네요. 그리고 안 맞으면 더 큰 사이즈로 교환할 수 있나요?' },
      { who: 'B', en: 'Within thirty days with the receipt, of course.', ko: '영수증과 함께 30일 안이면 가능해요.' },
    ],
    notes: [
      {
        tag: '표현',
        title: 'in a medium / a bit tight',
        body: '사이즈는 in + 사이즈로 말합니다. "in a small", "in a size nine". 핏은 tight(끼는) / loose(헐렁한).',
      },
      {
        tag: '패턴',
        title: 'exchange A for B',
        body: '다른 것으로 바꿀 때는 exchange + 물건 + for + 새 물건. "exchange it for a larger size".',
      },
      {
        tag: '조건',
        title: 'if it doesn\'t fit',
        body: '조건을 말하는 if 절은 미래 일이라도 현재형을 씁니다. "If it doesn\'t fit, can I exchange it?"',
      },
      {
        tag: '어휘',
        title: 'qualify / tax refund',
        body: 'qualify 는 "대상이 되다". purchases over fifty dollars qualify = 50달러 넘는 구매가 환급 대상이다.',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 전치사: "Can I exchange it ___ a larger size?"',
        options: ['for', 'to', 'with', 'into'],
        answer: 0,
        why: 'exchange A for B — 무엇으로 바꾸는지는 for 로 붙입니다.',
      },
      {
        q: '"이건 조금 끼네요" 에 맞는 말은?',
        options: ['This one is a bit tight.', 'This one is a bit narrow size.', 'This one is small to me.', 'This one is tight me.'],
        answer: 0,
        why: '옷이 끼는 느낌은 a bit tight. narrow 는 폭이 좁다는 뜻으로 옷 핏에는 덜 씁니다.',
      },
      {
        q: '빈칸에 알맞은 시제: "If it ___ fit, can I exchange it?"',
        options: ["doesn't", "won't", "isn't", "didn't"],
        answer: 0,
        why: '조건의 if 절에서는 미래 일도 현재형을 씁니다.',
      },
    ],
    real: {
      qEn: 'You bought shoes that hurt your feet. Ask the store for a refund or an exchange.',
      qKo: '산 신발이 발을 아프게 합니다. 가게에 환불이나 교환을 요청해 보세요.',
    },
  },
  {
    id: 'tour-ticket',
    mode: 'tour',
    catId: 'tour',
    catLabel: '투어·티켓 예매',
    title: '당일 투어 예약하고 집결 장소 확인하기',
    scene: '투어 부스 — 오늘 저녁 카약 투어 자리와 우천 정책을 묻는다',
    art: 'tour',
    roles: { a: '여행객(나)', b: '투어 안내원' },
    dialog: [
      { who: 'A', en: 'Hi, is there still space on the sunset kayak tour tonight?', ko: '안녕하세요, 오늘 저녁 노을 카약 투어 자리 남았나요?' },
      { who: 'B', en: 'There are two seats left. It starts at six sharp at the north pier.', ko: '두 자리 남았어요. 6시 정각에 북쪽 부두에서 출발합니다.' },
      { who: 'A', en: 'What happens if it rains? Is the tour canceled or moved?', ko: '비가 오면 어떻게 되나요? 취소되나요, 옮겨지나요?' },
      { who: 'B', en: 'We go out in light rain, but we refund in full for storms.', ko: '약한 비에는 나가고, 폭풍이면 전액 환불해 드려요.' },
      { who: 'A', en: 'Good to know. Should I bring anything besides a change of clothes?', ko: '알겠어요. 갈아입을 옷 말고 챙길 게 있을까요?' },
      { who: 'B', en: "Just shoes you don't mind getting wet.", ko: '젖어도 괜찮은 신발이면 충분해요.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'Is there still space on ~?',
        body: '예약 가능 여부를 물을 때 씁니다. "Is there space on the morning tour?" / "Are there two seats left?"',
      },
      {
        tag: '표현',
        title: 'six sharp',
        body: 'sharp 는 "정각에". "at six sharp" = 6시 정각. 회의·투어 출발 시간에 자주 씁니다.',
      },
      {
        tag: '시제',
        title: 'if it rains (조건의 현재형)',
        body: '미래의 조건도 if 절은 현재형, 결과는 현재·미래로 말합니다. "If it rains, we refund in full."',
      },
      {
        tag: '표현',
        title: "a change of clothes / shoes you don't mind getting wet",
        body: '관계대명사 that 이 생략된 형태입니다. 동사 mind 뒤에는 -ing 가 옵니다.',
      },
    ],
    quiz: [
      {
        q: '"6시 정각에 출발합니다" 에 맞는 말은?',
        options: ['It starts at six sharp.', 'It starts at six oclock sharp time.', 'It starts in six exactly.', 'It starts on six sharp.'],
        answer: 0,
        why: '시간 앞에는 at, 정각은 sharp 로 붙입니다.',
      },
      {
        q: '빈칸에 알맞은 형태: "shoes you don\'t mind ___ wet"',
        options: ['getting', 'get', 'to get', 'got'],
        answer: 0,
        why: 'mind 뒤에는 동명사(-ing)가 옵니다. "Do you mind waiting?"',
      },
      {
        q: '빈칸에 알맞은 말: "___ there still space on the tour?"',
        options: ['Is', 'Are', 'Do', 'Does'],
        answer: 0,
        why: 'space 는 셀 수 없는 명사라 Is there 로 묻습니다.',
      },
    ],
    real: {
      qEn: 'Book a walking tour for tomorrow morning and ask where the group meets.',
      qKo: '내일 아침 도보 투어를 예약하고 어디서 모이는지 물어보세요.',
    },
  },
  {
    id: 'tour-taxi',
    mode: 'tour',
    catId: 'taxi',
    catLabel: '택시·렌터카',
    title: '목적지와 요금·결제를 기사에게 확인하기',
    scene: '택시 안 — 시장까지 빨리 가고 카드로 결제하려 한다',
    art: 'taxi',
    roles: { a: '승객(나)', b: '택시 기사' },
    dialog: [
      { who: 'A', en: "To the central market, please — I'm in a bit of a hurry.", ko: '중앙 시장으로 가 주세요. 조금 급해요.' },
      { who: 'B', en: "Sure. The highway is faster, but there's a toll.", ko: '네. 고속도로가 빠르지만 통행료가 있어요.' },
      { who: 'A', en: "That's fine, take the highway. Roughly how long will it take?", ko: '괜찮아요, 고속도로로 가 주세요. 대략 얼마나 걸리나요?' },
      { who: 'B', en: 'About twenty minutes at this hour.', ko: '이 시간에는 20분쯤 걸려요.' },
      { who: 'A', en: 'Great. Can I pay by card, and could you drop me at the east gate?', ko: '좋아요. 카드로 결제할 수 있나요? 그리고 동문에 내려 주실 수 있나요?' },
      { who: 'B', en: "No problem. Let me know if you'd like a receipt.", ko: '문제없어요. 영수증이 필요하면 말씀해 주세요.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'How long will it take?',
        body: '소요 시간을 묻는 기본 문장입니다. 거리에는 How far, 요금에는 How much 를 씁니다.',
      },
      {
        tag: '표현',
        title: 'in a hurry / drop me at ~',
        body: '급하다는 in a hurry. 내려 달라는 요청은 drop me at + 장소 (또는 drop me off at).',
      },
      {
        tag: '전치사',
        title: 'pay by card / in cash',
        body: '결제 수단은 by + 카드, 현금은 in cash. "Can I pay by card?"',
      },
      {
        tag: '관사',
        title: 'a toll / the highway',
        body: '통행료는 처음 언급이라 a toll, 도시에 하나뿐인 고속도로는 the highway 입니다.',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Can I pay ___ card?"',
        options: ['by', 'with', 'in', 'on'],
        answer: 0,
        why: '결제 수단은 by card, by phone 처럼 by 를 씁니다. 현금은 in cash.',
      },
      {
        q: '"대략 얼마나 걸리나요?" 에 맞는 말은?',
        options: ['Roughly how long will it take?', 'How much time it takes?', 'How long time is it?', 'How far will it take?'],
        answer: 0,
        why: '소요 시간은 How long will it take? 입니다. 의문문에서는 조동사가 주어 앞에 옵니다.',
      },
      {
        q: '빈칸에 알맞은 전치사: "Could you drop me ___ the east gate?"',
        options: ['at', 'to', 'in', 'for'],
        answer: 0,
        why: 'drop someone at + 지점. to 를 쓰면 방향만 말하고 내려 주는 지점이 흐려집니다.',
      },
    ],
    real: {
      qEn: 'Your taxi driver took a long way around. Ask about the fare politely.',
      qKo: '택시 기사가 멀리 돌아왔습니다. 요금에 대해 정중히 물어보세요.',
    },
  },
  {
    id: 'tour-pharmacy',
    mode: 'tour',
    catId: 'emergency',
    catLabel: '응급·분실·약국',
    title: '증상을 설명하고 분실 신고처 묻기',
    scene: '약국 — 아침부터 배가 아프고 지갑도 잃어버렸다',
    art: 'pharmacy',
    roles: { a: '여행객(나)', b: '약사' },
    dialog: [
      { who: 'A', en: 'Hi, I lost my wallet this morning and I also have a bad stomachache.', ko: '안녕하세요, 아침에 지갑을 잃어버렸고 배도 심하게 아파요.' },
      { who: 'B', en: 'I’m sorry to hear that. Do you need something for the pain first?', ko: '안타깝네요. 먼저 통증에 듣는 약이 필요하세요?' },
      { who: 'A', en: "Yes, please. I've had it since breakfast, and I can't keep anything down.", ko: '네. 아침부터 계속 아팠고, 먹은 게 다 올라와요.' },
      { who: 'B', en: "Take this after a light meal. If it doesn't get better in a day, see a doctor.", ko: '가벼운 식사 후에 드세요. 하루 안에 나아지지 않으면 병원에 가세요.' },
      { who: 'A', en: 'Thank you. Where can I report a lost wallet around here?', ko: '고마워요. 이 근처에서 지갑 분실 신고는 어디서 하나요?' },
      { who: 'B', en: 'The police box is two blocks away; they speak a little English.', ko: '파출소가 두 블록 떨어져 있어요. 영어를 조금 하십니다.' },
    ],
    notes: [
      {
        tag: '시제',
        title: "I've had it since breakfast",
        body: '과거에 시작해 지금까지 이어지는 증상은 현재완료 + since/for. "I\'ve had a fever for two days."',
      },
      {
        tag: '표현',
        title: "can't keep anything down",
        body: '먹은 것이 계속 올라올 때 쓰는 표현입니다. "I can\'t keep food down."',
      },
      {
        tag: '조건',
        title: "If it doesn't get better",
        body: '약사·의사가 자주 쓰는 안내 문형입니다. if 절은 현재형, 뒤에는 명령문이 옵니다.',
      },
      {
        tag: '관사',
        title: 'a lost wallet',
        body: '어떤 지갑인지 처음 말할 때는 a. 두 번째부터 the wallet. 복합 형용사 lost 가 명사 앞에서 꾸밉니다.',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 시제: "I ___ it since breakfast."',
        options: ["'ve had", 'had', 'have', 'am having'],
        answer: 0,
        why: 'since + 시작 시점이 있으므로 현재완료 have had 를 씁니다.',
      },
      {
        q: '"먹은 게 다 올라와요" 에 가장 가까운 말은?',
        options: ["I can't keep anything down.", "I can't eat anything up.", 'I throw anything.', "I don't keep food."],
        answer: 0,
        why: 'keep ~ down 은 먹은 것을 토하지 않고 넘긴다는 뜻의 관용 표현입니다.',
      },
      {
        q: '빈칸에 알맞은 관사: "Where can I report ___ lost wallet?"',
        options: ['a', 'the', 'an', '(관사 없음)'],
        answer: 0,
        why: '어떤 지갑인지 처음 말하므로 a lost wallet 입니다.',
      },
    ],
    real: {
      qEn: 'You left your phone in a taxi. Explain what happened at the tourist information desk.',
      qKo: '택시에 휴대폰을 두고 내렸습니다. 관광 안내소에서 상황을 설명해 보세요.',
    },
  },
  {
    id: 'tour-smalltalk',
    mode: 'tour',
    catId: 'smalltalk',
    catLabel: '현지인 스몰토크',
    title: '날씨로 말 걸고 추천 부탁하기',
    scene: '강변 산책로 — 옆을 걷는 현지인에게 말을 건다',
    art: 'street',
    roles: { a: '여행객(나)', b: '현지인' },
    dialog: [
      { who: 'A', en: "Beautiful weather today, isn't it? Is it always like this in October?", ko: '오늘 날씨 좋네요, 그렇죠? 10월엔 원래 이래요?' },
      { who: 'B', en: 'Not really — we usually get rain this time of year.', ko: '꼭 그렇진 않아요. 이맘때는 보통 비가 와요.' },
      { who: 'A', en: "Good to know. I'm here for four days. What would you do with one free afternoon?", ko: '알겠네요. 나흘 동안 여기 있어요. 오후가 하나 비면 뭘 하시겠어요?' },
      { who: 'B', en: "I'd walk along the river and finish at the night market.", ko: '강을 따라 걷다가 야시장에서 마무리하겠어요.' },
      { who: 'A', en: 'That sounds like my kind of evening. Any dish I shouldn’t miss?', ko: '제 취향인 저녁이네요. 놓치면 안 될 음식이 있나요?' },
      { who: 'B', en: 'Try the grilled squid — it’s what locals order.', ko: '구운 오징어를 먹어 보세요. 현지인들이 시키는 거예요.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: "isn't it? (부가의문문)",
        body: '앞 문장이 긍정이면 뒤는 부정으로 짧게 붙입니다. 대화를 여는 가장 부담 없는 방법입니다.',
      },
      {
        tag: '표현',
        title: 'this time of year',
        body: '"이맘때"는 this time of year. "this time of year is busy" 처럼 주어로도 씁니다.',
      },
      {
        tag: '패턴',
        title: 'What would you do with ~?',
        body: '추천을 구할 때 상대의 입장에서 묻는 표현입니다. "What would you do with a free day?"',
      },
      {
        tag: '시제',
        title: "I'd walk ~ and finish ~",
        body: '가정의 would 로 조언합니다. 실제보다 한발 물러선 제안이라 부담이 없습니다.',
      },
    ],
    quiz: [
      {
        q: '부가의문문으로 알맞은 것은?',
        options: ["Beautiful weather, isn't it?", "Beautiful weather, is it?", "Beautiful weather, doesn't it?", "Beautiful weather, isn't there?"],
        answer: 0,
        why: '앞 문장이 긍정이면 뒤에는 부정형 isn\'t it? 을 붙입니다.',
      },
      {
        q: '"제 취향인 저녁이네요" 에 맞는 말은?',
        options: ["That sounds like my kind of evening.", 'That sounds my evening style.', 'That is my kind evening.', 'That likes my evening.'],
        answer: 0,
        why: 'my kind of ~ 는 "내 취향인 ~" 이라는 관용 표현입니다.',
      },
      {
        q: '빈칸에 알맞은 말: "Any dish I ___ miss?"',
        options: ["shouldn't", "don't", "won't", "haven't"],
        answer: 0,
        why: '"놓치면 안 되는"은 shouldn\'t miss. 조언을 구할 때 자주 쓰는 형태입니다.',
      },
    ],
    real: {
      qEn: 'Ask a friendly local for a restaurant that tourists usually do not know about.',
      qKo: '친절해 보이는 현지인에게 관광객이 잘 모르는 식당을 추천해 달라고 해 보세요.',
    },
  },
];

/** 다른 대화 세트(개념·연습·실전이 함께 바뀐다)를 붙인 관광여행 레슨 — 레슨마다 10세트 */
export const TOUR_LESSONS: TutorialLesson[] = TOUR_BASE.map((lesson) => ({
  ...lesson,
  variants: [...(TOUR_VARIANTS[lesson.id] || []), ...(TOUR_MORE[lesson.id] || [])],
}));
