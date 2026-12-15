/**
 * 🎯 튜토리얼 OPIC — v3.5.0 보강 세트
 *
 * 상황 6가지에 대화 1세트씩, 질문 유형 6가지에 중요 표현·연습·실전 1묶음씩 더해
 * 36조합(유형 × 상황) 모두 11번째 '다른 대화'를 갖게 한다.
 * `lesson_variants` 행으로 내려가므로 기존 레슨 payload 는 건드리지 않는다.
 */

import type { SceneArtId, TutorialLine, TutorialNote, TutorialQuestion, TutorialQuiz, TutorialVariant } from '../src/data/tutorial';
import { OPIC_SITUATIONS_NEW, OPIC_TYPES } from '../src/data/opic-meta';

export interface OpicSituationSet {
  scene: string;
  art: SceneArtId;
  dialog: TutorialLine[];
}

interface OpicFlow {
  notes: TutorialNote[];
  quiz: TutorialQuiz[];
  real: TutorialQuestion;
}

/** 상황별 11번째 대화 (기본 10세트 뒤에 붙는다) */
export const OPIC_SITUATION_V350: Record<string, OpicSituationSet> = {
  home: {
    scene: 'OPIc 시험장 — 집에서 가장 좋아하는 자리와 그 이유를 묻는 장면',
    art: 'room',
    dialog: [
      { who: 'A', en: 'Where do you spend most of your time at home?', ko: '집에서 가장 많은 시간을 보내는 곳이 어디인가요?' },
      { who: 'B', en: 'A small desk by the window. I put it there when I moved in.', ko: '창가의 작은 책상이요. 이사 왔을 때 그 자리에 놓았어요.' },
      { who: 'A', en: 'Why that spot?', ko: '왜 그 자리였나요?' },
      { who: 'B', en: 'The morning light comes in from the left, so I do not need a lamp until noon.', ko: '아침 햇살이 왼쪽에서 들어와서 정오까지는 조명이 필요 없어요.' },
      { who: 'A', en: 'Is there anything you would change about it?', ko: '바꾸고 싶은 점이 있나요?' },
      { who: 'B', en: 'I would add a shelf, because my books are stacked on the floor now.', ko: '선반을 하나 놓고 싶어요. 지금은 책이 바닥에 쌓여 있거든요.' },
    ],
  },
  cafe: {
    scene: 'OPIc 시험장 — 카페에서 보내는 시간을 묻는 장면',
    art: 'cafe',
    dialog: [
      { who: 'A', en: 'How long do you usually stay at a café?', ko: '카페에 보통 얼마나 머무르나요?' },
      { who: 'B', en: 'About an hour on weekdays, longer on Sundays.', ko: '평일엔 한 시간쯤, 일요일엔 더 오래 있어요.' },
      { who: 'A', en: 'What do you do there?', ko: '거기서 무엇을 하나요?' },
      { who: 'B', en: 'I read or answer messages, and I always sit away from the speakers.', ko: '책을 읽거나 메시지에 답해요. 그리고 늘 스피커에서 떨어진 자리에 앉아요.' },
      { who: 'A', en: 'Do you go alone?', ko: '혼자 가나요?' },
      { who: 'B', en: 'Mostly alone. It is the only hour when nobody asks me anything.', ko: '대부분 혼자요. 아무도 뭐라고 묻지 않는 유일한 한 시간이거든요.' },
    ],
  },
  leisure: {
    scene: 'OPIc 시험장 — 최근에 빠져든 것을 묻는 장면',
    art: 'hobby',
    dialog: [
      { who: 'A', en: 'What have you been into lately?', ko: '요즘 빠져 있는 게 뭐예요?' },
      { who: 'B', en: 'Making bread. I started two months ago with a very simple recipe.', ko: '빵 만들기요. 두 달 전에 아주 간단한 레시피로 시작했어요.' },
      { who: 'A', en: 'Was it difficult at first?', ko: '처음엔 어려웠나요?' },
      { who: 'B', en: 'The first three tries were flat. The fourth one finally rose.', ko: '처음 세 번은 납작했어요. 네 번째에 드디어 부풀었죠.' },
      { who: 'A', en: 'Why do you keep doing it?', ko: '왜 계속 하나요?' },
      { who: 'B', en: 'Because I can see the difference every week, and my family eats it.', ko: '매주 달라지는 게 보이고, 가족이 그걸 먹어 주니까요.' },
    ],
  },
  travel: {
    scene: 'OPIc 시험장 — 여행지에서 하루를 어떻게 보냈는지 묻는 장면',
    art: 'travel',
    dialog: [
      { who: 'A', en: 'Tell me how you spent your first day on your last trip.', ko: '지난 여행 첫날을 어떻게 보냈는지 말해 주세요.' },
      { who: 'B', en: 'We dropped our bags at the hotel and walked to the old market.', ko: '호텔에 짐을 두고 옛 시장까지 걸어갔어요.' },
      { who: 'A', en: 'What did you see there?', ko: '거기서 무엇을 보았나요?' },
      { who: 'B', en: 'A woman was making noodles by hand at the entrance, so we stopped.', ko: '입구에서 한 여성이 손으로 국수를 뽑고 있어서 멈춰 섰어요.' },
      { who: 'A', en: 'Was that the best part of the trip?', ko: '그게 여행에서 가장 좋았던 부분인가요?' },
      { who: 'B', en: 'It was the part I still talk about, so yes.', ko: '아직도 이야기하는 부분이니까, 그렇다네요.' },
    ],
  },
  tech: {
    scene: 'OPIc 시험장 — 기술 덕분에 편해진 점을 묻는 장면',
    art: 'desk',
    dialog: [
      { who: 'A', en: 'What has changed in your daily life because of technology?', ko: '기술 덕분에 일상에서 달라진 게 무엇인가요?' },
      { who: 'B', en: 'I stopped carrying a wallet. Everything is on my phone now.', ko: '지갑을 들고 다니지 않게 됐어요. 이제 모든 게 휴대폰에 있거든요.' },
      { who: 'A', en: 'Is there a downside to that?', ko: '단점도 있나요?' },
      { who: 'B', en: 'Yes. When the battery dies, I cannot pay for anything.', ko: '네. 배터리가 꺼지면 아무것도 결제할 수 없어요.' },
      { who: 'A', en: 'Do you carry a charger now?', ko: '이제 충전기를 들고 다니나요?' },
      { who: 'B', en: 'A small one. It is the price of convenience.', ko: '작은 걸 하나요. 편리함의 값이죠.' },
    ],
  },
  health: {
    scene: 'OPIc 시험장 — 건강을 위해 바꾼 습관을 묻는 장면',
    art: 'hobby',
    dialog: [
      { who: 'A', en: 'What do you do to stay healthy?', ko: '건강을 위해 무엇을 하나요?' },
      { who: 'B', en: 'I walk for thirty minutes after dinner, even when it rains.', ko: '저녁 뒤에 30분씩 걸어요. 비가 와도요.' },
      { who: 'A', en: 'Do you walk alone?', ko: '혼자 걷나요?' },
      { who: 'B', en: 'With my wife. We talk about the day and never about work.', ko: '아내와 함께요. 그날 이야기를 하고 일 이야기는 안 해요.' },
      { who: 'A', en: 'Has it helped?', ko: '도움이 되나요?' },
      { who: 'B', en: 'I sleep better, and I stopped checking my phone before bed.', ko: '잠이 더 잘 오고, 자기 전에 휴대폰을 보지 않게 됐어요.' },
    ],
  },
};

