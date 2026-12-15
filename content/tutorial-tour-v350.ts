/**
 * ✈️ 튜토리얼 관광여행 — v3.5.0 보강 '다른 대화' 세트
 *
 * 기존 레슨 10상황에 각 2세트씩 더한다(관광 10 × 2 = 20세트).
 * 레슨 본문(id · 기본 대화)은 그대로 두고 'lesson_variants' 행으로만 내려간다.
 */

import type { TutorialVariant } from '../src/data/tutorial';

export const TOUR_EXTRA_V350: Record<string, TutorialVariant[]> = {
  'tour-airport': [
    {
      title: '지연된 비행기 — 환승을 다시 잡다',
      scene: '공항 안내 데스크 — 첫 비행기가 두 시간 늦어 환승이 끊겼다',
      art: 'airport',
      roles: { a: '여행객(나)', b: '항공사 직원' },
      dialog: [
        { who: 'A', en: 'My first flight is two hours late, so I will miss my connection in Taipei.', ko: '첫 비행기가 두 시간 늦어서 타이베이 환승을 놓치게 됐어요.' },
        { who: 'B', en: 'Let me check what we can do. Do you have your booking number?', ko: '어떻게 할 수 있는지 확인해 볼게요. 예약 번호 있으세요?' },
        { who: 'A', en: 'Here it is. I would like the earliest flight to Manila, if possible.', ko: '여기요. 가능하면 마닐라행 가장 빠른 편으로 부탁드려요.' },
        { who: 'B', en: 'There is one at nine tomorrow morning. We can book it at no extra charge.', ko: '내일 아침 9시 편이 있어요. 추가 요금 없이 예약해 드릴 수 있습니다.' },
        { who: 'A', en: 'Then I need a hotel tonight. Will the airline cover that?', ko: '그럼 오늘 밤 호텔이 필요한데, 항공사에서 부담해 주나요?' },
        { who: 'B', en: 'Yes, for a delay this long. I will print a voucher for one night.', ko: '네, 이 정도 지연이면요. 1박 바우처를 출력해 드릴게요.' },
      ],
      notes: [
        { tag: '패턴', title: 'I will miss my connection', body: '연결편을 놓친다는 뜻은 miss a connection / miss a flight 입니다.' },
        { tag: '표현', title: 'at no extra charge', body: '추가 요금 없이. free of charge 도 같은 뜻입니다.' },
        { tag: '조동사', title: 'Will the airline cover that?', body: 'cover 는 비용을 부담하다는 뜻입니다. "Will you cover the hotel?"' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I will ___ my connection in Taipei."',
          options: ['miss', 'lose', 'lose off', 'miss out'],
          answer: 0,
          why: '연결편을 놓치는 것은 miss a connection 입니다.',
        },
        {
          q: '"추가 요금 없이" 에 맞는 말은?',
          options: ['at no extra charge', 'with no extra charging', 'for not extra charge', 'without extra chargers'],
          answer: 0,
          why: 'at no extra charge 가 정해진 표현입니다.',
        },
        {
          q: '"항공사에서 부담해 주나요?" 에 맞는 말은?',
          options: ['Will the airline cover that?', 'Will the airline pay that to me?', 'Does the airline cover it up?', 'Will the airline take that cost?'],
          answer: 0,
          why: 'cover 는 비용을 부담하다는 뜻으로 씁니다.',
        },
      ],
      real: {
        qEn: 'Your flight is delayed and you will miss your connection. Ask the airline for a new flight and a hotel.',
        qKo: '비행기가 지연돼 환승을 놓칩니다. 항공사에 새 항공편과 호텔을 요청해 보세요.',
      },
    },
    {
      title: '수하물이 나오지 않을 때',
      scene: '도착 수하물 찾는 곳 — 내 가방만 벨트에 없다',
      art: 'airport',
      roles: { a: '여행객(나)', b: '수하물 담당자' },
      dialog: [
        { who: 'A', en: 'My suitcase did not come out. I have been waiting for forty minutes.', ko: '제 가방이 안 나왔어요. 40분째 기다리고 있어요.' },
        { who: 'B', en: 'I am sorry about that. Do you have the baggage tag from your boarding pass?', ko: '죄송합니다. 탑승권의 수하물 태그 있으세요?' },
        { who: 'A', en: 'Yes, it is still on my boarding pass. The bag is dark blue with a red strap.', ko: '네, 탑승권에 아직 붙어 있어요. 짙은 파란색에 빨간 끈이 달린 가방이에요.' },
        { who: 'B', en: 'It looks like it stayed in Bangkok. We can send it to your hotel tomorrow.', ko: '방콕에 남아 있는 것 같습니다. 내일 호텔로 보내 드릴 수 있어요.' },
        { who: 'A', en: 'I need my medicine tonight. Is there anything I can do?', ko: '오늘 밤 약이 필요한데, 방법이 있을까요?' },
        { who: 'B', en: 'I will mark it urgent and call you when it lands. Keep this claim number.', ko: '긴급으로 표시하고 도착하면 전화드릴게요. 이 접수 번호를 보관하세요.' },
      ],
      notes: [
        { tag: '현재완료진행', title: 'I have been waiting for forty minutes', body: '지금까지 계속 기다린 상태를 강조합니다.' },
        { tag: '표현', title: 'It looks like ~', body: '"~인 것 같다" — 확신 없이 상황을 설명할 때 씁니다.' },
        { tag: '요청', title: 'Is there anything I can do?', body: '막막할 때 방법을 묻는 정중한 표현입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "My suitcase did not ___ out."',
          options: ['come', 'came', 'coming', 'comes'],
          answer: 0,
          why: 'did not 뒤에는 동사원형이 옵니다.',
        },
        {
          q: '"40분째 기다리고 있어요" 에 맞는 말은?',
          options: ['I have been waiting for forty minutes.', 'I am waiting since forty minutes.', 'I waited for forty minutes now.', 'I have waited forty minutes ago.'],
          answer: 0,
          why: '계속 이어진 기다림은 현재완료진행이 자연스럽습니다.',
        },
        {
          q: '"긴급으로 표시할게요" 에 맞는 말은?',
          options: ['I will mark it urgent.', 'I will mark it urgently.', 'I will urgent it.', 'I will make it urgent mark.'],
          answer: 0,
          why: 'mark + 목적어 + 형용사(urgent) — "긴급으로 표시하다".',
        },
      ],
      real: {
        qEn: 'Your bag did not arrive. Report it and ask how it will reach you.',
        qKo: '가방이 도착하지 않았습니다. 신고하고 어떻게 받을 수 있는지 물어보세요.',
      },
    },
  ],
  'tour-hotel': [
    {
      title: '늦은 체크아웃과 짐 보관',
      scene: '호텔 프런트 — 체크아웃 시간이 지났지만 저녁 비행기다',
      art: 'hotel',
      roles: { a: '여행객(나)', b: '호텔 직원' },
      dialog: [
        { who: 'A', en: 'My flight is at nine tonight. Could I keep the room until two?', ko: '비행기가 오늘 밤 9시인데, 2시까지 방을 쓸 수 있을까요?' },
        { who: 'B', en: 'A late checkout until two costs half the room rate.', ko: '2시까지 늦은 체크아웃은 숙박 요금의 절반입니다.' },
        { who: 'A', en: 'That is more than I expected. Is there a cheaper option?', ko: '생각보다 비싸네요. 더 저렴한 방법이 있나요?' },
        { who: 'B', en: 'You could check out at twelve and leave your bags with us for free.', ko: '12시에 체크아웃하고 짐을 저희에게 무료로 맡기실 수 있어요.' },
        { who: 'A', en: 'Then I will do that. Can I use the lobby shower before I leave?', ko: '그럼 그렇게 할게요. 떠나기 전에 로비 샤워실을 쓸 수 있나요?' },
        { who: 'B', en: 'Yes, on the second floor. I will keep your bags behind the desk.', ko: '네, 2층에 있어요. 짐은 프런트 뒤에 보관해 드릴게요.' },
      ],
      notes: [
        { tag: '비교', title: 'more than I expected', body: '예상과 다른 가격·상황을 말합니다. "That is cheaper than I thought."' },
        { tag: '가정', title: 'You could check out at twelve', body: 'could 는 can 보다 부드러운 제안입니다.' },
        { tag: '표현', title: 'leave your bags with us', body: '"짐을 우리에게 맡기다" — leave A with B.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "That is more ___ I expected."',
          options: ['than', 'then', 'as', 'that'],
          answer: 0,
          why: '비교급 more 뒤에는 than 입니다.',
        },
        {
          q: '"짐을 맡길 수 있어요" 에 맞는 말은?',
          options: ['You can leave your bags with us.', 'You can leave your bags to us.', 'You can keep us your bags.', 'You can leave us with your bags.'],
          answer: 0,
          why: 'leave A with B — "A를 B에게 맡기다".',
        },
        {
          q: '가장 부드러운 제안은?',
          options: ['You could check out at twelve.', 'You must check out at twelve.', 'You will check out at twelve.', 'Check out at twelve.'],
          answer: 0,
          why: 'could 는 선택지를 부드럽게 제안합니다.',
        },
      ],
      real: {
        qEn: 'Ask the hotel for a late checkout, and ask about a cheaper alternative.',
        qKo: '호텔에 늦은 체크아웃을 문의하고 더 저렴한 방법도 물어보세요.',
      },
    },
    {
      title: '시끄러운 방 — 방을 바꾸다',
      scene: '호텔 프런트 — 밤 11시, 옆방 소리가 벽을 뚫고 들린다',
      art: 'hotel',
      roles: { a: '여행객(나)', b: '호텔 직원' },
      dialog: [
        { who: 'A', en: 'I am in room 508, and the room next door has been loud since ten.', ko: '508호인데 옆방이 10시부터 시끄러워요.' },
        { who: 'B', en: 'I am very sorry. Would you like me to call them?', ko: '정말 죄송합니다. 제가 그쪽에 전화해 드릴까요?' },
        { who: 'A', en: 'I already asked them once. Could I move to another room?', ko: '한 번 부탁했어요. 다른 방으로 옮길 수 있을까요?' },
        { who: 'B', en: 'We have a quieter room on the seventh floor, but it is a smaller one.', ko: '7층에 더 조용한 방이 있는데 조금 작습니다.' },
        { who: 'A', en: 'Smaller is fine. I have an early meeting tomorrow.', ko: '작아도 괜찮아요. 내일 아침 회의가 일찍 있어서요.' },
        { who: 'B', en: 'I will bring the new key up in five minutes and help with your bags.', ko: '5분 뒤에 새 키를 올려 드리고 짐도 도와드릴게요.' },
      ],
      notes: [
        { tag: '현재완료진행', title: 'has been loud since ten', body: 'since + 시점 — 그때부터 지금까지 이어짐을 나타냅니다.' },
        { tag: '패턴', title: 'Would you like me to ~?', body: '"제가 ~해 드릴까요?" — 정중한 제안입니다.' },
        { tag: '표현', title: 'Smaller is fine.', body: '형용사가 주어로 쓰인 짧은 대답입니다. "Later works for me."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The room next door has been loud ___ ten."',
          options: ['since', 'for', 'from', 'during'],
          answer: 0,
          why: 'since + 시점(ten) — 그때부터 지금까지입니다.',
        },
        {
          q: '"제가 전화해 드릴까요?" 에 맞는 말은?',
          options: ['Would you like me to call them?', 'Do you like I call them?', 'Would you like that I calling them?', 'Shall you like me call them?'],
          answer: 0,
          why: 'Would you like me to + 동사원형이 정중한 제안입니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['I already asked them once.', 'I asked already them one time.', 'I have already ask them once.', 'I did already asked them once.'],
          answer: 0,
          why: 'already 는 과거 동사와 함께도 자연스럽게 쓰입니다.',
        },
      ],
      real: {
        qEn: 'Complain politely about noise at a hotel and ask to change rooms.',
        qKo: '호텔에서 소음에 대해 정중히 항의하고 방을 바꿔 달라고 해 보세요.',
      },
    },
  ],
  'tour-restaurant': [
    {
      title: '예약 인원이 늘었을 때',
      scene: '식당 입구 — 네 명 예약인데 두 명이 더 온다',
      art: 'restaurant',
      roles: { a: '손님(나)', b: '서버' },
      dialog: [
        { who: 'A', en: 'I have a table for four at seven. Two more friends just joined us.', ko: '7시에 네 명으로 예약했는데 친구 두 명이 더 왔어요.' },
        { who: 'B', en: 'Six people. Let me check if we can move you to the back table.', ko: '여섯 분이시군요. 뒷자리로 옮길 수 있는지 확인해 볼게요.' },
        { who: 'A', en: 'We do not mind waiting a little if it helps.', ko: '괜찮다면 조금 기다려도 괜찮아요.' },
        { who: 'B', en: 'The back table is free at seven thirty. Would that work?', ko: '뒷자리는 7시 30분에 비어요. 괜찮으실까요?' },
        { who: 'A', en: 'That works. Could we order drinks while we wait?', ko: '좋아요. 기다리는 동안 음료를 주문할 수 있을까요?' },
        { who: 'B', en: 'Of course. I will bring the drinks menu to the sofa area.', ko: '물론이죠. 소파 자리로 음료 메뉴를 가져다 드릴게요.' },
      ],
      notes: [
        { tag: '패턴', title: 'Would that work?', body: '"그렇게 되나요?" — 제안이 가능한지 확인하는 표현입니다.' },
        { tag: '표현', title: 'join us', body: '"우리와 합류하다". "Two more friends joined us."' },
        { tag: '접속', title: 'while we wait', body: 'while + 주어 + 동사 — "기다리는 동안".' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Could we order drinks ___ we wait?"',
          options: ['while', 'during', 'until', 'as soon'],
          answer: 0,
          why: 'while 뒤에는 주어+동사가 옵니다.',
        },
        {
          q: '"조금 기다려도 괜찮아요" 에 맞는 말은?',
          options: ['We do not mind waiting a little.', 'We do not mind to wait a little.', 'We are not mind waiting.', 'We do not care wait.'],
          answer: 0,
          why: 'mind + 동사-ing — "~하는 것을 꺼리다".',
        },
        {
          q: '"7시 30분에 비어요" 에 맞는 말은?',
          options: ['It is free at seven thirty.', 'It frees at seven thirty.', 'It is empty in seven thirty.', 'It has free at seven thirty.'],
          answer: 0,
          why: '자리가 비어 있다는 be free / be available 입니다.',
        },
      ],
      real: {
        qEn: 'More people joined your dinner. Ask the restaurant to change the table.',
        qKo: '저녁 약속에 사람이 더 왔습니다. 식당에 자리를 바꿔 달라고 해 보세요.',
      },
    },
    {
      title: '알레르기와 주문 수정',
      scene: '식당 테이블 — 주문한 파스타에 견과류가 보인다',
      art: 'restaurant',
      roles: { a: '손님(나)', b: '서버' },
      dialog: [
        { who: 'A', en: 'Excuse me, I asked for this without nuts. I am allergic to them.', ko: '저기요, 견과류 빼 달라고 했는데 이게 들어 있네요. 알레르기가 있어요.' },
        { who: 'B', en: 'I am so sorry. Please do not eat any more of it.', ko: '정말 죄송합니다. 더 드시지 마세요.' },
        { who: 'A', en: 'I only had one bite. Could you bring a new plate without nuts?', ko: '한 입만 먹었어요. 견과류 없이 새 접시로 가져다 주실 수 있나요?' },
        { who: 'B', en: 'Right away, and the kitchen will use a clean pan.', ko: '바로 해 드릴게요. 주방에서 새 팬을 쓰도록 하겠습니다.' },
        { who: 'A', en: 'Thank you. Could you also check the sauce? It might have sesame.', ko: '고마워요. 소스도 확인해 주시겠어요? 참깨가 들어 있을 수 있어요.' },
        { who: 'B', en: 'I will bring the ingredient list with the new plate.', ko: '새 접시와 함께 재료 목록을 가져다 드릴게요.' },
      ],
      notes: [
        { tag: '형용사', title: 'I am allergic to them', body: 'be allergic to + 명사 — "~에 알레르기가 있다".' },
        { tag: '패턴', title: 'without nuts', body: 'without + 명사 — "~ 없이". 주문할 때 가장 많이 씁니다.' },
        { tag: '조동사', title: 'It might have sesame', body: 'might 는 가능성, have 는 "들어 있다"입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I am allergic ___ nuts."',
          options: ['to', 'at', 'for', 'with'],
          answer: 0,
          why: 'be allergic to 가 정해진 짝입니다.',
        },
        {
          q: '"새 접시로 가져다 주실 수 있나요?" 에 맞는 말은?',
          options: ['Could you bring a new plate without nuts?', 'Could you bring a new plate no nuts?', 'Could you bring new plate not nuts?', 'Could you take a new plate with no nuts?'],
          answer: 0,
          why: 'without + 명사로 "~ 없이"를 표현합니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['I only had one bite.', 'I had only one biting.', 'I only ate one bite of it once.', 'I have only one bite.'],
          answer: 0,
          why: 'have a bite = 한 입 먹다.',
        },
      ],
      real: {
        qEn: 'Tell a server about your allergy and ask for a safe dish.',
        qKo: '서버에게 알레르기를 알리고 안전한 음식을 요청해 보세요.',
      },
    },
  ],
  'tour-cafe': [
    {
      title: '텀블러와 컵 보증금',
      scene: '카페 카운터 — 텀블러에 담아 달라고 한다',
      art: 'cafe',
      roles: { a: '손님(나)', b: '바리스타' },
      dialog: [
        { who: 'A', en: 'Could you make the latte in my own cup? I brought a tumbler.', ko: '라떼를 제 컵에 담아 주실 수 있나요? 텀블러를 가져왔어요.' },
        { who: 'B', en: 'Sure. We take fifty cents off for a reusable cup.', ko: '물론이죠. 재사용 컵은 50센트 할인해 드려요.' },
        { who: 'A', en: 'Nice. Could you rinse it first? It had tea this morning.', ko: '좋네요. 먼저 헹궈 주실 수 있나요? 아침에 차를 마셨어요.' },
        { who: 'B', en: 'No problem. Would you like the lid on or off?', ko: '문제없어요. 뚜껑은 닫아 드릴까요, 열어 드릴까요?' },
        { who: 'A', en: 'Lid on, please. I am taking the bus.', ko: '뚜껑 닫아 주세요. 버스를 탈 거예요.' },
        { who: 'B', en: 'All set. I put a sleeve on so it is not too hot.', ko: '다 됐습니다. 뜨겁지 않게 슬리브를 씌워 드렸어요.' },
      ],
      notes: [
        { tag: '패턴', title: 'take fifty cents off', body: '"~을 깎아 주다" — take + 금액 + off.' },
        { tag: '선택', title: 'the lid on or off', body: 'on or off 는 상태 선택을 묻는 짧은 표현입니다.' },
        { tag: '표현', title: 'All set.', body: '"다 됐어요" — 준비가 끝났을 때 쓰는 한마디입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "We take fifty cents ___ for a reusable cup."',
          options: ['off', 'out', 'down', 'away'],
          answer: 0,
          why: 'take money off = 값을 깎아 주다.',
        },
        {
          q: '"제 컵에 담아 주실 수 있나요?" 에 맞는 말은?',
          options: ['Could you make the latte in my own cup?', 'Could you make the latte to my own cup?', 'Could you put the latte on my cup?', 'Could you make the latte at my cup?'],
          answer: 0,
          why: '음료를 컵에 담는 것은 in my cup 입니다.',
        },
        {
          q: '"먼저 헹궈 주실 수 있나요?" 에 맞는 말은?',
          options: ['Could you rinse it first?', 'Could you rinse first it?', 'Could you washing it first?', 'Could you rinse it before first?'],
          answer: 0,
          why: 'rinse + 목적어 + first 어순입니다.',
        },
      ],
      real: {
        qEn: 'Order a drink in your own cup and ask two questions about it.',
        qKo: '내 컵에 음료를 주문하고 두 가지를 물어보세요.',
      },
    },
    {
      title: '자리에서 오래 일하기',
      scene: '카페 창가 — 노트북을 펴고 두 시간째 앉아 있다',
      art: 'cafe',
      roles: { a: '손님(나)', b: '바리스타' },
      dialog: [
        { who: 'A', en: 'Is it okay if I work here for another hour?', ko: '여기서 한 시간 더 일해도 될까요?' },
        { who: 'B', en: 'Of course. We only ask for one drink per two hours.', ko: '그럼요. 두 시간에 음료 하나만 주문해 주시면 돼요.' },
        { who: 'A', en: 'Then I will order another americano now.', ko: '그럼 지금 아메리카노 하나 더 주문할게요.' },
        { who: 'B', en: 'Do you need the outlet under the table? I can turn it on.', ko: '테이블 아래 콘센트 필요하세요? 켜 드릴 수 있어요.' },
        { who: 'A', en: 'That would help. My laptop is almost dead.', ko: '그러면 좋겠어요. 노트북 배터리가 거의 다 됐어요.' },
        { who: 'B', en: 'I turned it on. We close at eight, so I will give you a warning at seven forty.', ko: '켰어요. 8시에 닫아서 7시 40분에 미리 알려 드릴게요.' },
      ],
      notes: [
        { tag: '패턴', title: 'Is it okay if I ~?', body: '"~해도 될까요?" — 허락을 구하는 가장 흔한 틀입니다.' },
        { tag: '표현', title: 'My laptop is almost dead.', body: '배터리가 다 됐다는 뜻입니다. dead = 방전된.' },
        { tag: '미래', title: 'I will give you a warning', body: 'will 로 미래의 안내를 약속합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Is it okay ___ I work here for another hour?"',
          options: ['if', 'that', 'when', 'for'],
          answer: 0,
          why: 'Is it okay if I ~? 가 허락을 구하는 틀입니다.',
        },
        {
          q: '"배터리가 거의 다 됐어요" 에 맞는 말은?',
          options: ['My laptop is almost dead.', 'My laptop is almost die.', 'My laptop almost dies.', 'My laptop is nearly dead down.'],
          answer: 0,
          why: '배터리가 방전된 상태는 dead 입니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['We close at eight.', 'We closing at eight.', 'We are close at eight.', 'We close in eight.'],
          answer: 0,
          why: '정해진 영업시간은 현재형 close 로 말합니다.',
        },
      ],
      real: {
        qEn: 'Ask a café if you can keep working there, and order something.',
        qKo: '카페에 계속 일해도 되는지 묻고, 음료를 주문해 보세요.',
      },
    },
  ],
  'tour-transit': [
    {
      title: '막차를 놓칠 것 같을 때',
      scene: '지하철역 — 밤 11시 40분, 마지막 열차가 얼마 남지 않았다',
      art: 'transit',
      roles: { a: '여행객(나)', b: '역무원' },
      dialog: [
        { who: 'A', en: 'Is this the last train to the harbor? What time does it leave?', ko: '항구로 가는 마지막 열차인가요? 몇 시에 출발하나요?' },
        { who: 'B', en: 'It leaves in six minutes from platform three.', ko: '3번 승강장에서 6분 뒤에 출발합니다.' },
        { who: 'A', en: 'I need to buy a ticket first. Is there a machine on this floor?', ko: '먼저 표를 사야 하는데, 이 층에 발권기가 있나요?' },
        { who: 'B', en: 'There is one by the stairs, but it only takes cash today.', ko: '계단 옆에 하나 있는데 오늘은 현금만 받습니다.' },
        { who: 'A', en: 'I have no cash left. Can I pay on the train?', ko: '현금이 없어요. 열차에서 낼 수 있나요?' },
        { who: 'B', en: 'No, but I can let you through and you can pay at the harbor office.', ko: '안 되지만 제가 통과시켜 드릴 테니 항구 사무소에서 내시면 됩니다.' },
      ],
      notes: [
        { tag: '패턴', title: 'What time does it leave?', body: '정해진 시간표를 묻습니다. leave 는 출발하다입니다.' },
        { tag: '표현', title: 'It only takes cash.', body: '"현금만 받는다" — take 는 결제 수단을 받다입니다.' },
        { tag: '허락', title: 'I can let you through.', body: 'let + 사람 + through — "통과시키다".' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It leaves ___ six minutes."',
          options: ['in', 'after', 'at', 'since'],
          answer: 0,
          why: 'in + 기간 — "~ 뒤에"입니다.',
        },
        {
          q: '"현금만 받습니다" 에 맞는 말은?',
          options: ['It only takes cash.', 'It only receives cash only.', 'It takes only cash money.', 'It is only cash.'],
          answer: 0,
          why: 'take cash = 현금을 받다.',
        },
        {
          q: '"통과시켜 드릴게요" 에 맞는 말은?',
          options: ['I can let you through.', 'I can let you pass through it.', 'I can through you.', 'I can let through you.'],
          answer: 0,
          why: 'let somebody through — 목적어가 let 뒤에 옵니다.',
        },
      ],
      real: {
        qEn: 'Ask station staff about the last train and what to do without a ticket.',
        qKo: '역무원에게 막차 시간과 표 없이 탈 수 있는지 물어보세요.',
      },
    },
    {
      title: '교통카드 충전',
      scene: '지하철역 충전기 앞 — 카드 잔액이 0이다',
      art: 'transit',
      roles: { a: '여행객(나)', b: '역무원' },
      dialog: [
        { who: 'A', en: 'My card has no money on it. How do I add more?', ko: '카드에 잔액이 없어요. 어떻게 충전하나요?' },
        { who: 'B', en: 'Use the machine on your left, but it does not take foreign cards.', ko: '왼쪽 기계를 쓰세요. 다만 해외 카드는 받지 않습니다.' },
        { who: 'A', en: 'All I have is a foreign card and a twenty-dollar bill.', ko: '해외 카드와 20달러 지폐밖에 없어요.' },
        { who: 'B', en: 'The machine takes bills. Put it in and press the green button.', ko: '기계가 지폐는 받습니다. 넣고 초록 버튼을 누르세요.' },
        { who: 'A', en: 'It gave me change in coins. Can I use coins on the bus too?', ko: '거스름돈이 동전으로 나왔네요. 버스에서도 동전을 쓸 수 있나요?' },
        { who: 'B', en: 'Yes, but you need the exact fare. The driver does not give change.', ko: '네, 다만 요금이 정확해야 합니다. 기사가 거스름돈을 주지 않아요.' },
      ],
      notes: [
        { tag: '패턴', title: 'All I have is ~', body: '"내가 가진 것은 ~뿐" — 한정을 강조합니다.' },
        { tag: '표현', title: 'the exact fare', body: '정확한 요금. 교통에서 자주 쓰는 말입니다.' },
        { tag: '현재', title: 'The driver does not give change.', body: '정해진 규칙은 현재형으로 말합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "All I have ___ a foreign card."',
          options: ['is', 'are', 'have', 'was'],
          answer: 0,
          why: 'All I have 는 단수 취급해 is 를 씁니다.',
        },
        {
          q: '"거스름돈을 주지 않아요" 에 맞는 말은?',
          options: ['The driver does not give change.', 'The driver does not give changes.', 'The driver not gives change.', 'The driver gives not change.'],
          answer: 0,
          why: 'change 는 셀 수 없는 명사로 단수 취급합니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['How do I add more?', 'How I add more?', 'How do I adding more?', 'How to I add more?'],
          answer: 0,
          why: '의문문 How do I + 동사원형이 맞습니다.',
        },
      ],
      real: {
        qEn: 'Ask how to top up a transit card when your card does not work.',
        qKo: '교통카드가 안 될 때 어떻게 충전하는지 물어보세요.',
      },
    },
  ],
  'tour-shopping': [
    {
      title: '교환과 환불 규정',
      scene: '옷 가게 계산대 — 어제 산 재킷 단추가 떨어졌다',
      art: 'shopping',
      roles: { a: '손님(나)', b: '점원' },
      dialog: [
        { who: 'A', en: 'I bought this jacket yesterday and a button already came off.', ko: '어제 이 재킷을 샀는데 벌써 단추가 떨어졌어요.' },
        { who: 'B', en: 'Do you have the receipt? We can repair it or exchange it.', ko: '영수증 있으세요? 수선해 드리거나 교환해 드릴 수 있어요.' },
        { who: 'A', en: 'Here it is. I would prefer an exchange if you have the same size.', ko: '여기요. 같은 사이즈가 있으면 교환을 원해요.' },
        { who: 'B', en: 'We have one left in navy, but not in black.', ko: '남색은 한 개 남았는데 검정은 없어요.' },
        { who: 'A', en: 'Navy is fine. Could I also get the difference back if it is cheaper?', ko: '남색도 괜찮아요. 더 싸면 차액도 돌려받을 수 있나요?' },
        { who: 'B', en: 'It is the same price, so there is nothing to refund.', ko: '같은 가격이라 환불할 차액은 없습니다.' },
      ],
      notes: [
        { tag: '표현', title: 'come off', body: '(부품이) 떨어져 나가다. "A button came off."' },
        { tag: '패턴', title: 'I would prefer ~', body: '"~을 더 원한다" — 정중한 선호 표현입니다.' },
        { tag: '비교', title: 'the same price', body: '가격이 같다는 the same price. 비교급 없이 씁니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "A button already came ___."',
          options: ['off', 'out', 'down', 'away'],
          answer: 0,
          why: 'come off = 떨어져 나가다.',
        },
        {
          q: '"교환을 원해요" 에 맞는 말은?',
          options: ['I would prefer an exchange.', 'I would prefer to exchange it please want.', 'I prefer exchange more.', 'I want preferring an exchange.'],
          answer: 0,
          why: 'prefer + 명사 — "~을 더 선호하다".',
        },
        {
          q: '"차액을 돌려받다" 에 맞는 말은?',
          options: ['get the difference back', 'get back the different', 'take the difference return', 'receive the difference to back'],
          answer: 0,
          why: 'the difference = 차액. get A back = 돌려받다.',
        },
      ],
      real: {
        qEn: 'Return a broken item and ask for an exchange instead of a repair.',
        qKo: '고장 난 물건을 가져가 수선 대신 교환을 요청해 보세요.',
      },
    },
    {
      title: '택스 리펀드 서류',
      scene: '백화점 안내 데스크 — 출국 전 세금 환급을 받으려 한다',
      art: 'shopping',
      roles: { a: '손님(나)', b: '안내 직원' },
      dialog: [
        { who: 'A', en: 'I want to claim the tax refund for these purchases. What do I need?', ko: '이 물건들 세금 환급을 받고 싶어요. 무엇이 필요하죠?' },
        { who: 'B', en: 'You need the receipts, your passport, and the items themselves.', ko: '영수증과 여권, 그리고 물건 자체가 필요합니다.' },
        { who: 'A', en: 'The items are in my suitcase at the hotel. Is that a problem?', ko: '물건은 호텔 가방 안에 있어요. 문제가 되나요?' },
        { who: 'B', en: 'For this amount, yes. They may ask to see them at the airport.', ko: '이 금액이면 그렇습니다. 공항에서 확인을 요청할 수 있어요.' },
        { who: 'A', en: 'Then I will come back with everything. Does the form expire?', ko: '그럼 다 가지고 다시 올게요. 서류에 유효기간이 있나요?' },
        { who: 'B', en: 'You must submit it within ninety days of purchase.', ko: '구매일로부터 90일 안에 제출해야 합니다.' },
      ],
      notes: [
        { tag: '패턴', title: 'What do I need?', body: '필요한 것을 묻는 가장 간단한 표현입니다.' },
        { tag: '수동', title: 'may ask to see them', body: 'may 는 가능성, ask to see 는 "보여 달라고 하다"입니다.' },
        { tag: '기한', title: 'within ninety days of purchase', body: 'within + 기간 + of + 기준 시점 — "구매 후 90일 안".' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Submit it within ninety days ___ purchase."',
          options: ['of', 'from', 'after', 'since'],
          answer: 0,
          why: 'within + 기간 + of + 시점이 정해진 틀입니다.',
        },
        {
          q: '"서류에 유효기간이 있나요?" 에 가까운 말은?',
          options: ['Does the form expire?', 'Is the form expire?', 'Does the form has expiry?', 'The form expires it?'],
          answer: 0,
          why: 'expire 는 동사로 "만료되다"입니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['They may ask to see them.', 'They may ask seeing them.', 'They may to see them.', 'They ask may see them.'],
          answer: 0,
          why: 'ask to + 동사원형이 맞습니다.',
        },
      ],
      real: {
        qEn: 'Ask what you need for a tax refund and how long you have.',
        qKo: '세금 환급에 필요한 것과 기한을 물어보세요.',
      },
    },
  ],
  'tour-ticket': [
    {
      title: '비 때문에 투어가 취소되다',
      scene: '투어 매표소 — 우천으로 오후 투어가 취소됐다',
      art: 'tour',
      roles: { a: '여행객(나)', b: '투어 안내원' },
      dialog: [
        { who: 'A', en: 'I heard the afternoon tour is canceled because of the storm.', ko: '폭우 때문에 오후 투어가 취소됐다고 들었어요.' },
        { who: 'B', en: 'That is right. We can move you to tomorrow morning or refund you.', ko: '맞습니다. 내일 오전으로 옮겨 드리거나 환불해 드릴 수 있어요.' },
        { who: 'A', en: 'I fly home tomorrow afternoon. Is there any other option?', ko: '내일 오후에 집으로 가는 비행기를 타요. 다른 방법이 있나요?' },
        { who: 'B', en: 'There is an indoor walking tour tonight at seven.', ko: '오늘 밤 7시에 실내 도보 투어가 있습니다.' },
        { who: 'A', en: 'That works. Is it the same price?', ko: '그게 좋겠네요. 가격은 같은가요?' },
        { who: 'B', en: 'It is ten dollars cheaper, so I will refund the difference now.', ko: '10달러 더 저렴해서 차액을 지금 환불해 드릴게요.' },
      ],
      notes: [
        { tag: '수동', title: 'is canceled because of ~', body: '취소된 상태는 be + 과거분사. because of + 명사.' },
        { tag: '패턴', title: 'move you to ~', body: '"일정을 ~로 옮기다". "We can move you to tomorrow."' },
        { tag: '비교', title: 'ten dollars cheaper', body: '차이 + 비교급 — "10달러 더 싸다".' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The tour is canceled ___ the storm."',
          options: ['because of', 'because', 'due', 'for'],
          answer: 0,
          why: '뒤에 명사가 오면 because of 입니다.',
        },
        {
          q: '"내일 오전으로 옮겨 드릴 수 있어요" 에 맞는 말은?',
          options: ['We can move you to tomorrow morning.', 'We can move you for tomorrow morning.', 'We can move to you tomorrow morning.', 'We can change you tomorrow morning.'],
          answer: 0,
          why: 'move somebody to + 시점/장소.',
        },
        {
          q: '"10달러 더 싸다" 에 맞는 말은?',
          options: ['It is ten dollars cheaper.', 'It is cheaper ten dollars.', 'It is ten dollars cheap.', 'It is more cheap by ten dollars.'],
          answer: 0,
          why: '차이를 앞에 두고 비교급을 붙입니다.',
        },
      ],
      real: {
        qEn: 'Your tour was canceled by weather. Ask for another option or a refund.',
        qKo: '날씨 때문에 투어가 취소됐습니다. 다른 선택지나 환불을 요청해 보세요.',
      },
    },
    {
      title: '집결 장소를 찾지 못했을 때',
      scene: '광장 — 투어 출발 10분 전, 집결 장소를 못 찾았다',
      art: 'tour',
      roles: { a: '여행객(나)', b: '투어 안내원' },
      dialog: [
        { who: 'A', en: 'I am looking for the city tour meeting point. Is it near the fountain?', ko: '시티 투어 집결 장소를 찾고 있어요. 분수 근처인가요?' },
        { who: 'B', en: 'It is behind the fountain, next to the blue umbrella.', ko: '분수 뒤, 파란 우산 옆입니다.' },
        { who: 'A', en: 'I do not see any umbrella. Am I on the wrong side?', ko: '우산이 안 보여요. 제가 반대편에 있나요?' },
        { who: 'B', en: 'You are across the square. Walk toward the clock tower.', ko: '광장 건너편에 계시네요. 시계탑 쪽으로 걸어오세요.' },
        { who: 'A', en: 'I will be there in three minutes. Please do not leave without me.', ko: '3분이면 도착해요. 저 없이 출발하지 말아 주세요.' },
        { who: 'B', en: 'We will wait. The bus is still loading.', ko: '기다릴게요. 버스에 아직 타는 중입니다.' },
      ],
      notes: [
        { tag: '위치', title: 'next to the blue umbrella', body: 'next to / behind / across from — 위치를 말하는 기본 전치사구입니다.' },
        { tag: '패턴', title: 'Please do not leave without me.', body: 'do not + 동사원형으로 간곡히 부탁합니다.' },
        { tag: '진행', title: 'The bus is still loading.', body: '지금 진행 중인 상태를 알려 줍니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It is ___ the fountain."',
          options: ['behind', 'behind of', 'back', 'after'],
          answer: 0,
          why: 'behind 는 전치사로 그대로 씁니다.',
        },
        {
          q: '"저 없이 출발하지 말아 주세요" 에 맞는 말은?',
          options: ['Please do not leave without me.', 'Please do not leave except me.', 'Please leave not without me.', 'Please not leave me without.'],
          answer: 0,
          why: 'without me = 나 없이.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['I will be there in three minutes.', 'I will be there after three minutes.', 'I am there in three minutes later.', 'I will there in three minutes.'],
          answer: 0,
          why: 'in + 기간 — "~ 후에" 미래 시점입니다.',
        },
      ],
      real: {
        qEn: 'You cannot find the meeting point. Call the guide and ask for directions.',
        qKo: '집결 장소를 못 찾았습니다. 안내원에게 전화해 길을 물어보세요.',
      },
    },
  ],
  'tour-taxi': [
    {
      title: '요금이 예상보다 많이 나왔을 때',
      scene: '택시 안 — 호텔 앞, 미터기 금액이 예상의 두 배다',
      art: 'taxi',
      roles: { a: '승객(나)', b: '택시 기사' },
      dialog: [
        { who: 'A', en: 'Excuse me, the meter says forty, but the app showed twenty.', ko: '저기요, 미터기는 40인데 앱에는 20으로 나왔어요.' },
        { who: 'B', en: 'There was a traffic accident, so we took a longer road.', ko: '교통사고가 있어서 더 먼 길로 돌아왔습니다.' },
        { who: 'A', en: 'You should have told me before turning.', ko: '돌아가기 전에 말씀해 주셨어야죠.' },
        { who: 'B', en: 'You are right. I will charge the app price.', ko: '맞습니다. 앱 가격으로 받겠습니다.' },
        { who: 'A', en: 'Thank you. Can I pay by card?', ko: '고맙습니다. 카드로 낼 수 있나요?' },
        { who: 'B', en: 'The card reader is broken today. Cash only, if that is all right.', ko: '오늘 카드 단말기가 고장 났습니다. 괜찮으시면 현금만 받습니다.' },
      ],
      notes: [
        { tag: '조동사', title: 'You should have told me', body: '"말해 줬어야 했는데" — 과거의 아쉬움을 담은 표현입니다.' },
        { tag: '표현', title: 'charge the app price', body: 'charge 는 요금을 받다. "I will charge you forty."' },
        { tag: '조건', title: 'if that is all right', body: '상대의 양해를 구하는 짧은 조건절입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "You should have ___ me before turning."',
          options: ['told', 'tell', 'telling', 'tells'],
          answer: 0,
          why: 'should have + 과거분사 — 과거의 후회입니다.',
        },
        {
          q: '"앱 가격으로 받겠습니다" 에 맞는 말은?',
          options: ['I will charge the app price.', 'I will charge to the app price.', 'I will take charge the app price.', 'I will charge you the app price to pay.'],
          answer: 0,
          why: 'charge + 요금 — "~을 청구하다".',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['The card reader is broken today.', 'The card reader is break today.', 'The card reader has broken today now.', 'The card reader broken is today.'],
          answer: 0,
          why: '고장 난 상태는 is broken 입니다.',
        },
      ],
      real: {
        qEn: 'The taxi fare is much higher than the app said. Discuss it with the driver.',
        qKo: '택시 요금이 앱 가격보다 훨씬 높습니다. 기사와 이야기해 보세요.',
      },
    },
    {
      title: '목적지를 정확히 알려 주기',
      scene: '택시 안 — 같은 이름의 호텔이 두 곳이라 한다',
      art: 'taxi',
      roles: { a: '승객(나)', b: '택시 기사' },
      dialog: [
        { who: 'A', en: 'Please take me to the Riverside Hotel on Maple Street.', ko: '메이플가에 있는 리버사이드 호텔로 가 주세요.' },
        { who: 'B', en: 'There are two with that name. Which one is yours?', ko: '같은 이름이 두 곳 있습니다. 어느 쪽이세요?' },
        { who: 'A', en: 'The one next to the post office, not the one by the station.', ko: '우체국 옆 쪽이요. 역 옆 말고요.' },
        { who: 'B', en: 'That is the older building. Do you know the address number?', ko: '그쪽은 오래된 건물입니다. 번지 아세요?' },
        { who: 'A', en: 'It is 42. My booking says it is behind a small park.', ko: '42번이에요. 예약 정보에 작은 공원 뒤라고 나와 있어요.' },
        { who: 'B', en: 'I know it. I will drop you at the front gate.', ko: '알겠습니다. 정문에 내려 드리겠습니다.' },
      ],
      notes: [
        { tag: '패턴', title: 'The one next to ~', body: 'one 은 앞에 나온 명사를 대신합니다. "the one next to the post office".' },
        { tag: '표현', title: 'drop you at the front gate', body: 'drop somebody at + 장소 — "~에 내려 주다".' },
        { tag: '현재', title: 'My booking says ~', body: '문서·기록의 내용은 현재형 says 로 말합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The one ___ the post office."',
          options: ['next to', 'next', 'near to', 'beside of'],
          answer: 0,
          why: 'next to 가 "바로 옆에"입니다.',
        },
        {
          q: '"정문에 내려 주세요" 에 맞는 말은?',
          options: ['Drop me at the front gate.', 'Drop me to the front gate.', 'Drop me in the front gate.', 'Let me drop at the front gate.'],
          answer: 0,
          why: 'drop somebody at + 장소입니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['Which one is yours?', 'Which one is your?', 'What one is yours?', 'Which one yours is?'],
          answer: 0,
          why: '소유대명사 yours 를 씁니다.',
        },
      ],
      real: {
        qEn: 'Give a taxi driver clear directions to a place with a similar name.',
        qKo: '비슷한 이름의 장소가 있을 때 택시 기사에게 정확히 알려 주세요.',
      },
    },
  ],
  'tour-pharmacy': [
    {
      title: '증상을 설명하고 약을 고르기',
      scene: '약국 — 여행 중 배가 아프고 열이 난다',
      art: 'pharmacy',
      roles: { a: '여행객(나)', b: '약사' },
      dialog: [
        { who: 'A', en: 'I have had a stomachache since this morning and a slight fever.', ko: '아침부터 배가 아프고 열이 조금 있어요.' },
        { who: 'B', en: 'Have you eaten anything unusual? Any allergies?', ko: '뭔가 낯선 음식을 드셨나요? 알레르기는요?' },
        { who: 'A', en: 'I had street food last night. I am allergic to penicillin.', ko: '어젯밤 길거리 음식을 먹었어요. 페니실린 알레르기가 있어요.' },
        { who: 'B', en: 'Then this tablet is safe. Take one after each meal.', ko: '그럼 이 정제가 안전합니다. 식사 후에 하나씩 드세요.' },
        { who: 'A', en: 'Can I drink coffee with it? I have a long train ride today.', ko: '이 약과 커피를 마셔도 되나요? 오늘 기차를 오래 타야 해요.' },
        { who: 'B', en: 'Skip the coffee today. And see a doctor if the fever goes up tonight.', ko: '오늘은 커피를 피하세요. 오늘 밤 열이 오르면 의사를 만나세요.' },
      ],
      notes: [
        { tag: '현재완료', title: 'I have had a stomachache since this morning', body: 'since + 시점 — 그때부터 지금까지 이어진 증상입니다.' },
        { tag: '복용', title: 'Take one after each meal.', body: '약을 먹는 것은 take. after each meal = 매 식사 후.' },
        { tag: '조건', title: 'if the fever goes up', body: 'go up 은 수치가 오르다. "if the fever goes up tonight".' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I have had a stomachache ___ this morning."',
          options: ['since', 'for', 'from', 'during'],
          answer: 0,
          why: 'since + 시점, for + 기간입니다.',
        },
        {
          q: '"식사 후에 하나씩 드세요" 에 맞는 말은?',
          options: ['Take one after each meal.', 'Eat one after each meal.', 'Take one after all meals each.', 'Drink one after every meals.'],
          answer: 0,
          why: '약은 take 로 말합니다.',
        },
        {
          q: '"열이 오르면" 에 맞는 말은?',
          options: ['if the fever goes up', 'if the fever goes high', 'if the fever rises up', 'if the fever is up going'],
          answer: 0,
          why: 'go up = 수치가 오르다.',
        },
      ],
      real: {
        qEn: 'Describe your symptoms at a pharmacy and ask how to take the medicine.',
        qKo: '약국에서 증상을 설명하고 약 복용법을 물어보세요.',
      },
    },
    {
      title: '처방전 없이 살 수 있는지',
      scene: '약국 — 감기약을 사려는데 처방전을 요구한다',
      art: 'pharmacy',
      roles: { a: '여행객(나)', b: '약사' },
      dialog: [
        { who: 'A', en: 'Do I need a prescription for this cough syrup?', ko: '이 기침약은 처방전이 필요한가요?' },
        { who: 'B', en: 'Not for a small bottle, but the stronger one needs one.', ko: '작은 병은 필요 없지만 더 센 것은 처방전이 필요합니다.' },
        { who: 'A', en: 'I only need three days of medicine. Which one should I take?', ko: '사흘치만 필요해요. 어느 것을 먹어야 하나요?' },
        { who: 'B', en: 'Take the small bottle. It is gentler on the stomach.', ko: '작은 병을 드세요. 위에 더 부드럽습니다.' },
        { who: 'A', en: 'Does it make you sleepy? I have to drive tonight.', ko: '졸음이 오나요? 오늘 밤 운전해야 해서요.' },
        { who: 'B', en: 'The daytime one does not. Take the night one only at bedtime.', ko: '낮용은 괜찮습니다. 밤용은 잘 때만 드세요.' },
      ],
      notes: [
        { tag: '패턴', title: 'Do I need a prescription for ~?', body: '처방전 필요 여부를 묻는 기본 표현입니다.' },
        { tag: '표현', title: 'make you sleepy', body: 'make + 사람 + 형용사 — "~하게 만들다".' },
        { tag: '명령', title: 'Take the night one only at bedtime.', body: 'one 은 앞의 약을 대신합니다. only 로 제한을 분명히 합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Does it make you ___?"',
          options: ['sleepy', 'sleep', 'sleeping', 'asleep'],
          answer: 0,
          why: 'make + 목적어 + 형용사 — sleepy 가 맞습니다.',
        },
        {
          q: '"처방전이 필요한가요?" 에 맞는 말은?',
          options: ['Do I need a prescription?', 'Do I need prescription it?', 'Am I need a prescription?', 'Need I a prescription?'],
          answer: 0,
          why: 'Do I need ~? 가 자연스러운 의문문입니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['I only need three days of medicine.', 'I need only three days medicine.', 'I only need medicine of three days.', 'I need three days of medicines only.'],
          answer: 0,
          why: 'three days of medicine — 기간 + of + 명사.',
        },
      ],
      real: {
        qEn: 'Ask a pharmacist whether you need a prescription and which option is safer.',
        qKo: '약사에게 처방전이 필요한지, 어느 쪽이 더 안전한지 물어보세요.',
      },
    },
  ],
  'tour-smalltalk': [
    {
      title: '날씨와 추천 메뉴',
      scene: '시장 골목 — 옆 사람이 같은 가게를 기다린다',
      art: 'street',
      roles: { a: '여행객(나)', b: '현지인' },
      dialog: [
        { who: 'B', en: 'This line is longer than usual. Must be the weather.', ko: '줄이 평소보다 길네요. 날씨 때문인가 봐요.' },
        { who: 'A', en: 'It is perfect today. Not too hot, not too cold.', ko: '오늘은 완벽해요. 덥지도 춥지도 않고요.' },
        { who: 'B', en: 'First time here? The noodles are worth the wait.', ko: '처음 오셨어요? 국수는 기다릴 만해요.' },
        { who: 'A', en: 'Then what should I order? I cannot read the menu.', ko: '그럼 뭘 주문해야 하죠? 메뉴를 못 읽겠어요.' },
        { who: 'B', en: 'Get the beef noodles, and ask for less chili if you are not used to it.', ko: '소고기 국수를 시키고, 익숙하지 않으면 고추는 덜 넣어 달라고 하세요.' },
        { who: 'A', en: 'Thank you. I will try that and report back.', ko: '고맙습니다. 그걸로 먹어 보고 결과를 알려 드릴게요.' },
      ],
      notes: [
        { tag: '추측', title: 'Must be the weather.', body: 'must be 는 강한 추측 — "날씨 때문인가 봐".' },
        { tag: '표현', title: 'worth the wait', body: '"기다릴 만하다" — worth + 명사.' },
        { tag: '패턴', title: 'be used to ~', body: '"~에 익숙하다". be used to + 명사/-ing 입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The noodles are worth the ___."',
          options: ['wait', 'waiting for', 'to wait', 'waited'],
          answer: 0,
          why: 'worth the wait — "기다릴 만하다".',
        },
        {
          q: '"날씨 때문인가 봐요" 에 가까운 말은?',
          options: ['Must be the weather.', 'Must the weather be.', 'It must the weather.', 'The weather must.'],
          answer: 0,
          why: 'Must be ~ 는 강한 추측의 짧은 표현입니다.',
        },
        {
          q: '"익숙하지 않으면" 에 맞는 말은?',
          options: ['if you are not used to it', 'if you do not used to it', 'if you are not use to it', 'if you not used it'],
          answer: 0,
          why: 'be used to — "익숙하다"입니다.',
        },
      ],
      real: {
        qEn: 'Start a conversation with a local while waiting in line.',
        qKo: '줄을 서서 기다리며 현지인과 대화를 시작해 보세요.',
      },
    },
    {
      title: '사진을 부탁하고 근처 명소 묻기',
      scene: '전망대 — 사진을 찍어 줄 사람을 찾는다',
      art: 'street',
      roles: { a: '여행객(나)', b: '현지인' },
      dialog: [
        { who: 'A', en: 'Excuse me, could you take a picture of us with the bridge behind?', ko: '실례합니다, 뒤에 다리가 보이게 저희 사진 좀 찍어 주시겠어요?' },
        { who: 'B', en: 'Sure. Stand a little to the left so the light is better.', ko: '그럼요. 빛이 더 좋게 조금 왼쪽으로 서세요.' },
        { who: 'A', en: 'Like this? Should I press anything?', ko: '이렇게요? 뭘 눌러야 하나요?' },
        { who: 'B', en: 'No, just hold still. I will take three so you can choose.', ko: '아니요, 그냥 가만히 계세요. 고르실 수 있게 세 장 찍을게요.' },
        { who: 'A', en: 'Thank you. Is there a good café near here?', ko: '고맙습니다. 이 근처에 괜찮은 카페가 있나요?' },
        { who: 'B', en: 'Two streets down, on the corner. Ask for the window seat.', ko: '두 블록 아래 모퉁이에 있어요. 창가 자리를 달라고 하세요.' },
      ],
      notes: [
        { tag: '요청', title: 'Could you take a picture of us?', body: '사진 부탁은 could you + 동사원형으로 정중하게 합니다.' },
        { tag: '위치', title: 'Two streets down, on the corner.', body: 'down 은 "아래로" — 거리 방향을 나타냅니다.' },
        { tag: '목적', title: 'so you can choose', body: 'so + 주어 + can — "고를 수 있게".' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Could you take a picture ___ us?"',
          options: ['of', 'for to', 'about', 'with'],
          answer: 0,
          why: 'a picture of us — "우리 사진".',
        },
        {
          q: '"조금 왼쪽으로 서세요" 에 맞는 말은?',
          options: ['Stand a little to the left.', 'Stand a little in the left.', 'Stand little left.', 'Stand to left a little.'],
          answer: 0,
          why: 'to the left = 왼쪽으로.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['Is there a good café near here?', 'Is there good café near?', 'Is a good café near here?', 'There is a good café near here?'],
          answer: 0,
          why: 'Is there ~? 의문문 어순입니다.',
        },
      ],
      real: {
        qEn: 'Ask a stranger for a photo and for a place to eat nearby.',
        qKo: '낯선 사람에게 사진을 부탁하고 근처 식당도 물어보세요.',
      },
    },
  ],
};

