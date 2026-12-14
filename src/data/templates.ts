import type { GenData } from '../lib/types';

/** 문제 생성기 템플릿·슬롯 풀·마무리 문장(6,041가지 조합). */
export const GEN: GenData = {
 "types": {
  "req": {
   "label": "🙋 실전 요청",
   "short": "요청"
  },
  "past": {
   "label": "🕰 과거 경험",
   "short": "과거"
  },
  "future": {
   "label": "📅 미래·계획",
   "short": "미래"
  },
  "feel": {
   "label": "💭 느낌·감정",
   "short": "감정"
  },
  "now": {
   "label": "🌤 현재·묘사",
   "short": "현재"
  }
 },
 "cats": {
  "airport": {
   "pools": {
    "place": [
     {
      "en": "the check-in counter",
      "ko": "체크인 카운터"
     },
     {
      "en": "the baggage claim",
      "ko": "수하물 찾는 곳"
     },
     {
      "en": "the boarding gate",
      "ko": "탑승구"
     },
     {
      "en": "the transfer desk",
      "ko": "환승 데스크"
     },
     {
      "en": "the information desk",
      "ko": "안내 데스크"
     },
     {
      "en": "the taxi stand",
      "ko": "택시 승강장"
     },
     {
      "en": "the lost and found office",
      "ko": "유실물 센터"
     },
     {
      "en": "the security checkpoint",
      "ko": "보안 검색대"
     }
    ],
    "dest": [
     {
      "en": "Tokyo",
      "ko": "도쿄"
     },
     {
      "en": "Bangkok",
      "ko": "방콕"
     },
     {
      "en": "Singapore",
      "ko": "싱가포르"
     },
     {
      "en": "Seoul",
      "ko": "서울"
     },
     {
      "en": "Taipei",
      "ko": "타이베이"
     },
     {
      "en": "Sydney",
      "ko": "시드니"
     }
    ],
    "dur": [
     {
      "en": "twenty minutes",
      "ko": "20분"
     },
     {
      "en": "half an hour",
      "ko": "30분"
     },
     {
      "en": "an hour",
      "ko": "한 시간"
     },
     {
      "en": "forty-five minutes",
      "ko": "45분"
     },
     {
      "en": "ten minutes",
      "ko": "10분"
     }
    ],
    "bag": [
     {
      "en": "my backpack",
      "ko": "내 백팩"
     },
     {
      "en": "my carry-on",
      "ko": "내 기내 가방"
     },
     {
      "en": "my tote bag",
      "ko": "내 토트백"
     },
     {
      "en": "my shoulder bag",
      "ko": "내 숄더백"
     }
    ],
    "item": [
     {
      "en": "my boarding pass",
      "ko": "내 탑승권"
     },
     {
      "en": "my passport",
      "ko": "내 여권"
     },
     {
      "en": "my suitcase",
      "ko": "내 캐리어"
     },
     {
      "en": "my ticket",
      "ko": "내 티켓"
     },
     {
      "en": "my booking confirmation",
      "ko": "내 예약 확인서"
     }
    ],
    "seat": [
     {
      "en": "in the middle",
      "ko": "가운데"
     },
     {
      "en": "by the window",
      "ko": "창가"
     },
     {
      "en": "at the back",
      "ko": "뒤쪽"
     },
     {
      "en": "near the restroom",
      "ko": "화장실 근처"
     }
    ],
    "spot": [
     {
      "en": "the hotel area",
      "ko": "호텔가"
     },
     {
      "en": "the old town",
      "ko": "구시가지"
     },
     {
      "en": "the beach",
      "ko": "해변"
     },
     {
      "en": "the convention center",
      "ko": "컨벤션 센터"
     }
    ],
    "place2": [
     {
      "en": "this airport",
      "ko": "이 공항"
     },
     {
      "en": "this terminal",
      "ko": "이 터미널"
     },
     {
      "en": "this city",
      "ko": "이 도시"
     },
     {
      "en": "this airline",
      "ko": "이 항공사"
     }
    ],
    "trip": [
     {
      "en": "the same flight",
      "ko": "같은 항공편"
     },
     {
      "en": "a night flight",
      "ko": "야간 비행"
     },
     {
      "en": "a direct flight",
      "ko": "직항"
     },
     {
      "en": "a window seat",
      "ko": "창가 좌석"
     }
    ],
    "late": [
     {
      "en": "two days",
      "ko": "이틀"
     },
     {
      "en": "a day",
      "ko": "하루"
     },
     {
      "en": "three hours",
      "ko": "세 시간"
     },
     {
      "en": "a week",
      "ko": "일주일"
     }
    ],
    "delay": [
     {
      "en": "two hours",
      "ko": "두 시간"
     },
     {
      "en": "three hours",
      "ko": "세 시간"
     },
     {
      "en": "an hour",
      "ko": "한 시간"
     },
     {
      "en": "half a day",
      "ko": "반나절"
     }
    ]
   },
   "tails": [
    {
     "en": "I'd really appreciate your help.",
     "ko": "도와주시면 정말 감사하겠습니다."
    },
    {
     "en": "I'm a bit tight on time, so anything quick helps.",
     "ko": "시간이 촉박해서 빨리 되는 쪽이 좋아요."
    },
    {
     "en": "Sorry for all the questions — it's my first time here.",
     "ko": "질문이 많아 죄송해요, 처음이라서요."
    },
    {
     "en": "That would save me a lot of trouble.",
     "ko": "그렇게 해 주시면 정말 편할 것 같아요."
    },
    {
     "en": "Thanks for taking the time to explain it.",
     "ko": "설명해 주셔서 고마워요."
    },
    {
     "en": "I just want to sort this out before I board.",
     "ko": "탑승 전에 정리하고 싶어서요."
    }
   ],
   "templates": [
    {
     "id": "ap_req_1",
     "type": "req",
     "pattern": "Could you point me toward ~?",
     "q": "You look like you're in a hurry. Do you need help finding {P}?",
     "qKo": "급해 보이시는데, {P:을} 찾는 것 도와드릴까요?",
     "a": "Yes, please. Could you point me toward {P}, since I board in {D}?",
     "aKo": "네 부탁드려요. {D} 뒤에 탑승이라 {P:으로} 가는 길을 알려 주시겠어요?",
     "slots": {
      "P": "place",
      "D": "dur"
     },
     "vocab": [
      "point me toward ~ · ~ 쪽으로 안내하다",
      "board in ~ · ~ 뒤에 탑승하다"
     ],
     "tips": [
      "'Could you point me toward ~'는 공항에서 길을 물을 때 가장 자연스러워요.",
      "'since I board in ~'로 이유를 붙이면 직원이 더 적극적으로 도와줘요."
     ]
    },
    {
     "id": "ap_req_2",
     "type": "req",
     "pattern": "Would that work instead?",
     "q": "{I} isn't showing in our system. Do you have another form of ID?",
     "qKo": "{I:이} 시스템에 안 보이네요. 다른 신분증이 있으신가요?",
     "a": "I have my driver's license, so would that work instead?",
     "aKo": "운전면허증이 있는데, 대신 그걸로 될까요?",
     "slots": {
      "I": "item"
     },
     "vocab": [
      "another form of ID · 다른 신분증",
      "work instead · 대신 통하다"
     ],
     "tips": [
      "'Would that work instead?'는 대안을 조심스럽게 제시하는 표현이에요."
     ]
    },
    {
     "id": "ap_req_3",
     "type": "req",
     "pattern": "even with a small extra fee",
     "q": "I'm afraid your seat is {S}. Would you like me to check for another one?",
     "qKo": "죄송하지만 좌석이 {S}인데, 다른 자리를 찾아 드릴까요?",
     "a": "I would, if there's an aisle seat left, even with a small extra fee.",
     "aKo": "네, 통로 쪽 자리가 남아 있다면요. 약간의 추가 요금은 괜찮아요.",
     "slots": {
      "S": "seat"
     },
     "vocab": [
      "aisle seat · 통로 좌석",
      "extra fee · 추가 요금"
     ],
     "tips": [
      "조건을 붙여 수락하면 'even with ~'로 양보의 폭을 정확히 전달할 수 있어요."
     ]
    },
    {
     "id": "ap_req_4",
     "type": "req",
     "pattern": "could you hand me ~?",
     "q": "Your bag is a bit heavy. Do you want to pay the fee or move a few things into {B}?",
     "qKo": "가방이 조금 무거운데, 요금을 내시겠어요 아니면 몇 개를 {B:으로} 옮기시겠어요?",
     "a": "I'll move a few things, so could you hand me a bag to put them in?",
     "aKo": "몇 개 옮길게요, 담을 봉투 하나 주시겠어요?",
     "slots": {
      "B": "bag"
     },
     "vocab": [
      "move a few things · 몇 개 옮기다",
      "hand me ~ · ~을 건네주다"
     ],
     "tips": [
      "'move a few things into ~'는 수하물을 다시 싸는 상황에 딱 맞는 표현이에요."
     ]
    },
    {
     "id": "ap_past_1",
     "type": "past",
     "pattern": "It was ~, but ~",
     "q": "How was your flight from {X}?",
     "qKo": "{X:에서} 오는 비행은 어떠셨어요?",
     "a": "It was long and a little bumpy, but the crew were kind, so I arrived in a good mood.",
     "aKo": "길고 조금 흔들렸는데, 승무원분들이 친절해서 기분 좋게 도착했어요.",
     "slots": {
      "X": "dest"
     },
     "vocab": [
      "bumpy · 흔들리는",
      "in a good mood · 기분 좋은"
     ],
     "tips": [
      "과거 후기는 장점과 단점을 'but'으로 이어 주면 자연스러워요."
     ]
    },
    {
     "id": "ap_past_2",
     "type": "past",
     "pattern": "Once, last year, and I ~",
     "q": "Have you used {P2} before?",
     "qKo": "{P2:을} 이용해 보신 적 있나요?",
     "a": "Once, last year, and I got lost trying to find {P} on my own.",
     "aKo": "작년에 한 번요, 그때 혼자 {P:을} 찾다가 길을 잃었어요.",
     "slots": {
      "P2": "place2",
      "P": "place"
     },
     "vocab": [
      "on my own · 혼자서",
      "get lost · 길을 잃다"
     ],
     "tips": [
      "경험은 'Once, last year, and I ~'로 시점과 사건을 한 번에 말하세요."
     ]
    },
    {
     "id": "ap_past_3",
     "type": "past",
     "pattern": "which was frustrating, but ~",
     "q": "What happened with your luggage last time you flew?",
     "qKo": "지난번 비행에서는 수하물이 어떻게 됐어요?",
     "a": "It arrived {L} late, which was frustrating, but the airline delivered it to my hotel.",
     "aKo": "짐이 {L} 늦게 도착해서 속상했는데, 항공사가 호텔까지 갖다줬어요.",
     "slots": {
      "L": "late"
     },
     "vocab": [
      "arrive late · 늦게 도착하다",
      "which was frustrating · 속상했던"
     ],
     "tips": [
      "사건 뒤에 'which was ~'로 감정을 붙이면 문장이 풍부해져요."
     ]
    },
    {
     "id": "ap_fut_1",
     "type": "future",
     "pattern": "I'm going to ~ first, then ~",
     "q": "Do you have any plans after you land in {X}?",
     "qKo": "{X:에} 도착하고 나서 계획이 있으신가요?",
     "a": "I'm going to check in first, then meet a friend for dinner near {S}.",
     "aKo": "먼저 체크인하고, {S} 근처에서 친구랑 저녁을 먹을 거예요.",
     "slots": {
      "X": "dest",
      "S": "spot"
     },
     "vocab": [
      "check in · 체크인하다",
      "near ~ · ~ 근처"
     ],
     "tips": [
      "도착 후 계획은 'first, then ~'으로 순서를 보여 주세요."
     ]
    },
    {
     "id": "ap_fut_2",
     "type": "future",
     "pattern": "I'll let you know if ~",
     "q": "Will you be flying to {X} again next month?",
     "qKo": "다음 달에 {X:에} 다시 가시나요?",
     "a": "I'm going to book {T} again, but I'll let you know if my plans change.",
     "aKo": "다시 {T:을} 예약할 거예요, 계획이 바뀌면 알려 드릴게요.",
     "slots": {
      "X": "dest",
      "T": "trip"
     },
     "vocab": [
      "book · 예약하다",
      "if my plans change · 계획이 바뀌면"
     ],
     "tips": [
      "미래 계획에는 'if my plans change'로 여지를 남기면 실제 대화처럼 들려요."
     ]
    },
    {
     "id": "ap_fut_3",
     "type": "future",
     "pattern": "I'm planning to ~, so I can ~",
     "q": "Are you planning to travel around {X} by train or by car?",
     "qKo": "{X:은} 기차로 돌아보실 계획인가요, 아니면 차로 하실 건가요?",
     "a": "I'm planning to rent a car, so I can stop wherever I like along the way.",
     "aKo": "차를 렌트할 계획이에요, 가는 길에 마음에 드는 데서 멈출 수 있게요.",
     "slots": {
      "X": "dest"
     },
     "vocab": [
      "rent a car · 차를 렌트하다",
      "along the way · 가는 길에"
     ],
     "tips": [
      "'so I can ~'으로 계획의 목적을 붙이면 답변이 길어져요."
     ]
    },
    {
     "id": "ap_feel_1",
     "type": "feel",
     "pattern": "Honestly, I'm ~",
     "q": "You must be exhausted after that long flight. How are you feeling?",
     "qKo": "긴 비행 끝에 지치셨겠어요. 지금 기분이 어떠세요?",
     "a": "Honestly, I'm wiped out, but I'm too excited about the trip to sleep.",
     "aKo": "솔직히 녹초인데, 여행이 너무 기대돼서 잠이 안 와요.",
     "slots": {},
     "vocab": [
      "wiped out · 녹초가 된",
      "too excited to sleep · 너무 들떠서 잠이 안 오다"
     ],
     "tips": [
      "'Honestly'로 시작하면 감정을 진솔하게 꺼내는 느낌이 들어요."
     ]
    },
    {
     "id": "ap_feel_2",
     "type": "feel",
     "pattern": "I felt ~ now that ~",
     "q": "The delay is now {D2}. How do you feel about it?",
     "qKo": "지연이 길어지고 있는데, 지금 기분이 어떠세요?",
     "a": "I was frustrated at first, but I feel relieved now that they found me a seat tonight.",
     "aKo": "처음엔 속상했는데, 오늘 밤 자리를 찾아 줘서 지금은 안도돼요.",
     "slots": {
      "D2": "delay"
     },
     "vocab": [
      "feel relieved · 안도하다",
      "frustrated · 속상한"
     ],
     "tips": [
      "감정은 'at first'와 'now that ~'으로 변화를 보여 주면 풍부해져요."
     ]
    },
    {
     "id": "ap_feel_3",
     "type": "feel",
     "pattern": "I felt a bit ~ until ~",
     "q": "Was {P2} as busy as you expected?",
     "qKo": "{P2:은} 예상만큼 붐볐나요?",
     "a": "Way busier, honestly. I felt a bit overwhelmed until I found {P}.",
     "aKo": "솔직히 훨씬 붐볐어요. {P:을} 찾기 전까지는 좀 압도되는 기분이었어요.",
     "slots": {
      "P2": "place2",
      "P": "place"
     },
     "vocab": [
      "overwhelmed · 압도된",
      "way busier · 훨씬 붐비는"
     ],
     "tips": [
      "'a bit ~'는 감정을 과하지 않게 표현하는 좋은 방법이에요."
     ]
    }
   ]
  },
  "hotel": {
   "pools": {
    "issue": [
     {
      "en": "the air conditioner",
      "ko": "에어컨"
     },
     {
      "en": "the shower",
      "ko": "샤워기"
     },
     {
      "en": "the TV",
      "ko": "TV"
     },
     {
      "en": "the hairdryer",
      "ko": "드라이기"
     },
     {
      "en": "the safe",
      "ko": "금고"
     },
     {
      "en": "the coffee machine",
      "ko": "커피머신"
     },
     {
      "en": "the heating",
      "ko": "난방"
     },
     {
      "en": "the kettle",
      "ko": "전기포트"
     }
    ],
    "reqItem": [
     {
      "en": "a few extra towels",
      "ko": "수건 몇 장"
     },
     {
      "en": "a couple more pillows",
      "ko": "베개 두 개"
     },
     {
      "en": "an extra blanket and pillow",
      "ko": "담요와 베개"
     },
     {
      "en": "two bottles of water",
      "ko": "물 두 병"
     },
     {
      "en": "a few hangers",
      "ko": "옷걸이 몇 개"
     },
     {
      "en": "some extra coffee",
      "ko": "커피 몇 봉"
     }
    ],
    "floor": [
     {
      "en": "the top floor",
      "ko": "최상층"
     },
     {
      "en": "the third floor",
      "ko": "3층"
     },
     {
      "en": "a higher floor",
      "ko": "더 높은 층"
     },
     {
      "en": "a lower floor",
      "ko": "더 낮은 층"
     },
     {
      "en": "the fifth floor",
      "ko": "5층"
     }
    ],
    "feat": [
     {
      "en": "the view",
      "ko": "뷰"
     },
     {
      "en": "the balcony",
      "ko": "발코니"
     },
     {
      "en": "the bathtub",
      "ko": "욕조"
     },
     {
      "en": "the bed",
      "ko": "침대"
     },
     {
      "en": "the location",
      "ko": "위치"
     }
    ],
    "spot": [
     {
      "en": "the breakfast room",
      "ko": "조식당"
     },
     {
      "en": "the gym",
      "ko": "헬스장"
     },
     {
      "en": "the pool",
      "ko": "수영장"
     },
     {
      "en": "the lobby",
      "ko": "로비"
     },
     {
      "en": "the parking garage",
      "ko": "주차장"
     },
     {
      "en": "the business center",
      "ko": "비즈니스 센터"
     },
     {
      "en": "the spa",
      "ko": "스파"
     }
    ],
    "tour": [
     {
      "en": "the old palace",
      "ko": "고궁"
     },
     {
      "en": "the market",
      "ko": "시장"
     },
     {
      "en": "the museum",
      "ko": "박물관"
     },
     {
      "en": "the beach",
      "ko": "해변"
     },
     {
      "en": "the night market",
      "ko": "야시장"
     },
     {
      "en": "the harbor",
      "ko": "항구"
     }
    ],
    "num": [
     {
      "en": "two",
      "ko": "두 명"
     },
     {
      "en": "three",
      "ko": "세 명"
     },
     {
      "en": "four",
      "ko": "네 명"
     },
     {
      "en": "five",
      "ko": "다섯 명"
     }
    ],
    "dur": [
     {
      "en": "ten minutes",
      "ko": "10분"
     },
     {
      "en": "half an hour",
      "ko": "30분"
     },
     {
      "en": "an hour",
      "ko": "한 시간"
     },
     {
      "en": "twenty minutes",
      "ko": "20분"
     }
    ]
   },
   "tails": [
    {
     "en": "I'd appreciate anything you can do.",
     "ko": "어떤 도움이든 감사하겠습니다."
    },
    {
     "en": "That would save me a lot of trouble.",
     "ko": "그렇게 해 주시면 정말 편할 것 같아요."
    },
    {
     "en": "Sorry to be a bother — I just want to sort it out now.",
     "ko": "번거롭게 해서 죄송해요, 지금 정리하고 싶어서요."
    },
    {
     "en": "I'm not fussy, so whatever works for you is fine.",
     "ko": "까다롭지 않으니 편한 대로 해 주세요."
    },
    {
     "en": "It's not urgent, but sooner would be better.",
     "ko": "급하진 않지만 빠를수록 좋아요."
    },
    {
     "en": "Thanks for checking on that for me.",
     "ko": "확인해 주셔서 고마워요."
    }
   ],
   "templates": [
    {
     "id": "ho_req_1",
     "type": "req",
     "pattern": "could they come within ~?",
     "q": "Housekeeping says {I} isn't working. Shall I send someone up?",
     "qKo": "하우스키핑이 {I:이} 작동하지 않는다고 하는데, 사람을 올려 드릴까요?",
     "a": "Yes, please, and could they come within {D}? We're heading out soon.",
     "aKo": "네, {D} 안에 와 주실 수 있을까요? 곧 나가야 해서요.",
     "slots": {
      "I": "issue",
      "D": "dur"
     },
     "vocab": [
      "isn't working · 작동하지 않다",
      "within ~ · ~ 이내에"
     ],
     "tips": [
      "수리 요청은 'within ~'으로 시간을 정해 주면 응대가 빨라져요."
     ]
    },
    {
     "id": "ho_req_2",
     "type": "req",
     "pattern": "could you leave them ~?",
     "q": "Do you need anything before you go out, like {R}?",
     "qKo": "나가시기 전에 {R} 같은 게 필요하신가요?",
     "a": "Yes, {R}, please, and could you leave them inside the door?",
     "aKo": "네, {R} 주시고, 문 안쪽에 두실 수 있나요?",
     "slots": {
      "R": "reqItem"
     },
     "vocab": [
      "leave them inside the door · 문 안쪽에 두다",
      "before you go out · 나가기 전에"
     ],
     "tips": [
      "작은 요청은 'leave them inside the door'처럼 위치를 정해 주면 편해요."
     ]
    },
    {
     "id": "ho_req_3",
     "type": "req",
     "pattern": "Would you like a room on ~ instead?",
     "q": "Would you like a room on {F} instead?",
     "qKo": "대신 {F:으로} 방을 바꿔 드릴까요?",
     "a": "If it's quieter, yes — the street noise kept me up last night.",
     "aKo": "조용하다면요 — 어젯밤에 길 소음 때문에 잠을 설치었어요.",
     "slots": {
      "F": "floor"
     },
     "vocab": [
      "keep me up · 잠을 설치게 하다",
      "instead · 대신"
     ],
     "tips": [
      "방 변경은 조건('if it's quieter')과 이유를 함께 말하면 좋아요."
     ]
    },
    {
     "id": "ho_req_4",
     "type": "req",
     "pattern": "please try ~ once more",
     "q": "Could I see your card for the deposit? It didn't go through.",
     "qKo": "보증금 때문에 카드 좀 볼 수 있을까요? 결제가 안 됐습니다.",
     "a": "Of course. It might be a travel block, so please try the same card once more.",
     "aKo": "그럼요. 해외 사용 차단일 수 있으니 같은 카드로 한 번만 더 시도해 주세요.",
     "slots": {},
     "vocab": [
      "go through · 결제가 되다",
      "travel block · 해외 사용 차단"
     ],
     "tips": [
      "카드 문제는 'It might be ~'로 원인을 추정하면 해결이 빨라요."
     ]
    },
    {
     "id": "ho_past_1",
     "type": "past",
     "pattern": "Once, ~ ago, and I remember ~",
     "q": "Have you stayed with us before?",
     "qKo": "저희 호텔에 묵어 보신 적 있나요?",
     "a": "Once, two years ago, and I remember the breakfast was better than I expected.",
     "aKo": "2년 전에 한 번 묵었는데, 조식이 기대보다 좋았던 게 기억나요.",
     "slots": {},
     "vocab": [
      "better than I expected · 기대보다 나은",
      "stay with us · 저희 호텔에 묵다"
     ],
     "tips": [
      "과거 방문은 시점 + 기억나는 점으로 말하면 짧고 선명해요."
     ]
    },
    {
     "id": "ho_past_2",
     "type": "past",
     "pattern": "It was ~, and honestly I was ~",
     "q": "How was the room on your last stay?",
     "qKo": "지난번 숙박의 방은 어떠셨어요?",
     "a": "It was tiny, and honestly I was disappointed for the price we paid.",
     "aKo": "아주 작았고, 솔직히 낸 가격에 비해 실망했어요.",
     "slots": {},
     "vocab": [
      "be disappointed · 실망한",
      "for the price · 가격에 비해"
     ],
     "tips": [
      "과거 평가는 사실 + 감정으로 나눠 말하면 자연스러워요."
     ]
    },
    {
     "id": "ho_past_3",
     "type": "past",
     "pattern": "A little. I couldn't ~, so I ~",
     "q": "Did you have any trouble finding {S} yesterday?",
     "qKo": "어제 {S:을} 찾는 데 어려움이 있으셨나요?",
     "a": "A little. I couldn't find the entrance, so I walked around the block twice.",
     "aKo": "조금요. 입구를 못 찾아서 블록을 두 바퀴 돌았어요.",
     "slots": {
      "S": "spot"
     },
     "vocab": [
      "have trouble ~ing · ~하는 데 어려움을 겪다",
      "walk around the block · 블록을 돌다"
     ],
     "tips": [
      "작은 문제는 'A little.'로 시작하면 부드럽게 전달돼요."
     ]
    },
    {
     "id": "ho_fut_1",
     "type": "future",
     "pattern": "We're going to ~ in the morning and ~",
     "q": "Do you have plans for tomorrow in the city?",
     "qKo": "내일 도시에서 계획이 있으신가요?",
     "a": "We're going to visit {T} in the morning and take it easy after lunch.",
     "aKo": "오전에 {T:을} 보고, 점심 후에는 좀 쉬려고 해요.",
     "slots": {
      "T": "tour"
     },
     "vocab": [
      "take it easy · 편하게 쉬다",
      "in the morning · 오전에"
     ],
     "tips": [
      "미래 계획은 오전·오후로 나눠 말하면 하루가 그려져요."
     ]
    },
    {
     "id": "ho_fut_2",
     "type": "future",
     "pattern": "I'm planning to, and I'd like ~",
     "q": "Will you be staying with us again next month?",
     "qKo": "다음 달에도 저희 호텔에 묵으시나요?",
     "a": "I'm planning to, and I'd like the same room if it's free.",
     "aKo": "그럴 계획이에요, 가능하면 같은 방으로 부탁드려요.",
     "slots": {},
     "vocab": [
      "plan to · 계획하다",
      "if it's free · 비어 있다면"
     ],
     "tips": [
      "'I'm planning to'는 will보다 계획의 느낌이 살아 있어요."
     ]
    },
    {
     "id": "ho_fut_3",
     "type": "future",
     "pattern": "We're going to need it at ~ for ~ people",
     "q": "Should I book the airport shuttle for your group?",
     "qKo": "일행분들 공항 셔틀을 예약해 드릴까요?",
     "a": "That would help. We're going to need it at six for {N} people.",
     "aKo": "그래 주시면 좋겠어요. 6시에 {N:이} 필요해요.",
     "slots": {
      "N": "num"
     },
     "vocab": [
      "shuttle · 셔틀버스",
      "need it at ~ · ~시에 필요하다"
     ],
     "tips": [
      "예약을 부탁할 때는 시간과 인원을 숫자로 함께 말하세요."
     ]
    },
    {
     "id": "ho_fut_4",
     "type": "future",
     "pattern": "I'm thinking about ~, so could you ~?",
     "q": "Are you going to extend your stay?",
     "qKo": "숙박을 연장하실 건가요?",
     "a": "I'm thinking about one more night, so could you tell me the rate?",
     "aKo": "하루 더 묵을까 생각 중인데, 요금을 알려 주시겠어요?",
     "slots": {},
     "vocab": [
      "extend · 연장하다",
      "rate · 요금"
     ],
     "tips": [
      "아직 정하지 않은 계획은 'I'm thinking about'으로 여지를 남기세요."
     ]
    },
    {
     "id": "ho_feel_1",
     "type": "feel",
     "pattern": "I'm really pleased with it — ~",
     "q": "How's the room working out for you?",
     "qKo": "방은 마음에 드시나요?",
     "a": "I'm really pleased with it — {F} is better than the photos suggested.",
     "aKo": "정말 마음에 들어요 — {F:이} 사진보다 훨씬 좋네요.",
     "slots": {
      "F": "feat"
     },
     "vocab": [
      "be pleased with ~ · ~에 만족하다",
      "suggest · (사진이) 보여 주다"
     ],
     "tips": [
      "만족은 'I'm really pleased with it'으로 먼저 말하고 이유를 붙이세요."
     ]
    },
    {
     "id": "ho_feel_2",
     "type": "feel",
     "pattern": "I felt ~, but your apology helps",
     "q": "I'm sorry about the noise last night. Was it bad?",
     "qKo": "어젯밤 소음 때문에 죄송합니다. 많이 심했나요?",
     "a": "It was pretty bad, and I felt annoyed, but your apology helps.",
     "aKo": "꽤 심했고 짜증이 났는데, 사과해 주시니 좀 낫네요.",
     "slots": {},
     "vocab": [
      "annoyed · 짜증이 난",
      "apology · 사과"
     ],
     "tips": [
      "불편을 말할 때도 'your apology helps'로 마무리하면 관계가 부드러워요."
     ]
    },
    {
     "id": "ho_feel_3",
     "type": "feel",
     "pattern": "I was blown away by ~",
     "q": "Was the upgrade worth it?",
     "qKo": "업그레이드한 보람이 있었나요?",
     "a": "Absolutely. I was blown away by {F}, so I'd pay for it again.",
     "aKo": "당연하죠. {F:에} 완전 반했어요, 다음에도 돈 낼 의향 있어요.",
     "slots": {
      "F": "feat"
     },
     "vocab": [
      "be blown away by ~ · ~에 완전 반하다",
      "worth it · 그만한 가치가 있는"
     ],
     "tips": [
      "'I was blown away by ~'는 강한 감동을 전하는 구어 표현이에요."
     ]
    }
   ]
  },
  "food": {
   "pools": {
    "dish": [
     {
      "en": "the salmon",
      "ko": "연어"
     },
     {
      "en": "the short rib",
      "ko": "갈비찜"
     },
     {
      "en": "the mushroom pasta",
      "ko": "버섯 파스타"
     },
     {
      "en": "the seafood stew",
      "ko": "해물찜"
     },
     {
      "en": "the house salad",
      "ko": "하우스 샐러드"
     }
    ],
    "cook": [
     {
      "en": "the steak",
      "ko": "스테이크"
     },
     {
      "en": "the burger",
      "ko": "버거"
     },
     {
      "en": "the pork belly",
      "ko": "삼겹살"
     },
     {
      "en": "the lamb chops",
      "ko": "양갈비"
     }
    ],
    "drink": [
     {
      "en": "an iced americano",
      "ko": "아이스 아메리카노"
     },
     {
      "en": "a flat white",
      "ko": "플랫화이트"
     },
     {
      "en": "a decaf latte",
      "ko": "디카페인 라떼"
     },
     {
      "en": "green tea",
      "ko": "녹차"
     },
     {
      "en": "a bottle of sparkling water",
      "ko": "탄산수 한 병"
     }
    ],
    "side": [
     {
      "en": "a side of rice",
      "ko": "밥"
     },
     {
      "en": "some extra bread",
      "ko": "빵 추가"
     },
     {
      "en": "steamed vegetables",
      "ko": "찐 채소"
     },
     {
      "en": "a small salad",
      "ko": "샐러드"
     }
    ],
    "diet": [
     {
      "en": "nut-free",
      "ko": "견과류 제외"
     },
     {
      "en": "gluten-free",
      "ko": "글루텐 프리"
     },
     {
      "en": "vegetarian",
      "ko": "채식"
     },
     {
      "en": "mild",
      "ko": "순한 맛"
     }
    ],
    "dessert": [
     {
      "en": "the cheesecake",
      "ko": "치즈케이크"
     },
     {
      "en": "the brownie",
      "ko": "브라우니"
     },
     {
      "en": "the tiramisu",
      "ko": "티라미수"
     }
    ],
    "num": [
     {
      "en": "four",
      "ko": "네 명"
     },
     {
      "en": "six",
      "ko": "여섯 명"
     },
     {
      "en": "eight",
      "ko": "여덟 명"
     }
    ]
   },
   "tails": [
    {
     "en": "Whatever's easiest for the kitchen is fine.",
     "ko": "주방에서 편한 대로 해 주세요."
    },
    {
     "en": "We're not in a rush, so take your time.",
     "ko": "서두르지 않아도 되니 천천히 하세요."
    },
    {
     "en": "Thanks for checking — I really appreciate it.",
     "ko": "확인해 주셔서 정말 고마워요."
    },
    {
     "en": "I'd rather ask than guess.",
     "ko": "추측하기보다 물어보는 게 나아요."
    },
    {
     "en": "Sorry, one more thing about that.",
     "ko": "죄송한데, 그것 때문에 하나만 더요."
    },
    {
     "en": "That sounds perfect, thank you.",
     "ko": "완벽하네요, 고마워요."
    }
   ],
   "templates": [
    {
     "id": "fo_req_1",
     "type": "req",
     "pattern": "Could you recommend ~?",
     "q": "We're out of {D} tonight. Would you like to try something else?",
     "qKo": "오늘 {D:이} 다 떨어졌어요. 다른 메뉴로 드셔 보시겠어요?",
     "a": "That's a shame. Could you recommend something similar but a little lighter?",
     "aKo": "아쉽네요. 비슷하지만 조금 더 가벼운 걸 추천해 주시겠어요?",
     "slots": {
      "D": "dish"
     },
     "vocab": [
      "be out of ~ · ~가 떨어지다",
      "a little lighter · 조금 더 가벼운"
     ],
     "tips": [
      "품절 시엔 'something similar but ~'로 원하는 방향을 말하면 추천이 정확해져요."
     ]
    },
    {
     "id": "fo_req_2",
     "type": "req",
     "pattern": "I need it ~, so could you check?",
     "q": "How would you like {C} cooked, and any allergies?",
     "qKo": "{C:은} 어떻게 익혀 드릴까요? 알레르기는 없으신가요?",
     "a": "Medium, please, and I need it {DI}, so could you check with the kitchen?",
     "aKo": "미디엄으로 주세요, {DI:으로} 부탁드리는데 주방에 확인해 주시겠어요?",
     "slots": {
      "C": "cook",
      "DI": "diet"
     },
     "vocab": [
      "check with the kitchen · 주방에 확인하다",
      "medium · 미디엄"
     ],
     "tips": [
      "식이 요청은 'I need it ~'로 분명히 말해야 주방까지 전달돼요."
     ]
    },
    {
     "id": "fo_req_3",
     "type": "req",
     "pattern": "could you bring ~ at the same time?",
     "q": "Would you like {DR} to start?",
     "qKo": "시작으로 {DR:을} 드릴까요?",
     "a": "Yes, please, and could you bring {S} at the same time?",
     "aKo": "네, 그리고 {S:도} 같이 가져다 주시겠어요?",
     "slots": {
      "DR": "drink",
      "S": "side"
     },
     "vocab": [
      "to start · 시작으로",
      "at the same time · 동시에"
     ],
     "tips": [
      "음료와 곁들임을 함께 주문하면 기다리는 시간이 줄어요."
     ]
    },
    {
     "id": "fo_req_4",
     "type": "req",
     "pattern": "could we get a little more ~?",
     "q": "Is everything all right with your meal?",
     "qKo": "음식은 다 괜찮으신가요?",
     "a": "It's lovely, but could we get a little more sauce on the side?",
     "aKo": "정말 맛있는데, 소스를 조금 더 따로 받을 수 있을까요?",
     "slots": {},
     "vocab": [
      "on the side · 따로",
      "a little more · 조금 더"
     ],
     "tips": [
      "칭찬 후에 요청을 붙이면 훨씬 상냥하게 들려요."
     ]
    },
    {
     "id": "fo_past_1",
     "type": "past",
     "pattern": "Last year, actually, and I still ~",
     "q": "Have you eaten here before?",
     "qKo": "여기서 드셔 보신 적 있나요?",
     "a": "Last year, actually, and I still think about {D}.",
     "aKo": "작년에 왔었는데, 아직도 {D:이} 생각나요.",
     "slots": {
      "D": "dish"
     },
     "vocab": [
      "still think about ~ · 아직도 ~가 생각나다",
      "actually · 사실은"
     ],
     "tips": [
      "재방문은 시점 + 기억나는 메뉴로 말하면 좋아요."
     ]
    },
    {
     "id": "fo_past_2",
     "type": "past",
     "pattern": "The food was ~, but the service was ~",
     "q": "How was your last visit?",
     "qKo": "지난번 방문은 어떠셨어요?",
     "a": "The food was great, but the service was slow, so we were a bit annoyed.",
     "aKo": "음식은 훌륭했는데 서비스가 느려서 좀 짜증이 났어요.",
     "slots": {},
     "vocab": [
      "service · 서비스",
      "annoyed · 짜증이 난"
     ],
     "tips": [
      "과거 평가는 음식·서비스·감정을 대비로 엮으면 좋아요."
     ]
    },
    {
     "id": "fo_past_3",
     "type": "past",
     "pattern": "I loved it, and it was so good that ~",
     "q": "Did you enjoy {D} last time you were here?",
     "qKo": "지난번에 {D:은} 어떠셨어요?",
     "a": "I loved it, and it was so good that I came back for it.",
     "aKo": "정말 좋았어요, 너무 맛있어서 다시 온 거예요.",
     "slots": {
      "D": "dish"
     },
     "vocab": [
      "so ~ that · 너무 ~해서",
      "come back for it · 그것 때문에 다시 오다"
     ],
     "tips": [
      "'so good that I came back'은 과거와 현재 의도를 연결해요."
     ]
    },
    {
     "id": "fo_fut_1",
     "type": "future",
     "pattern": "We're going to ~ and order ~",
     "q": "Any plans for dinner tomorrow?",
     "qKo": "내일 저녁 계획 있어요?",
     "a": "We're going to try the place by the river and order {D}.",
     "aKo": "강변에 있는 집에 가서 {D:을} 주문할 거예요.",
     "slots": {
      "D": "dish"
     },
     "vocab": [
      "try the place · 그 집에 가 보다",
      "by the river · 강변에"
     ],
     "tips": [
      "미래 식사 계획은 장소 + 메뉴로 말하면 구체적으로 들려요."
     ]
    },
    {
     "id": "fo_fut_2",
     "type": "future",
     "pattern": "I'm going to skip it, but I'd love to ~",
     "q": "Are you going to order dessert?",
     "qKo": "디저트 주문하실 건가요?",
     "a": "I'm going to skip it tonight, but I'd love to try {DE} next time.",
     "aKo": "오늘은 건너뛸 건데, 다음엔 {DE:을} 꼭 먹어 보고 싶어요.",
     "slots": {
      "DE": "dessert"
     },
     "vocab": [
      "skip · 건너뛰다",
      "next time · 다음에"
     ],
     "tips": [
      "'I'm going to skip it, but ~'로 미래 계획과 희망을 함께 담아 보세요."
     ]
    },
    {
     "id": "fo_fut_3",
     "type": "future",
     "pattern": "We're planning to bring ~, so ~",
     "q": "Should I keep a table for you next Friday?",
     "qKo": "다음 주 금요일 자리를 잡아 둘까요?",
     "a": "Please do. We're planning to bring friends, so a table for {N}.",
     "aKo": "그렇게 해 주세요. 친구들을 데려갈 계획이라 {N} 자리로요.",
     "slots": {
      "N": "num"
     },
     "vocab": [
      "keep a table · 자리를 잡아 두다",
      "a table for four · 네 명 자리"
     ],
     "tips": [
      "인원이 늘 계획이면 'We're planning to bring ~'으로 미리 알리세요."
     ]
    },
    {
     "id": "fo_fut_4",
     "type": "future",
     "pattern": "I'm planning to ~, so could you ~?",
     "q": "Will you be back this week?",
     "qKo": "이번 주에 다시 오시나요?",
     "a": "I'm planning to come back on Friday, so could you keep my favorite seat?",
     "aKo": "금요일에 다시 올 계획인데, 제가 좋아하는 자리를 남겨 주실 수 있나요?",
     "slots": {},
     "vocab": [
      "keep a seat · 자리를 남기다",
      "come back · 다시 오다"
     ],
     "tips": [
      "재방문 계획은 'I'm planning to come back'으로 약속처럼 말해 보세요."
     ]
    },
    {
     "id": "fo_feel_1",
     "type": "feel",
     "pattern": "I wasn't expecting much, but I'm ~",
     "q": "How does {D} taste?",
     "qKo": "{D:은} 맛이 어떠세요?",
     "a": "It's amazing. I wasn't expecting much, but I'm genuinely impressed.",
     "aKo": "정말 맛있어요. 별 기대 안 했는데 진심으로 감탄했어요.",
     "slots": {
      "D": "dish"
     },
     "vocab": [
      "genuinely impressed · 진심으로 감탄한",
      "expect much · 큰 기대를 하다"
     ],
     "tips": [
      "기대 이상의 만족은 'I wasn't expecting much, but ~'로 표현해 보세요."
     ]
    },
    {
     "id": "fo_feel_2",
     "type": "feel",
     "pattern": "I'd rather wait than ~",
     "q": "I'm sorry, the kitchen is a bit slower tonight.",
     "qKo": "죄송합니다, 오늘 주방이 조금 느려요.",
     "a": "That's okay. I'm not in a rush, and I'd rather wait than get cold food.",
     "aKo": "괜찮아요. 서두를 필요 없고, 차가운 음식보다는 기다릴게요.",
     "slots": {},
     "vocab": [
      "in a rush · 서두르는",
      "rather A than B · B보다 A가 낫다"
     ],
     "tips": [
      "'I'd rather wait than ~'는 너그러움을 표현하는 좋은 문장이에요."
     ]
    },
    {
     "id": "fo_feel_3",
     "type": "feel",
     "pattern": "A bit, to be honest. I felt ~",
     "q": "Was the dessert too sweet for you?",
     "qKo": "디저트가 너무 달았나요?",
     "a": "A bit, to be honest. I felt it overpowered the coffee.",
     "aKo": "솔직히 조금요. 커피 맛을 덮어 버리는 느낌이었어요.",
     "slots": {},
     "vocab": [
      "to be honest · 솔직히",
      "overpower · 압도하다"
     ],
     "tips": [
      "'to be honest'를 넣으면 불평도 부드럽게 들려요."
     ]
    }
   ]
  },
  "trouble": {
   "pools": {
    "thing": [
     {
      "en": "your phone",
      "ko": "폰"
     },
     {
      "en": "your wallet",
      "ko": "지갑"
     },
     {
      "en": "your passport",
      "ko": "여권"
     },
     {
      "en": "your luggage",
      "ko": "수하물"
     },
     {
      "en": "your bank card",
      "ko": "카드"
     },
     {
      "en": "your camera",
      "ko": "카메라"
     }
    ],
    "place": [
     {
      "en": "the station",
      "ko": "역"
     },
     {
      "en": "the hotel",
      "ko": "호텔"
     },
     {
      "en": "the restaurant",
      "ko": "식당"
     },
     {
      "en": "the beach",
      "ko": "해변"
     },
     {
      "en": "the airport",
      "ko": "공항"
     },
     {
      "en": "the market",
      "ko": "시장"
     }
    ],
    "problem": [
     {
      "en": "was charged twice",
      "ko": "두 번 결제됐다"
     },
     {
      "en": "arrived damaged",
      "ko": "파손돼서 왔다"
     },
     {
      "en": "never turned up",
      "ko": "오지 않았다"
     },
     {
      "en": "stopped working",
      "ko": "작동을 멈췄다"
     }
    ],
    "fix": [
     {
      "en": "a replacement",
      "ko": "교환"
     },
     {
      "en": "a full refund",
      "ko": "전액 환불"
     },
     {
      "en": "a partial refund",
      "ko": "부분 환불"
     },
     {
      "en": "a repair",
      "ko": "수리"
     }
    ],
    "service": [
     {
      "en": "train",
      "ko": "기차"
     },
     {
      "en": "bus",
      "ko": "버스"
     },
     {
      "en": "ferry",
      "ko": "배"
     },
     {
      "en": "flight",
      "ko": "비행기"
     }
    ],
    "amount": [
     {
      "en": "twenty dollars",
      "ko": "20달러"
     },
     {
      "en": "fifty dollars",
      "ko": "50달러"
     },
     {
      "en": "a hundred dollars",
      "ko": "100달러"
     }
    ],
    "mything": [
     {
      "en": "my phone",
      "ko": "폰"
     },
     {
      "en": "my wallet",
      "ko": "지갑"
     },
     {
      "en": "my passport",
      "ko": "여권"
     },
     {
      "en": "my luggage",
      "ko": "수하물"
     },
     {
      "en": "my bank card",
      "ko": "카드"
     },
     {
      "en": "my camera",
      "ko": "카메라"
     }
    ]
   },
   "tails": [
    {
     "en": "I just want this sorted out today, if possible.",
     "ko": "가능하면 오늘 해결하고 싶어요."
    },
    {
     "en": "Could you also write that down for me?",
     "ko": "그것도 적어 주실 수 있나요?"
    },
    {
     "en": "Thanks for taking it seriously.",
     "ko": "심각하게 받아 주셔서 고마워요."
    },
    {
     "en": "I'm not angry, I just need it fixed.",
     "ko": "화난 게 아니라 그냥 해결이 필요해요."
    },
    {
     "en": "I'd rather sort this out than leave it.",
     "ko": "그냥 두기보다는 정리하고 싶어요."
    },
    {
     "en": "Sorry, but this has happened twice now.",
     "ko": "죄송한데, 이번이 두 번째예요."
    }
   ],
   "templates": [
    {
     "id": "tr_req_1",
     "type": "req",
     "pattern": "When did you last use it?",
     "q": "I understand {T} is missing. When did you last use it?",
     "qKo": "{T:이} 없어졌다니 안타깝네요. 마지막으로 언제 쓰셨어요?",
     "a": "About an hour ago at {P}, and I've already searched my bag twice.",
     "aKo": "한 시간쯤 전에 {P:에서} 있었어요, 가방은 벌써 두 번이나 뒤졌어요.",
     "slots": {
      "T": "thing",
      "P": "place"
     },
     "vocab": [
      "is missing · 없어졌다",
      "search my bag · 가방을 뒤지다"
     ],
     "tips": [
      "분실 신고는 마지막 장소 + 이미 한 행동을 함께 말하면 빨라요."
     ]
    },
    {
     "id": "tr_req_2",
     "type": "req",
     "pattern": "I'd prefer ~, and could you tell me ~?",
     "q": "I see the order {PR}. Would you like {FX} or store credit?",
     "qKo": "상품에 문제가 있는데, {FX:을} 원하시나요, 아니면 매장 크레딧을 원하시나요?",
     "a": "I'd prefer {FX}, and could you tell me how long it takes?",
     "aKo": "{FX:을} 원하고요, 얼마나 걸리는지 알려 주시겠어요?",
     "slots": {
      "PR": "problem",
      "FX": "fix"
     },
     "vocab": [
      "store credit · 매장 크레딧",
      "prefer ~ · ~을 더 원하다"
     ],
     "tips": [
      "처리 방식은 'I'd prefer ~'로 먼저 정하고 소요 시간을 물으세요."
     ]
    },
    {
     "id": "tr_req_3",
     "type": "req",
     "pattern": "nobody told me about it when I booked",
     "q": "Do you want to dispute the charge of {A} on your bill?",
     "qKo": "계산서에 {A} 청구가 있는데, 이의를 제기하시겠어요?",
     "a": "I do, because nobody told me about it when I booked.",
     "aKo": "네, 예약할 때 아무도 말해 주지 않았어요.",
     "slots": {
      "A": "amount"
     },
     "vocab": [
      "dispute · 이의를 제기하다",
      "charge · 청구"
     ],
     "tips": [
      "이의 제기는 'nobody told me when I booked'로 근거를 붙이세요."
     ]
    },
    {
     "id": "tr_req_4",
     "type": "req",
     "pattern": "could you write down the case number?",
     "q": "You said {T} was stolen. Do you want to file a report?",
     "qKo": "{T:이} 도난당했다고 하셨는데, 신고하시겠어요?",
     "a": "Yes, please, and could you write down the case number for my insurance?",
     "aKo": "네, 보험용으로 사건 번호를 적어 주시겠어요?",
     "slots": {
      "T": "thing"
     },
     "vocab": [
      "file a report · 신고하다",
      "case number · 사건 번호"
     ],
     "tips": [
      "도난 신고엔 사건 번호 확보가 가장 중요해요."
     ]
    },
    {
     "id": "tr_past_1",
     "type": "past",
     "pattern": "It arrived ~, and ~",
     "q": "What went wrong with your last order?",
     "qKo": "지난 주문은 뭐가 잘못됐나요?",
     "a": "It arrived three days late, and the box was crushed when it finally came.",
     "aKo": "사흘 늦게 도착했고, 결국 왔을 땐 상자가 찌그러져 있었어요.",
     "slots": {},
     "vocab": [
      "crushed · 찌그러진",
      "when it finally came · 결국 왔을 때"
     ],
     "tips": [
      "과거 문제는 지연과 상태 두 가지로 나눠 말하면 명확해요."
     ]
    },
    {
     "id": "tr_past_2",
     "type": "past",
     "pattern": "It took ~, and I had to ~ before ~",
     "q": "Was it difficult getting {FX} last time?",
     "qKo": "지난번에 {FX:은} 받기 어려우셨어요?",
     "a": "It took two weeks, and I had to call three times before anyone helped.",
     "aKo": "2주 걸렸고, 누가 도와주기 전까지 세 번이나 전화해야 됐어요.",
     "slots": {
      "FX": "fix"
     },
     "vocab": [
      "take two weeks · 2주 걸리다",
      "before anyone helped · 아무도 도와주기 전에"
     ],
     "tips": [
      "과거 고생담은 'had to ~ before ~'로 과정을 보여 주면 생생해요."
     ]
    },
    {
     "id": "tr_past_3",
     "type": "past",
     "pattern": "which was frustrating but ~",
     "q": "How did you handle the problem with {T} yesterday?",
     "qKo": "어제 {T:과} 관련된 문제는 어떻게 하셨어요?",
     "a": "I called the office twice and waited, which was frustrating but finally worked.",
     "aKo": "사무실에 두 번 전화하고 기다렸는데, 답답했지만 결국 해결됐어요.",
     "slots": {
      "T": "thing"
     },
     "vocab": [
      "handle · 대처하다",
      "finally worked · 결국 통했다"
     ],
     "tips": [
      "과거 대처는 행동 + 감정 + 결과로 정리하면 완성도가 높아요."
     ]
    },
    {
     "id": "tr_fut_1",
     "type": "future",
     "pattern": "so I don't end up ~",
     "q": "What will you do if the {SV} is cancelled?",
     "qKo": "{SV:이} 취소되면 어떻게 하실 건가요?",
     "a": "I'm going to book a {SV2} as backup, so I don't end up stuck overnight.",
     "aKo": "예비로 {SV2:을} 예약할 거예요, 밤새 발이 묶이지 않게요.",
     "slots": {
      "SV": "service",
      "SV2": "service"
     },
     "vocab": [
      "as backup · 예비로",
      "end up stuck · 결국 발이 묶이다"
     ],
     "tips": [
      "'so I don't end up ~'는 예방 계획을 말하는 좋은 틀이에요."
     ]
    },
    {
     "id": "tr_fut_2",
     "type": "future",
     "pattern": "I'll keep ~ until it's settled",
     "q": "Are you planning to claim it on insurance?",
     "qKo": "보험으로 청구하실 계획인가요?",
     "a": "I'm planning to, so I'll keep every receipt and photo until it's settled.",
     "aKo": "그럴 계획이에요, 해결될 때까지 영수증과 사진을 다 보관할게요.",
     "slots": {},
     "vocab": [
      "claim on insurance · 보험 청구하다",
      "settled · 해결된"
     ],
     "tips": [
      "보험은 증빙 보관 계획까지 말하면 신뢰를 줘요."
     ]
    },
    {
     "id": "tr_fut_3",
     "type": "future",
     "pattern": "If ~, I'll give them another chance",
     "q": "Will you come back to this shop again?",
     "qKo": "이 가게에 다시 오실 건가요?",
     "a": "I'll think about it. If they fix this properly, I'll give them another chance.",
     "aKo": "생각해 볼게요, 이걸 제대로 해결해 주면 한 번 더 기회를 줄게요.",
     "slots": {},
     "vocab": [
      "give another chance · 한 번 더 기회를 주다",
      "properly · 제대로"
     ],
     "tips": [
      "조건부 약속은 'If ~, I'll ~'로 명확히 말하세요."
     ]
    },
    {
     "id": "tr_fut_4",
     "type": "future",
     "pattern": "I'm going to wait one more day, then ~",
     "q": "What will you do next?",
     "qKo": "다음엔 어떻게 하실 건가요?",
     "a": "I'm going to wait one more day, then ask for {FX}.",
     "aKo": "하루만 더 기다리고, 그다음엔 {FX:을} 요청할 거예요.",
     "slots": {
      "FX": "fix"
     },
     "vocab": [
      "one more day · 하루 더",
      "ask for ~ · ~을 요청하다"
     ],
     "tips": [
      "미래 결정은 'then ~'으로 다음 수를 정해 두면 분명해져요."
     ]
    },
    {
     "id": "tr_feel_1",
     "type": "feel",
     "pattern": "So relieved. I'd given up on ~",
     "q": "You look relieved. Did something get sorted out?",
     "qKo": "안도하시는 것 같은데, 뭔가 해결됐나요?",
     "a": "So relieved. I'd given up on {T}, and then everything turned out fine.",
     "aKo": "정말 안도했어요. {T:은} 포기하고 있었는데 결국 다 잘됐어요.",
     "slots": {
      "T": "mything"
     },
     "vocab": [
      "give up on ~ · ~을 포기하다",
      "turn out fine · 잘 풀리다"
     ],
     "tips": [
      "'I'd given up on ~, and then ~'는 극적 안도를 잘 살려요."
     ]
    },
    {
     "id": "tr_feel_2",
     "type": "feel",
     "pattern": "I was annoyed at first, but I feel ~",
     "q": "You waited a long time. How do you feel about the service?",
     "qKo": "많이 기다리셨는데, 서비스에 대해 어떻게 느끼세요?",
     "a": "Honestly, I was annoyed at first, but I feel better now that you're helping.",
     "aKo": "솔직히 처음엔 짜증이 났는데, 도와주신다고 하니 기분이 좀 낫네요.",
     "slots": {},
     "vocab": [
      "feel better · 기분이 나아지다",
      "now that ~ · ~하니까"
     ],
     "tips": [
      "감정 변화는 'at first'와 'now that ~'으로 대비하면 좋아요."
     ]
    },
    {
     "id": "tr_feel_3",
     "type": "feel",
     "pattern": "It was, since ~, but ~",
     "q": "Was the cancelled trip a big disappointment?",
     "qKo": "여행이 취소돼서 많이 아쉬우셨죠?",
     "a": "It was, since we'd planned it for weeks, but we found something else to do.",
     "aKo": "몇 주나 준비한 거라 아쉬웠는데, 다른 할 거리를 찾긴 했어요.",
     "slots": {},
     "vocab": [
      "disappointment · 실망",
      "plan for weeks · 몇 주나 계획하다"
     ],
     "tips": [
      "아쉬움은 'since ~, but ~'로 이유와 대안을 함께 말하세요."
     ]
    }
   ]
  },
  "daily": {
   "pools": {
    "act": [
     {
      "en": "hiking",
      "ko": "등산"
     },
     {
      "en": "cooking",
      "ko": "요리"
     },
     {
      "en": "running",
      "ko": "러닝"
     },
     {
      "en": "reading",
      "ko": "독서"
     },
     {
      "en": "traveling",
      "ko": "여행"
     },
     {
      "en": "taking photos",
      "ko": "사진 찍기"
     }
    ],
    "food": [
     {
      "en": "Korean food",
      "ko": "한식"
     },
     {
      "en": "Italian food",
      "ko": "이탈리아 음식"
     },
     {
      "en": "street food",
      "ko": "길거리 음식"
     },
     {
      "en": "brunch",
      "ko": "브런치"
     },
     {
      "en": "spicy food",
      "ko": "매운 음식"
     }
    ],
    "person": [
     {
      "en": "my sister",
      "ko": "누나"
     },
     {
      "en": "my coworker",
      "ko": "직장 동료"
     },
     {
      "en": "my father",
      "ko": "아버지"
     },
     {
      "en": "my best friend",
      "ko": "가장 친한 친구"
     },
     {
      "en": "my wife",
      "ko": "아내"
     }
    ],
    "place": [
     {
      "en": "a small town near the coast",
      "ko": "해안가 작은 도시"
     },
     {
      "en": "a busy city",
      "ko": "번화한 도시"
     },
     {
      "en": "the suburbs",
      "ko": "교외"
     },
     {
      "en": "a quiet village",
      "ko": "조용한 마을"
     }
    ],
    "hobby": [
     {
      "en": "playing guitar",
      "ko": "기타 치기"
     },
     {
      "en": "watching dramas",
      "ko": "드라마 보기"
     },
     {
      "en": "baking bread",
      "ko": "빵 굽기"
     },
     {
      "en": "learning Japanese",
      "ko": "일본어 배우기"
     }
    ],
    "wk": [
     {
      "en": "last weekend",
      "ko": "지난 주말"
     },
     {
      "en": "the weekend before",
      "ko": "그 전 주말"
     },
     {
      "en": "two weeks ago",
      "ko": "2주 전"
     }
    ],
    "day": [
     {
      "en": "Friday",
      "ko": "금요일"
     },
     {
      "en": "Saturday",
      "ko": "토요일"
     },
     {
      "en": "Thursday",
      "ko": "목요일"
     }
    ],
    "next": [
     {
      "en": "next month",
      "ko": "다음 달"
     },
     {
      "en": "next week",
      "ko": "다음 주"
     },
     {
      "en": "this weekend",
      "ko": "이번 주말"
     }
    ]
   },
   "tails": [
    {
     "en": "Nothing special, really.",
     "ko": "별거 없어, 정말로."
    },
    {
     "en": "That's pretty much it.",
     "ko": "대충 그게 다야."
    },
    {
     "en": "Anyway, how about you?",
     "ko": "아무튼, 너는 어때?"
    },
    {
     "en": "It's nothing exciting, but I enjoy it.",
     "ko": "대단한 건 아니지만 재밌어."
    },
    {
     "en": "I could talk about it all day.",
     "ko": "이야기하자면 하루 종일도 할 수 있어."
    },
    {
     "en": "What about you — same question?",
     "ko": "너는? 같은 질문이야."
    }
   ],
   "templates": [
    {
     "id": "da_req_1",
     "type": "req",
     "pattern": "I'd love to, but I'm tied up until ~",
     "q": "Are you free this {DAY}? A few of us are getting dinner.",
     "qKo": "이번 {DAY:에} 시간 돼? 우리 몇 명이 저녁 먹으려는데.",
     "a": "I'd love to, but I'm tied up until seven, so I'll join you later.",
     "aKo": "가고 싶은데 7시까지 바빠서, 이따 합류할게.",
     "slots": {
      "DAY": "day"
     },
     "vocab": [
      "be tied up · 바쁘다",
      "join you later · 나중에 합류하다"
     ],
     "tips": [
      "거절만 하지 말고 'so I'll join you later'로 대안을 붙이세요."
     ]
    },
    {
     "id": "da_req_2",
     "type": "req",
     "pattern": "Sure, if it's ~, since ~",
     "q": "Could you help me move a couple of boxes on {DAY}?",
     "qKo": "{DAY:에} 박스 몇 개 옮기는 것 좀 도와줄 수 있어?",
     "a": "Sure, if it's in the morning, since I have plans in the afternoon.",
     "aKo": "그럼, 오전이면 돼, 오후엔 약속이 있어서.",
     "slots": {
      "DAY": "day"
     },
     "vocab": [
      "help me move ~ · ~ 옮기는 걸 돕다",
      "I have plans · 약속이 있다"
     ],
     "tips": [
      "돕겠다는 말에 조건을 붙이면 서로 편해요."
     ]
    },
    {
     "id": "da_req_3",
     "type": "req",
     "pattern": "Not at all, go ahead",
     "q": "Do you mind if I open the window?",
     "qKo": "창문 열어도 괜찮을까?",
     "a": "Not at all, go ahead — it's a bit stuffy in here anyway.",
     "aKo": "그럼, 열어 — 어차피 여기 좀 답답했어.",
     "slots": {},
     "vocab": [
      "go ahead · 그러세요",
      "stuffy · 답답한"
     ],
     "tips": [
      "'Not at all, go ahead'는 허락을 아주 가볍게 표현해요."
     ]
    },
    {
     "id": "da_req_4",
     "type": "req",
     "pattern": "I am, though I'm pretty new to it",
     "q": "Are you into {A}?",
     "qKo": "{A:을} 좋아하세요?",
     "a": "I am, though I'm pretty new to it, so I'm still learning the basics.",
     "aKo": "네, 다만 시작한 지 얼마 안 돼서 아직 기초를 배우는 중이에요.",
     "slots": {
      "A": "act"
     },
     "vocab": [
      "be into ~ · ~에 빠져 있다",
      "the basics · 기초"
     ],
     "tips": [
      "'I am, though ~'로 동의와 조건을 한 번에 말해 보세요."
     ]
    },
    {
     "id": "da_past_1",
     "type": "past",
     "pattern": "I met ~ for ~ and we ~ for hours",
     "q": "What did you do {W}?",
     "qKo": "{W:에} 뭐 했어?",
     "a": "I met {P2} for {F} and we walked around {PL} for hours.",
     "aKo": "{P2:과} {F:을} 먹으러 만나서 {PL:에서} 몇 시간이나 걸었어.",
     "slots": {
      "W": "wk",
      "P2": "person",
      "F": "food",
      "PL": "place"
     },
     "vocab": [
      "meet someone for ~ · ~하러 만나다",
      "walk around · 돌아다니다"
     ],
     "tips": [
      "과거 주말 이야기는 만난 사람 + 음식 + 장소로 채우면 풍성해져요."
     ]
    },
    {
     "id": "da_past_2",
     "type": "past",
     "pattern": "It was better than I expected, though ~",
     "q": "How was your trip to {PL}?",
     "qKo": "{PL:은} 여행 어땠어?",
     "a": "It was better than I expected, though we were exhausted by the last day.",
     "aKo": "기대보다 좋았는데, 마지막 날엔 완전히 지쳐 있었어.",
     "slots": {
      "PL": "place"
     },
     "vocab": [
      "better than I expected · 기대보다 나은",
      "exhausted · 지친"
     ],
     "tips": [
      "과거 여행은 'though ~'로 아쉬운 점을 붙이면 균형이 잡혀요."
     ]
    },
    {
     "id": "da_past_3",
     "type": "past",
     "pattern": "I did, for about ~ years, and I still ~",
     "q": "Did you use to live around here?",
     "qKo": "예전에 이 근처에 살았어?",
     "a": "I did, for about three years, and I still miss the small shops.",
     "aKo": "응, 3년쯤 살았는데 아직도 작은 가게들이 그리워.",
     "slots": {},
     "vocab": [
      "use to live · 예전에 살다",
      "miss · 그리워하다"
     ],
     "tips": [
      "과거 거주는 기간 + 그리운 점으로 마무리하면 좋아요."
     ]
    },
    {
     "id": "da_past_4",
     "type": "past",
     "pattern": "I was ~ing when ~, so I didn't ~",
     "q": "What were you doing when I called?",
     "qKo": "내가 전화했을 때 뭐 하고 있었어?",
     "a": "I was cooking dinner and listening to music, so I didn't hear my phone.",
     "aKo": "저녁을 하면서 음악을 듣고 있었어서 폰 소리를 못 들었어.",
     "slots": {},
     "vocab": [
      "I was ~ing · ~하고 있었다",
      "didn't hear · 못 들었다"
     ],
     "tips": [
      "과거진행은 그 순간 하던 일을 생생하게 보여 줘요."
     ]
    },
    {
     "id": "da_fut_1",
     "type": "future",
     "pattern": "We're going to ~, then ~ if ~",
     "q": "Any plans for the long weekend?",
     "qKo": "긴 연휴에 계획 있어?",
     "a": "We're going to visit my parents, then drive to {PL} if the weather's good.",
     "aKo": "부모님 댁에 갔다가, 날씨가 좋으면 {PL:으로} 갈 거야.",
     "slots": {
      "PL": "place"
     },
     "vocab": [
      "drive to ~ · ~로 차를 몰고 가다",
      "if the weather's good · 날씨가 좋으면"
     ],
     "tips": [
      "미래 계획은 조건('if ~')을 붙이면 훨씬 자연스러워요."
     ]
    },
    {
     "id": "da_fut_2",
     "type": "future",
     "pattern": "I'm planning to start in ~, and I'm looking forward to it",
     "q": "Are you going to take up {A} this year?",
     "qKo": "올해 {A:을} 시작할 건가요?",
     "a": "I'm planning to start in spring, and I'm really looking forward to it.",
     "aKo": "봄에 시작할 계획이고, 정말 기대돼요.",
     "slots": {
      "A": "act"
     },
     "vocab": [
      "take up ~ · ~을 시작하다",
      "look forward to ~ · ~을 기대하다"
     ],
     "tips": [
      "'I'm really looking forward to it'는 기대를 강하게 전달해요."
     ]
    },
    {
     "id": "da_fut_3",
     "type": "future",
     "pattern": "I'm going to move, so I'll be busy ~",
     "q": "What are you doing {N2}?",
     "qKo": "{N2:에} 뭐 해?",
     "a": "I'm going to move to a new place in {PL}, so I'll be busy packing.",
     "aKo": "{PL:으로} 이사할 거라서 짐 싸느라 바쁠 거야.",
     "slots": {
      "N2": "next",
      "PL": "place"
     },
     "vocab": [
      "be busy ~ing · ~하느라 바쁘다",
      "move to ~ · ~로 이사하다"
     ],
     "tips": [
      "바쁜 미래는 'so I'll be busy ~ing'으로 구체화하면 좋아요."
     ]
    },
    {
     "id": "da_fut_4",
     "type": "future",
     "pattern": "I'm going to practice ~ until it feels natural",
     "q": "Do you think you'll keep studying English?",
     "qKo": "영어 공부 계속할 것 같아?",
     "a": "I will. I'm going to practice speaking every day until it feels natural.",
     "aKo": "응, 매일 말하기를 연습해서 자연스러워질 때까지 할 거야.",
     "slots": {},
     "vocab": [
      "keep ~ing · 계속 ~하다",
      "until it feels natural · 자연스러워질 때까지"
     ],
     "tips": [
      "목표는 'until it feels natural'처럼 기준을 말하면 설득력이 생겨요."
     ]
    },
    {
     "id": "da_feel_1",
     "type": "feel",
     "pattern": "I felt ~ this morning, but I'm fine now",
     "q": "How was your day?",
     "qKo": "오늘 하루 어땠어?",
     "a": "Exhausting, honestly. I felt overwhelmed this morning, but I'm fine now.",
     "aKo": "솔직히 너무 힘들었어. 아침엔 좀 벅찼는데 지금은 괜찮아.",
     "slots": {},
     "vocab": [
      "exhausting · 기진맥진한",
      "overwhelmed · 벅찬"
     ],
     "tips": [
      "하루 감정은 'but I'm fine now'로 마무리하면 편안하게 들려요."
     ]
    },
    {
     "id": "da_feel_2",
     "type": "feel",
     "pattern": "I got some good news, and I'm still ~",
     "q": "You seem happy today. Did something good happen?",
     "qKo": "오늘 기분 좋아 보이는데, 좋은 일 있었어?",
     "a": "I got some good news at work, and I'm still smiling about it.",
     "aKo": "회사에서 좋은 소식이 있었는데, 아직도 그 생각에 웃음이 나.",
     "slots": {},
     "vocab": [
      "good news · 좋은 소식",
      "smile about it · 생각하며 웃다"
     ],
     "tips": [
      "기쁨은 'I'm still smiling about it'으로 생생하게 전달해요."
     ]
    },
    {
     "id": "da_feel_3",
     "type": "feel",
     "pattern": "I was blown away by ~",
     "q": "Was the movie as good as everyone says?",
     "qKo": "그 영화 사람들 말만큼 좋았어?",
     "a": "I was blown away by the ending, and I've been thinking about it all week.",
     "aKo": "결말에 완전 반했어, 일주일 내내 그 생각만 했어.",
     "slots": {},
     "vocab": [
      "be blown away by ~ · ~에 완전 반하다",
      "all week · 일주일 내내"
     ],
     "tips": [
      "영화 감상은 장면 하나 + 여운으로 말하면 좋아요."
     ]
    },
    {
     "id": "da_feel_4",
     "type": "feel",
     "pattern": "Mostly. I sometimes ~, but ~",
     "q": "Do you enjoy living there?",
     "qKo": "거기 사는 거 마음에 들어?",
     "a": "Mostly. I sometimes feel lonely, but the neighbors are kind and it's quiet.",
     "aKo": "대체로요. 가끔 외롭긴 한데 이웃이 친절하고 조용해요.",
     "slots": {},
     "vocab": [
      "mostly · 대체로",
      "feel lonely · 외롭다"
     ],
     "tips": [
      "'Mostly'는 장단점이 함께 있을 때 쓰는 좋은 시작어예요."
     ]
    }
   ]
  },
  "opic": {
   "pools": {
    "topic": [
     {
      "en": "your hometown",
      "ko": "고향"
     },
     {
      "en": "your job",
      "ko": "직장"
     },
     {
      "en": "your favorite cafe",
      "ko": "자주 가는 카페"
     },
     {
      "en": "your childhood",
      "ko": "어린 시절"
     },
     {
      "en": "your daily routine",
      "ko": "일과"
     },
     {
      "en": "your neighborhood",
      "ko": "동네"
     },
     {
      "en": "your favorite restaurant",
      "ko": "자주 가는 식당"
     }
    ],
    "quality": [
     {
      "en": "quiet",
      "ko": "조용한"
     },
     {
      "en": "crowded",
      "ko": "붐비는"
     },
     {
      "en": "convenient",
      "ko": "편리한"
     },
     {
      "en": "expensive",
      "ko": "비싼"
     },
     {
      "en": "relaxing",
      "ko": "여유로운"
     },
     {
      "en": "peaceful",
      "ko": "평화로운"
     },
     {
      "en": "lively",
      "ko": "활기찬"
     }
    ],
    "outdoor": [
     {
      "en": "hiking",
      "ko": "등산"
     },
     {
      "en": "camping",
      "ko": "캠핑"
     },
     {
      "en": "fishing",
      "ko": "낚시"
     },
     {
      "en": "skiing",
      "ko": "스키"
     },
     {
      "en": "cycling",
      "ko": "자전거"
     },
     {
      "en": "swimming",
      "ko": "수영"
     }
    ],
    "person": [
     {
      "en": "my father",
      "ko": "아버지"
     },
     {
      "en": "my first boss",
      "ko": "첫 상사"
     },
     {
      "en": "my closest friend",
      "ko": "가장 친한 친구"
     },
     {
      "en": "my grandmother",
      "ko": "할머니"
     },
     {
      "en": "my older sister",
      "ko": "누나"
     },
     {
      "en": "my old teacher",
      "ko": "은사님"
     }
    ],
    "place": [
     {
      "en": "a small town near the coast",
      "ko": "해안가 작은 도시"
     },
     {
      "en": "a busy city",
      "ko": "번화한 도시"
     },
     {
      "en": "the mountains",
      "ko": "산"
     },
     {
      "en": "the countryside",
      "ko": "시골"
     },
     {
      "en": "a lakeside town",
      "ko": "호숫가 마을"
     },
     {
      "en": "a historic city",
      "ko": "역사 도시"
     }
    ],
    "time": [
     {
      "en": "a day",
      "ko": "하루"
     },
     {
      "en": "a long weekend",
      "ko": "긴 주말"
     },
     {
      "en": "a few hours",
      "ko": "몇 시간"
     },
     {
      "en": "a week",
      "ko": "일주일"
     },
     {
      "en": "an afternoon",
      "ko": "오후"
     },
     {
      "en": "a weekend",
      "ko": "주말"
     }
    ],
    "tripage": [
     {
      "en": "a year",
      "ko": "1년"
     },
     {
      "en": "two years",
      "ko": "2년"
     },
     {
      "en": "a few months",
      "ko": "몇 달"
     },
     {
      "en": "three years",
      "ko": "3년"
     },
     {
      "en": "six months",
      "ko": "6개월"
     },
     {
      "en": "five years",
      "ko": "5년"
     }
    ],
    "nights": [
     {
      "en": "two",
      "ko": "2박"
     },
     {
      "en": "three",
      "ko": "3박"
     }
    ],
    "dayo": [
     {
      "en": "Friday",
      "ko": "금요일"
     },
     {
      "en": "Thursday",
      "ko": "목요일"
     },
     {
      "en": "Monday",
      "ko": "월요일"
     }
    ],
    "tour": [
     {
      "en": "the city tour",
      "ko": "시티 투어"
     },
     {
      "en": "the boat tour",
      "ko": "보트 투어"
     },
     {
      "en": "the cooking class",
      "ko": "요리 수업"
     }
    ],
    "spot": [
     {
      "en": "the fountain",
      "ko": "분수"
     },
     {
      "en": "the tower",
      "ko": "타워"
     },
     {
      "en": "the old gate",
      "ko": "옛 성문"
     }
    ],
    "thing": [
     {
      "en": "my first big project",
      "ko": "첫 큰 프로젝트"
     },
     {
      "en": "my first marathon",
      "ko": "첫 마라톤"
     },
     {
      "en": "my English presentation",
      "ko": "영어 발표"
     }
    ],
    "job": [
     {
      "en": "run my own small business",
      "ko": "작은 가게 운영"
     },
     {
      "en": "teach at a school",
      "ko": "학교에서 가르치는 일"
     }
    ],
    "when": [
     {
      "en": "next year",
      "ko": "내년"
     },
     {
      "en": "this winter",
      "ko": "이번 겨울"
     }
    ],
    "p3": [
     {
      "en": "my wife",
      "ko": "아내"
     },
     {
      "en": "my mother",
      "ko": "어머니"
     },
     {
      "en": "my best friend",
      "ko": "가장 친한 친구"
     }
    ],
    "dl": [
     {
      "en": "Tight deadlines",
      "ko": "빡빡한 마감"
     },
     {
      "en": "Long meetings",
      "ko": "긴 회의"
     },
     {
      "en": "Early mornings",
      "ko": "이른 아침"
     }
    ],
    "ev": [
     {
      "en": "my first presentation",
      "ko": "첫 발표"
     },
     {
      "en": "my job interview",
      "ko": "면접"
     },
     {
      "en": "my first flight alone",
      "ko": "첫 혼자 비행"
     }
    ]
   },
   "tails": [
    {
     "en": "Sorry, I hope that's not too much trouble.",
     "ko": "죄송해요, 너무 번거롭게 한 건 아니죠?"
    },
    {
     "en": "I'd appreciate your help with this.",
     "ko": "도와주시면 감사하겠습니다."
    },
    {
     "en": "That's all I need, thank you.",
     "ko": "그게 전부예요, 고마워요."
    },
    {
     "en": "Could you let me know either way?",
     "ko": "어느 쪽이든 알려 주시겠어요?"
    },
    {
     "en": "I'm happy to wait if you need time.",
     "ko": "시간이 필요하시면 기다릴 수 있어요."
    },
    {
     "en": "I owe you one either way.",
     "ko": "어느 쪽이든 신세 질게요."
    }
   ],
   "templates": [
    {
     "id": "op_req_1",
     "type": "req",
     "pattern": "I'd like to ~ — could you check?",
     "q": "Call the hotel and ask them to change your reservation to {N} nights.",
     "qKo": "호텔에 전화해 예약을 {N}으로 바꿔 달라고 해 보세요.",
     "a": "Hi, I'd like to change my booking to {N} nights — could you check if that's possible?",
     "aKo": "안녕하세요, 예약을 {N:으로} 바꾸고 싶은데 가능한지 확인해 주시겠어요?",
     "slots": {
      "N": "nights"
     },
     "vocab": [
      "change my booking · 예약을 변경하다",
      "if that's possible · 가능하다면"
     ],
     "tips": [
      "롤플레이는 'I'd like to ~'로 용건을 먼저 밝히면 안정적이에요."
     ]
    },
    {
     "id": "op_req_2",
     "type": "req",
     "pattern": "Would you be able to ~?",
     "q": "Ask a coworker to cover your shift on {DAY}.",
     "qKo": "동료에게 {DAY:에} 근무를 대신해 달라고 부탁해 보세요.",
     "a": "Would you be able to cover my shift on {DAY}? I'll take yours next week.",
     "aKo": "{DAY:에} 제 근무 대신 들어 줄 수 있어요? 다음 주엔 제가 대신할게요.",
     "slots": {
      "DAY": "dayo"
     },
     "vocab": [
      "cover a shift · 근무를 대신하다",
      "take yours · 네 것을 맡다"
     ],
     "tips": [
      "부탁엔 'I'll take yours'처럼 맞바꿈을 제안하면 승낙률이 높아요."
     ]
    },
    {
     "id": "op_req_3",
     "type": "req",
     "pattern": "would a ~ be possible?",
     "q": "You need a refund for {T} you didn't enjoy. Ask politely.",
     "qKo": "만족스럽지 않았던 {T} 때문에 환불을 정중히 요청해 보세요.",
     "a": "I didn't enjoy {T} much, so would a partial refund be possible?",
     "aKo": "{T:이} 별로 만족스럽지 않았는데, 부분 환불이 가능할까요?",
     "slots": {
      "T": "tour"
     },
     "vocab": [
      "partial refund · 부분 환불",
      "be possible · 가능하다"
     ],
     "tips": [
      "'would ~ be possible'은 요구를 부드러운 질문으로 바꿔 줘요."
     ]
    },
    {
     "id": "op_req_4",
     "type": "req",
     "pattern": "Would you mind ~ing?",
     "q": "Ask a stranger to take a photo of you in front of {S}.",
     "qKo": "낯선 사람에게 {S} 앞에서 사진을 찍어 달라고 부탁해 보세요.",
     "a": "Would you mind taking a photo of us in front of {S}?",
     "aKo": "{S} 앞에서 저희 사진 좀 찍어 주실 수 있나요?",
     "slots": {
      "S": "spot"
     },
     "vocab": [
      "would you mind ~ing · ~해 주시겠어요",
      "in front of ~ · ~ 앞에서"
     ],
     "tips": [
      "'Would you mind ~ing'는 정중한 부탁의 기본형이에요."
     ]
    },
    {
     "id": "op_past_1",
     "type": "past",
     "pattern": "We went to ~ and stayed for ~",
     "q": "Tell me about a trip you took {TA} ago.",
     "qKo": "{TA} 전에 다녀온 여행에 대해 말해 주세요.",
     "a": "We went to {PL} and stayed for three days, mostly walking and eating.",
     "aKo": "{PL:에} 가서 사흘 머물렀는데, 주로 걷고 먹었어요.",
     "slots": {
      "TA": "tripage",
      "PL": "place"
     },
     "vocab": [
      "stay for ~ · ~동안 머물다",
      "mostly · 주로"
     ],
     "tips": [
      "여행 경험은 장소·기간·한 일 세 가지면 충분해요."
     ]
    },
    {
     "id": "op_past_2",
     "type": "past",
     "pattern": "I once got lost in ~",
     "q": "Tell me about a time you got lost.",
     "qKo": "길을 잃었던 경험을 말해 주세요.",
     "a": "I once got lost in {PL} without a map, and a local family walked me to the station.",
     "aKo": "지도 없이 {PL:에서} 길을 잃었는데, 현지 가족이 역까지 데려다줬어요.",
     "slots": {
      "PL": "place"
     },
     "vocab": [
      "without a map · 지도 없이",
      "walk me to ~ · ~까지 데려다주다"
     ],
     "tips": [
      "도움을 받은 경험엔 도와준 사람을 붙이면 따뜻하게 들려요."
     ]
    },
    {
     "id": "op_past_3",
     "type": "past",
     "pattern": "I felt ~ at once",
     "q": "Describe a moment when you felt really proud.",
     "qKo": "정말 뿌듯했던 순간을 묘사해 주세요.",
     "a": "When I finished {TH}, I felt proud and completely exhausted at once.",
     "aKo": "{TH:을} 끝냈을 때, 뿌듯하면서 동시에 완전히 지쳐 있었어요.",
     "slots": {
      "TH": "thing"
     },
     "vocab": [
      "proud · 뿌듯한",
      "at once · 동시에"
     ],
     "tips": [
      "감정 두 개를 'at once'로 묶으면 훨씬 입체적으로 들려요."
     ]
    },
    {
     "id": "op_fut_1",
     "type": "future",
     "pattern": "I'm planning to ~ and ~",
     "q": "What are your plans for next year?",
     "qKo": "내년 계획은 무엇인가요?",
     "a": "I'm planning to study English seriously and take a long trip with {P2}.",
     "aKo": "영어를 제대로 공부하고 {P2:과} 긴 여행을 다녀올 계획이에요.",
     "slots": {
      "P2": "person"
     },
     "vocab": [
      "take a long trip · 긴 여행을 다녀오다",
      "seriously · 제대로"
     ],
     "tips": [
      "내년 계획은 'I'm planning to'로 두 가지를 나열하면 안정적이에요."
     ]
    },
    {
     "id": "op_fut_2",
     "type": "future",
     "pattern": "I'd love to ~, and I'm going to ~ now",
     "q": "What would you like to do in ten years?",
     "qKo": "10년 뒤에 무엇을 하고 싶나요?",
     "a": "I'd love to {J}, and I'm going to start saving now.",
     "aKo": "언젠가 {J:을} 하고 싶고, 지금부터 돈을 모을 거예요.",
     "slots": {
      "J": "job"
     },
     "vocab": [
      "run a business · 사업을 운영하다",
      "start saving · 저축을 시작하다"
     ],
     "tips": [
      "먼 미래 목표엔 'I'm going to ~ now'로 첫걸음을 붙이세요."
     ]
    },
    {
     "id": "op_fut_3",
     "type": "future",
     "pattern": "I'm looking forward to ~",
     "q": "Is there something you're looking forward to?",
     "qKo": "기대하고 있는 일이 있나요?",
     "a": "Yes, a family trip in spring, and I'm looking forward to showing them {PL}.",
     "aKo": "네, 봄에 가족 여행이 있는데 {PL:을} 보여 줄 생각에 기대돼요.",
     "slots": {
      "PL": "place"
     },
     "vocab": [
      "look forward to ~ · ~을 기대하다",
      "show them ~ · 그들에게 ~을 보여 주다"
     ],
     "tips": [
      "'looking forward to ~ing' 뒤에는 동명사가 온다는 점만 기억하세요."
     ]
    },
    {
     "id": "op_fut_4",
     "type": "future",
     "pattern": "I'm going to keep ~ until ~",
     "q": "Will you keep living in the same city?",
     "qKo": "계속 같은 도시에 사실 건가요?",
     "a": "For now, yes. I'm going to stay until my lease ends {W}.",
     "aKo": "지금은요. {W:에} 계약이 끝날 때까지 있을 거예요.",
     "slots": {
      "W": "when"
     },
     "vocab": [
      "for now · 지금은",
      "lease · 임대 계약"
     ],
     "tips": [
      "확정되지 않은 미래는 'For now, yes'로 시작하면 안전해요."
     ]
    },
    {
     "id": "op_feel_1",
     "type": "feel",
     "pattern": "It made me feel ~",
     "q": "Tell me about something that made you happy recently.",
     "qKo": "최근에 행복했던 일을 말해 주세요.",
     "a": "A small thing, actually — {P} cooked my favorite food, and I felt touched.",
     "aKo": "사소한 건데, {P:이} 제가 좋아하는 음식을 해 줘서 감동했어요.",
     "slots": {
      "P": "p3"
     },
     "vocab": [
      "feel touched · 감동하다",
      "a small thing · 사소한 일"
     ],
     "tips": [
      "작은 일에서 느낀 감정을 말하면 오히려 더 진솔하게 들려요."
     ]
    },
    {
     "id": "op_feel_2",
     "type": "feel",
     "pattern": "~ makes me feel ~, so I ~",
     "q": "What makes you feel stressed, and how do you deal with it?",
     "qKo": "무엇이 스트레스를 주고, 어떻게 푸시나요?",
     "a": "{D}, so I write a list and take a walk to calm myself down.",
     "aKo": "{D:이} 힘들어서, 목록을 쓰고 걸으면서 마음을 가라앉혀요.",
     "slots": {
      "D": "dl"
     },
     "vocab": [
      "tight deadline · 빡빡한 마감",
      "calm myself down · 마음을 가라앉히다"
     ],
     "tips": [
      "스트레스 질문엔 원인 + 대처를 한 문장씩 말하면 완성돼요."
     ]
    },
    {
     "id": "op_feel_3",
     "type": "feel",
     "pattern": "I was so ~ that ~",
     "q": "Describe a time you felt nervous.",
     "qKo": "긴장했던 경험을 묘사해 주세요.",
     "a": "Before {E}, I was so nervous that my hands were shaking.",
     "aKo": "{E:에} 너무 긴장해서 손이 떨렸어요.",
     "slots": {
      "E": "ev"
     },
     "vocab": [
      "nervous · 긴장한",
      "my hands were shaking · 손이 떨렸다"
     ],
     "tips": [
      "'so ~ that ~'은 감정의 정도를 강하게 보여 줘요."
     ]
    }
   ]
  }
 },
 "otherTails": {
  "past": [
   {
    "en": "It was quite an experience, honestly.",
    "ko": "솔직히 꽤 인상적인 경험이었어요."
   },
   {
    "en": "Anyway, that's how it went.",
    "ko": "아무튼 그렇게 됐어요."
   },
   {
    "en": "I still remember it clearly.",
    "ko": "아직도 선명하게 기억나요."
   },
   {
    "en": "That's the short version of the story.",
    "ko": "이야기를 짧게 줄이면 그렇습니다."
   }
  ],
  "future": [
   {
    "en": "I'll see how it goes.",
    "ko": "어떻게 되는지 지켜볼게요."
   },
   {
    "en": "We'll figure it out as we go.",
    "ko": "하면서 맞춰 나갈 거예요."
   },
   {
    "en": "I'll keep you posted about it.",
    "ko": "진행되면 알려 드릴게요."
   },
   {
    "en": "That's the plan for now, anyway.",
    "ko": "지금으로선 그게 계획이에요."
   }
  ],
  "feel": [
   {
    "en": "That's how I feel about it.",
    "ko": "제 느낌은 그렇습니다."
   },
   {
    "en": "It's a small thing, but it matters to me.",
    "ko": "사소한 일이지만 저한테는 중요해요."
   },
   {
    "en": "I'm in a much better mood now.",
    "ko": "지금은 기분이 훨씬 나아요."
   },
   {
    "en": "I still think about it sometimes.",
    "ko": "아직도 가끔 그 생각이 나요."
   }
  ]
 }
};
