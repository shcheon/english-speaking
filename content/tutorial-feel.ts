/**
 * 튜토리얼 학습 — 느낌·경험 말하기.
 * 카테고리 단계에서 세 가지 흐름(감정 흐름 · 아쉬움 · 주제 전환) 중 하나를 고른다.
 */

import type { TutorialLesson } from '../src/data/tutorial';
import { FEEL_MORE } from './tutorial-feel-more';
import { FEEL_VARIANTS } from './tutorial-feel-variants';

const FEEL_BASE: TutorialLesson[] = [
  {
    id: 'feel-good',
    mode: 'feel',
    catId: 'feel-good',
    catLabel: '감정 흐름',
    title: '좋았던 일을 감정까지 붙여 말하기',
    scene: '친구 제니와 주말에 다녀온 사진전 이야기',
    art: 'memory',
    roles: { a: '나', b: 'Jenny(친구)' },
    dialog: [
      { who: 'A', en: 'Guess what — I finally went to that photo exhibition on Saturday.', ko: '있잖아, 나 토요일에 그 사진전 드디어 다녀왔어.' },
      { who: 'B', en: 'Oh nice! How was it?', ko: '오 좋네! 어땠어?' },
      { who: 'A', en: "Honestly, better than I expected. At first I thought it'd be crowded, but we got there early.", ko: '솔직히 기대보다 좋았어. 처음엔 사람 많을 줄 알았는데 일찍 도착했거든.' },
      { who: 'B', en: 'What did you like most?', ko: '뭐가 제일 좋았어?' },
      { who: 'A', en: 'There was a room with old family photos, and it made me think of my grandparents. I walked out feeling calm.', ko: '옛 가족사진이 걸린 방이 있었는데 할머니 할아버지가 생각났어. 나오면서 마음이 편안해졌어.' },
      { who: 'B', en: 'That sounds like exactly what you needed.', ko: '딱 네게 필요했던 것 같다.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'better than I expected',
        body: '기대보다 좋았다/나빴다를 한 번에 말합니다. "worse than I expected", "easier than I thought" 처럼 바꿔 씁니다.',
      },
      {
        tag: '패턴',
        title: 'At first ~, but ~',
        body: '처음 생각과 실제를 대비시키면 이야기에 흐름이 생깁니다. 감정 변화를 말할 때 가장 많이 쓰는 틀입니다.',
      },
      {
        tag: '시제',
        title: "I thought it'd be crowded",
        body: '과거에 했던 생각은 thought + would. 지금 생각과 다르다는 뉘앙스가 살아납니다.',
      },
      {
        tag: '감정',
        title: 'I walked out feeling calm',
        body: '감정은 형용사로 붙입니다. feeling + calm / relieved / excited. -ed 는 사람의 감정, -ing 는 감정을 주는 대상입니다.',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Honestly, better ___ I expected."',
        options: ['than', 'then', 'as', 'that'],
        answer: 0,
        why: '비교 대상은 than 입니다. then 은 "그때"라는 시간 부사로 전혀 다릅니다.',
      },
      {
        q: '사람의 감정을 말할 때 알맞은 것은?',
        options: ['I felt relieved.', 'I felt relieving.', 'I was relax.', 'I felt boring.'],
        answer: 0,
        why: '사람이 느끼는 감정은 -ed (relieved, bored). -ing 는 감정을 일으키는 대상에 씁니다.',
      },
      {
        q: '빈칸에 알맞은 형태: "I thought it ___ be crowded."',
        options: ["'d", "'s", "'ll", "'m"],
        answer: 0,
        why: '과거의 생각 안에서 미래를 말할 때는 would (\'d) 를 씁니다.',
      },
    ],
    real: {
      qEn: 'Tell me about something that turned out much better than you expected. How did you feel?',
      qKo: '기대보다 훨씬 좋았던 일에 대해 말해 주세요. 기분은 어땠나요?',
    },
  },
  {
    id: 'feel-mixed',
    mode: 'feel',
    catId: 'feel-mixed',
    catLabel: '아쉬움',
    title: '좋았지만 아쉬웠던 일을 균형 있게 말하기',
    scene: '동료 미나와 부산 여행 이야기',
    art: 'change',
    roles: { a: '나', b: 'Mina(동료)' },
    dialog: [
      { who: 'B', en: 'How was your trip to Busan?', ko: '부산 여행 어땠어?' },
      { who: 'A', en: 'It was fun, but a few things went wrong.', ko: '재밌었는데 몇 가지 일이 잘못됐어.' },
      { who: 'B', en: 'Really? What happened?', ko: '정말? 무슨 일이 있었어?' },
      { who: 'A', en: 'We missed the train by five minutes, and it rained the whole first day. Still, we found a tiny noodle shop near the beach.', ko: '기차를 5분 차이로 놓쳤고 첫날은 하루 종일 비가 왔어. 그래도 해변 근처 작은 국숫집을 찾았어.' },
      { who: 'B', en: 'That sounds like it made up for it.', ko: '그걸로 만회된 것 같네.' },
      { who: 'A', en: 'It did. Honestly, the rainy day is the part I remember most.', ko: '그랬어. 솔직히 비 오던 날이 제일 기억에 남아.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'It was ~, but ~',
        body: '좋은 점과 아쉬운 점을 한 문장에 담습니다. OPIc IH 답변에서 감정의 균형을 보여 주는 핵심 틀입니다.',
      },
      {
        tag: '표현',
        title: 'missed the train by five minutes',
        body: '차이를 말할 때 by 를 씁니다. "missed it by ten minutes", "won by two points".',
      },
      {
        tag: '연결',
        title: 'Still, / though',
        body: 'Still 은 "그래도"로 앞의 아쉬움을 뒤집습니다. though 는 문장 끝에 붙여 "그렇긴 한데"로 씁니다.',
      },
      {
        tag: '표현',
        title: 'made up for it',
        body: '"만회했다"는 make up for ~. "The food made up for the delay."',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 전치사: "We missed the train ___ five minutes."',
        options: ['by', 'for', 'in', 'at'],
        answer: 0,
        why: '시간·점수 차이는 by 로 말합니다. "by five minutes", "by two goals".',
      },
      {
        q: '"그걸로 만회됐다" 에 맞는 말은?',
        options: ['It made up for it.', 'It made it up to.', 'It covered up it.', 'It made over it.'],
        answer: 0,
        why: 'make up for + 아쉬웠던 것 = 만회하다. 대명사는 for 뒤에 옵니다.',
      },
      {
        q: '아쉬움을 뒤집는 연결어로 가장 알맞은 것은?',
        options: ['Still, we found a good place.', 'Therefore, we found a good place.', 'Because we found a good place.', 'So that we found a good place.'],
        answer: 0,
        why: 'Still 은 앞 내용에도 불구하고라는 뜻의 전환 부사입니다.',
      },
    ],
    real: {
      qEn: 'Tell me about a trip where something went wrong but you still enjoyed it.',
      qKo: '일이 잘못됐지만 그래도 즐거웠던 여행에 대해 말해 주세요.',
    },
  },
  {
    id: 'feel-switch',
    mode: 'feel',
    catId: 'feel-switch',
    catLabel: '주제 전환',
    title: '내 이야기에서 상대 이야기로 자연스럽게 넘기기',
    scene: '친구 다니엘과 요리 이야기에서 저녁 약속으로',
    art: 'hobby',
    roles: { a: '나', b: 'Daniel(친구)' },
    dialog: [
      { who: 'A', en: "I've been learning to cook lately — mostly simple pasta.", ko: '요즘 요리를 배우고 있어. 주로 간단한 파스타.' },
      { who: 'B', en: "How's it going?", ko: '어때, 잘 돼가?' },
      { who: 'A', en: 'Better than I thought. The first month was a disaster, though.', ko: '생각보다 잘 돼. 그래도 첫 달은 엉망이었어.' },
      { who: 'B', en: 'What changed?', ko: '뭐가 달라졌어?' },
      { who: 'A', en: 'I stopped following recipes exactly and started tasting as I go. Speaking of cooking, do you still meet your old teammates for dinner?', ko: '레시피를 정확히 따라 하는 걸 그만두고 하면서 맛을 봤어. 요리 얘기 나온 김에, 너 아직 옛 팀원들이랑 저녁 먹어?' },
      { who: 'B', en: "We do — actually, we're getting together this Friday.", ko: '응, 사실 이번 금요일에 모이기로 했어.' },
    ],
    notes: [
      {
        tag: '연결',
        title: 'Speaking of ~',
        body: '앞 대화와 이어지는 새 화제를 꺼낼 때 씁니다. "Speaking of cooking, do you still ~?" 대화가 끊기지 않습니다.',
      },
      {
        tag: '시제',
        title: "I've been learning",
        body: '과거에 시작해 지금도 이어지는 일은 현재완료 진행. "I\'ve been learning to cook."',
      },
      {
        tag: '연결',
        title: 'though 문장 끝에',
        body: '"그렇긴 한데"를 문장 끝에 붙이면 말투가 부드러워집니다. "It\'s fun, though."',
      },
      {
        tag: '패턴',
        title: 'as I go',
        body: '"하면서, 그때그때"라는 뜻입니다. tast as I go = 하면서 맛을 본다. learn as I go 도 자주 씁니다.',
      },
    ],
    quiz: [
      {
        q: '화제를 자연스럽게 바꾸는 말은?',
        options: ['Speaking of cooking, do you still cook?', 'Changing speaking cooking, do you cook?', 'By the way speaking, do you cook?', 'Talking cooking, you cook?'],
        answer: 0,
        why: 'Speaking of + 명사 로 앞 대화와 이어지는 화제를 꺼냅니다.',
      },
      {
        q: '빈칸에 알맞은 형태: "I ___ learning to cook lately."',
        options: ["'ve been", "'m", "'ll be", 'was'],
        answer: 0,
        why: 'lately 와 함께 지금까지 이어지는 일이므로 현재완료 진행을 씁니다.',
      },
      {
        q: '"첫 달은 엉망이었어. 그래도." 에 맞는 말은?',
        options: ['The first month was a disaster, though.', 'The first month was disaster though.', 'The first month was a disaster, although.', 'The first month was disaster, but.'],
        answer: 0,
        why: 'though 를 문장 끝에 붙이고, disaster 앞에는 관사 a 가 필요합니다.',
      },
    ],
    real: {
      qEn: 'Tell me about a hobby you started recently, then ask me about mine.',
      qKo: '최근에 시작한 취미를 말하고, 이어서 상대에게 같은 것을 물어보세요.',
    },
  },
];

/** 다른 대화 세트를 붙인 느낌·경험 레슨 — 카테고리마다 10세트 */
export const FEEL_LESSONS: TutorialLesson[] = FEEL_BASE.map((lesson) => ({
  ...lesson,
  variants: [...(FEEL_VARIANTS[lesson.id] || []), ...(FEEL_MORE[lesson.id] || [])],
}));