/** feel 모드 보강 세트 — tutorial-feel.ts 가 이어 붙인다 */
export const FEEL_EXTRA_V350: Record<string, TutorialVariant[]> = {
  'feel-good': [
    {
      title: '십 년 만에 만난 친구',
      scene: '기차역 — 십 년 만에 만난 친구와 포옹한다',
      art: 'memory',
      roles: { a: '나', b: 'Hyun(친구)' },
      dialog: [
        { who: 'A', en: 'You have not changed at all. I was worried you would.', ko: '너 하나도 안 변했네. 변했을까 봐 걱정했어.' },
        { who: 'B', en: 'Ten years is a long time. How do you feel?', ko: '10년이면 긴 시간인데. 기분이 어때?' },
        { who: 'A', en: 'Honestly, relieved. I thought we would have nothing to say.', ko: '솔직히 안심됐어. 할 말이 없을 줄 알았거든.' },
        { who: 'B', en: 'And now?', ko: '그런데 지금은?' },
        { who: 'A', en: 'Now I remember why we were friends. It came back in five minutes.', ko: '이제 왜 친구였는지 알겠어. 5분 만에 다 돌아왔어.' },
        { who: 'B', en: 'Then let us not wait another ten years.', ko: '그럼 또 10년은 기다리지 말자.' },
      ],
      notes: [
        { tag: '패턴', title: 'worried you would', body: 'worry (that) + would — 과거에 걱정했던 내용입니다.' },
        { tag: '감정', title: 'relieved', body: '"안심한" — 걱정이 풀린 감정입니다. I felt relieved.' },
        { tag: '표현', title: 'It came back in five minutes.', body: '"5분 만에 돌아왔다" — 감각이 되살아났다는 뜻입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I was worried you ___ change."',
          options: ['would', 'will', 'are', 'did'],
          answer: 0,
          why: '과거의 걱정은 would 로 받습니다.',
        },
        {
          q: '"안심됐어" 에 맞는 말은?',
          options: ['I felt relieved.', 'I felt relieving.', 'I was relief.', 'I felt relax.'],
          answer: 0,
          why: '사람의 감정은 -ed — relieved 입니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['You have not changed at all.', 'You did not change at all now.', 'You have not change at all.', 'You not changed at all.'],
          answer: 0,
          why: '지금까지의 상태는 현재완료 have not changed 입니다.',
        },
      ],
      real: {
        qEn: 'Describe meeting an old friend after many years and how it felt.',
        qKo: '오랜만에 만난 친구와의 만남과 그때 기분을 말해 보세요.',
      },
    },
    {
      title: '처음으로 5킬로미터를 뛴 날',
      scene: '강변 — 운동 기록 앱을 보며 숨을 고른다',
      art: 'hobby',
      roles: { a: '나', b: 'Jin(러닝 친구)' },
      dialog: [
        { who: 'A', en: 'I ran five kilometers without stopping. First time in my life.', ko: '한 번도 안 멈추고 5킬로미터를 뛰었어. 태어나서 처음.' },
        { who: 'B', en: 'That is huge. How did it feel at the end?', ko: '대단한데. 끝날 때 기분이 어땠어?' },
        { who: 'A', en: 'My legs were burning, but I was smiling like a kid.', ko: '다리가 불타는 것 같았는데 아이처럼 웃고 있었어.' },
        { who: 'B', en: 'What made you keep going?', ko: '계속 뛰게 만든 건 뭐였어?' },
        { who: 'A', en: 'I told myself I could stop after the next tree. Then the next one.', ko: '다음 나무까지 뛰면 멈춰도 된다고 스스로에게 말했어. 그러고는 또 다음 나무.' },
        { who: 'B', en: 'Small goals. That is how everyone finishes.', ko: '작은 목표들. 다들 그렇게 완주해.' },
      ],
      notes: [
        { tag: '현재완료', title: 'First time in my life.', body: '경험을 강조하는 짧은 문장입니다.' },
        { tag: '감정', title: 'My legs were burning', body: '신체 감각은 진행형으로 생생하게 표현합니다.' },
        { tag: '패턴', title: 'I told myself ~', body: '"스스로에게 말했다" — 자기 대화를 표현합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I told ___ I could stop after the next tree."',
          options: ['myself', 'me', 'my self', 'mine'],
          answer: 0,
          why: '재귀대명사 myself 가 맞습니다.',
        },
        {
          q: '"다리가 불타는 것 같았어" 에 맞는 말은?',
          options: ['My legs were burning.', 'My legs were burnt.', 'My legs burned me.', 'My legs had burn.'],
          answer: 0,
          why: '지속된 감각은 과거진행 were burning 입니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['I ran five kilometers without stopping.', 'I ran five kilometers without stop.', 'I ran five kilometers no stopping.', 'I ran five kilometer without stopping.'],
          answer: 0,
          why: 'without + 동사-ing — without stopping.',
        },
      ],
      real: {
        qEn: 'Tell a friend about a small achievement you are proud of and how you did it.',
        qKo: '스스로 자랑스러운 작은 성취와 어떻게 해냈는지 친구에게 말해 보세요.',
      },
    },
  ],
  'feel-mixed': [
    {
      title: '좋았지만 아쉬웠던 여행',
      scene: '공항 라운지 — 귀국길에 여행을 돌아본다',
      art: 'travel',
      roles: { a: '나', b: 'Mina(동료)' },
      dialog: [
        { who: 'A', en: 'The trip was great overall, but the last day was a mess.', ko: '여행은 전반적으로 좋았는데 마지막 날이 엉망이었어.' },
        { who: 'B', en: 'What happened on the last day?', ko: '마지막 날 무슨 일이 있었어?' },
        { who: 'A', en: 'Our train was canceled, so we missed the museum we booked.', ko: '기차가 취소돼서 예약한 박물관을 못 갔어.' },
        { who: 'B', en: 'That must have been disappointing.', ko: '정말 아쉬웠겠다.' },
        { who: 'A', en: 'It was. But we ended up at a tiny noodle shop and met the owner.', ko: '그랬어. 그런데 결국 작은 국수집에 갔고 사장님을 만났어.' },
        { who: 'B', en: 'So the worst day gave you the best story.', ko: '그럼 최악의 날이 최고의 이야기를 준 거네.' },
      ],
      notes: [
        { tag: '패턴', title: 'great overall, but ~', body: '전체 평가 + 예외 — 균형 잡힌 감정을 말하는 틀입니다.' },
        { tag: '추측', title: 'must have been disappointing', body: '"분명 ~했겠다" — 상대 감정을 헤아리는 표현입니다.' },
        { tag: '표현', title: 'end up ~ing', body: '"결국 ~하게 되다". "We ended up at a noodle shop."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "We ___ up at a tiny noodle shop."',
          options: ['ended', 'end', 'finishing', 'went'],
          answer: 0,
          why: 'end up + 장소/-ing — "결국 ~하게 되다".',
        },
        {
          q: '"아쉬웠겠다" 에 맞는 말은?',
          options: ['That must have been disappointing.', 'That must be disappoint.', 'That must have disappoint you.', 'That should have disappointing.'],
          answer: 0,
          why: 'must have been + -ing 형용사가 맞습니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['The trip was great overall.', 'The trip was great all over.', 'The trip was overall great trip.', 'The trip great was overall.'],
          answer: 0,
          why: 'overall 은 문장 끝에서 "전반적으로"를 나타냅니다.',
        },
      ],
      real: {
        qEn: 'Describe a trip that was good overall but had one disappointing part.',
        qKo: '전반적으로 좋았지만 한 부분이 아쉬웠던 여행을 말해 보세요.',
      },
    },
    {
      title: '기대와 달랐던 식당',
      scene: '식당 앞 — 예약까지 했는데 분위기가 예상과 다르다',
      art: 'restaurant',
      roles: { a: '나', b: 'Mina(동료)' },
      dialog: [
        { who: 'A', en: 'The reviews said it was quiet, but it is louder than a market.', ko: '후기에는 조용하다고 했는데 시장보다 시끄러워.' },
        { who: 'B', en: 'Do you want to leave and find another place?', ko: '나가서 다른 데를 찾을래?' },
        { who: 'A', en: 'We already ordered. Let us see how the food is.', ko: '이미 주문했어. 음식이 어떤지 보자.' },
        { who: 'B', en: 'And if it is good?', ko: '좋으면?' },
        { who: 'A', en: 'Then I will admit I was wrong about the noise.', ko: '그럼 소음에 대해 내가 틀렸다고 인정할게.' },
        { who: 'B', en: 'That is a fair deal.', ko: '공정한 거래네.' },
      ],
      notes: [
        { tag: '비교', title: 'louder than a market', body: '비교급으로 불만을 생생하게 표현합니다.' },
        { tag: '제안', title: 'Do you want to leave?', body: '함께 결정할 때 쓰는 가장 흔한 제안입니다.' },
        { tag: '패턴', title: 'I was wrong about ~', body: '"~에 대해 내가 틀렸다" — 인정하는 표현입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It is louder ___ a market."',
          options: ['than', 'then', 'as', 'that'],
          answer: 0,
          why: '비교급 louder 뒤에는 than 입니다.',
        },
        {
          q: '"음식이 어떤지 보자" 에 맞는 말은?',
          options: ['Let us see how the food is.', 'Let us see how is the food.', 'Let us see what the food is like it.', 'Let us look how food is.'],
          answer: 0,
          why: '간접의문문은 평서문 어순(how the food is)입니다.',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['We already ordered.', 'We ordered already it.', 'We have order already.', 'We did already order.'],
          answer: 0,
          why: 'already 는 과거 동사와 함께 자연스럽게 쓰입니다.',
        },
      ],
      real: {
        qEn: 'A place did not match its reviews. Say what you expected and what you found.',
        qKo: '후기와 달랐던 장소에 대해 기대와 실제를 말해 보세요.',
      },
    },
  ],
  'feel-switch': [
    {
      title: '내 이야기에서 상대 근황으로',
      scene: '카페 — 내 근황을 말하다가 상대에게 넘긴다',
      art: 'cafe',
      roles: { a: '나', b: 'Daniel(친구)' },
      dialog: [
        { who: 'A', en: 'That is what my week looked like. Enough about me — how about you?', ko: '내 한 주는 그랬어. 내 이야기는 여기까지, 넌 어때?' },
        { who: 'B', en: 'Busy, but in a good way. I started a new project.', ko: '바쁜데 좋은 쪽으로 바빠. 새 프로젝트를 시작했어.' },
        { who: 'A', en: 'Tell me more. What kind of project?', ko: '더 말해 봐. 어떤 프로젝트야?' },
        { who: 'B', en: 'A small bakery is opening near my office, and I am helping with the menu.', ko: '회사 근처에 작은 빵집이 문을 여는데 메뉴를 돕고 있어.' },
        { who: 'A', en: 'That sounds like you. You have always been good with food.', ko: '너답다. 넌 원래 음식에 재능 있잖아.' },
        { who: 'B', en: 'Come by next week and tell me what you think.', ko: '다음 주에 와서 어떻게 생각하는지 말해 줘.' },
      ],
      notes: [
        { tag: '전환', title: 'Enough about me — how about you?', body: '주제를 상대에게 넘기는 가장 자연스러운 표현입니다.' },
        { tag: '패턴', title: 'Tell me more.', body: '"더 이야기해 줘" — 상대의 이야기를 이어 가게 합니다.' },
        { tag: '표현', title: 'That sounds like you.', body: '"너답다" — 상대의 성향을 확인하는 말입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Enough ___ me — how about you?"',
          options: ['about', 'of', 'for', 'on'],
          answer: 0,
          why: 'Enough about me 가 정해진 표현입니다.',
        },
        {
          q: '"어떤 프로젝트야?" 에 맞는 말은?',
          options: ['What kind of project?', 'What kind project?', 'Which kind of a project is?', 'What a kind of project?'],
          answer: 0,
          why: 'What kind of + 명사 — "어떤 종류의 ~".',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['You have always been good with food.', 'You always are good in food.', 'You have always good with food.', 'You were always good at the food.'],
          answer: 0,
          why: 'have always been good with + 명사가 자연스럽습니다.',
        },
      ],
      real: {
        qEn: 'Finish talking about yourself and ask the other person about their week.',
        qKo: '내 이야기를 마무리하고 상대의 한 주를 물어보세요.',
      },
    },
    {
      title: '무거운 이야기에서 가볍게',
      scene: '퇴근길 — 힘든 이야기가 끝난 뒤',
      art: 'street',
      roles: { a: '나', b: 'Daniel(친구)' },
      dialog: [
        { who: 'A', en: 'Anyway, that is the heavy part. Let us talk about something lighter.', ko: '아무튼 무거운 이야기는 여기까지. 더 가벼운 얘기 하자.' },
        { who: 'B', en: 'Good idea. Did you see the game last night?', ko: '좋아. 어젯밤 경기 봤어?' },
        { who: 'A', en: 'I fell asleep at halftime. Tell me what I missed.', ko: '전반에 잠들었어. 뭘 놓쳤는지 말해 줘.' },
        { who: 'B', en: 'Two goals in five minutes. You missed everything.', ko: '5분에 두 골이 나왔어. 다 놓쳤네.' },
        { who: 'A', en: 'Of course I did. That is my luck.', ko: '그럼 그렇지. 내 운이 원래 그래.' },
        { who: 'B', en: 'Next time, watch with me and stay awake.', ko: '다음엔 나랑 같이 보고 깨어 있어.' },
      ],
      notes: [
        { tag: '전환', title: 'Let us talk about something lighter.', body: '무거운 주제를 부드럽게 바꾸는 표현입니다.' },
        { tag: '표현', title: 'That is my luck.', body: '"내 운이 원래 그래" — 체념을 웃음으로 넘깁니다.' },
        { tag: '패턴', title: 'Tell me what I missed.', body: 'what 절이 tell 의 목적어입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Tell me what I ___."',
          options: ['missed', 'miss', 'missing', 'misses'],
          answer: 0,
          why: '과거에 놓친 것은 missed 입니다.',
        },
        {
          q: '"더 가벼운 얘기 하자" 에 맞는 말은?',
          options: ['Let us talk about something lighter.', 'Let us talk lighter something.', 'Let us talk something more light.', 'Let us talking about lighter.'],
          answer: 0,
          why: 'talk about something + 형용사 — "더 가벼운 것".',
        },
        {
          q: '가장 자연스러운 말은?',
          options: ['I fell asleep at halftime.', 'I fell sleep at halftime.', 'I felt asleep at halftime.', 'I fall asleep at halftime.'],
          answer: 0,
          why: 'fall asleep 의 과거는 fell asleep 입니다.',
        },
      ],
      real: {
        qEn: 'Move a heavy conversation to a lighter topic without sounding rude.',
        qKo: '무례하지 않게 무거운 대화를 가벼운 주제로 바꿔 보세요.',
      },
    },
  ],
};
