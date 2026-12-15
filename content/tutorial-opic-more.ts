/**
 * 튜토리얼 OPIC — 상황 대화 7세트씩 더, 유형별 흐름 9개씩 더.
 * 상황(6) × 대화 10세트 · 유형(6) × 흐름 10개(중요 표현·연습·실전 질문)로 36개 조합 모두 10세트가 된다.
 */

import type { TutorialNote, TutorialQuestion, TutorialQuiz } from '../src/data/tutorial';
import type { OpicSituationSet } from './tutorial-opic-variants';

/** 상황별 추가 대화 세트 7개 (기존 기본 1 + 기존 추가 2 + 여기 7 = 10) */
export const SITUATION_MORE: Record<string, OpicSituationSet[]> = {
  home: [
    {
      scene: 'OPIc 시험장 — 반려동물과 함께 사는 집 이야기',
      art: 'room',
      dialog: [
        { who: 'A', en: 'Do you have any pets at home?', ko: '집에서 반려동물을 키우나요?' },
        { who: 'B', en: 'I have a small dog, and he follows me from room to room all day.', ko: '작은 강아지가 있는데 하루 종일 방마다 따라다녀요.' },
        { who: 'A', en: 'Where does he usually sleep?', ko: '보통 어디서 자나요?' },
        { who: 'B', en: 'In a basket next to my desk, so he can watch me working.', ko: '제 책상 옆 바구니에서 자요, 그러면 제가 일하는 걸 볼 수 있거든요.' },
        { who: 'A', en: 'Does he change how you use the apartment?', ko: '강아지 때문에 집을 쓰는 방식이 달라지나요?' },
        { who: 'B', en: 'A lot — I keep the floor clear and I walk him twice a day, rain or not.', ko: '많이 달라져요. 바닥을 비워 두고, 비가 오든 안 오든 하루 두 번 산책해요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 집에서 가장 좋아하는 공간 묘사',
      art: 'room',
      dialog: [
        { who: 'A', en: 'Which part of your home do you like the most?', ko: '집에서 어느 공간이 가장 좋나요?' },
        { who: 'B', en: 'The window seat in the living room — it gets sun from eleven to three.', ko: '거실 창가 자리요. 11시부터 3시까지 햇빛이 들어와요.' },
        { who: 'A', en: 'What do you usually do there?', ko: '거기서 보통 뭘 하나요?' },
        { who: 'B', en: 'I read, or just sit with a cup of tea and watch the street below.', ko: '책을 읽거나, 차 한 잔 들고 아래 거리를 봐요.' },
        { who: 'A', en: 'Is there anything you would add to it?', ko: '거기에 뭔가 더하고 싶은 게 있나요?' },
        { who: 'B', en: 'A taller plant, so the light makes patterns on the wall.', ko: '키 큰 화분 하나요. 그러면 햇빛이 벽에 무늬를 만들어 줄 거예요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 이웃과 있었던 문제와 해결',
      art: 'room',
      dialog: [
        { who: 'A', en: 'Have you ever had a problem with a neighbour?', ko: '이웃과 문제가 있었던 적 있나요?' },
        { who: 'B', en: 'Yes, the family upstairs played the piano late at night for a month.', ko: '네, 한 달 동안 윗집에서 밤늦게 피아노를 쳤어요.' },
        { who: 'A', en: 'How did you handle it?', ko: '어떻게 해결했나요?' },
        { who: 'B', en: 'I wrote a short note and left it at their door instead of complaining to the manager.', ko: '관리실에 항의하는 대신 짧은 편지를 써서 문앞에 놓았어요.' },
        { who: 'A', en: 'Did it work?', ko: '효과가 있었나요?' },
        { who: 'B', en: 'It did — they came down to apologise and now they finish by nine.', ko: '그랬어요. 내려와서 사과했고 이제는 9시 전에 끝내요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 주방에서 요리하는 시간 이야기',
      art: 'room',
      dialog: [
        { who: 'A', en: 'How often do you cook at home?', ko: '집에서 요리는 얼마나 자주 하나요?' },
        { who: 'B', en: 'Almost every evening, though I have one lazy day a week.', ko: '거의 매일 저녁에 해요. 일주일에 하루는 그냥 쉬는 날이 있지만요.' },
        { who: 'A', en: 'What is your kitchen like?', ko: '주방은 어떤가요?' },
        { who: 'B', en: "It's small — one counter, two burners, and a fridge that hides in the corner.", ko: '작아요. 조리대 하나, 버너 두 개, 구석에 숨은 냉장고가 전부예요.' },
        { who: 'A', en: 'What do you usually make there?', ko: '주로 무엇을 만드나요?' },
        { who: 'B', en: 'Simple things: soup, rice bowls, and one-pan pasta when I am tired.', ko: '간단한 것들이요. 국, 덮밥, 피곤할 때는 한 팬 파스타요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 집에서 일하는 공간 묘사',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'Do you ever work from home?', ko: '재택근무를 하나요?' },
        { who: 'B', en: 'Two days a week, so I made a small corner for work.', ko: '일주일에 이틀이어서 작은 업무 공간을 만들었어요.' },
        { who: 'A', en: 'Describe the space to me.', ko: '그 공간을 설명해 주세요.' },
        { who: 'B', en: 'A narrow desk by the wall, a lamp above it, and headphones hanging on the chair.', ko: '벽에 붙은 좁은 책상, 그 위 조명, 의자에 걸린 헤드폰이 있어요.' },
        { who: 'A', en: 'What makes it good for working?', ko: '왜 일하기 좋은가요?' },
        { who: 'B', en: "It faces a wall, so I cannot see the television or the kitchen from there.", ko: '벽을 보고 있어서 거기서는 TV나 주방이 안 보여요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 동네 산책 코스 이야기',
      art: 'street',
      dialog: [
        { who: 'A', en: 'Is there a good place to walk near your home?', ko: '집 근처에 걷기 좋은 곳이 있나요?' },
        { who: 'B', en: 'There is a small river path ten minutes away, and it is quiet in the morning.', ko: '10분 거리에 작은 강변길이 있는데 아침에는 조용해요.' },
        { who: 'A', en: 'What do you see along the way?', ko: '가는 길에 뭐가 보이나요?' },
        { who: 'B', en: 'Old houses, two bridges, and a bakery that opens at seven.', ko: '오래된 집들, 다리 두 개, 7시에 문 여는 빵집이 있어요.' },
        { who: 'A', en: 'How long is the walk?', ko: '산책은 얼마나 걸리나요?' },
        { who: 'B', en: 'About forty minutes if I go to the far bridge and come back.', ko: '먼 다리까지 갔다 오면 40분쯤 걸려요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 이사하고 달라진 점',
      art: 'room',
      dialog: [
        { who: 'A', en: 'How is your current home different from your last one?', ko: '지금 집은 전에 살던 곳과 어떻게 다른가요?' },
        { who: 'B', en: 'It is smaller, but it is much closer to the subway and to my parents.', ko: '더 작지만 지하철과 부모님 댁에서 훨씬 가까워요.' },
        { who: 'A', en: 'What did you have to give up?', ko: '무엇을 포기해야 했나요?' },
        { who: 'B', en: 'The balcony and the big kitchen, which I still miss.', ko: '베란다와 큰 주방이요. 아직도 그립네요.' },
        { who: 'A', en: 'Has anything surprised you?', ko: '의외였던 점이 있나요?' },
        { who: 'B', en: 'The neighbours are much friendlier here, so the building feels warmer.', ko: '여기는 이웃이 훨씬 친절해서 건물이 더 따뜻하게 느껴져요.' },
      ],
    },
  ],
  cafe: [
    {
      scene: 'OPIc 시험장 — 자주 가는 카페의 메뉴 이야기',
      art: 'cafe',
      dialog: [
        { who: 'A', en: 'What do you usually order at cafés?', ko: '카페에서 보통 무엇을 주문하나요?' },
        { who: 'B', en: 'A flat white in the morning and a cold brew in the afternoon.', ko: '아침에는 플랫 화이트, 오후에는 콜드브루요.' },
        { who: 'A', en: 'Do you ever order food there?', ko: '음식도 시키나요?' },
        { who: 'B', en: 'Only when I skip lunch — their egg sandwich is enough for me.', ko: '점심을 걸렀을 때만요. 그 집 달걀 샌드위치면 충분해요.' },
        { who: 'A', en: 'Is it expensive?', ko: '비싼가요?' },
        { who: 'B', en: 'About six dollars for a coffee, so I go three times a week, not every day.', ko: '커피가 6달러 정도라서 매일이 아니라 일주일에 세 번 가요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 카페에서 공부하는 습관',
      art: 'cafe',
      dialog: [
        { who: 'A', en: 'Do you study or work in cafés?', ko: '카페에서 공부하거나 일하나요?' },
        { who: 'B', en: 'I do, but only in the morning when it is quiet.', ko: '네, 다만 조용한 오전에만요.' },
        { who: 'A', en: 'What do you bring with you?', ko: '무엇을 챙겨 가나요?' },
        { who: 'B', en: 'A laptop, a notebook and earplugs, which sounds strange but helps.', ko: '노트북, 공책, 귀마개요. 이상하게 들리지만 도움이 돼요.' },
        { who: 'A', en: 'How long can you stay?', ko: '얼마나 오래 있을 수 있나요?' },
        { who: 'B', en: 'About two hours, then I order something else or leave politely.', ko: '두 시간 정도요. 그 뒤에는 뭘 더 주문하거나 정중히 나와요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 친구와 갔던 식당 이야기',
      art: 'restaurant',
      dialog: [
        { who: 'A', en: 'Tell me about a restaurant you went to with friends recently.', ko: '최근에 친구들과 갔던 식당에 대해 말해 주세요.' },
        { who: 'B', en: 'We went to a small Thai place near the office last Friday.', ko: '지난 금요일에 회사 근처 작은 태국 식당에 갔어요.' },
        { who: 'A', en: 'What did you eat?', ko: '무엇을 먹었나요?' },
        { who: 'B', en: 'We shared four dishes, and the green curry was the first to disappear.', ko: '네 가지를 나눠 먹었는데 그린 커리가 가장 먼저 없어졌어요.' },
        { who: 'A', en: 'Was it busy?', ko: '붐볐나요?' },
        { who: 'B', en: 'Completely full, so we waited outside with tea for twenty minutes.', ko: '완전히 찼어서 밖에서 차를 마시며 20분 기다렸어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 카페를 고르는 기준',
      art: 'cafe',
      dialog: [
        { who: 'A', en: 'How do you choose a café to sit in?', ko: '앉을 카페는 어떻게 고르나요?' },
        { who: 'B', en: 'Big windows and not too much music — I like hearing the room.', ko: '큰 창문과 음악이 너무 크지 않은 곳이요. 공간의 소리가 들리는 게 좋아요.' },
        { who: 'A', en: 'Does the coffee matter?', ko: '커피 맛도 중요한가요?' },
        { who: 'B', en: 'Of course, but I would take a calm room with average coffee over a noisy one.', ko: '물론이죠. 그래도 시끄러운 곳의 좋은 커피보다 조용한 곳의 평범한 커피를 고르겠어요.' },
        { who: 'A', en: 'Do you have a favourite?', ko: '가장 좋아하는 곳이 있나요?' },
        { who: 'B', en: 'One next to the library, because students make it feel quiet and busy at once.', ko: '도서관 옆 카페요. 학생들 덕분에 조용하면서도 활기 있게 느껴져요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 주말 브런치 장소',
      art: 'cafe',
      dialog: [
        { who: 'A', en: 'Where do you go for brunch at the weekend?', ko: '주말 브런치는 어디로 가나요?' },
        { who: 'B', en: 'A bakery café two streets over — they bake everything that morning.', ko: '두 블록 떨어진 빵집 카페요. 그날 아침에 다 구워 내요.' },
        { who: 'A', en: 'What do you order there?', ko: '거기서 무엇을 주문하나요?' },
        { who: 'B', en: 'Scrambled eggs on toast and a filter coffee, always the same.', ko: '토스트 위 스크램블 에그와 필터 커피요, 항상 똑같아요.' },
        { who: 'A', en: 'Do you go alone or with someone?', ko: '혼자 가나요, 누구와 가나요?' },
        { who: 'B', en: 'With my wife, and we take the newspaper and stay for an hour.', ko: '아내와 가서 신문을 보고 한 시간쯤 있어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 기억에 남는 식사',
      art: 'restaurant',
      dialog: [
        { who: 'A', en: 'Tell me about a meal you still remember.', ko: '아직도 기억에 남는 식사에 대해 말해 주세요.' },
        { who: 'B', en: 'A bowl of noodles at a roadside stall in Vietnam, three years ago.', ko: '3년 전 베트남 노점에서 먹은 국수 한 그릇이요.' },
        { who: 'A', en: 'What made it special?', ko: '무엇이 특별했나요?' },
        { who: 'B', en: 'It cost two dollars, and the woman running it taught me how to add the herbs.', ko: '2달러였는데, 그 집 주인이 허브 넣는 법을 가르쳐 줬어요.' },
        { who: 'A', en: 'Would you go back for it?', ko: '그걸 먹으러 다시 갈 건가요?' },
        { who: 'B', en: 'I tried last year, but the street had changed completely.', ko: '작년에 가 봤는데 거리가 완전히 바뀌어 있었어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 실망했던 카페 경험',
      art: 'cafe',
      dialog: [
        { who: 'A', en: 'Have you ever been disappointed by a café?', ko: '카페에서 실망한 적이 있나요?' },
        { who: 'B', en: 'Yes, a place everyone recommended for its view.', ko: '네, 다들 전망이 좋다고 추천한 곳이요.' },
        { who: 'A', en: 'What went wrong?', ko: '뭐가 잘못됐나요?' },
        { who: 'B', en: 'The view was lovely, but the coffee was cold and the seats were uncomfortable.', ko: '전망은 좋았는데 커피가 식어 있었고 의자가 불편했어요.' },
        { who: 'A', en: 'Did you say anything?', ko: '뭐라고 하셨나요?' },
        { who: 'B', en: 'I asked for a new cup politely, and they changed it without a word.', ko: '정중히 새 잔을 부탁했고, 그쪽은 말없이 바꿔 줬어요.' },
      ],
    },
  ],
  leisure: [
    {
      scene: 'OPIc 시험장 — 주말 아침 루틴',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'What does your weekend morning look like?', ko: '주말 아침은 어떻게 보내나요?' },
        { who: 'B', en: 'I wake up late, make coffee, and read for an hour without my phone.', ko: '늦게 일어나 커피를 내리고, 휴대폰 없이 한 시간 책을 읽어요.' },
        { who: 'A', en: 'Do you go out before lunch?', ko: '점심 전에 나가나요?' },
        { who: 'B', en: 'Usually for a short walk, and sometimes I stop at the market.', ko: '보통 짧게 산책하고, 가끔 시장에 들러요.' },
        { who: 'A', en: 'Why is that time important to you?', ko: '그 시간이 왜 중요한가요?' },
        { who: 'B', en: 'Because the rest of the week is planned, and this hour is not.', ko: '나머지 요일은 계획대로 흘러가는데 이 한 시간은 그러지 않으니까요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 영화 보는 습관',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'How often do you watch films?', ko: '영화는 얼마나 자주 보나요?' },
        { who: 'B', en: 'Two or three a week, mostly at home on a small screen.', ko: '일주일에 두세 편, 대부분 집에서 작은 화면으로요.' },
        { who: 'A', en: 'Do you have a favourite kind?', ko: '좋아하는 장르가 있나요?' },
        { who: 'B', en: 'Quiet dramas with long conversations — nothing exploding.', ko: '긴 대화가 있는 조용한 드라마요. 폭발하는 건 없어요.' },
        { who: 'A', en: 'Do you watch with anyone?', ko: '누구와 함께 보나요?' },
        { who: 'B', en: 'With my wife, and we argue about the ending afterwards.', ko: '아내와 보고, 끝나고 결말로 티격태격해요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 음악 듣는 방식',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'When do you listen to music?', ko: '언제 음악을 듣나요?' },
        { who: 'B', en: 'On the subway and while I cook, so maybe an hour a day.', ko: '지하철에서, 그리고 요리할 때요. 하루 한 시간쯤이에요.' },
        { who: 'A', en: 'What have you been listening to lately?', ko: '요즘 무엇을 듣나요?' },
        { who: 'B', en: 'Mostly old jazz, and one playlist of piano music for work.', ko: '주로 오래된 재즈, 그리고 일할 때 듣는 피아노 음악 목록 하나요.' },
        { who: 'A', en: 'Do you go to concerts?', ko: '공연은 보러 가나요?' },
        { who: 'B', en: 'Twice a year — small rooms, not big halls.', ko: '1년에 두 번이요. 큰 공연장 말고 작은 공간이요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 자전거 타기 취미',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'Do you ride a bike?', ko: '자전거를 타나요?' },
        { who: 'B', en: 'I do, mostly along the river after work.', ko: '네, 주로 퇴근 후 강변을 따라 타요.' },
        { who: 'A', en: 'How long do you usually ride?', ko: '보통 얼마나 타나요?' },
        { who: 'B', en: 'An hour, or two if the weather is good.', ko: '한 시간, 날씨가 좋으면 두 시간이요.' },
        { who: 'A', en: 'Did you ride as a child?', ko: '어릴 때도 자전거를 탔나요?' },
        { who: 'B', en: 'Every day until high school, then I stopped for ten years.', ko: '고등학교 때까지 매일 탔는데 그 뒤 10년은 안 탔어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 요리를 취미로 하는 이야기',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'Do you enjoy cooking?', ko: '요리를 즐기나요?' },
        { who: 'B', en: 'I do now, though I burned a lot of food at first.', ko: '지금은 즐겨요. 처음엔 음식을 많이 태웠지만요.' },
        { who: 'A', en: 'What do you like to make?', ko: '무엇을 만드는 걸 좋아하나요?' },
        { who: 'B', en: 'Pasta and soup, because I can change the recipe every time.', ko: '파스타와 수프요. 매번 레시피를 바꿀 수 있거든요.' },
        { who: 'A', en: 'Do you follow recipes?', ko: '레시피를 따라 하나요?' },
        { who: 'B', en: 'Only for baking — cooking is better when you taste as you go.', ko: '제과할 때만요. 요리는 중간에 맛을 보면서 하는 게 좋아요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 사진 찍는 취미',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'Do you take many photos?', ko: '사진을 많이 찍나요?' },
        { who: 'B', en: 'Hundreds, but I only keep a few at the end of each month.', ko: '수백 장씩 찍는데, 매달 끝에 몇 장만 남겨요.' },
        { who: 'A', en: 'What do you like to photograph?', ko: '무엇을 찍는 걸 좋아하나요?' },
        { who: 'B', en: 'Windows, shadows, and people walking away from the camera.', ko: '창문, 그림자, 카메라에서 멀어지는 사람들이요.' },
        { who: 'A', en: 'Do you use a camera or a phone?', ko: '카메라를 쓰나요, 휴대폰을 쓰나요?' },
        { who: 'B', en: 'A phone mostly, but I take an old film camera on trips.', ko: '대부분 휴대폰이지만, 여행 갈 때는 오래된 필름 카메라를 챙겨요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 취미를 시작하게 된 계기',
      art: 'hobby',
      dialog: [
        { who: 'A', en: 'How did you start your hobby?', ko: '취미를 어떻게 시작하게 됐나요?' },
        { who: 'B', en: 'A friend signed us up for a class and I went along to be polite.', ko: '친구가 수업을 신청했는데 예의상 따라갔어요.' },
        { who: 'A', en: 'And you liked it?', ko: '그런데 좋았나요?' },
        { who: 'B', en: 'I did — I was terrible, but I wanted to come back the next week.', ko: '네. 형편없었는데 다음 주에 또 가고 싶었어요.' },
        { who: 'A', en: 'How has it changed since then?', ko: '그 뒤로 어떻게 달라졌나요?' },
        { who: 'B', en: 'I practise twice a week now, and it has become part of my routine.', ko: '이제 주 두 번 연습하고, 제 일상의 일부가 됐어요.' },
      ],
    },
  ],
  travel: [
    {
      scene: 'OPIc 시험장 — 국내 여행지 이야기',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'Where do you like to travel in your own country?', ko: '국내에서는 어디로 여행 가는 걸 좋아하나요?' },
        { who: 'B', en: 'A small coastal town on the east side, about three hours by train.', ko: '동쪽 해안의 작은 마을이요. 기차로 세 시간쯤 걸려요.' },
        { who: 'A', en: 'What do you do there?', ko: '거기서 무엇을 하나요?' },
        { who: 'B', en: 'Walk along the water, eat raw fish, and go to bed ridiculously early.', ko: '바닷가를 걷고, 회를 먹고, 말도 안 되게 일찍 잠들어요.' },
        { who: 'A', en: 'Do you go often?', ko: '자주 가나요?' },
        { who: 'B', en: 'Once a year, usually in spring before it gets crowded.', ko: '1년에 한 번, 보통 붐비기 전 봄에요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 해외여행 준비물',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'What do you always pack for a trip abroad?', ko: '해외여행에 항상 챙기는 것이 있나요?' },
        { who: 'B', en: 'A small medicine bag, a spare charger, and one thin jacket.', ko: '작은 약 파우치, 여분 충전기, 얇은 재킷 하나요.' },
        { who: 'A', en: 'Anything unusual?', ko: '특이한 것도 있나요?' },
        { who: 'B', en: 'A folded tote bag, because I always bring back more than I planned.', ko: '접이식 가방이요. 계획보다 항상 더 사 오거든요.' },
        { who: 'A', en: 'How do you prepare documents?', ko: '서류는 어떻게 준비하나요?' },
        { who: 'B', en: 'I keep copies on my phone and one paper set in my bag.', ko: '휴대폰에 사본을 두고, 가방에 종이 한 벌을 넣어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 여행지에서 먹은 음식',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'What food do you remember from your travels?', ko: '여행에서 기억에 남는 음식이 있나요?' },
        { who: 'B', en: 'A breakfast of thick toast and coffee in a tiny shop in Japan.', ko: '일본의 작은 가게에서 먹은 두꺼운 토스트와 커피 아침이요.' },
        { who: 'A', en: 'Why that one?', ko: '왜 그게 기억에 남나요?' },
        { who: 'B', en: 'We found it by accident, and the owner drew a map for us afterwards.', ko: '우연히 찾았는데, 주인이 나중에 지도를 그려 줬어요.' },
        { who: 'A', en: 'Would you try unfamiliar food?', ko: '낯선 음식도 도전하나요?' },
        { who: 'B', en: 'Usually yes, unless it is still moving.', ko: '보통은요. 아직 움직이고 있는 게 아니라면요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 혼자 하는 여행',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'Have you ever travelled alone?', ko: '혼자 여행해 본 적 있나요?' },
        { who: 'B', en: 'Twice, both times for four or five days.', ko: '두 번요. 둘 다 네댓일이었어요.' },
        { who: 'A', en: 'What was good about it?', ko: '무엇이 좋았나요?' },
        { who: 'B', en: 'I could change plans without asking anyone, and I talked to strangers more.', ko: '누구에게 묻지 않고 계획을 바꿀 수 있었고, 낯선 사람과 더 많이 이야기했어요.' },
        { who: 'A', en: 'What was hard?', ko: '힘든 점은요?' },
        { who: 'B', en: 'Eating dinner alone, especially in a busy restaurant.', ko: '혼자 저녁 먹는 것, 특히 붐비는 식당에서는요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 여행 예약 방식',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'How do you book your trips?', ko: '여행은 어떻게 예약하나요?' },
        { who: 'B', en: 'Flights online, but hotels by email if they are small.', ko: '항공권은 온라인으로, 작은 숙소는 메일로 예약해요.' },
        { who: 'A', en: 'Do you plan everything in advance?', ko: '모든 것을 미리 계획하나요?' },
        { who: 'B', en: 'Only the first two nights, and I leave the rest open.', ko: '처음 이틀만 정하고 나머지는 비워 둬요.' },
        { who: 'A', en: 'Has that ever caused trouble?', ko: '그래서 문제가 생긴 적 있나요?' },
        { who: 'B', en: 'Once, when a holiday weekend left every room full.', ko: '한 번요. 연휴라 모든 방이 다 찼을 때요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 여행 중 실수한 경험',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'Have you made a mistake while travelling?', ko: '여행 중 실수한 적 있나요?' },
        { who: 'B', en: 'I booked a bus for the wrong day and found out at the station.', ko: '버스 표를 잘못된 날짜로 예약했는데 역에서 알았어요.' },
        { who: 'A', en: 'What did you do?', ko: '어떻게 했나요?' },
        { who: 'B', en: 'I paid a small fee and took the next one four hours later.', ko: '조금 더 내고 네 시간 뒤 차를 탔어요.' },
        { who: 'A', en: 'Did it ruin the trip?', ko: '여행이 망가졌나요?' },
        { who: 'B', en: 'No — I spent those hours in a market I would never have seen.', ko: '아니요. 그 시간을, 안 갔으면 못 봤을 시장에서 보냈어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 다음 여행 계획',
      art: 'travel',
      dialog: [
        { who: 'A', en: 'Do you have a trip planned?', ko: '계획한 여행이 있나요?' },
        { who: 'B', en: 'We are going to Taipei for four days in February.', ko: '2월에 타이베이로 나흘 갈 예정이에요.' },
        { who: 'A', en: 'Why Taipei?', ko: '왜 타이베이인가요?' },
        { who: 'B', en: 'It is close, the food is great, and we have never been.', ko: '가깝고 음식이 좋고, 아직 못 가 봤거든요.' },
        { who: 'A', en: 'What do you want to do there?', ko: '거기서 무엇을 하고 싶나요?' },
        { who: 'B', en: 'Eat at night markets and take the train up the mountain.', ko: '야시장에서 먹고, 기차를 타고 산에 올라가고 싶어요.' },
      ],
    },
  ],
  tech: [
    {
      scene: 'OPIc 시험장 — 스마트워치 사용',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'Do you use a smartwatch?', ko: '스마트워치를 쓰나요?' },
        { who: 'B', en: 'I do, mostly for steps and sleep, not for messages.', ko: '네, 주로 걸음 수와 수면 확인용이에요. 메시지는 안 봐요.' },
        { who: 'A', en: 'Has it changed anything?', ko: '뭔가 달라졌나요?' },
        { who: 'B', en: 'It made me walk more, because I hate seeing a low number.', ko: '숫자가 낮은 걸 보기 싫어서 더 걷게 됐어요.' },
        { who: 'A', en: 'Do you wear it at night?', ko: '밤에도 차고 자나요?' },
        { who: 'B', en: 'Only on weekdays — the band is not comfortable enough for me.', ko: '평일만요. 줄이 제게는 충분히 편하지 않아요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 자주 쓰는 앱',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'Which apps do you use every day?', ko: '매일 쓰는 앱은 무엇인가요?' },
        { who: 'B', en: 'A messenger, a calendar and a banking app — that is most of it.', ko: '메신저, 캘린더, 은행 앱이에요. 거의 그게 전부예요.' },
        { who: 'A', en: 'Do you use any for learning?', ko: '공부용으로 쓰는 것도 있나요?' },
        { who: 'B', en: 'One for English, ten minutes in the morning, and nothing more.', ko: '영어 앱 하나요. 아침에 10분, 그 이상은 안 해요.' },
        { who: 'A', en: 'Have you deleted any apps recently?', ko: '최근에 지운 앱이 있나요?' },
        { who: 'B', en: 'Two shopping apps, because I was buying things I did not need.', ko: '쇼핑 앱 두 개요. 필요 없는 걸 사고 있었거든요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 인터넷 쇼핑 습관',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'Do you shop online often?', ko: '온라인 쇼핑을 자주 하나요?' },
        { who: 'B', en: 'For almost everything except food, which I still buy in person.', ko: '음식만 빼고 거의 다요. 음식은 아직 직접 사요.' },
        { who: 'A', en: 'What do you check before buying?', ko: '사기 전에 무엇을 확인하나요?' },
        { who: 'B', en: 'Reviews with photos, and the return policy.', ko: '사진이 있는 후기와 반품 정책이요.' },
        { who: 'A', en: 'Have you had a bad experience?', ko: '안 좋은 경험이 있나요?' },
        { who: 'B', en: 'Once the size was wrong twice, so I stopped using that shop.', ko: '한 번 사이즈가 두 번 다 안 맞아서 그 쇼핑몰은 안 써요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 집에서 쓰는 가전',
      art: 'room',
      dialog: [
        { who: 'A', en: 'Which appliance at home do you use the most?', ko: '집에서 가장 많이 쓰는 가전이 무엇인가요?' },
        { who: 'B', en: 'Probably the rice cooker — it runs twice a day.', ko: '아마 밥솥이요. 하루에 두 번 돌아가요.' },
        { who: 'A', en: 'Is there one you could live without?', ko: '없어도 될 만한 것도 있나요?' },
        { who: 'B', en: 'The air fryer. I bought it with excitement and used it five times.', ko: '에어프라이어요. 신나서 샀는데 다섯 번 썼어요.' },
        { who: 'A', en: 'Do you like smart appliances?', ko: '스마트 가전을 좋아하나요?' },
        { who: 'B', en: 'Not really — an app for everything just means more passwords.', ko: '별로요. 모든 것에 앱이 있으면 비밀번호만 늘어나요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 사진과 파일 보관 방식',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'How do you store your photos?', ko: '사진은 어떻게 보관하나요?' },
        { who: 'B', en: 'In the cloud, and once a year I print the best twenty.', ko: '클라우드에 저장하고, 1년에 한 번 최고의 스무 장을 인화해요.' },
        { who: 'A', en: 'Have you ever lost files?', ko: '파일을 잃어버린 적 있나요?' },
        { who: 'B', en: 'I lost a whole folder when an old laptop died.', ko: '오래된 노트북이 고장 나면서 폴더 하나를 통째로 잃었어요.' },
        { who: 'A', en: 'What did you change after that?', ko: '그 뒤에 무엇을 바꿨나요?' },
        { who: 'B', en: 'Now I back things up twice, which feels excessive but works.', ko: '이제 두 번씩 백업해요. 과해 보이지만 효과가 있어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 온라인 업무와 수업',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'Do you work or study online?', ko: '업무나 공부를 온라인으로 하나요?' },
        { who: 'B', en: 'Meetings online, and I took one course that way last year.', ko: '회의는 온라인으로 하고, 작년에 그렇게 수업 하나를 들었어요.' },
        { who: 'A', en: 'What is good about it?', ko: '무엇이 좋은가요?' },
        { who: 'B', en: 'No commuting, so I get an hour back every day.', ko: '이동이 없어서 매일 한 시간을 돌려받아요.' },
        { who: 'A', en: 'What do you miss?', ko: '아쉬운 점은요?' },
        { who: 'B', en: 'Small talk — the useful kind that happens before a meeting starts.', ko: '잡담이요. 회의 시작 전에 오가는, 쓸모 있는 그런 이야기요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 기기를 바꾼 경험',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'When did you last change your phone?', ko: '휴대폰을 마지막으로 바꾼 게 언제인가요?' },
        { who: 'B', en: 'Two years ago, when the battery stopped lasting a day.', ko: '2년 전이요. 배터리가 하루를 못 갈 때 바꿨어요.' },
        { who: 'A', en: 'Was moving to a new phone difficult?', ko: '새 휴대폰으로 옮기는 게 힘들었나요?' },
        { who: 'B', en: 'Less than I expected — photos and messages moved in an hour.', ko: '생각보다 쉬웠어요. 사진과 메시지가 한 시간 만에 옮겨졌어요.' },
        { who: 'A', en: 'Anything you still miss?', ko: '아직도 그리운 게 있나요?' },
        { who: 'B', en: 'The old one fit my hand better, which I did not think about.', ko: '예전 게 손에 더 잘 맞았어요. 그건 생각 못 했어요.' },
      ],
    },
  ],
  health: [
    {
      scene: 'OPIc 시험장 — 수면 습관',
      art: 'room',
      dialog: [
        { who: 'A', en: 'How well do you sleep these days?', ko: '요즘 잠은 잘 자나요?' },
        { who: 'B', en: 'Better than last year — about seven hours, from twelve to seven.', ko: '작년보다 나아요. 열두 시부터 일곱 시까지 일곱 시간 정도요.' },
        { who: 'A', en: 'What helped?', ko: '무엇이 도움이 됐나요?' },
        { who: 'B', en: 'I put my phone in another room, which was hard for a week.', ko: '휴대폰을 다른 방에 두었어요. 일주일은 힘들었지만요.' },
        { who: 'A', en: 'Do you sleep differently at weekends?', ko: '주말에는 다르게 자나요?' },
        { who: 'B', en: 'I sleep an hour longer, and I try not to make it two.', ko: '한 시간 더 자요. 두 시간은 되지 않게 하려고요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 식사 습관',
      art: 'cafe',
      dialog: [
        { who: 'A', en: 'What do you usually eat in a day?', ko: '하루에 보통 무엇을 먹나요?' },
        { who: 'B', en: 'Toast and coffee in the morning, rice or noodles at lunch, something light at night.', ko: '아침엔 토스트와 커피, 점심엔 밥이나 국수, 저녁엔 가볍게 먹어요.' },
        { who: 'A', en: 'Do you cook most of it?', ko: '대부분 직접 하나요?' },
        { who: 'B', en: 'Lunch is usually outside, because my office is near a good market.', ko: '점심은 보통 밖에서요. 회사가 좋은 시장 근처거든요.' },
        { who: 'A', en: 'Is there anything you are trying to change?', ko: '바꾸려는 게 있나요?' },
        { who: 'B', en: 'I eat too fast, so I am trying to sit down properly.', ko: '너무 빨리 먹어서 제대로 앉아 먹으려고 해요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 자세와 스트레칭',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'Do you do anything for your back?', ko: '허리를 위해 뭔가 하나요?' },
        { who: 'B', en: 'I stretch for five minutes every hour, because sitting all day hurts.', ko: '한 시간마다 5분씩 스트레칭해요. 하루 종일 앉아 있으면 아프거든요.' },
        { who: 'A', en: 'Where did you learn the stretches?', ko: '스트레칭은 어디서 배웠나요?' },
        { who: 'B', en: 'A physiotherapist showed me four simple ones last winter.', ko: '지난겨울에 물리치료사가 간단한 동작 네 개를 알려 줬어요.' },
        { who: 'A', en: 'Has it helped?', ko: '도움이 되나요?' },
        { who: 'B', en: 'A lot — I stopped getting headaches in the afternoon.', ko: '많이요. 오후 두통이 없어졌어요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 병원에 갔던 경험',
      art: 'street',
      dialog: [
        { who: 'A', en: 'When did you last see a doctor?', ko: '마지막으로 병원에 간 게 언제인가요?' },
        { who: 'B', en: 'In March, for a cough that would not go away.', ko: '3월이요. 가시지 않는 기침 때문에요.' },
        { who: 'A', en: 'What happened at the clinic?', ko: '의원에서 어떻게 됐나요?' },
        { who: 'B', en: 'They took an X-ray and told me it was a light infection.', ko: '엑스레이를 찍고 가벼운 염증이라고 했어요.' },
        { who: 'A', en: 'Were you worried?', ko: '걱정했나요?' },
        { who: 'B', en: 'A little, mostly because I had never had an X-ray before.', ko: '조금요. 엑스레이를 처음 찍어 봐서요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 물 마시는 습관',
      art: 'desk',
      dialog: [
        { who: 'A', en: 'How much water do you drink a day?', ko: '하루에 물을 얼마나 마시나요?' },
        { who: 'B', en: 'About a litre and a half, mostly in the afternoon.', ko: '1.5리터 정도요. 대부분 오후에 마셔요.' },
        { who: 'A', en: 'Do you drink coffee as well?', ko: '커피도 마시나요?' },
        { who: 'B', en: 'Two cups before noon, and none after that or I cannot sleep.', ko: '정오 전에 두 잔, 그 뒤로는 안 마셔요. 안 그러면 못 자요.' },
        { who: 'A', en: 'Do you carry a bottle?', ko: '물병을 들고 다니나요?' },
        { who: 'B', en: 'Always — if it is on my desk, I drink without thinking.', ko: '항상요. 책상 위에 있으면 생각 없이 마시게 돼요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 건강검진 이야기',
      art: 'street',
      dialog: [
        { who: 'A', en: 'Do you get regular health checks?', ko: '정기 건강검진을 받나요?' },
        { who: 'B', en: 'Once a year, because my company arranges it.', ko: '1년에 한 번요. 회사에서 마련해 주거든요.' },
        { who: 'A', en: 'What do they check?', ko: '무엇을 검사하나요?' },
        { who: 'B', en: 'Blood, eyesight, and a short talk about sleep and exercise.', ko: '혈액, 시력, 그리고 수면과 운동에 대한 짧은 상담이요.' },
        { who: 'A', en: 'Do you change anything afterwards?', ko: '검진 뒤에 뭔가 바꾸나요?' },
        { who: 'B', en: 'Every year I promise to exercise more, and I keep it for a month.', ko: '매년 운동을 더 하겠다고 다짐하고, 한 달은 지켜요.' },
      ],
    },
    {
      scene: 'OPIc 시험장 — 걷기 습관',
      art: 'street',
      dialog: [
        { who: 'A', en: 'Do you walk much?', ko: '걷는 편인가요?' },
        { who: 'B', en: 'I walk to work when it is not raining, about twenty minutes each way.', ko: '비가 안 오면 걸어서 출근해요. 편도 20분쯤이에요.' },
        { who: 'A', en: 'What made you start?', ko: '어떻게 시작하게 됐나요?' },
        { who: 'B', en: 'The bus was always full, so walking was faster and calmer.', ko: '버스가 항상 만원이라 걷는 게 더 빠르고 편했어요.' },
        { who: 'A', en: 'Do you listen to anything on the way?', ko: '가는 길에 뭔가 듣나요?' },
        { who: 'B', en: 'Nothing at all — that quiet is the best part of the day.', ko: '아무것도 안 들어요. 그 조용함이 하루 중 가장 좋은 부분이에요.' },
      ],
    },
  ],
};

/** 유형별 학습 흐름 하나 — 중요 표현 · 연습 3문항 · 실전 질문이 한 묶음 */
export interface OpicTypeFlow {
  notes: TutorialNote[];
  quiz: TutorialQuiz[];
  real: TutorialQuestion;
}

/** 유형별 추가 흐름 9개 (기본 1 + 기존 추가 2 + 여기 9 = 10) */
export const TYPE_MORE: Record<string, OpicTypeFlow[]> = {
  desc: [
    {
      notes: [
        { tag: '어순', title: 'a tall young man', body: '사람을 묘사할 때는 의견·크기·나이·색 순서로 형용사를 늘어놓습니다. "a tall young man in a grey jacket" 처럼 옷은 in 으로 붙입니다.' },
        { tag: '표현', title: 'in his twenties', body: '나이대는 in + 소유격 + 복수 숫자. "a woman in her thirties" 처럼 사람 묘사에 자주 씁니다.' },
        { tag: '문법', title: 'with + 외형', body: '눈·머리·안경 같은 특징은 with 로 붙입니다. "a boy with short hair and glasses."' },
      ],
      quiz: [
        {
          q: '형용사 순서로 알맞은 것은?',
          options: ['a tall young man', 'a young tall man', 'a man tall young', 'a tall man young'],
          answer: 0,
          why: '크기(tall)가 나이(young)보다 앞에 옵니다.',
        },
        {
          q: '빈칸에 알맞은 말: "a woman ___ her thirties"',
          options: ['in', 'on', 'at', 'of'],
          answer: 0,
          why: '나이대는 in + 소유격 + thirties 형태로 씁니다.',
        },
        {
          q: '"짧은 머리에 안경을 쓴 소년" 에 맞는 말은?',
          options: ['a boy with short hair and glasses', 'a boy in short hair and glasses', 'a boy has short hair with glasses', 'a boy of short hair and glasses'],
          answer: 0,
          why: '외형적 특징은 with 로 이어 붙입니다.',
        },
      ],
      real: {
        qEn: 'Describe two people in the place you talked about, including what they look like.',
        qKo: '이야기한 장소에 있는 사람 두 명을 외모까지 넣어 묘사해 보세요.',
      },
    },
    {
      notes: [
        { tag: '전치사', title: 'next to / behind / across from', body: '위치 묘사의 세 기둥입니다. next to(옆에), behind(뒤에), across from(건너편에). "The lamp is next to the bed."' },
        { tag: '전치사', title: 'on top of vs above', body: 'on top of 는 닿아 있는 위, above 는 떠 있는 위입니다. "a book on top of the shelf" / "a clock above the door".' },
        { tag: '표현', title: 'facing the window', body: '~을 향해 있다는 뜻. 가구·좌석의 방향을 말할 때 현재분사로 붙입니다. "a desk facing the window."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The sofa is ___ from the television."',
          options: ['across', 'over', 'cross', 'through'],
          answer: 0,
          why: '건너편은 across from 입니다.',
        },
        {
          q: '"선반 위에(닿아서) 책이 있어요" 에 맞는 말은?',
          options: ['There is a book on top of the shelf.', 'There is a book above the shelf.', 'There is a book over the shelf.', 'There is a book on the top over shelf.'],
          answer: 0,
          why: '닿아 있는 위는 on top of, 떠 있는 위는 above 입니다.',
        },
        {
          q: '"창문을 향한 책상" 에 맞는 말은?',
          options: ['a desk facing the window', 'a desk faces the window', 'a desk to face window', 'a desk against facing window'],
          answer: 0,
          why: '명사를 꾸미는 방향 표현은 현재분사 facing 으로 씁니다.',
        },
      ],
      real: {
        qEn: 'Describe where the main objects are in that place, using next to, behind and across from.',
        qKo: '그 장소의 주요 물건 위치를 next to, behind, across from 을 써서 묘사해 보세요.',
      },
    },
    {
      notes: [
        { tag: '어순', title: 'a small round wooden table', body: '사물 형용사 순서는 크기 → 모양 → 색 → 재질. "a small round wooden table" 이 자연스럽고, 재질이 앞에 오면 어색합니다.' },
        { tag: '재질', title: 'made of + 재질', body: '재질은 made of / a wooden ~ 로 표현합니다. "It is made of glass." / "a glass jar".' },
        { tag: '표현', title: 'about the size of a laptop', body: '크기를 비교로 설명하는 틀. 수치를 모를 때 "about the size of ~" 로 붙입니다.' },
      ],
      quiz: [
        {
          q: '형용사 순서로 알맞은 것은?',
          options: ['a small round wooden table', 'a wooden round small table', 'a round wooden small table', 'a small wooden round table'],
          answer: 0,
          why: '크기 → 모양 → 재질 순서입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "It is made ___ glass."',
          options: ['of', 'from', 'with', 'by'],
          answer: 0,
          why: '형태가 그대로 보이는 재질은 made of, 가공으로 성질이 바뀌면 made from 입니다.',
        },
        {
          q: '"노트북만 한 크기" 에 맞는 말은?',
          options: ['about the size of a laptop', 'about the size from a laptop', 'about a laptop size of', 'about the same size a laptop'],
          answer: 0,
          why: 'the size of + 명사 형태로 크기를 비교합니다.',
        },
      ],
      real: {
        qEn: 'Describe one object in that place in detail: size, shape, colour and material.',
        qKo: '그 장소의 물건 하나를 크기·모양·색·재질까지 넣어 자세히 묘사해 보세요.',
      },
    },
    {
      notes: [
        { tag: '관계사', title: 'a place where 사람들이 모인다', body: '장소는 where, 사물은 that/which. "a place where people meet" / "a chair that folds".' },
        { tag: '패턴', title: 'the thing that ~', body: '묘사를 이어 붙이는 틀. "The thing that stands out is the round window." 눈에 띄는 것을 짚습니다.' },
        { tag: '문법', title: '주격 관계대명사 생략 불가', body: '관계대명사가 주어일 때는 생략할 수 없습니다. "a table that stands by the door" — that 을 빼면 틀립니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It is a place ___ people meet."',
          options: ['where', 'which', 'that', 'when'],
          answer: 0,
          why: '장소를 받는 관계부사는 where 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "The thing that ___ out is the window."',
          options: ['stands', 'stand', 'standing', 'is stand'],
          answer: 0,
          why: '관계대명사 that 의 선행사가 단수라 동사도 단수 stands 입니다.',
        },
        {
          q: '어색한 문장은?',
          options: ['a table stands by the door', 'a table that stands by the door', 'a table standing by the door', 'a table by the door'],
          answer: 0,
          why: '명사를 꾸미려면 관계대명사(that)나 분사(standing), 전치사구가 필요합니다.',
        },
      ],
      real: {
        qEn: 'Describe that place using relative clauses: a place where..., the thing that...',
        qKo: '그 장소를 관계절을 써서 묘사해 보세요. a place where ~, the thing that ~ 형태로 이어 가세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'It feels + 형용사', body: '분위기는 feel + 형용사로. "It feels calm in the morning." 사람이 느끼는 상태라 -ed/-ing 구분에 주의합니다.' },
        { tag: '표현', title: 'the atmosphere is ~', body: '분위기를 직접 말하는 명사구. "The atmosphere is relaxed and a little old-fashioned."' },
        { tag: '부사', title: 'slightly / quite / incredibly', body: '형용사 앞에서 정도를 조절합니다. 분위기 묘사에 강약을 주면 훨씬 자연스럽습니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It ___ calm in the morning."',
          options: ['feels', 'feel', 'is feeling like', 'feeling'],
          answer: 0,
          why: '주어 It 이 단수라 feels 입니다.',
        },
        {
          q: '분위기 묘사로 알맞은 것은?',
          options: ['The atmosphere is relaxed.', 'The atmosphere is relaxing me.', 'The atmosphere relaxes.', 'The atmosphere has relaxing.'],
          answer: 0,
          why: '분위기 자체를 말할 때는 be + 형용사입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "It is ___ old-fashioned, but in a nice way."',
          options: ['slightly', 'slight', 'slightness', 'a slight'],
          answer: 0,
          why: '형용사를 꾸미는 것은 부사 slightly 입니다.',
        },
      ],
      real: {
        qEn: 'Describe the atmosphere of that place and how it makes you feel.',
        qKo: '그 장소의 분위기와 그곳이 어떤 느낌을 주는지 묘사해 보세요.',
      },
    },
    {
      notes: [
        { tag: '추측', title: 'might be + 명사', body: '사진·공간에서 확신 없이 추측할 때. "She might be the owner." / "That might be a storage room."' },
        { tag: '추측', title: 'seems to be ~ing', body: '지금 하고 있는 것 같다는 뜻. "They seem to be waiting for someone." seem to + 동사원형입니다.' },
        { tag: '문법', title: 'must be vs might be', body: 'must be 는 거의 확실한 추측, might be 는 가능성. 묘사 시험에서는 might 가 안전합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "They seem ___ waiting for someone."',
          options: ['to be', 'be', 'being', 'that'],
          answer: 0,
          why: 'seem to be + -ing 형태로 쓰입니다.',
        },
        {
          q: '"그 여자가 주인일지도 몰라요" 에 맞는 말은?',
          options: ['She might be the owner.', 'She might the owner be.', 'She is might the owner.', 'She may the owner.'],
          answer: 0,
          why: '조동사 might 뒤에는 동사원형 be 가 옵니다.',
        },
        {
          q: '가능성이 가장 낮은 추측은?',
          options: ['It could be a kitchen.', 'It must be a kitchen.', 'It is definitely a kitchen.', 'It is certainly a kitchen.'],
          answer: 0,
          why: 'could be 가 가장 약한 가능성을 나타냅니다.',
        },
      ],
      real: {
        qEn: 'Guess what is happening in that place right now, using might be and seems to be.',
        qKo: '그 장소에서 지금 일어나는 일을 might be, seems to be 로 추측해 보세요.',
      },
    },
    {
      notes: [
        { tag: '수량', title: 'several / a few', body: 'several 은 3~5개 정도로 조금 많은 느낌, a few 는 2~3개. 정확한 수를 모를 때 씁니다.' },
        { tag: '수량', title: 'a couple of', body: '두 개 정도. 정확히 2를 뜻하기보다 "몇 개"의 가벼운 느낌입니다.' },
        { tag: '문법', title: 'several + 복수 명사', body: 'several 뒤에는 반드시 복수 명사가 오고 동사도 복수입니다. "Several chairs are by the table."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Several chairs ___ by the table."',
          options: ['are', 'is', 'was', 'has'],
          answer: 0,
          why: 'several + 복수 명사는 복수 동사를 씁니다.',
        },
        {
          q: '"두어 개" 를 가장 정확히 나타내는 말은?',
          options: ['a couple of', 'a lot of', 'several of', 'many of'],
          answer: 0,
          why: 'a couple of 는 두 개 안팎을 뜻합니다.',
        },
        {
          q: '틀린 문장은?',
          options: ['several chair', 'several chairs', 'a few chairs', 'a couple of chairs'],
          answer: 0,
          why: 'several 뒤에는 복수 명사가 와야 합니다.',
        },
      ],
      real: {
        qEn: 'Describe how many people and things there are, using several, a few and a couple of.',
        qKo: '사람과 물건이 얼마나 있는지 several, a few, a couple of 로 묘사해 보세요.',
      },
    },
    {
      notes: [
        { tag: '연결', title: 'A, B and C as well', body: '나열 뒤에 as well 을 붙이면 "게다가"가 됩니다. and also 보다 말하기 편합니다.' },
        { tag: '연결', title: 'both A and B', body: '둘 다. "Both the table and the chairs are wooden." 동사는 복수로 맞춥니다.' },
        { tag: '부사', title: 'also 의 위치', body: 'also 는 일반동사 앞, be 동사 뒤에 옵니다. "There is also a small lamp."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Both the table and the chairs ___ wooden."',
          options: ['are', 'is', 'was', 'has'],
          answer: 0,
          why: 'both A and B 는 복수 취급합니다.',
        },
        {
          q: 'also 의 위치로 알맞은 것은?',
          options: ['There is also a small lamp.', 'There also is a small lamp there.', 'There is a small also lamp.', 'Also there is a lamp small.'],
          answer: 0,
          why: 'be 동사 뒤에 also 를 두는 것이 자연스럽습니다.',
        },
        {
          q: '"게다가" 를 붙이는 말로 알맞은 것은?',
          options: ['and a small plant as well', 'and a small plant as good', 'and a small plant too much', 'and a small plant also it'],
          answer: 0,
          why: '나열 뒤에는 as well 을 붙입니다. too 도 가능하지만 위치와 형태가 다릅니다.',
        },
      ],
      real: {
        qEn: 'Describe the place by listing several things, using both ~ and ~ and as well.',
        qKo: '그 장소를 여러 물건을 나열하며 묘사해 보세요. both ~ and ~, as well 을 써 보세요.',
      },
    },
    {
      notes: [
        { tag: '마무리', title: 'What I like most is that ~', body: '묘사를 정리하는 문장. 이유를 that 절로 붙여 답변의 끝을 맺습니다.' },
        { tag: '마무리', title: 'The best thing about it is ~', body: '같은 기능의 다른 틀. 좋은 점을 하나만 골라 강조할 때 씁니다.' },
        { tag: '문법', title: 'that 절 안의 시제', body: '현재의 사실이면 현재형. "What I like most is that it stays quiet all day."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "What I like most ___ that it stays quiet."',
          options: ['is', 'are', 'has', 'does'],
          answer: 0,
          why: 'What 절 주어는 단수 취급해 is 입니다.',
        },
        {
          q: '"가장 좋은 점은 전망이에요" 에 맞는 말은?',
          options: ['The best thing about it is the view.', 'The best thing of it is view.', 'The most good thing is about view.', 'The best of thing is the view.'],
          answer: 0,
          why: 'the best thing about + 대상 형태입니다.',
        },
        {
          q: '묘사 마무리로 어색한 문장은?',
          options: ['What I like most it is that quiet.', 'What I like most is that it is quiet.', 'The best thing about it is the quiet.', 'I like the quiet most of all.'],
          answer: 0,
          why: 'What I like most 뒤에는 동사 is 가 바로 오며, 대명사 it 을 넣지 않습니다.',
        },
      ],
      real: {
        qEn: 'Finish your description by saying what you like most about that place and why.',
        qKo: '그 장소에서 가장 마음에 드는 점과 이유를 말하며 묘사를 마무리해 보세요.',
      },
    },
  ],
  routine: [
    {
      notes: [
        { tag: '어순', title: '빈도부사의 위치', body: 'usually / always / often 은 일반동사 앞, be 동사 뒤에 옵니다. "I usually leave at eight." / "I am usually home by seven."' },
        { tag: '표현', title: 'about three times a week', body: '빈도의 기본형. once / twice / three times + a week·a month 로 말합니다.' },
        { tag: '문법', title: 'every other day', body: '격일로. every two days 와 같은 뜻이며 원어민이 훨씬 자주 씁니다.' },
      ],
      quiz: [
        {
          q: '빈도부사의 위치로 알맞은 것은?',
          options: ['I usually leave at eight.', 'I leave usually at eight.', 'Usually I leave at eight always.', 'I am usually leave at eight.'],
          answer: 0,
          why: 'usually 는 일반동사 앞에 둡니다.',
        },
        {
          q: '빈칸에 알맞은 말: "I go twice ___ week."',
          options: ['a', 'the', 'per one', 'in'],
          answer: 0,
          why: '빈도는 twice a week 처럼 a 를 씁니다.',
        },
        {
          q: '"격일로" 에 맞는 말은?',
          options: ['every other day', 'every second days', 'each two day', 'one day by one day'],
          answer: 0,
          why: '격일은 every other day 입니다.',
        },
      ],
      real: {
        qEn: 'Talk about your weekday routine, using frequency words like usually and twice a week.',
        qKo: '평일 루틴을 usually, twice a week 같은 빈도 표현을 써서 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '연결', title: 'First / After that / Finally', body: '순서를 알려 주는 세 표지. 문장 앞에 두고 쉼표를 붙이면 이야기가 정리됩니다.' },
        { tag: '연결', title: 'before / after + 동명사', body: '같은 주어일 때는 before leaving, after eating 처럼 동명사로 줄입니다.' },
        { tag: '표현', title: 'as soon as I wake up', body: '일어나자마자. 습관의 순서를 촘촘하게 만들 때 씁니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "___ that, I check my messages."',
          options: ['After', 'Later', 'Then after', 'Following'],
          answer: 0,
          why: '순서 표지는 After that 이 문장 앞에서 자연스럽습니다.',
        },
        {
          q: '빈칸에 알맞은 말: "I stretch before ___ to bed."',
          options: ['going', 'go', 'to going', 'went'],
          answer: 0,
          why: '전치사 before 뒤에는 동명사가 옵니다.',
        },
        {
          q: '"일어나자마자" 에 맞는 말은?',
          options: ['as soon as I wake up', 'as fast as I wake up', 'when soon I wake', 'immediately I wake up'],
          answer: 0,
          why: 'as soon as + 절 형태가 맞습니다.',
        },
      ],
      real: {
        qEn: 'Describe the order of your morning, step by step, using first, after that and finally.',
        qKo: '아침에 하는 일을 first, after that, finally 로 순서대로 설명해 보세요.',
      },
    },
    {
      notes: [
        { tag: '전치사', title: 'on weekdays / at weekends', body: '요일이 있는 평일은 on weekdays, 주말은 at weekends(영국식) 또는 on weekends(미국식)입니다.' },
        { tag: '대조', title: 'while / whereas', body: '두 습관을 대비할 때 while 또는 whereas 로 절을 잇습니다. "I cook on weekdays, whereas I eat out at weekends."' },
        { tag: '문법', title: '주말엔 더 늦게', body: '비교급으로 차이를 말합니다. "I get up an hour later at weekends."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I am busy ___ weekdays."',
          options: ['on', 'at', 'in', 'by'],
          answer: 0,
          why: '평일은 on weekdays 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "I cook at home, ___ I eat out at weekends."',
          options: ['whereas', 'because', 'so that', 'unless'],
          answer: 0,
          why: '두 습관의 대비에는 whereas 가 맞습니다.',
        },
        {
          q: '"주말엔 한 시간 더 늦게 일어나요" 에 맞는 말은?',
          options: ['I get up an hour later at weekends.', 'I get up an hour more late at weekends.', 'I get up later an hour in weekend.', 'I get up an hour late more weekends.'],
          answer: 0,
          why: 'later(늦게) + 비교 정도 an hour 순서입니다.',
        },
      ],
      real: {
        qEn: 'Compare your weekday and weekend routines, and say which one you prefer.',
        qKo: '평일과 주말 루틴을 비교하고 어느 쪽이 좋은지 말해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'It takes me ~ to ~', body: '소요 시간을 말하는 기본형. 사람이 주체라 me 를 넣습니다. "It takes me twenty minutes to get ready."' },
        { tag: '표현', title: 'spend ~ ing', body: '시간을 쓰는 표현. "I spend an hour cooking." spend + 시간 + 동명사입니다.' },
        { tag: '문법', title: 'about / around', body: '정확하지 않은 시간에 붙입니다. "around forty minutes" 는 대략을 뜻합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It takes me twenty minutes ___ ready."',
          options: ['to get', 'getting', 'get', 'for get'],
          answer: 0,
          why: 'It takes + 사람 + 시간 + to 부정사 구조입니다.',
        },
        {
          q: '"요리하는 데 한 시간을 써요" 에 맞는 말은?',
          options: ['I spend an hour cooking.', 'I spend an hour to cook.', 'I take an hour cooking it.', 'I spend cooking an hour.'],
          answer: 0,
          why: 'spend + 시간 + 동명사 형태입니다.',
        },
        {
          q: '가장 자연스러운 소요 시간 표현은?',
          options: ['It takes about forty minutes.', 'It takes forty minutes about.', 'It needs forty minutes me.', 'It is taking forty minutes to me.'],
          answer: 0,
          why: 'about 을 시간 앞에 두고 It takes 로 시작합니다.',
        },
      ],
      real: {
        qEn: 'Talk about how long each part of your routine takes, using It takes me and spend.',
        qKo: '루틴의 각 단계에 얼마나 걸리는지 It takes me, spend 를 써서 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '이유', title: 'because / so', body: 'because 는 이유, so 는 결과. "I leave early because the trains are full, so I arrive calm."' },
        { tag: '패턴', title: 'that is why ~', body: '그래서 ~이다. 앞의 이유를 받아 결론을 맺습니다.' },
        { tag: '표현', title: 'it helps me ~', body: '도움이 된다는 뜻. 습관의 효과를 말할 때 씁니다. "It helps me focus in the morning."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I leave early ___ the trains are full."',
          options: ['because', 'so', 'although', 'unless'],
          answer: 0,
          why: '이유를 이끄는 접속사는 because 입니다.',
        },
        {
          q: '"그래서 아침에 집중이 잘돼요" 에 맞는 말은?',
          options: ['That is why I focus well in the morning.', 'That is why I focusing well in morning.', 'That is because of I focus well morning.', 'That is so why I focus well at morning.'],
          answer: 0,
          why: 'That is why + 결과 절 형태입니다.',
        },
        {
          q: '"도움이 돼요" 에 맞는 말은?',
          options: ['It helps me focus.', 'It helps me to focusing.', 'It is helping for me focus.', 'It helps focusing me.'],
          answer: 0,
          why: 'help + 사람 + 동사원형 구조입니다.',
        },
      ],
      real: {
        qEn: 'Explain why you keep your routine this way and what it does for you.',
        qKo: '왜 이런 루틴을 유지하는지, 그것이 어떤 도움이 되는지 설명해 보세요.',
      },
    },
    {
      notes: [
        { tag: '전치사', title: 'with + 사람', body: '함께 하는 대상은 with. "I usually have dinner with my wife." 단독이면 on my own / by myself 입니다.' },
        { tag: '표현', title: 'on my own', body: '혼자서. by myself 와 같은 뜻이며, 스스로 한다는 뉘앙스가 있습니다.' },
        { tag: '문법', title: 'together 의 위치', body: 'together 는 문장 끝에 두는 것이 자연스럽습니다. "We cook together on Sundays."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I have dinner ___ my wife."',
          options: ['with', 'to', 'by', 'and'],
          answer: 0,
          why: '함께 하는 대상은 with 입니다.',
        },
        {
          q: '"혼자서 운동해요" 에 맞는 말은?',
          options: ['I exercise on my own.', 'I exercise with my own.', 'I exercise by own.', 'I exercise on myself alone.'],
          answer: 0,
          why: '혼자는 on my own 또는 by myself 입니다.',
        },
        {
          q: 'together 의 자연스러운 위치는?',
          options: ['We cook together on Sundays.', 'We together cook on Sundays.', 'We cook on together Sundays.', 'Together we cooking Sundays.'],
          answer: 0,
          why: 'together 는 동사 뒤나 문장 끝에 둡니다.',
        },
      ],
      real: {
        qEn: 'Talk about the parts of your routine you do with other people and the parts you do alone.',
        qKo: '루틴 중 다른 사람과 함께 하는 부분과 혼자 하는 부분을 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '빈도', title: 'hardly ever / rarely', body: '거의 ~하지 않다. 부정어지만 문장은 긍정형으로 씁니다. "I hardly ever watch TV."' },
        { tag: '빈도', title: 'once in a while', body: '가끔. sometimes 보다 드물게, 거의 안 하는 것과 대비할 때 씁니다.' },
        { tag: '문법', title: 'hardly ever 의 위치', body: '일반동사 앞에 둡니다. "I hardly ever eat out on weekdays."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I ___ ever watch TV during the week."',
          options: ['hardly', 'hard', 'rare', 'never hardly'],
          answer: 0,
          why: '거의 ~않다는 hardly ever 입니다. hard 는 "열심히"라는 뜻입니다.',
        },
        {
          q: '"가끔" 중 가장 드문 느낌은?',
          options: ['once in a while', 'often', 'usually', 'always'],
          answer: 0,
          why: 'once in a while 은 드문 가끔을 뜻합니다.',
        },
        {
          q: '틀린 문장은?',
          options: ["I don't hardly ever eat out.", 'I hardly ever eat out.', 'I rarely eat out.', 'I seldom eat out.'],
          answer: 0,
          why: "hardly 는 부정어라 don't 와 함께 쓰지 않습니다.",
        },
      ],
      real: {
        qEn: 'Talk about something you hardly ever do in your routine, and why.',
        qKo: '루틴에서 거의 하지 않는 일과 그 이유를 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: "I'd like to start ~ing", body: '바꾸고 싶은 습관을 말할 때. want 보다 부드럽고 계획의 느낌이 있습니다.' },
        { tag: '표현', title: 'make time for ~', body: '~을 위해 시간을 내다. 시간이 없어 못 한다는 말의 해결책으로 붙입니다.' },
        { tag: '문법', title: 'instead of ~ing', body: '~대신. 습관을 바꿀 때 대체 행동을 붙입니다. "instead of checking my phone, I read."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I would like to start ___ earlier."',
          options: ['waking up', 'wake up', 'to waking up', 'woke up'],
          answer: 0,
          why: 'start + 동명사 형태이며, 여기서는 waking up 입니다.',
        },
        {
          q: '"운동할 시간을 내려고 해요" 에 맞는 말은?',
          options: ['I am trying to make time for exercise.', 'I am trying to make time to exercise it.', 'I try making time of exercise.', 'I am trying make exercise time.'],
          answer: 0,
          why: 'make time for + 명사 형태입니다.',
        },
        {
          q: '"휴대폰 보는 대신 책을 읽어요" 에 맞는 말은?',
          options: ['Instead of checking my phone, I read.', 'Instead of check my phone, I read.', 'Instead checking my phone, I read.', 'Instead to check my phone, I read.'],
          answer: 0,
          why: 'instead of 뒤에는 동명사가 옵니다.',
        },
      ],
      real: {
        qEn: 'Talk about one thing you would like to change in your daily routine and how you would do it.',
        qKo: '매일의 루틴에서 바꾸고 싶은 것 하나와 어떻게 바꿀지 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'A typical day starts with ~', body: '대표적인 하루를 여는 문장. 시험 답변의 첫 문장으로 쓰면 구조가 잡힙니다.' },
        { tag: '문법', title: 'by the time I ~', body: '~할 때쯤에는. "By the time I get to work, I have read the news." 완료의 느낌을 담습니다.' },
        { tag: '마무리', title: 'and then it repeats', body: '그리고 다시 반복된다. 하루 묘사의 마무리로 짧고 자연스럽습니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "A typical day ___ with a short walk."',
          options: ['starts', 'start', 'starting', 'is start'],
          answer: 0,
          why: '주어 A typical day 가 단수라 starts 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "___ the time I get to work, I have read the news."',
          options: ['By', 'Until', 'At', 'In'],
          answer: 0,
          why: '~할 때쯤에는 by the time 입니다.',
        },
        {
          q: '하루 묘사를 시작하는 문장으로 가장 자연스러운 것은?',
          options: ['My day usually starts at seven.', 'My day is usually start at seven.', 'My day starts usually seven.', 'Usually my day start at seven.'],
          answer: 0,
          why: 'My day starts at ~ 형태에 usually 를 동사 앞에 둡니다.',
        },
      ],
      real: {
        qEn: 'Describe a typical day from morning to night in three or four sentences.',
        qKo: '아침부터 밤까지 대표적인 하루를 세네 문장으로 묘사해 보세요.',
      },
    },
  ],
  past: [
    {
      notes: [
        { tag: '시제', title: 'last / ago / when I was', body: '과거 시점을 만드는 세 표지. "last winter", "three years ago", "when I was in school" 처럼 붙이면 시제가 분명해집니다.' },
        { tag: '시제', title: 'ago 의 위치', body: '기간 + ago. "two weeks ago" 이며 before 로 바꾸면 기준점이 달라집니다.' },
        { tag: '표현', title: 'the other day', body: '며칠 전. 정확한 날짜 없이 최근 과거를 말할 때 씁니다. 과거 시제와 함께 씁니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I went there three years ___."',
          options: ['ago', 'before', 'since', 'past'],
          answer: 0,
          why: '지금부터 몇 년 전은 기간 + ago 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "___ I was in school, I played the guitar."',
          options: ['When', 'While', 'During', 'Since'],
          answer: 0,
          why: '과거의 한 시점을 이끄는 접속사는 When 입니다.',
        },
        {
          q: '"며칠 전에" 에 맞는 말은?',
          options: ['the other day', 'other day', 'another days', 'some day before'],
          answer: 0,
          why: '최근의 어느 날은 the other day 로 굳어 있습니다.',
        },
      ],
      real: {
        qEn: 'Talk about a past experience related to this topic, with a clear time expression.',
        qKo: '이 주제와 관련된 과거 경험을 분명한 시간 표현과 함께 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '시제', title: '불규칙 과거형', body: 'go-went, take-took, catch-caught, buy-bought, feel-felt. 말할 때 자주 쓰는 동사부터 익히면 좋습니다.' },
        { tag: '시제', title: 'did + 동사원형', body: '의문문·부정문에서는 과거형 대신 did + 동사원형. "Did you go?" / "I did not take it."' },
        { tag: '표현', title: 'ended up ~ing', body: '결국 ~하게 됐다. 계획과 달라진 과거 결과를 말합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "We ___ the last train."',
          options: ['caught', 'catched', 'catch', 'catching'],
          answer: 0,
          why: 'catch 의 과거형은 caught 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "___ you go there last week?"',
          options: ['Did', 'Do', 'Were', 'Have'],
          answer: 0,
          why: '과거 일반동사 의문문은 Did + 주어 + 동사원형입니다.',
        },
        {
          q: '"결국 택시를 탔어요" 에 맞는 말은?',
          options: ['We ended up taking a taxi.', 'We ended up take a taxi.', 'We ended taking up a taxi.', 'We ended to take taxi.'],
          answer: 0,
          why: 'end up + 동명사 형태입니다.',
        },
      ],
      real: {
        qEn: 'Tell a short past story using three irregular past verbs.',
        qKo: '불규칙 과거 동사 세 개를 써서 짧은 과거 이야기를 해 보세요.',
      },
    },
    {
      notes: [
        { tag: '감정', title: '-ed 는 사람, -ing 는 대상', body: 'I was embarrassed(사람) / The situation was embarrassing(상황). 경험담의 감정은 -ed 입니다.' },
        { tag: '패턴', title: 'I felt so ~ that', body: '감정의 정도와 결과를 잇는 틀. "I felt so nervous that my hands were shaking."' },
        { tag: '표현', title: 'I could not stop laughing', body: '웃음을 멈출 수 없었다. 감정을 생생하게 전하는 표현입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I was ___ when I heard the news."',
          options: ['surprised', 'surprising', 'surprise', 'surprisingly'],
          answer: 0,
          why: '사람이 느낀 감정은 -ed 형태입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "The film was ___."',
          options: ['boring', 'bored', 'bore', 'boringly'],
          answer: 0,
          why: '대상이 지루하게 만드는 쪽은 -ing 입니다.',
        },
        {
          q: '"너무 긴장해서 손이 떨렸어요" 에 맞는 말은?',
          options: ['I felt so nervous that my hands were shaking.', 'I felt so nervous for my hands shaking.', 'I felt too nervous my hands were shaking.', 'I was feeling nervous so my hands shake.'],
          answer: 0,
          why: 'so + 형용사 + that 절 구조입니다.',
        },
      ],
      real: {
        qEn: 'Describe how you felt during a past experience, using -ed adjectives.',
        qKo: '과거 경험에서 느낀 감정을 -ed 형용사로 묘사해 보세요.',
      },
    },
    {
      notes: [
        { tag: '연결', title: 'so / then / in the end', body: '이야기의 흐름을 잇는 세 표지. so 는 결과, then 은 다음 사건, in the end 는 결론입니다.' },
        { tag: '연결', title: 'at first ~ but later', body: '처음과 나중을 대비. 경험담에 반전을 만들 때 씁니다.' },
        { tag: '문법', title: '현재분사로 이어 가기', body: '"We walked for hours, looking for the hotel." 처럼 분사구로 문장을 이어 가면 매끄럽습니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It started raining, ___ we went inside."',
          options: ['so', 'but', 'because', 'although'],
          answer: 0,
          why: '앞의 결과를 이끄는 so 가 맞습니다.',
        },
        {
          q: '"결국 호텔을 찾았어요" 에 맞는 말은?',
          options: ['In the end, we found the hotel.', 'At the end, we found the hotel.', 'Finally end, we found hotel.', 'By the end, we find the hotel.'],
          answer: 0,
          why: '결과의 결론은 In the end 입니다. At the end 는 물리적 끝을 가리킵니다.',
        },
        {
          q: '"처음엔 지루했는데 나중엔 재밌었어요" 에 맞는 말은?',
          options: ['At first it was boring, but later I enjoyed it.', 'At first it was bored, but later I enjoyed.', 'First it was boring, but after it enjoy.', 'At the first, it boring but later enjoy.'],
          answer: 0,
          why: 'At first ~ but later 형태로 대비하고, 감정 형용사도 정확히 씁니다.',
        },
      ],
      real: {
        qEn: 'Tell that past experience in order, using so, then and in the end.',
        qKo: '그 과거 경험을 so, then, in the end 를 써서 순서대로 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '배경', title: 'It was raining / There were', body: '이야기의 배경은 과거진행과 There were 로 깔아 줍니다. "It was raining and there were no taxis."' },
        { tag: '문법', title: '과거진행 vs 과거', body: '배경은 was -ing, 사건은 과거형. "I was walking home when I saw him."' },
        { tag: '표현', title: 'out of nowhere', body: '갑자기. 사건을 강조하는 부사구입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I was walking home ___ I saw him."',
          options: ['when', 'while', 'during', 'as soon'],
          answer: 0,
          why: '진행 중이던 일에 사건이 끼어들 때 when 을 씁니다.',
        },
        {
          q: '빈칸에 알맞은 말: "It ___ raining when we arrived."',
          options: ['was', 'were', 'is', 'has'],
          answer: 0,
          why: '주어 It 이 단수라 was 입니다.',
        },
        {
          q: '"갑자기" 에 맞는 말은?',
          options: ['out of nowhere', 'from nowhere place', 'in nowhere', 'by nowhere'],
          answer: 0,
          why: 'out of nowhere 가 굳어진 표현입니다.',
        },
      ],
      real: {
        qEn: 'Set the scene of that past experience: the weather, the place and who was there.',
        qKo: '그 과거 경험의 배경을 날씨, 장소, 함께 있던 사람까지 깔아 보세요.',
      },
    },
    {
      notes: [
        { tag: '화법', title: 'said vs told', body: 'say 는 사람을 바로 받지 않고 say to + 사람, tell 은 tell + 사람입니다. "She said to me" / "She told me".' },
        { tag: '화법', title: 'said (that) ~', body: '전달 내용은 that 절. 시제는 보통 한 단계 과거로 맞춥니다. "He said he was busy."' },
        { tag: '표현', title: 'She asked me to ~', body: '부탁의 전달은 ask + 사람 + to 부정사. "She asked me to wait."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "She ___ me that she was late."',
          options: ['told', 'said', 'said to', 'spoke'],
          answer: 0,
          why: '사람을 바로 목적어로 받는 것은 tell 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "He asked me ___ wait."',
          options: ['to', 'for', 'that', 'at'],
          answer: 0,
          why: 'ask + 사람 + to 부정사 구조입니다.',
        },
        {
          q: '틀린 문장은?',
          options: ['She said me she was tired.', 'She said to me she was tired.', 'She told me she was tired.', 'She said she was tired.'],
          answer: 0,
          why: 'say 는 사람을 바로 목적어로 받지 않아 said me 가 틀립니다.',
        },
      ],
      real: {
        qEn: 'Retell what someone said to you during that experience, using said and told.',
        qKo: '그 경험에서 누군가 한 말을 said, told 를 써서 전달해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'The reason I remember it is that ~', body: '기억에 남는 이유를 구조적으로 말하는 틀. because 반복을 피할 수 있습니다.' },
        { tag: '표현', title: 'It stuck with me', body: '마음에 오래 남았다. 인상 깊은 경험을 마무리할 때 씁니다.' },
        { tag: '문법', title: 'that 절 안의 시제', body: '지금도 유효한 사실이면 현재형. "The reason I remember it is that the owner still writes to us."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The reason I remember it ___ that the food was so good."',
          options: ['is', 'are', 'has', 'does'],
          answer: 0,
          why: '주어 The reason 이 단수라 is 입니다.',
        },
        {
          q: '"마음에 오래 남았어요" 에 맞는 말은?',
          options: ['It stuck with me.', 'It stayed stuck me.', 'It is sticking to me forever.', 'It got stuck on me mind.'],
          answer: 0,
          why: 'stick with + 사람 형태로 "마음에 남다"를 말합니다.',
        },
        {
          q: '자연스러운 이유 표현은?',
          options: ['The reason I went is that my friend asked me.', 'The reason I went is because my friend asked me.', 'The reason why I went is because of my friend asked.', 'I went the reason is my friend asked me.'],
          answer: 0,
          why: 'The reason ~ is that 형태가 문법적으로 깔끔합니다.',
        },
      ],
      real: {
        qEn: 'Explain why that experience stayed with you, using The reason ~ is that.',
        qKo: '그 경험이 왜 마음에 남았는지 The reason ~ is that 으로 설명해 보세요.',
      },
    },
    {
      notes: [
        { tag: '문법', title: 'should have + 과거분사', body: '~했어야 했는데 (안 했다). 후회를 나타냅니다. "I should have checked the time."' },
        { tag: '문법', title: 'could have + 과거분사', body: '~할 수 있었는데 (안 했다). 가능성과 아쉬움을 함께 담습니다.' },
        { tag: '표현', title: 'If only I had ~', body: '~했더라면. 강한 후회를 표현하지만 시험에서는 한 번만 쓰는 게 좋습니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I should ___ checked the time."',
          options: ['have', 'has', 'had', 'be'],
          answer: 0,
          why: 'should have + 과거분사 형태입니다.',
        },
        {
          q: '"그때 더 일찍 나섰어야 했어요" 에 맞는 말은?',
          options: ['I should have left earlier.', 'I should left earlier.', 'I should have leave earlier.', 'I must have leaving earlier.'],
          answer: 0,
          why: 'should have + 과거분사(left)입니다.',
        },
        {
          q: '"그럴 수도 있었는데" 에 맞는 말은?',
          options: ['I could have done that.', 'I could done that.', 'I can have did that.', 'I could be do that.'],
          answer: 0,
          why: 'could have + 과거분사 형태입니다.',
        },
      ],
      real: {
        qEn: 'Talk about something you should have done differently in that experience.',
        qKo: '그 경험에서 다르게 했어야 했다고 생각하는 점을 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '가정', title: 'If I could, I would ~', body: '가정법 과거. 지금 사실과 다른 바람을 말합니다. "If I could, I would go back tomorrow."' },
        { tag: '가정', title: 'If I had ~, I would have ~', body: '과거 사실의 반대. "If I had known, I would have waited." 후회와 함께 씁니다.' },
        { tag: '표현', title: 'do it all over again', body: '처음부터 다시 하다. 경험담 마무리에 자주 씁니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "If I ___ the chance, I would go again."',
          options: ['had', 'have', 'will have', 'am having'],
          answer: 0,
          why: '가정법 과거는 if 절에 과거형을 씁니다.',
        },
        {
          q: '빈칸에 알맞은 말: "If I had known, I ___ have waited."',
          options: ['would', 'will', 'did', 'was'],
          answer: 0,
          why: '가정법 과거완료의 결과는 would have + 과거분사입니다.',
        },
        {
          q: '"처음부터 다시 할 거예요" 에 맞는 말은?',
          options: ['I would do it all over again.', 'I would do it again over all.', 'I would make it all again over.', 'I will do over it again all.'],
          answer: 0,
          why: 'do it all over again 이 굳어진 표현입니다.',
        },
      ],
      real: {
        qEn: 'If you could go back to that moment, what would you do? Answer in three sentences.',
        qKo: '그 순간으로 돌아갈 수 있다면 무엇을 하겠는지 세 문장으로 답해 보세요.',
      },
    },
  ],
  compare: [
    {
      notes: [
        { tag: '비교', title: '비교급 + than', body: '두 대상을 비교합니다. "The new place is quieter than the old one." one 은 앞 명사의 반복을 피합니다.' },
        { tag: '비교', title: 'more + 긴 형용사', body: '3음절 이상은 more. "more expensive", "more convenient". 짧은 형용사는 -er 입니다.' },
        { tag: '문법', title: 'as ~ as', body: '같은 정도. "It is as busy as the old one." 부정이면 not as busy as 로 "덜 ~하다"가 됩니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The new place is quieter ___ the old one."',
          options: ['than', 'then', 'as', 'that'],
          answer: 0,
          why: '비교급 뒤에는 than 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "It is ___ expensive than I thought."',
          options: ['more', 'most', 'much', 'many'],
          answer: 0,
          why: '긴 형용사의 비교급은 more + 형용사입니다.',
        },
        {
          q: '"예전만큼 붐비지는 않아요" 에 맞는 말은?',
          options: ['It is not as busy as before.', 'It is not busy as before.', 'It is not so busy than before.', 'It is not as busier as before.'],
          answer: 0,
          why: 'not as + 원급 + as 형태입니다.',
        },
      ],
      real: {
        qEn: 'Compare this topic between the past and now, using comparative forms.',
        qKo: '이 주제를 예전과 지금으로 비교하며 비교급을 써서 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '비교', title: 'the most / the -est', body: '셋 이상 중 최고는 최상급. "the most convenient", "the busiest". 보통 the 를 붙입니다.' },
        { tag: '비교', title: 'one of the ~est', body: '가장 ~한 것 중 하나. "one of the best cafés in the city" — 복수 명사와 함께 씁니다.' },
        { tag: '표현', title: 'by far', body: '단연. 최상급을 강조합니다. "It is by far the best option."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It is one of the ___ places here."',
          options: ['quietest', 'quieter', 'quiet', 'most quiet than'],
          answer: 0,
          why: 'one of the + 최상급 + 복수 명사 구조입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "This is ___ most convenient way."',
          options: ['the', 'a', 'more', '(없음)'],
          answer: 0,
          why: '최상급 앞에는 the 를 씁니다.',
        },
        {
          q: '"단연 최고예요" 에 맞는 말은?',
          options: ['It is by far the best.', 'It is far the best by.', 'It is best by far than all.', 'It is the far best one of all.'],
          answer: 0,
          why: 'by far 가 최상급을 강조합니다.',
        },
      ],
      real: {
        qEn: 'Talk about the best and the worst part of this topic, using superlatives.',
        qKo: '이 주제에서 가장 좋은 점과 가장 나쁜 점을 최상급으로 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '비교', title: 'much / far + 비교급', body: '차이를 크게 만듭니다. "much busier", "far more expensive". very 는 비교급과 쓰지 않습니다.' },
        { tag: '비교', title: 'a little / slightly', body: '차이가 작을 때 씁니다. "a little cheaper", "slightly better".' },
        { tag: '문법', title: 'even + 비교급', body: '"even better" 는 "더더욱 좋다". 대화에서 자주 쓰는 강조입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It is ___ busier than before."',
          options: ['much', 'very', 'so much very', 'more'],
          answer: 0,
          why: '비교급 강조는 much / far / a lot 이며 very 는 쓰지 않습니다.',
        },
        {
          q: '틀린 문장은?',
          options: ['It is very cheaper now.', 'It is much cheaper now.', 'It is far cheaper now.', 'It is a little cheaper now.'],
          answer: 0,
          why: 'very 는 비교급과 함께 쓰지 않습니다.',
        },
        {
          q: '"조금 더 나아요" 에 맞는 말은?',
          options: ['It is slightly better.', 'It is slight better.', 'It is a slightly good.', 'It is more slight good.'],
          answer: 0,
          why: '부사 slightly 가 비교급 better 를 꾸밉니다.',
        },
      ],
      real: {
        qEn: 'Describe how big the change is, using much, far and a little with comparatives.',
        qKo: '변화의 폭을 much, far, a little 과 비교급으로 표현해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'I used to ~, but now', body: '예전에는 그랬지만 지금은 아니다. 뒤에는 동사원형만 옵니다.' },
        { tag: '문법', title: 'be used to ~ing 와 구분', body: 'used to + 동사원형(예전 습관) vs be used to + 동명사(익숙함). 뜻이 완전히 다릅니다.' },
        { tag: '표현', title: 'not any more', body: '더 이상 아니다. "I do not go there any more."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I used to ___ there every week."',
          options: ['go', 'going', 'went', 'gone'],
          answer: 0,
          why: 'used to 뒤에는 동사원형이 옵니다.',
        },
        {
          q: '"예전에는 그랬는데 지금은 아니에요" 에 맞는 말은?',
          options: ['I used to, but not any more.', 'I used to, but not more.', 'I was used to, but no more than.', 'I use to, but not anymore now.'],
          answer: 0,
          why: 'not any more 가 "더 이상 아니다"입니다.',
        },
        {
          q: '뜻이 다른 문장은?',
          options: ['I am used to walking to work.', 'I used to walk to work.', 'I walked to work in the past.', 'I no longer walk to work.'],
          answer: 0,
          why: 'be used to + 동명사는 "익숙하다"로, 나머지는 "예전에 그랬다"는 뜻입니다.',
        },
      ],
      real: {
        qEn: 'Talk about how this part of your life used to be and how it is now.',
        qKo: '이 부분이 예전에는 어땠고 지금은 어떤지 이야기해 보세요.',
      },
    },
    {
      notes: [
        { tag: '문법', title: 'has become more ~', body: '지금까지 변해 온 결과는 현재완료. "The area has become more popular."' },
        { tag: '문법', title: 'get + 형용사', body: '변화의 과정은 get. "It got busier after the station opened."' },
        { tag: '표현', title: 'over the past few years', body: '지난 몇 년 동안. 현재완료와 함께 쓰면 변화의 기간을 분명히 합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The area has ___ more popular."',
          options: ['become', 'became', 'becoming', 'be'],
          answer: 0,
          why: '현재완료 has + 과거분사 become 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "It ___ busier after the station opened."',
          options: ['got', 'get', 'has get', 'getting'],
          answer: 0,
          why: '과거의 변화는 got 입니다.',
        },
        {
          q: '"지난 몇 년 동안" 에 맞는 말은?',
          options: ['over the past few years', 'during past few years', 'in the past few year', 'for past few of years'],
          answer: 0,
          why: 'over the past few years 가 자연스럽습니다.',
        },
      ],
      real: {
        qEn: 'Describe how this has changed over the past few years, using has become and got.',
        qKo: '지난 몇 년 동안 어떻게 변했는지 has become, got 을 써서 설명해 보세요.',
      },
    },
    {
      notes: [
        { tag: '수량', title: 'fewer vs less', body: '셀 수 있는 것은 fewer, 셀 수 없는 것은 less. "fewer cars", "less traffic".' },
        { tag: '수량', title: 'a lot more / a lot less', body: '양의 차이를 크게 말할 때. "There is a lot more noise now."' },
        { tag: '문법', title: 'There is / There are 의 수 일치', body: '뒤 명사에 맞춥니다. "There are fewer shops" / "There is less space."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "There are ___ shops than before."',
          options: ['fewer', 'less', 'few', 'little'],
          answer: 0,
          why: '셀 수 있는 shops 에는 fewer 입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "There is ___ traffic now."',
          options: ['less', 'fewer', 'few', 'many'],
          answer: 0,
          why: 'traffic 은 셀 수 없어 less 입니다.',
        },
        {
          q: '틀린 문장은?',
          options: ['There is less people here.', 'There are fewer people here.', 'There is less noise here.', 'There is a lot less traffic.'],
          answer: 0,
          why: 'people 은 셀 수 있어 fewer people 이 맞습니다.',
        },
      ],
      real: {
        qEn: 'Describe what there is more of and less of now, using fewer and less.',
        qKo: '지금 더 많아진 것과 줄어든 것을 fewer, less 를 써서 설명해 보세요.',
      },
    },
    {
      notes: [
        { tag: '연결', title: 'whereas / however', body: 'whereas 는 두 절을 잇는 접속사, however 는 문장을 시작하는 부사입니다. "However, it is noisier."' },
        { tag: '연결', title: 'on the one hand / on the other hand', body: '장단점을 나눠 말할 때. 시험 답변에서 구조를 보여 주기 좋습니다.' },
        { tag: '문법', title: 'however 뒤의 쉼표', body: '문장 앞 however 뒤에는 쉼표를 붙입니다. "However, the rent is higher."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The food is better, ___ it is more expensive."',
          options: ['whereas', 'however', 'so', 'because'],
          answer: 0,
          why: '두 절을 잇는 자리에는 접속사 whereas 가 맞습니다.',
        },
        {
          q: 'however 의 올바른 쓰임은?',
          options: ['However, the rent is higher.', 'However the rent is higher, it is close.', 'The rent however higher is.', 'However that the rent is higher.'],
          answer: 0,
          why: '문장 앞 however 뒤에는 쉼표를 붙입니다.',
        },
        {
          q: '"한편으로는" 에 맞는 말은?',
          options: ['On the one hand', 'In one hand', 'At one side', 'By one hand'],
          answer: 0,
          why: 'On the one hand 가 굳어진 표현입니다.',
        },
      ],
      real: {
        qEn: 'Give one good point and one bad point about this topic, using whereas or however.',
        qKo: '이 주제의 좋은 점 하나와 나쁜 점 하나를 whereas 또는 however 로 말해 보세요.',
      },
    },
    {
      notes: [
        { tag: '균형', title: 'It is better in some ways', body: '한쪽으로 치우치지 않는 평가. "It is better in some ways and worse in others."' },
        { tag: '표현', title: 'trade-off', body: '맞바꿈·상충 관계. "There is always a trade-off between price and space."' },
        { tag: '문법', title: 'some ~ others', body: '일부는 ~ 다른 일부는. "Some things improved, others got worse."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It is better in some ways and worse in ___."',
          options: ['others', 'other ones of them', 'the others ways', 'another ones'],
          answer: 0,
          why: 'some ~ others 대응 구조입니다.',
        },
        {
          q: '"가격과 공간은 항상 맞바꿈이에요" 에 맞는 말은?',
          options: ['There is always a trade-off between price and space.', 'There is always a trade between price with space.', 'It always trades off price and space it.', 'Always there is trade-off of price and space.'],
          answer: 0,
          why: 'a trade-off between A and B 형태입니다.',
        },
        {
          q: '"일부는 좋아졌어요" 에 맞는 말은?',
          options: ['Some things improved.', 'Some thing improved.', 'Some of things improved it.', 'Some things are improved up.'],
          answer: 0,
          why: 'some + 복수 명사 + 과거동사 형태입니다.',
        },
      ],
      real: {
        qEn: 'Give a balanced answer about whether this is better than before.',
        qKo: '이것이 예전보다 나아졌는지에 대해 균형 잡힌 답을 해 보세요.',
      },
    },
    {
      notes: [
        { tag: '미래', title: 'will probably ~', body: '앞으로의 예상. probably 를 넣으면 단정하지 않은 전망이 됩니다.' },
        { tag: '미래', title: 'is likely to ~', body: '~할 것 같다. will probably 보다 격식 있는 표현입니다.' },
        { tag: '표현', title: 'in ten years', body: '10년 뒤. 미래 비교의 기준 시점으로 자주 씁니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "It will ___ become more expensive."',
          options: ['probably', 'probable', 'probableness', 'may be probable'],
          answer: 0,
          why: '동사 앞에서 "아마"를 나타내는 부사는 probably 입니다.',
        },
        {
          q: '"~할 것 같아요" 에 맞는 말은?',
          options: ['It is likely to change.', 'It is likely changing.', 'It likely to change is.', 'It is like to change.'],
          answer: 0,
          why: 'be likely to + 동사원형 형태입니다.',
        },
        {
          q: '"10년 뒤에는" 에 맞는 말은?',
          options: ['in ten years', 'after ten years later', 'by ten years', 'ten years after now'],
          answer: 0,
          why: '지금부터 몇 년 뒤는 in + 기간입니다.',
        },
      ],
      real: {
        qEn: 'Predict how this will change in ten years, using will probably and is likely to.',
        qKo: '10년 뒤에 어떻게 달라질지 will probably, is likely to 로 예상해 보세요.',
      },
    },
  ],
  roleplay: [
    {
      notes: [
        { tag: '패턴', title: "I'm calling about ~", body: '전화의 첫 문장. 용건을 먼저 말하면 상대가 준비합니다. about 뒤에는 명사(예약·주문·청구서)가 옵니다.' },
        { tag: '표현', title: 'Is now a good time?', body: '지금 통화가 괜찮은지 묻는 한마디. 상대의 상황을 배려하는 첫인상을 줍니다.' },
        { tag: '표현', title: 'Could I speak to ~?', body: '담당자를 바꿔 달라고 할 때. Could I speak to the manager, please? 형태로 씁니다.' },
      ],
      quiz: [
        {
          q: '전화 첫 문장으로 알맞은 것은?',
          options: ["I'm calling about my reservation.", "I call for my reservation is.", "I'm calling my reservation about.", "I am call about reservation."],
          answer: 0,
          why: 'I am calling about + 용건 구조입니다.',
        },
        {
          q: '빈칸에 알맞은 말: "Is now a good time ___ you?"',
          options: ['for', 'to', 'with', 'of'],
          answer: 0,
          why: 'Is now a good time for you? 가 굳어진 표현입니다.',
        },
        {
          q: '"매니저와 통화할 수 있을까요?" 에 맞는 말은?',
          options: ['Could I speak to the manager?', 'Could I speak the manager?', 'Can I talking to manager?', 'Could I speak with manager it?'],
          answer: 0,
          why: 'speak to + 사람 형태입니다.',
        },
      ],
      real: {
        qEn: 'Role-play a phone call: say who you are, why you are calling and what you need.',
        qKo: '전화 역할극을 해 보세요. 누구인지, 왜 전화했는지, 무엇이 필요한지 말하세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'Would it be possible to ~?', body: '거절될 수 있는 부탁에 쓰는 가장 정중한 틀. could 보다 한 단계 공손합니다.' },
        { tag: '패턴', title: 'Could you possibly ~?', body: '혹시 ~해 주실 수 있을까요? possibly 를 넣으면 부담이 줄어듭니다.' },
        { tag: '문법', title: 'Would you mind ~ing?', body: '~해 주시겠어요? 승낙은 No, 거절은 I would rather not 으로 답합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Would it be possible ___ change the date?"',
          options: ['to', 'for', 'that', 'ing'],
          answer: 0,
          why: 'Would it be possible to + 동사원형 형태입니다.',
        },
        {
          q: '"혹시 도와주실 수 있나요?" 에 맞는 말은?',
          options: ['Could you possibly help me?', 'Could you possible help me?', 'Would you possibly helping?', 'Can you possibly to help?'],
          answer: 0,
          why: 'possibly 는 부사로 동사 앞에 옵니다.',
        },
        {
          q: 'Would you mind waiting? 에 승낙하는 답은?',
          options: ['Not at all.', 'Yes, I mind.', 'I would rather not.', 'No, I do mind.'],
          answer: 0,
          why: 'mind 질문에는 Not at all 이 승낙입니다.',
        },
      ],
      real: {
        qEn: 'Make a polite request that the other person may refuse, and give a reason.',
        qKo: '상대가 거절할 수도 있는 부탁을 정중하게 하고 이유를 붙여 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: "If that's not possible, ~", body: '거절에 대비해 대안을 함께 말합니다. 롤플레이에서 해결 능력을 보여 주는 핵심입니다.' },
        { tag: '패턴', title: 'Would there be another option?', body: '다른 선택지가 있는지 묻는 정중한 문장. 압박 없이 대안을 요구합니다.' },
        { tag: '문법', title: 'If + 주어 + could', body: '가정의 if 절에는 could 를 씁니다. "If you could hold it until Friday, that would help."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "If that is not possible, ___ could I pick it up later?"',
          options: ['what', 'which', 'how', 'who'],
          answer: 0,
          why: '대안을 묻는 자리에는 what could I ~ 형태가 자연스럽습니다. 문장 흐름상 what 이 맞습니다.',
        },
        {
          q: '"다른 선택지가 있을까요?" 에 맞는 말은?',
          options: ['Would there be another option?', 'Would there another option be?', 'Is there would another option?', 'Are there another options have?'],
          answer: 0,
          why: 'Would there be + 명사 어순입니다.',
        },
        {
          q: '"금요일까지 보관해 주시면 도움이 될 거예요" 에 맞는 말은?',
          options: ['If you could hold it until Friday, that would help.', 'If you can hold it until Friday, that will helping.', 'If you could holding until Friday, it helps.', 'If you hold it by Friday, that helps me would.'],
          answer: 0,
          why: '가정의 if 절에는 could, 결과에는 would 를 씁니다.',
        },
      ],
      real: {
        qEn: 'Ask for something, and offer a second option in case the first is refused.',
        qKo: '부탁을 하고, 첫 번째가 거절될 경우를 대비해 두 번째 대안을 제시해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'Could you confirm ~?', body: '확인 요청의 표준. "Could you confirm the time in writing?"' },
        { tag: '패턴', title: 'Just to check, ~', body: '확인차 묻는 말. 짧고 부담이 없어 전화에서 자주 씁니다.' },
        { tag: '문법', title: '간접의문문', body: '의문사 뒤가 주어 + 동사 순서. "Could you confirm when the room is ready?"' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Could you confirm when the room ___ ready?"',
          options: ['is', 'will it be', 'it is will be', 'be'],
          answer: 0,
          why: '간접의문문은 의문사 + 주어 + 동사 순서입니다.',
        },
        {
          q: '"확인차 묻는 건데요" 에 맞는 말은?',
          options: ['Just to check, is the fee included?', 'Just checking it, the fee included?', 'To just check the fee is include?', 'Just for check, fee included is?'],
          answer: 0,
          why: 'Just to check 가 굳어진 표현입니다.',
        },
        {
          q: '"글로 확인해 주실 수 있나요?" 에 맞는 말은?',
          options: ['Could you confirm the time in writing?', 'Could you confirm the time by write?', 'Could you confirming time with writing?', 'Could you confirm time to write?'],
          answer: 0,
          why: 'in writing 이 "글로"라는 뜻입니다.',
        },
      ],
      real: {
        qEn: 'Repeat back what you understood and ask the other person to confirm it.',
        qKo: '이해한 내용을 다시 말하고, 상대에게 확인해 달라고 부탁해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'The problem is ~', body: '문제를 한 문장으로 정리하는 틀. 뒤에 구체적인 상황을 붙입니다.' },
        { tag: '표현', title: "I'm afraid ~", body: '유감이지만 ~. 나쁜 소식·거절을 부드럽게 꺼냅니다.' },
        { tag: '문법', title: '현재완료로 문제 알리기', body: '이미 일어난 일이 지금까지 영향을 주면 현재완료. "I have been waiting for an hour."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "The problem ___ that the room is already taken."',
          options: ['is', 'are', 'has', 'does'],
          answer: 0,
          why: '주어 The problem 이 단수라 is 입니다.',
        },
        {
          q: '"유감이지만 방이 없습니다" 에 맞는 말은?',
          options: ["I'm afraid there are no rooms left.", "I'm afraid there is no rooms left.", "I afraid there are not room.", "I'm afraid no rooms are leaving."],
          answer: 0,
          why: "I'm afraid 뒤에 상황을 그대로 붙입니다.",
        },
        {
          q: '"한 시간째 기다리고 있어요" 에 맞는 말은?',
          options: ['I have been waiting for an hour.', 'I am waiting since an hour.', 'I have waited since an hour.', 'I wait for an hour already.'],
          answer: 0,
          why: '지금까지 이어진 대기는 현재완료 진행입니다.',
        },
      ],
      real: {
        qEn: 'Explain the problem in one sentence and add the details behind it.',
        qKo: '문제를 한 문장으로 말하고 그 뒤의 구체적인 상황을 덧붙여 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'Would Tuesday work for you?', body: '일정을 제안하는 정중한 틀. work for + 사람은 "형편에 맞다"입니다.' },
        { tag: '패턴', title: 'How about ~?', body: '가벼운 제안. 격식 있는 자리에서는 Would ~ work? 가 낫습니다.' },
        { tag: '문법', title: 'at the earliest / at the latest', body: '가장 이른/늦은 시각. 일정 협상에서 범위를 분명히 합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Would Tuesday ___ for you?"',
          options: ['work', 'works', 'working', 'be worked'],
          answer: 0,
          why: '조동사 Would 뒤에는 동사원형이 옵니다.',
        },
        {
          q: '"가장 이른 시간이 3시예요" 에 맞는 말은?',
          options: ['The earliest is three.', 'The earliest time is at three o clock earliest.', 'Earliest than three is it.', 'It is early at three.'],
          answer: 0,
          why: 'The earliest is + 시각 형태로 간단히 말합니다.',
        },
        {
          q: '격식 있는 일정 제안은?',
          options: ['Would Friday afternoon work for you?', 'Friday afternoon ok?', 'You want Friday?', 'Friday good, yes?'],
          answer: 0,
          why: 'Would ~ work for you? 가 정중한 제안입니다.',
        },
      ],
      real: {
        qEn: 'Suggest two possible times for an appointment and let the other person choose.',
        qKo: '약속 시간 두 가지를 제안하고 상대가 고르게 해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'I was wondering if you could ~', body: '부탁을 아주 부드럽게 꺼내는 틀. 과거형으로 시작해 완곡함을 만듭니다.' },
        { tag: '표현', title: 'by any chance', body: '혹시. 부담 없는 부탁의 느낌을 더합니다.' },
        { tag: '문법', title: '부탁의 완곡 표현', body: '직접 명령 대신 의문문과 과거형을 씁니다. "I was hoping you could check it."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I was wondering if you ___ check something."',
          options: ['could', 'can', 'will', 'are'],
          answer: 0,
          why: '과거형 could 로 완곡한 부탁을 만듭니다.',
        },
        {
          q: '"혹시" 에 맞는 말은?',
          options: ['by any chance', 'in any chance', 'on any chance', 'for any chance'],
          answer: 0,
          why: 'by any chance 가 굳어진 표현입니다.',
        },
        {
          q: '가장 부드러운 부탁은?',
          options: ['I was wondering if you could help me.', 'Help me now.', 'You must help me.', 'Can you help?'],
          answer: 0,
          why: 'I was wondering if you could 가 가장 완곡합니다.',
        },
      ],
      real: {
        qEn: 'Make an indirect, very polite request to someone who has no obligation to help.',
        qKo: '도와줄 의무가 없는 상대에게 아주 완곡하게 부탁해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'I understand, but ~', body: '상대의 사정을 인정한 뒤 요구를 이어 갑니다. 갈등 없이 협상하는 기본 틀입니다.' },
        { tag: '패턴', title: 'Is there any way you could ~?', body: '거절 이후에도 한 번 더 여지를 두고 묻는 문장입니다.' },
        { tag: '표현', title: 'That puts me in a difficult position', body: '곤란한 상황이라는 뜻. 감정을 높이지 않고 압박을 전합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Is there any way you ___ hold it for me?"',
          options: ['could', 'can to', 'are', 'will be'],
          answer: 0,
          why: 'any way you could + 동사원형 형태입니다.',
        },
        {
          q: '"이해합니다만" 에 맞는 말은?',
          options: ['I understand, but I still need it today.', 'I am understand, but I need today.', 'I understanding but need it.', 'I understand that, and but I need.'],
          answer: 0,
          why: 'I understand, but ~ 형태로 인정과 요구를 잇습니다.',
        },
        {
          q: '"저는 곤란한 상황이 됩니다" 에 맞는 말은?',
          options: ['That puts me in a difficult position.', 'That makes me a difficult position.', 'That puts me to difficult.', 'That is putting difficult to me.'],
          answer: 0,
          why: 'put someone in a difficult position 이 굳어진 표현입니다.',
        },
      ],
      real: {
        qEn: 'The other person refuses your request. Respond politely but keep looking for a solution.',
        qKo: '상대가 부탁을 거절했습니다. 정중하게 답하면서도 해결책을 계속 찾아보세요.',
      },
    },
    {
      notes: [
        { tag: '표현', title: 'I appreciate your help', body: '도움에 감사합니다. 전화 마무리에 격식 있게 씁니다.' },
        { tag: '표현', title: 'Thanks for sorting that out', body: '해결해 줘서 고맙습니다. 문제가 풀린 뒤의 마무리입니다.' },
        { tag: '문법', title: 'I will look out for ~', body: '~을 기다리겠다. 확인 메일·연락을 기다린다고 말할 때 씁니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I will look ___ for your email."',
          options: ['out', 'up', 'after', 'into'],
          answer: 0,
          why: 'look out for 는 "기다리다·주시하다"입니다.',
        },
        {
          q: '"해결해 줘서 고마워요" 에 맞는 말은?',
          options: ['Thanks for sorting that out.', 'Thanks for sort that out.', 'Thanks to sorting that.', 'Thanks for sorted it out.'],
          answer: 0,
          why: 'Thanks for + 동명사 형태입니다.',
        },
        {
          q: '전화 마무리로 어색한 것은?',
          options: ['I appreciate your help, bye bye now quickly.', 'I appreciate your help.', 'Thanks for sorting that out.', 'Thank you for your time.'],
          answer: 0,
          why: 'bye bye now quickly 는 격식과 어울리지 않는 어색한 마무리입니다.',
        },
      ],
      real: {
        qEn: 'Finish the call: thank the person, confirm what happens next and say goodbye.',
        qKo: '통화를 마무리해 보세요. 감사 인사, 다음에 일어날 일 확인, 작별 인사를 담으세요.',
      },
    },
  ],
  issue: [
    {
      notes: [
        { tag: '패턴', title: "That's a bit of a problem", body: '돌발 상황을 차분히 알리는 첫 문장. 뒤에 이유를 붙이면 항의가 아니라 설명이 됩니다.' },
        { tag: '문법', title: '현재진행으로 즉시성', body: '지금 벌어지는 문제는 현재진행. "The room is flooding right now."' },
        { tag: '표현', title: 'right now / at the moment', body: '지금 당장. 문제의 긴급도를 전합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "That is a bit of ___ problem."',
          options: ['a', 'the', 'an', '(없음)'],
          answer: 0,
          why: 'a bit of a + 명사 형태의 굳어진 표현입니다.',
        },
        {
          q: '"지금 물이 새고 있어요" 에 맞는 말은?',
          options: ['Water is leaking right now.', 'Water leaks right now already.', 'Water is leak now.', 'Water has leaking now.'],
          answer: 0,
          why: '지금 벌어지는 일은 현재진행 is leaking 입니다.',
        },
        {
          q: '문제를 알리는 가장 차분한 문장은?',
          options: ["That's a bit of a problem — the key does not work.", 'This is terrible, everything is broken!', 'You people are useless!', 'Fix this immediately!'],
          answer: 0,
          why: '상황과 이유를 담담히 말하는 것이 가장 효과적입니다.',
        },
      ],
      real: {
        qEn: 'Something unexpected goes wrong. Tell the staff calmly what the problem is.',
        qKo: '예상 밖의 문제가 생겼습니다. 직원에게 차분하게 무엇이 문제인지 알려 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: "I'll send someone right away", body: '즉시 조치를 약속하는 말. right away 는 바로, 즉시입니다.' },
        { tag: '패턴', title: 'Let me ~', body: '제가 ~해 볼게요. 그 자리에서 무언가를 하겠다는 신호입니다.' },
        { tag: '문법', title: 'will vs be going to', body: '즉석 약속은 will, 이미 정한 계획은 be going to. 돌발 대응에서는 will 이 자연스럽습니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I will send someone ___ away."',
          options: ['right', 'just', 'straightly', 'soon right'],
          answer: 0,
          why: '즉시는 right away 입니다.',
        },
        {
          q: '즉석에서 하겠다는 약속으로 알맞은 것은?',
          options: ["I'll call the manager now.", 'I am calling the manager tomorrow plan.', 'I would have called the manager.', 'I was calling manager.'],
          answer: 0,
          why: '지금 하겠다는 약속은 will 입니다.',
        },
        {
          q: '"제가 확인해 볼게요" 에 맞는 말은?',
          options: ['Let me check.', 'Let me to check.', 'Let me checking.', 'Let I check.'],
          answer: 0,
          why: 'Let me + 동사원형 형태입니다.',
        },
      ],
      real: {
        qEn: 'Offer an immediate solution to the problem and say when it will happen.',
        qKo: '문제에 대한 즉시 해결책을 제시하고 언제 처리될지 말해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: "I'm sorry, but ~", body: '사과와 요구를 함께 담는 틀. 불만을 말할 때도 정중함을 유지합니다.' },
        { tag: '표현', title: 'Would you mind ~ing?', body: '상대에게 부탁할 때. 돌발 상황에서도 부탁은 부탁대로 정중하게 합니다.' },
        { tag: '문법', title: 'sorry for + 동명사', body: '사과의 대상은 for + 동명사. "Sorry for calling so late."' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Sorry ___ calling so late."',
          options: ['for', 'to', 'of', 'about to'],
          answer: 0,
          why: 'sorry for + 동명사 형태입니다.',
        },
        {
          q: '"죄송하지만 방을 바꿔 주실 수 있나요?" 에 맞는 말은?',
          options: ["I'm sorry, but could I change rooms?", "I'm sorry, and change rooms.", "Sorry but change room me.", "I am sorry, could I changing rooms?"],
          answer: 0,
          why: "I'm sorry, but + 요청 형태입니다.",
        },
        {
          q: '가장 정중한 부탁은?',
          options: ['Would you mind speaking more slowly?', 'Speak slowly.', 'You should speak slowly.', 'Speak more slowly, ok?'],
          answer: 0,
          why: 'Would you mind ~ing 가 가장 정중합니다.',
        },
      ],
      real: {
        qEn: 'Apologise for the trouble you are causing and ask for something you need.',
        qKo: '자신이 일으킨 번거로움에 사과하고 필요한 것을 부탁해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'Could you make up for ~?', body: '보상을 요청하는 틀. make up for 는 "만회하다"입니다.' },
        { tag: '표현', title: 'a refund / a partial refund', body: '환불·부분 환불. 보상 협상에서 가장 자주 쓰는 단어입니다.' },
        { tag: '문법', title: 'as a gesture of goodwill', body: '호의의 표시로. 보상 요청을 부드럽게 만드는 표현입니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Could you make up ___ the delay?"',
          options: ['for', 'to', 'with', 'of'],
          answer: 0,
          why: 'make up for ~ 가 굳어진 표현입니다.',
        },
        {
          q: '"부분 환불을 받을 수 있을까요?" 에 맞는 말은?',
          options: ['Could I get a partial refund?', 'Could I get partial refund?', 'Can I receive refunding part?', 'Could I be refund part?'],
          answer: 0,
          why: 'a partial refund 처럼 관사를 붙입니다.',
        },
        {
          q: '"호의의 표시로" 에 맞는 말은?',
          options: ['as a gesture of goodwill', 'as a good will gesture of', 'for gesture good', 'by goodwill gesturing'],
          answer: 0,
          why: 'as a gesture of goodwill 이 굳어진 표현입니다.',
        },
      ],
      real: {
        qEn: 'Ask for compensation for a problem that spoiled part of your experience.',
        qKo: '경험의 일부를 망친 문제에 대해 보상을 요청해 보세요.',
      },
    },
    {
      notes: [
        { tag: '연결', title: 'First ~, then ~, so ~', body: '상황 설명의 기본 순서. 사건을 시간 순으로 놓고 마지막에 결과를 붙입니다.' },
        { tag: '문법', title: '과거 사건은 과거형', body: '이미 일어난 일은 과거형으로. "I paid, and then the machine stopped."' },
        { tag: '표현', title: 'at that point', body: '그 시점에. 이야기의 전환점을 표시합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I paid, and ___ the machine stopped."',
          options: ['then', 'than', 'that', 'so then after'],
          answer: 0,
          why: '순서를 잇는 부사는 then 입니다.',
        },
        {
          q: '"그 시점에 제가 직원을 불렀어요" 에 맞는 말은?',
          options: ['At that point, I called a staff member.', 'In that point, I called staff.', 'On that point I call staff.', 'At that time point I was calling a staff.'],
          answer: 0,
          why: 'At that point 가 "그 시점에"입니다.',
        },
        {
          q: '사건 순서를 가장 자연스럽게 잇는 문장은?',
          options: ['First I paid, then the machine stopped, so I asked for help.', 'First I pay, then machine stop, so I ask help.', 'I paid and stopped machine and asked help first.', 'Because I paid, so the machine stopped and I asked.'],
          answer: 0,
          why: 'First ~ then ~ so ~ 순서가 명확합니다.',
        },
      ],
      real: {
        qEn: 'Explain what happened in order: first, then, and what the result was.',
        qKo: '무슨 일이 있었는지 first, then, 결과 순서로 설명해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'I understand, but I need ~', body: '감정을 높이지 않고 요구를 분명히 합니다. 클레임의 기본 자세입니다.' },
        { tag: '표현', title: 'I am not angry, just tired', body: '감정을 낮추고 상황만 남기는 표현. 상대가 협조하게 만듭니다.' },
        { tag: '문법', title: 'need + 명사 / need to + 동사', body: '"I need a room tonight" / "I need to leave by nine." 형태를 구분하세요.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "I understand, ___ I need a different room."',
          options: ['but', 'and', 'so', 'because'],
          answer: 0,
          why: '인정과 요구를 잇는 자리에는 but 이 맞습니다.',
        },
        {
          q: '"9시까지 떠나야 해요" 에 맞는 말은?',
          options: ['I need to leave by nine.', 'I need leave until nine.', 'I need to leaving by nine.', 'I am need to leave at nine.'],
          answer: 0,
          why: 'need to + 동사원형, 시한은 by 입니다.',
        },
        {
          q: '감정을 낮춘 표현은?',
          options: ['I am not angry, just tired and I need a solution.', 'This is unacceptable and you are all terrible.', 'I am so angry right now.', 'I want to complain about everyone.'],
          answer: 0,
          why: '상황과 필요에 집중하는 표현이 협상을 쉽게 만듭니다.',
        },
      ],
      real: {
        qEn: 'You are upset but want to stay calm. State your feeling and your need in one answer.',
        qKo: '속상하지만 차분하게 말하고 싶습니다. 감정과 필요한 것을 한 번에 말해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'Could you make sure ~?', body: '재발 방지를 부탁하는 틀. "Could you make sure it does not happen again?"' },
        { tag: '문법', title: 'so that it does not ~', body: '~하지 않도록. 목적을 나타내는 so that 절입니다.' },
        { tag: '표현', title: 'for next time', body: '다음번을 위해. 개선 요청을 부드럽게 만듭니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Could you make sure it does not happen ___?"',
          options: ['again', 'more', 'once more time', 'repeat'],
          answer: 0,
          why: '재발은 happen again 으로 말합니다.',
        },
        {
          q: '"늦지 않도록 해 주세요" 에 맞는 말은?',
          options: ['Please make sure you are not late.', 'Please make sure not late you.', 'Please be sure not being late.', 'Please make sure you not late are.'],
          answer: 0,
          why: 'make sure + 절 형태로 부탁합니다.',
        },
        {
          q: '"다음번을 위해 메모를 남겨 주세요" 에 맞는 말은?',
          options: ['Could you leave a note for next time?', 'Could you leave a note to next time?', 'Could you leave note next time for?', 'Could you leaving note for next?'],
          answer: 0,
          why: 'for next time 이 자연스럽습니다.',
        },
      ],
      real: {
        qEn: 'Ask the staff to prevent the same problem from happening again.',
        qKo: '같은 문제가 다시 생기지 않도록 해 달라고 정중히 부탁해 보세요.',
      },
    },
    {
      notes: [
        { tag: '패턴', title: 'What should I do next?', body: '다음 단계를 묻는 가장 직접적인 문장. 돌발 상황에서 길을 엽니다.' },
        { tag: '패턴', title: 'Who should I talk to?', body: '담당자를 묻는 문장. 책임 소재가 불분명할 때 유용합니다.' },
        { tag: '문법', title: 'From here, ~', body: '이제부터는. 앞으로의 절차를 정리할 때 씁니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "What should I ___ next?"',
          options: ['do', 'doing', 'to do', 'did'],
          answer: 0,
          why: 'should 뒤에는 동사원형이 옵니다.',
        },
        {
          q: '"누구와 이야기해야 하나요?" 에 맞는 말은?',
          options: ['Who should I talk to?', 'Who I should talk?', 'Whom should I talking to?', 'Who should talk me to?'],
          answer: 0,
          why: '의문사 + should + 주어 + 동사원형 순서입니다.',
        },
        {
          q: '"이제부터는 제가 뭘 하면 되나요?" 에 맞는 말은?',
          options: ['From here, what do I need to do?', 'From now here, what I need do?', 'Here from, what need I doing?', 'From here, what I need to doing?'],
          answer: 0,
          why: 'From here 뒤에 의문문을 붙입니다.',
        },
      ],
      real: {
        qEn: 'Ask what the next step is and who is responsible for it.',
        qKo: '다음 단계가 무엇인지, 누가 담당인지 물어보세요.',
      },
    },
    {
      notes: [
        { tag: '표현', title: 'Thanks for sorting it out', body: '해결해 줘서 고맙습니다. 불편을 겪은 뒤의 마무리입니다.' },
        { tag: '패턴', title: 'I really appreciate it', body: '정말 감사합니다. it 은 앞의 도움을 받습니다.' },
        { tag: '문법', title: 'It worked out', body: '잘 해결됐다. 결과가 좋았음을 짧게 전합니다.' },
      ],
      quiz: [
        {
          q: '빈칸에 알맞은 말: "Thanks for ___ it out."',
          options: ['sorting', 'sort', 'sorted', 'to sort'],
          answer: 0,
          why: 'Thanks for + 동명사 형태입니다.',
        },
        {
          q: '"잘 해결됐어요" 에 맞는 말은?',
          options: ['It worked out well.', 'It worked well out.', 'It is working out good it.', 'It work out well.'],
          answer: 0,
          why: 'work out 은 "해결되다"는 구동사입니다.',
        },
        {
          q: '"정말 감사합니다" 에 맞는 말은?',
          options: ['I really appreciate it.', 'I really appreciate you it.', 'I am really appreciate it.', 'I really appreciating it.'],
          answer: 0,
          why: 'appreciate 는 타동사이며 it 이 앞의 도움을 받습니다.',
        },
      ],
      real: {
        qEn: 'The problem is solved. Thank the person and say what you will remember from it.',
        qKo: '문제가 해결됐습니다. 고맙다고 말하고 이 일에서 무엇을 기억하게 됐는지 덧붙여 보세요.',
      },
    },
  ],
};
