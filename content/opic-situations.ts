/**
 * OPIc 시험 대비 — 실제 출제 유형 7묶음(자기소개 · 주거/동네 · 여가/루틴 · 과거 경험 ·
 * 비교/변화 · 롤플레이 · 돌발) × 3문항 = 21문항.
 *
 * 모양은 300문장(SituationCategory)과 같아서 실전 모드의 채점·기록·약점 분석을 그대로 쓴다.
 * 답변은 IH 수준(2~3문장, 이유·구체적 디테일 포함)으로 맞췄다.
 */

import type { Sentence, SituationCategory } from '../src/lib/types';

type OpicSeed = {
  id: string;
  qEn: string;
  qKo: string;
  en: string;
  ko: string;
  vocab: string;
  tip: string;
  type: Sentence['type'];
  pattern?: string;
};

function group(id: string, label: string, items: OpicSeed[]): SituationCategory {
  return { id, label, items: items as Sentence[] };
}

export const OPIC_SITUATIONS: SituationCategory[] = [
  group('opic-intro', '🙋 자기소개', [
    {
      id: 'oi1',
      qEn: 'Tell me a little about yourself.',
      qKo: '자기소개를 조금 해 주세요.',
      en: "I'm a product manager at a small software company in Seoul, and I've been there for about four years. In my free time I like hiking and taking photos, so I usually spend my weekends outdoors.",
      ko: '저는 서울의 작은 소프트웨어 회사에서 4년쯤 일하는 프로덕트 매니저예요. 시간이 나면 등산과 사진 찍기를 좋아해서 주말은 주로 야외에서 보내요.',
      vocab: 'product manager · 프로덕트 매니저 / be into ~ · ~에 빠져 있다',
      tip: '직업·경력·취미 순서로 두세 문장이면 충분해요. 마지막은 취미로 닫으면 다음 질문으로 이어가기 좋아요.',
      type: 'now',
      pattern: "I'm a ~ and I've been there for ~",
    },
    {
      id: 'oi2',
      qEn: 'What do you do for a living?',
      qKo: '무슨 일을 하시나요?',
      en: "I work as a designer for a mobile app company. I mostly design screens and check how they feel to use, and I really enjoy the part where I talk to users.",
      ko: '모바일 앱 회사에서 디자이너로 일해요. 주로 화면을 설계하고 쓰는 느낌을 확인하는데, 사용자와 이야기하는 부분을 정말 좋아해요.',
      vocab: 'work as ~ · ~로 일하다 / talk to users · 사용자와 이야기하다',
      tip: '"I work as + 직업"으로 시작하고, 하는 일 하나와 좋아하는 점을 붙이면 자연스러워요.',
      type: 'now',
      pattern: 'I work as ~ and I really enjoy ~',
    },
    {
      id: 'oi3',
      qEn: 'How would your friends describe your personality?',
      qKo: '친구들은 당신의 성격을 어떻게 표현할까요?',
      en: "My friends say I'm pretty easygoing and reliable. I'm not the loudest person in the room, but I'm the one who remembers the details and checks in when things get busy.",
      ko: '친구들은 제가 편하고 믿을 만하다고 해요. 조용한 편이지만 세세한 걸 기억하고 바쁠 때 먼저 챙기는 사람이에요.',
      vocab: 'easygoing · 편안한 / reliable · 믿을 만한 / check in · 안부를 묻다',
      tip: '형용사 두 개 + 그걸 보여 주는 행동 한 가지가 IH 답변의 기본 틀이에요.',
      type: 'now',
      pattern: "My friends say I'm ~ and ~",
    },
  ]),
  group('opic-home', '🏠 주거·동네', [
    {
      id: 'oh1',
      qEn: 'Describe the place where you live. What does it look like?',
      qKo: '사는 곳을 묘사해 주세요. 어떻게 생겼나요?',
      en: "I live in a small apartment on the fifth floor. It's not big, but the living room gets a lot of sunlight in the afternoon, and there's a small balcony where I keep a few plants.",
      ko: '5층의 작은 아파트에 살아요. 넓지는 않지만 거실에 오후 햇빛이 잘 들고, 작은 식물 몇 개를 키우는 베란다가 있어요.',
      vocab: 'get a lot of sunlight · 햇빛이 잘 들다 / balcony · 베란다',
      tip: '크기 → 특징 → 하나의 디테일(햇빛·식물) 순서로 말하면 묘사가 살아나요.',
      type: 'now',
      pattern: "I live in ~ and there's ~",
    },
    {
      id: 'oh2',
      qEn: 'What do you like most about your neighborhood?',
      qKo: '동네에서 가장 마음에 드는 점은 무엇인가요?',
      en: "What I like most is that everything is close. There's a market, a gym, and a park within ten minutes on foot, so I hardly ever need to take the subway on weekends.",
      ko: '가장 좋은 건 모든 게 가깝다는 점이에요. 시장, 헬스장, 공원이 걸어서 10분 안에 있어서 주말에는 지하철을 거의 안 타요.',
      vocab: 'within ten minutes on foot · 걸어서 10분 안에 / hardly ever · 거의 ~하지 않다',
      tip: '좋아하는 점 하나를 말하고, 구체적인 장소·시간으로 뒷받침하면 좋아요.',
      type: 'now',
      pattern: 'What I like most is that ~',
    },
    {
      id: 'oh3',
      qEn: 'Describe your room in detail.',
      qKo: '당신의 방을 자세히 묘사해 주세요.',
      en: "My room is small and simple. There's a desk by the window, a bookshelf full of novels, and a bed with a gray blanket. I keep it tidy because I sleep better in a clean room.",
      ko: '제 방은 작고 단순해요. 창가에 책상, 소설이 가득한 책장, 회색 담요를 덮은 침대가 있어요. 깨끗한 방에서 잠이 잘 오기 때문에 정리정돈을 해 둬요.',
      vocab: 'tidy · 정돈된 / by the window · 창가에',
      tip: 'There is/are로 물건을 나열한 뒤, 왜 그렇게 두는지 이유를 한 문장 붙이세요.',
      type: 'now',
      pattern: "There's ~ and I keep it tidy because ~",
    },
  ]),
  group('opic-leisure', '🎧 여가·루틴', [
    {
      id: 'ol1',
      qEn: 'What do you usually do in your free time?',
      qKo: '시간이 날 때 보통 무엇을 하나요?',
      en: "I usually go bouldering after work. I started about a year ago, and now I go three times a week because it clears my head after a long day at the office.",
      ko: '퇴근 후에 보통 볼더링을 해요. 1년쯤 전에 시작했고, 긴 하루를 보낸 뒤 머리가 맑아져서 지금은 주 3회 가요.',
      vocab: 'bouldering · 볼더링(암벽) / clear my head · 머리를 맑게 하다',
      tip: '무엇을(what) → 언제부터(when) → 왜(why) 순서가 가장 안정적이에요.',
      type: 'now',
      pattern: 'I usually ~ because ~',
    },
    {
      id: 'ol2',
      qEn: 'Tell me about your weekend routine.',
      qKo: '주말 일과를 말해 주세요.',
      en: "On Saturdays I sleep in a little, then meet friends for lunch and walk around a nearby park. Sundays are quieter — I do laundry, plan the week, and watch a movie at home.",
      ko: '토요일에는 조금 늦게 일어나 친구들과 점심을 먹고 근처 공원을 걸어요. 일요일은 조용하게 빨래하고 한 주를 계획하고 집에서 영화를 봐요.',
      vocab: 'sleep in · 늦잠 자다 / plan the week · 한 주를 계획하다',
      tip: '토요일/일요일을 나눠 말하면 훨씬 구체적으로 들려요.',
      type: 'now',
      pattern: 'On Saturdays I ~, and Sundays are ~',
    },
    {
      id: 'ol3',
      qEn: 'How often do you exercise, and what do you do?',
      qKo: '운동은 얼마나 자주 하고, 무엇을 하나요?',
      en: "I work out about four times a week. I mostly lift weights at a gym near my office, and I sometimes jog along the river on weekends when the weather is nice.",
      ko: '일주일에 네 번쯤 운동해요. 주로 회사 근처 헬스장에서 근력 운동을 하고, 날씨가 좋은 주말에는 강변에서 조깅을 해요.',
      vocab: 'work out · 운동하다 / lift weights · 근력 운동을 하다',
      tip: '빈도 → 종류 → 조건(날씨 좋을 때) 흐름으로 답하면 자연스러워요.',
      type: 'now',
      pattern: 'I work out about ~ times a week',
    },
  ]),
  group('opic-experience', '🕰 과거 경험', [
    {
      id: 'oe1',
      qEn: 'Tell me about the most memorable trip you have taken.',
      qKo: '가장 기억에 남는 여행에 대해 말해 주세요.',
      en: "The most memorable trip was a week in Kyoto three years ago. I went with my wife, and we walked through the old streets every morning. What made it special was that we had no plan at all.",
      ko: '3년 전 교토에서 보낸 일주일이 가장 기억에 남아요. 아내와 함께 매일 아침 옛 거리를 걸었는데, 계획이 전혀 없었다는 게 특별했어요.',
      vocab: 'memorable · 기억에 남는 / what made it special was ~ · 특별했던 건 ~였다',
      tip: '언제·어디·누구와 → 인상 깊었던 장면 → 왜 특별했는지 순서로.',
      type: 'past',
      pattern: 'The most memorable ~ was ~ and what made it special was ~',
    },
    {
      id: 'oe2',
      qEn: 'Describe a time when you felt proud of yourself.',
      qKo: '스스로 뿌듯했던 때를 말해 주세요.',
      en: "I felt proud when I finished my first half marathon last spring. I had trained for three months, and the last two kilometers were really hard. Crossing the line made all of it worth it.",
      ko: '지난봄 첫 하프마라톤을 완주했을 때 뿌듯했어요. 석 달을 준비했고 마지막 2킬로미터는 정말 힘들었는데, 결승선을 넘으니 다 보상받는 기분이었어요.',
      vocab: 'half marathon · 하프마라톤 / crossing the line · 결승선을 넘기',
      tip: '결과 → 준비 과정 → 힘들었던 순간 → 느낌 순서로 말하면 감정이 살아나요.',
      type: 'past',
      pattern: 'I felt proud when ~ because ~',
    },
    {
      id: 'oe3',
      qEn: 'Talk about a person who has influenced you.',
      qKo: '당신에게 영향을 준 사람에 대해 말해 주세요.',
      en: "My grandfather influenced me the most. He ran a small repair shop and never rushed anyone. Watching him taught me to be patient, which helps me a lot at work now.",
      ko: '할아버지가 저에게 가장 큰 영향을 줬어요. 작은 수리점을 운영하시면서 누구도 재촉하지 않으셨어요. 그 모습을 보며 인내를 배웠고, 지금 일할 때 큰 도움이 돼요.',
      vocab: 'influence · 영향을 주다 / never rush anyone · 누구도 재촉하지 않다',
      tip: '인물 → 그 사람의 행동 → 내가 배운 것 → 지금의 나로 이어지게.',
      type: 'past',
      pattern: '~ taught me to ~, which ~',
    },
  ]),
  group('opic-compare', '🔁 비교·변화', [
    {
      id: 'oc1',
      qEn: 'How has your hometown changed over the years?',
      qKo: '고향이 세월이 지나며 어떻게 변했나요?',
      en: "My hometown has changed a lot. When I was a kid there were mostly small shops, but now there are big apartments and cafés everywhere. It's more convenient, though it feels a little less familiar.",
      ko: '고향은 많이 변했어요. 어릴 때는 작은 가게가 대부분이었는데 지금은 큰 아파트와 카페가 곳곳에 있어요. 편리해졌지만 조금 낯설게 느껴져요.',
      vocab: 'over the years · 세월이 지나며 / less familiar · 덜 익숙한',
      tip: '과거 → 현재 → 달라진 느낌(좋은 점+아쉬운 점) 세 덩어리로.',
      type: 'past',
      pattern: 'When I was a kid ~, but now ~',
    },
    {
      id: 'oc2',
      qEn: 'Compare your life now with your life ten years ago.',
      qKo: '지금의 삶과 10년 전 삶을 비교해 주세요.',
      en: "Ten years ago I was a student with a lot of free time but little money. Now I have more money but much less time. I'd say I'm busier but also more satisfied with what I do.",
      ko: '10년 전에는 시간은 많고 돈은 적은 학생이었어요. 지금은 돈은 더 있지만 시간이 훨씬 적어요. 더 바쁘지만 하는 일에 더 만족해요.',
      vocab: 'little money · 돈이 거의 없는 / satisfied with ~ · ~에 만족한',
      tip: 'A는 ~했지만 B는 ~, 결론은 지금이 낫다/비슷하다로 닫으면 깔끔해요.',
      type: 'past',
      pattern: "Ten years ago ~, but now ~",
    },
    {
      id: 'oc3',
      qEn: 'Which do you prefer, living in the city or in the countryside?',
      qKo: '도시 생활과 시골 생활 중 어느 쪽이 좋나요?',
      en: "I prefer the city for now. Everything I need is within reach, and I like being around people. That said, I'd love to live in the countryside someday when I want a slower life.",
      ko: '지금은 도시가 좋아요. 필요한 게 다 가까이 있고 사람들 사이에 있는 걸 좋아해요. 그래도 언젠가 느린 삶을 원하게 되면 시골에 살고 싶어요.',
      vocab: 'within reach · 가까이에 / that said · 그렇긴 하지만',
      tip: '선호 → 이유 두 개 → 반대쪽도 인정 한 문장이 IH 답변다워요.',
      type: 'now',
      pattern: 'I prefer ~ because ~ That said, ~',
    },
  ]),
  group('opic-roleplay', '📞 롤플레이', [
    {
      id: 'or1',
      qEn: "You are staying at a hotel and the room is too noisy. Call the front desk and ask for help.",
      qKo: '호텔 방이 너무 시끄러워요. 프런트에 전화해 도움을 요청하세요.',
      en: "Hi, this is room 502. The room next door is really noisy, so I can't sleep. Could you ask them to keep it down, or move me to another room if that's possible?",
      ko: '안녕하세요, 502호인데요. 옆방이 너무 시끄러워서 잠을 못 자겠어요. 조용히 해 달라고 전해 주시거나, 가능하면 다른 방으로 옮겨 주실 수 있을까요?',
      vocab: 'keep it down · 조용히 하다 / move me to ~ · ~로 옮겨 주다',
      tip: '상황 설명 → 부탁 → 대안 제시 세 단계가 롤플레이의 기본이에요.',
      type: 'req',
      pattern: 'Could you ~, or ~ if that’s possible?',
    },
    {
      id: 'or2',
      qEn: 'Call a restaurant to change your reservation from 6 p.m. to 7 p.m.',
      qKo: '레스토랑에 전화해 6시 예약을 7시로 바꿔 달라고 하세요.',
      en: "Hello, I have a reservation for four people at six tonight under the name Kim. Something came up at work — could we move it to seven instead?",
      ko: '안녕하세요, 오늘 6시에 네 명 예약했는데 김이라고 합니다. 회사에 일이 생겨서 7시로 옮길 수 있을까요?',
      vocab: 'under the name ~ · ~라는 이름으로 / something came up · 일이 생겼다',
      tip: '예약 정보(이름·인원·시간)를 먼저 말하고 요청을 붙이면 정확해요.',
      type: 'req',
      pattern: 'I have a reservation ~ Could we ~?',
    },
    {
      id: 'or3',
      qEn: 'Ask a friend for advice about where to go for a short trip.',
      qKo: '짧은 여행지에 대해 친구에게 조언을 구하세요.',
      en: "I have a long weekend next month and I want to go somewhere quiet. You've traveled a lot — do you have any recommendations? I'd rather avoid places that are too crowded.",
      ko: '다음 달에 긴 주말이 있어서 조용한 곳에 가고 싶어. 여행을 많이 다녀 봤으니 추천해 줄 곳 있어? 사람 너무 많은 곳은 피하고 싶어.',
      vocab: 'long weekend · 긴 주말 / I’d rather avoid ~ · ~는 피하고 싶다',
      tip: '내 상황 → 상대의 경험 언급 → 조건을 붙인 부탁 순서로.',
      type: 'req',
      pattern: 'Do you have any recommendations? I’d rather avoid ~',
    },
  ]),
  group('opic-unexpected', '⚡ 돌발', [
    {
      id: 'ou1',
      qEn: 'Your flight has been canceled. What would you do?',
      qKo: '항공편이 취소됐어요. 어떻게 하시겠어요?',
      en: "First I'd go to the airline counter and ask for the next available flight. If it were a long delay, I'd ask about a hotel and a voucher, and then call the people waiting for me.",
      ko: '먼저 항공사 카운터에 가서 다음 항공편을 물어볼 거예요. 오래 지연된다면 호텔과 바우처를 문의하고, 저를 기다리는 사람들에게 연락할 거예요.',
      vocab: 'next available flight · 다음 항공편 / voucher · 바우처',
      tip: 'First → If → then 순서로 행동을 나열하면 돌발 질문에 강해요.',
      type: 'now',
      pattern: "First I'd ~ If ~, I'd ~",
    },
    {
      id: 'ou2',
      qEn: 'The internet suddenly stops working while you are working from home. What do you do?',
      qKo: '재택근무 중 인터넷이 갑자기 끊겼어요. 어떻게 하나요?',
      en: "I'd restart the router first, and if that didn't work, I'd switch to my phone's hotspot. I'd also message my team right away so nobody waits for me.",
      ko: '먼저 공유기를 다시 시작하고, 그래도 안 되면 휴대폰 핫스팟으로 바꿀 거예요. 팀에도 바로 알려서 아무도 저를 기다리지 않게 할 거예요.',
      vocab: 'restart the router · 공유기를 다시 시작하다 / hotspot · 핫스팟',
      tip: '기술 문제는 "시도 → 대안 → 사람에게 알리기" 세 단계가 핵심이에요.',
      type: 'now',
      pattern: "I'd ~ first, and if that didn't work, I'd ~",
    },
    {
      id: 'ou3',
      qEn: 'A friend cancels your plans at the last minute. What do you say?',
      qKo: '친구가 직전에 약속을 취소했어요. 뭐라고 말하시겠어요?',
      en: "I'd say it's okay and ask if everything is fine, because there's usually a reason. I'd also suggest another day right away so the plan doesn't just disappear.",
      ko: '괜찮다고 말하고 무슨 일인지 물어볼 거예요, 보통 이유가 있으니까요. 그리고 계획이 사라지지 않게 바로 다른 날을 제안할 거예요.',
      vocab: 'at the last minute · 직전에 / suggest another day · 다른 날을 제안하다',
      tip: '상대를 배려하는 말 + 내 감정 + 대안 제안으로 마무리하면 좋아요.',
      type: 'now',
      pattern: "I'd say ~ and suggest ~",
    },
  ]),
];