/** 질문 유형별 11번째 중요 표현·연습·실전 묶음 */
export const OPIC_TYPE_V350: Record<string, OpicFlow> = {
  desc: {
    notes: [
      { tag: '패턴', title: 'There is / There are', body: '공간 묘사의 기본 틀입니다. "There is a small desk by the window."' },
      { tag: '순서', title: 'from the left · on the right', body: '위치를 방향으로 설명하면 그림이 그려집니다. "The light comes in from the left."' },
      { tag: '형용사', title: 'stacked · empty · crowded', body: '상태를 형용사 하나로 붙입니다. "My books are stacked on the floor."' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "There ___ a small desk by the window."',
        options: ['is', 'are', 'have', 'be'],
        answer: 0,
        why: '단수 명사 하나에는 There is 입니다.',
      },
      {
        q: '"왼쪽에서 빛이 들어온다" 에 맞는 말은?',
        options: ['The light comes in from the left.', 'The light comes from left in.', 'The light enters in the left.', 'The light is coming of the left.'],
        answer: 0,
        why: 'come in from the left — 방향을 from 으로 표시합니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['My books are stacked on the floor.', 'My books are stacking on the floor.', 'My books stack on floor.', 'My books are stacked in the floor.'],
        answer: 0,
        why: '쌓여 있는 상태는 수동 be stacked 입니다.',
      },
    ],
    real: {
      qEn: 'Describe a place you use every day, from the entrance to the corner you like most.',
      qKo: '매일 쓰는 공간을 입구부터 가장 좋아하는 구석까지 묘사해 보세요.',
    },
  },
  routine: {
    notes: [
      { tag: '빈도', title: 'on weekdays · on Sundays', body: '요일별 습관은 on 을 씁니다. "I stay longer on Sundays."' },
      { tag: '패턴', title: 'I always / mostly / hardly ever', body: '빈도부사로 습관의 정도를 조절합니다.' },
      { tag: '이유', title: 'because + 절', body: '습관에는 이유를 붙입니다. "Because it is the only quiet hour."' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I stay longer ___ Sundays."',
        options: ['on', 'in', 'at', 'for'],
        answer: 0,
        why: '요일에는 on 을 씁니다.',
      },
      {
        q: '"대부분 혼자 가요" 에 맞는 말은?',
        options: ['Mostly alone.', 'Most alone.', 'Almost alone always.', 'In most I am alone.'],
        answer: 0,
        why: 'Mostly alone. 이 짧고 자연스럽습니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['I always sit away from the speakers.', 'I sit always away the speakers.', 'I always sitting away from speakers.', 'I am always sit away from the speakers.'],
        answer: 0,
        why: 'always 는 일반동사 앞에 둡니다.',
      },
    ],
    real: {
      qEn: 'Describe your weekday routine from morning to evening, with times.',
      qKo: '평일 아침부터 저녁까지의 일과를 시간과 함께 말해 보세요.',
    },
  },
  past: {
    notes: [
      { tag: '시제', title: '과거진행 + when', body: '어떤 일이 일어나던 중이었음을 보여 줍니다. "A woman was making noodles when we arrived."' },
      { tag: '감정', title: 'The first three tries were flat.', body: '결과를 형용사로 짧게 평가합니다.' },
      { tag: '패턴', title: 'It was the part I still talk about.', body: '목적격 관계대명사가 생략된 형태입니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "She was ___ noodles by hand."',
        options: ['making', 'make', 'made', 'makes'],
        answer: 0,
        why: 'was + -ing — 과거진행입니다.',
      },
      {
        q: '"네 번째에 드디어 부풀었어요" 에 맞는 말은?',
        options: ['The fourth one finally rose.', 'The fourth one finally raised.', 'The fourth finally rises.', 'The fourth one was finally rise.'],
        answer: 0,
        why: '반죽이 부풀다 = rise. raise 는 타동사입니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['We dropped our bags at the hotel.', 'We dropped our bags in the hotel door.', 'We drop our bags at hotel.', 'We were dropped our bags at the hotel.'],
        answer: 0,
        why: '과거 사건은 과거형 dropped 로 말합니다.',
      },
    ],
    real: {
      qEn: 'Tell me about a day when something small turned out to be the best part.',
      qKo: '작은 일이 가장 좋았던 부분이 된 하루를 이야기해 보세요.',
    },
  },
  compare: {
    notes: [
      { tag: '비교', title: 'used to vs now', body: '"예전에는 ~했는데 지금은"을 used to + 동사원형으로 시작합니다.' },
      { tag: '변화', title: 'I stopped + -ing', body: '그만둔 습관을 말합니다. "I stopped carrying a wallet."' },
      { tag: '패턴', title: 'the price of ~', body: '"~의 값" — 편리함의 대가를 말할 때 씁니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I ___ to carry a wallet everywhere."',
        options: ['used', 'use', 'using', 'was used'],
        answer: 0,
        why: 'used to + 동사원형 — 과거의 습관입니다.',
      },
      {
        q: '"이제 모든 게 휴대폰에 있어요" 에 맞는 말은?',
        options: ['Everything is on my phone now.', 'Everything is in my phone now.', 'All is at my phone now.', 'Everything are on my phone now.'],
        answer: 0,
        why: '휴대폰 안의 기능은 on my phone 으로 말합니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['It is the price of convenience.', 'It is the price for convenient.', 'It is price of the convenient.', 'It costs the convenience.'],
        answer: 0,
        why: 'the price of + 명사 — "~의 값".',
      },
    ],
    real: {
      qEn: 'Compare how you did something five years ago with how you do it now.',
      qKo: '5년 전과 지금 무엇을 어떻게 다르게 하는지 비교해 말해 보세요.',
    },
  },
  roleplay: {
    notes: [
      { tag: '요청', title: 'Could you check ~ for me?', body: '부탁의 기본 틀입니다. "Could you check the schedule for me?"' },
      { tag: '완곡', title: 'if that is possible', body: '부탁 끝에 붙여 부담을 줄입니다.' },
      { tag: '확인', title: 'Just to confirm, ~', body: '상대 말을 정리해 확인할 때 씁니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Could you check the schedule ___ me?"',
        options: ['for', 'to', 'at', 'of'],
        answer: 0,
        why: 'do something for me — "나를 위해".',
      },
      {
        q: '"가능하다면" 에 맞는 말은?',
        options: ['if that is possible', 'if that possible is', 'if it is possibility', 'when that possible'],
        answer: 0,
        why: 'if that is possible 이 정해진 표현입니다.',
      },
      {
        q: '가장 정중한 확인은?',
        options: ['Just to confirm, the meeting is at three?', 'Confirm me the meeting at three?', 'Just confirm is meeting three?', 'To confirm that meeting three?'],
        answer: 0,
        why: 'Just to confirm, ~ 로 시작하면 정중하게 확인할 수 있습니다.',
      },
    ],
    real: {
      qEn: 'Call and ask someone to change a booking for you. Say what you need and why.',
      qKo: '전화해 예약을 바꿔 달라고 요청하고, 무엇이 필요한지와 이유를 말해 보세요.',
    },
  },
  issue: {
    notes: [
      { tag: '대처', title: 'The first thing I would do is ~', body: '돌발 상황 답변의 틀입니다. 첫 행동을 먼저 말합니다.' },
      { tag: '대안', title: 'If that does not work, ~', body: '차선책을 붙이면 답변이 길어집니다.' },
      { tag: '감정', title: 'I would stay calm', body: 'would 로 상황 속의 나를 표현합니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "The first thing I would do ___ call the manager."',
        options: ['is', 'are', 'be', 'does'],
        answer: 0,
        why: 'The first thing I would do is + 동사원형입니다.',
      },
      {
        q: '"그게 안 되면" 에 맞는 말은?',
        options: ['If that does not work', 'If that not works', 'If that will not working', 'If that does not works'],
        answer: 0,
        why: 'does not work — 3인칭 단수 부정입니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['I would stay calm and ask for help.', 'I would stay calmly and ask help.', 'I stay calm would and ask for help.', 'I would staying calm asking help.'],
        answer: 0,
        why: 'stay + 형용사(calm) — "침착함을 유지하다".',
      },
    ],
    real: {
      qEn: 'Something goes wrong right before an important appointment. What do you do first?',
      qKo: '중요한 약속 직전에 문제가 생겼습니다. 무엇부터 하시겠어요?',
    },
  },
};

/**
 * 유형 × 상황 36개 레슨에 붙일 11번째 '다른 대화' 세트.
 * opic 은 한 카테고리(질문 유형)에 레슨이 6개(상황)씩 있으므로 **레슨 id** 로 하나씩 붙인다.
 */
export interface OpicExtraItem {
  catId: string;
  lessonId: string;
  variants: TutorialVariant[];
}

export function opicExtraItems(): OpicExtraItem[] {
  const out: OpicExtraItem[] = [];
  OPIC_TYPES.forEach((type) => {
    const flow = OPIC_TYPE_V350[type.id];
    if (!flow) return;
    OPIC_SITUATIONS_NEW.forEach((sit) => {
      const set = OPIC_SITUATION_V350[sit.id];
      if (!set) return;
      out.push({
        catId: type.id,
        lessonId: 'opic-' + type.id + '-' + sit.id,
        variants: [
          {
            title: sit.label + ' · ' + type.label + ' — 다른 대화',
            scene: set.scene,
            art: set.art,
            roles: { a: 'Ava(면접관)', b: '응시자(나)' },
            dialog: set.dialog,
            notes: flow.notes,
            quiz: flow.quiz,
            real: flow.real,
          },
        ],
      });
    });
  });
  return out;
}
