/**
 * ✨ 튜토리얼 학습 — 애니메이션 모드 (v3.5.0)
 *
 * 판타지 · 학원물 · 스포츠 장면을 **오리지널**로 쓴 대화. 특정 작품의 대사가 아니다.
 * 장면 하나가 카테고리 하나이고, 장면마다 대화 3세트(기본 + 다른 대화 2)가 붙는다.
 * 애니메이션 5장면 × 3세트 = 15세트.
 */

import type { TutorialLesson } from '../src/data/tutorial';

export const ANIME_LESSONS: TutorialLesson[] = [
  {
    id: 'an-magic-school',
    mode: 'anime',
    catId: 'an-magic-school',
    catLabel: '마법 학교 입학',
    title: '마법 학교 입학 — 첫 수업의 규칙',
    scene: '판타지 · 마법 학교 교실 — 새로 온 학생이 문 앞에 서 있다',
    art: 'stage',
    roles: { a: '리나(나)', b: '카이' },
    dialog: [
      { who: 'B', en: 'You are the new student, right? Sit here — the front row is the safest.', ko: '새로 온 학생 맞지? 여기 앉아. 앞줄이 제일 안전해.' },
      { who: 'A', en: 'Safest? What happens in the back row?', ko: '안전하다고? 뒷줄에서는 무슨 일이 일어나는데?' },
      { who: 'B', en: 'Last week someone turned the ceiling into water. Nobody explains it.', ko: '지난주에 누가 천장을 물로 바꿨어. 아무도 설명해 주지 않아.' },
      { who: 'A', en: 'Then I will keep my notes in my pocket.', ko: '그럼 노트는 주머니에 넣고 다닐게.' },
      { who: 'B', en: 'Good idea. Also, never say the spell twice.', ko: '좋은 생각이야. 그리고 주문을 두 번 말하지 마.' },
      { who: 'A', en: 'Why not? Does it double the effect?', ko: '왜? 효과가 두 배가 되나?' },
    ],
    notes: [
      { tag: '패턴', title: 'turn A into B', body: '"A를 B로 바꾸다". "Someone turned the ceiling into water."' },
      { tag: '부사', title: 'never say', body: '빈도부사 never 는 조동사·일반동사 앞에 옵니다.' },
      { tag: '의문문', title: 'Why not?', body: '"왜 안 되는데?" — 상대의 금지에 이유를 물을 때 씁니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Someone turned the ceiling ___ water."',
        options: ['into', 'in', 'to be', 'as'],
        answer: 0,
        why: 'turn A into B — "A를 B로 바꾸다".',
      },
      {
        q: '"주문을 두 번 말하지 마" 에 맞는 말은?',
        options: ['Never say the spell twice.', 'Never say the spell two times more.', 'Do not never say the spell twice.', 'Say never the spell twice.'],
        answer: 0,
        why: 'Never + 동사원형 명령문이 맞습니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['Does it double the effect?', 'Does it doubles the effect?', 'Is it double the effect?', 'Do it double effect?'],
        answer: 0,
        why: '일반동사 의문문은 Does + 주어 + 동사원형입니다.',
      },
    ],
    real: {
      qEn: 'Welcome a new student and give them two rules of your school.',
      qKo: '새로 온 학생을 맞이하고 학교 규칙 두 가지를 알려 주세요.',
    },
    variants: [
      {
        title: '첫 마법 시험',
        scene: '판타지 · 연습장 — 손끝에 불꽃이 맺히지 않는다',
        art: 'stage',
        roles: { a: '리나(나)', b: '카이' },
        dialog: [
          { who: 'B', en: 'You have been staring at your hand for ten minutes.', ko: '10분째 손만 쳐다보고 있네.' },
          { who: 'A', en: 'The fire will not come. I am saying the words exactly.', ko: '불이 안 생겨. 주문은 정확히 말하고 있는데.' },
          { who: 'B', en: 'Say them slower. Magic is not a race.', ko: '더 천천히 말해 봐. 마법은 경주가 아니야.' },
          { who: 'A', en: 'Everyone else finished an hour ago.', ko: '다른 애들은 한 시간 전에 끝냈는데.' },
          { who: 'B', en: 'And nobody remembers how long it took. They remember that it worked.', ko: '그리고 아무도 얼마나 걸렸는지 기억하지 않아. 잘 됐다는 것만 기억해.' },
          { who: 'A', en: 'All right. Slower. Once more.', ko: '좋아. 더 천천히. 한 번만 더.' },
        ],
        notes: [
          { tag: '현재완료진행', title: 'have been staring', body: '지금까지 계속된 동작입니다. for ten minutes 와 함께 씁니다.' },
          { tag: '비교', title: 'Magic is not a race.', body: '서두르지 말라는 비유입니다. be 동사 + 명사로 정의합니다.' },
          { tag: '패턴', title: 'Once more.', body: '"한 번 더" — 짧게 다시 시도할 때 씁니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "You have been ___ at your hand for ten minutes."',
            options: ['staring', 'stare', 'stared', 'stares'],
            answer: 0,
            why: 'have been + -ing — 계속 이어진 동작입니다.',
          },
          {
            q: '"한 번 더" 에 맞는 말은?',
            options: ['Once more.', 'One more time more.', 'Once again more.', 'More once.'],
            answer: 0,
            why: 'Once more. = 한 번 더.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Say them slower.', 'Say them more slow.', 'Say them slowly more.', 'Speak them slower.'],
            answer: 0,
            why: 'slower 는 부사로도 쓰입니다. more slowly 도 가능하지만 slower 가 자연스럽습니다.',
          },
        ],
        real: {
          qEn: 'Teach a friend a skill you are good at, step by step.',
          qKo: '잘하는 기술을 친구에게 차근차근 알려 주세요.',
        },
      },
      {
        title: '도서관의 금지 구역',
        scene: '판타지 · 학교 도서관 — 잠긴 문 앞에 두 학생이 서 있다',
        art: 'stage',
        roles: { a: '리나(나)', b: '카이' },
        dialog: [
          { who: 'B', en: 'The door only opens for third-year students.', ko: '그 문은 3학년만 열 수 있어.' },
          { who: 'A', en: 'Then we should not be standing here.', ko: '그럼 우리는 여기 서 있으면 안 되겠네.' },
          { who: 'B', en: 'We are not going in. We are only reading the sign.', ko: '들어가려는 게 아니야. 표지판만 읽는 거야.' },
          { who: 'A', en: 'The sign says the books in there answer questions.', ko: '표지판에 저 안의 책들이 질문에 답한다고 쓰여 있어.' },
          { who: 'B', en: 'Every answer has a price. That is why it is locked.', ko: '모든 답에는 값이 있어. 그래서 잠가 둔 거야.' },
          { who: 'A', en: 'Then I will wait until I can pay it.', ko: '그럼 그 값을 치를 수 있을 때까지 기다릴게.' },
        ],
        notes: [
          { tag: '패턴', title: 'only opens for ~', body: '"~에게만 열린다". "The door opens for third-year students."' },
          { tag: '관계부사', title: 'That is why it is locked.', body: '"그래서 ~이다" — 이유와 결과를 잇습니다.' },
          { tag: 'until', title: 'until I can pay it', body: 'until + 주어 + can — "~할 수 있을 때까지".' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "That is ___ it is locked."',
            options: ['why', 'what', 'because', 'how'],
            answer: 0,
            why: 'That is why ~ = "그래서 ~이다".',
          },
          {
            q: '"~에게만 열린다" 에 맞는 말은?',
            options: ['It only opens for third-year students.', 'It opens only to third-year students.', 'It opens for only third-year students?', 'It only open for third-year students.'],
            answer: 0,
            why: 'open for + 사람 — "~에게 열려 있다".',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['We should not be standing here.', 'We should not standing here.', 'We do not should stand here.', 'We should not to stand here.'],
            answer: 0,
            why: 'should not be + -ing — 지금 서 있으면 안 된다는 뜻입니다.',
          },
        ],
        real: {
          qEn: 'Explain why something is off-limits, and what you will do instead.',
          qKo: '무언가가 출입 금지인 이유와 대신 무엇을 할지 설명해 보세요.',
        },
      },
    ],
  },
  {
    id: 'an-guild',
    mode: 'anime',
    catId: 'an-guild',
    catLabel: '길드 모험 출발',
    title: '길드 모험 출발 — 첫 의뢰를 받다',
    scene: '판타지 · 모험가 길드 — 게시판 앞에 첫 의뢰가 붙었다',
    art: 'tour',
    roles: { a: '아린(나)', b: '길드 마스터' },
    dialog: [
      { who: 'B', en: 'First time taking a request? You are shaking.', ko: '의뢰 받는 게 처음이지? 손이 떨리네.' },
      { who: 'A', en: 'A little. The forest request says nobody has finished it.', ko: '조금요. 숲 의뢰에는 아무도 완수하지 못했다고 쓰여 있네요.' },
      { who: 'B', en: 'That is why it pays triple. You do not have to take it.', ko: '그래서 세 배를 주는 거야. 꼭 받을 필요는 없어.' },
      { who: 'A', en: 'I will take it. But I need two people with me.', ko: '받겠습니다. 대신 두 명이 더 필요해요.' },
      { who: 'B', en: 'There is a swordsman and a healer at that table. Ask them.', ko: '저 테이블에 검사와 치료사가 있어. 물어봐.' },
      { who: 'A', en: 'If they say yes, we leave at sunrise.', ko: '둘이 좋다고 하면 해가 뜰 때 출발합니다.' },
    ],
    notes: [
      { tag: '패턴', title: 'First time taking ~', body: '"~하는 게 처음" — First time + 동사-ing 로 짧게 묻습니다.' },
      { tag: '현재완료', title: 'nobody has finished it', body: '지금까지 아무도 못 했다는 뜻입니다. has + 과거분사.' },
      { tag: '조건', title: 'If they say yes', body: '조건문의 if 절은 현재형으로 미래를 나타냅니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Nobody has ___ it."',
        options: ['finished', 'finish', 'finishing', 'finishes'],
        answer: 0,
        why: 'has 뒤에는 과거분사가 옵니다.',
      },
      {
        q: '"세 배를 준다" 에 맞는 말은?',
        options: ['It pays triple.', 'It pays three.', 'It pays three times more much.', 'It gives triple pay to.'],
        answer: 0,
        why: 'pays triple = 세 배를 지급한다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['You do not have to take it.', 'You do not have take it.', 'You have not to take it.', 'You must not to take it.'],
        answer: 0,
        why: 'do not have to + 동사원형 — "받지 않아도 된다".',
      },
    ],
    real: {
      qEn: 'Ask two people to join your team for a difficult task.',
      qKo: '어려운 일에 함께하자고 두 사람에게 부탁해 보세요.',
    },
    variants: [
      {
        title: '파티 결성',
        scene: '판타지 · 길드 테이블 — 세 사람이 마주 앉는다',
        art: 'tour',
        roles: { a: '아린(나)', b: '검사' },
        dialog: [
          { who: 'B', en: 'I heard you need a swordsman. What is the job?', ko: '검사가 필요하다고 들었어. 무슨 일인가?' },
          { who: 'A', en: 'Something in the north forest has been scaring travelers away.', ko: '북쪽 숲의 무언가가 여행자들을 쫓아내고 있어요.' },
          { who: 'B', en: 'Scaring them, or hurting them?', ko: '쫓아내기만, 아니면 해치기도?' },
          { who: 'A', en: 'Nobody has been hurt. That is the strange part.', ko: '다친 사람은 없어요. 그게 이상한 점이죠.' },
          { who: 'B', en: 'Then we are not hunting a monster. We are solving a problem.', ko: '그럼 괴물을 사냥하는 게 아니라 문제를 푸는 거군.' },
          { who: 'A', en: 'Exactly. So no swords unless I say so.', ko: '맞아요. 그러니 제가 말하기 전엔 검을 쓰지 마세요.' },
        ],
        notes: [
          { tag: '현재완료', title: 'Nobody has been hurt', body: '지금까지의 결과를 말하는 수동 현재완료입니다.' },
          { tag: '패턴', title: 'That is the strange part.', body: '"바로 그게 이상한 점이다" — 강조하는 문장입니다.' },
          { tag: '조건', title: 'unless I say so', body: 'unless = if not. "내가 그렇게 말하지 않는 한".' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "No swords ___ I say so."',
            options: ['unless', 'if', 'until not', 'except'],
            answer: 0,
            why: 'unless = if not — "~하지 않는 한".',
          },
          {
            q: '"다친 사람은 없어요" 에 맞는 말은?',
            options: ['Nobody has been hurt.', 'Nobody has hurt.', 'Nobody is hurted.', 'No people has been hurt.'],
            answer: 0,
            why: 'has been hurt — 수동 현재완료가 맞습니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['What is the job?', 'What the job is?', 'What is job?', 'What job it is?'],
            answer: 0,
            why: '의문문 어순 What is the job? 이 맞습니다.',
          },
        ],
        real: {
          qEn: 'Explain a task to a new teammate and set one rule.',
          qKo: '새 팀원에게 일을 설명하고 규칙 하나를 정해 보세요.',
        },
      },
      {
        title: '출발 전날 밤',
        scene: '판타지 · 여관 방 — 짐을 싸는 두 사람',
        art: 'room',
        roles: { a: '아린(나)', b: '치료사' },
        dialog: [
          { who: 'B', en: 'You packed three days of food. The trip is two days.', ko: '사흘치 식량을 쌌네. 여정은 이틀인데.' },
          { who: 'A', en: 'Two days if nothing goes wrong. I would rather carry extra.', ko: '아무 일도 없으면 이틀이죠. 난 여유 있게 들고 가는 편이 좋아요.' },
          { who: 'B', en: 'Then I will carry the medicine and you carry the food.', ko: '그럼 난 약을 들고, 넌 식량을 들어.' },
          { who: 'A', en: 'Agreed. Wake me at four, before the others.', ko: '좋아요. 다른 사람들보다 먼저 4시에 깨워 주세요.' },
          { who: 'B', en: 'Why so early? The gate opens at six.', ko: '왜 그렇게 일찍? 성문은 6시에 열어요.' },
          { who: 'A', en: 'Because I want to check the road before we trust it.', ko: '우리가 그 길을 믿기 전에 내가 먼저 확인하고 싶어서요.' },
        ],
        notes: [
          { tag: '패턴', title: 'I would rather ~', body: '"차라리 ~하겠다" — 선호를 분명히 밝힙니다.' },
          { tag: '조건', title: 'Two days if nothing goes wrong.', body: '짧은 조건문. if 절이 뒤에 와도 됩니다.' },
          { tag: '지각동사', title: 'I want to check the road', body: 'want to + 동사원형 — "확인하고 싶다".' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I would rather ___ extra."',
            options: ['carry', 'carrying', 'to carry', 'carried'],
            answer: 0,
            why: 'would rather + 동사원형입니다.',
          },
          {
            q: '"성문은 6시에 열어요" 에 맞는 말은?',
            options: ['The gate opens at six.', 'The gate open at six.', 'The gate is open at six o’clock tomorrow.', 'The gate opened at six.'],
            answer: 0,
            why: '정해진 시간표는 현재형 opens 로 말합니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Wake me at four, before the others.', 'Wake up me at four, before others.', 'Wake me up at four, before the others.', 'Wake me at four, before others one.'],
            answer: 0,
            why: 'wake somebody at + 시각 — 목적어가 있으면 up 없이도 자연스럽습니다.',
          },
        ],
        real: {
          qEn: 'Agree on how to divide the work for a two-day trip.',
          qKo: '이틀 여행의 준비물을 어떻게 나눌지 의논해 보세요.',
        },
      },
    ],
  },
  {
    id: 'an-festival',
    mode: 'anime',
    catId: 'an-festival',
    catLabel: '축제 불꽃놀이',
    title: '축제 불꽃놀이 — 사람들 사이에서',
    scene: '학원물 · 여름 축제 — 불꽃이 터지기 직전의 강변',
    art: 'street',
    roles: { a: '하루(나)', b: '유타' },
    dialog: [
      { who: 'B', en: 'We should have left the classroom ten minutes earlier.', ko: '10분만 일찍 교실을 나왔어야 했는데.' },
      { who: 'A', en: 'We still made it. The first firework has not gone up yet.', ko: '그래도 왔잖아. 첫 불꽃은 아직 안 올라갔어.' },
      { who: 'B', en: 'Can you see anything from here?', ko: '여기서 뭐가 보여?' },
      { who: 'A', en: 'Only people. And a lot of hats.', ko: '사람밖에. 그리고 모자 엄청 많네.' },
      { who: 'B', en: 'Then follow me. I know a place above the bridge.', ko: '그럼 나 따라와. 다리 위쪽에 아는 자리가 있어.' },
      { who: 'A', en: 'If we run, we will make it before the first boom.', ko: '뛰면 첫 폭음 전에 도착할 거야.' },
    ],
    notes: [
      { tag: '조동사', title: 'should have left', body: '"~했어야 했는데" — 과거에 대한 후회입니다.' },
      { tag: '현재완료', title: 'has not gone up yet', body: 'yet 은 부정·의문문에서 "아직"을 나타냅니다.' },
      { tag: '조건', title: 'If we run, we will make it.', body: 'if 절 현재형 + 주절 will — 실현 가능한 조건입니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "We should have ___ ten minutes earlier."',
        options: ['left', 'leave', 'leaving', 'leaves'],
        answer: 0,
        why: 'should have + 과거분사 — 과거의 후회입니다.',
      },
      {
        q: '"첫 불꽃은 아직 안 올라갔어" 에 맞는 말은?',
        options: ['The first firework has not gone up yet.', 'The first firework did not go up yet.', 'The first firework has not go up yet.', 'The first firework is not up yet gone.'],
        answer: 0,
        why: '아직 ~하지 않았다는 현재완료 + yet 입니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['I know a place above the bridge.', 'I know a place over the bridge above.', 'I know place above bridge.', 'I am knowing a place above the bridge.'],
        answer: 0,
        why: 'know 는 진행형으로 쓰지 않습니다.',
      },
    ],
    real: {
      qEn: 'Make a plan with a friend so you do not miss the start of an event.',
      qKo: '행사 시작을 놓치지 않도록 친구와 계획을 세워 보세요.',
    },
    variants: [
      {
        title: '불꽃이 터진 순간',
        scene: '학원물 · 다리 위 — 하늘이 환해진다',
        art: 'street',
        roles: { a: '하루(나)', b: '유타' },
        dialog: [
          { who: 'B', en: 'There it is. You were right about this spot.', ko: '저기 왔네. 이 자리가 맞았어.' },
          { who: 'A', en: 'I have never seen the river turn that color.', ko: '강이 저런 색으로 변하는 건 처음 봐.' },
          { who: 'B', en: 'Say something before it ends. It only lasts a minute.', ko: '끝나기 전에 뭐라도 말해. 1분밖에 안 가.' },
          { who: 'A', en: 'I am glad we ran. I would have regretted stopping.', ko: '뛰어서 다행이야. 멈췄으면 후회했을 거야.' },
          { who: 'B', en: 'Same. Next year we come an hour early.', ko: '나도. 내년엔 한 시간 일찍 오자.' },
          { who: 'A', en: 'Next year we bring a blanket and sit down.', ko: '내년엔 담요 가져와서 앉아 있자.' },
        ],
        notes: [
          { tag: '현재완료', title: 'I have never seen ~', body: '지금까지의 경험을 말합니다. never + 과거분사.' },
          { tag: '가정', title: 'I would have regretted', body: '"~했을 것이다" — 과거 사실의 반대를 상상합니다.' },
          { tag: '표현', title: 'Same.', body: '"나도" — I agree 와 같은 짧은 동의입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I would have ___ stopping."',
            options: ['regretted', 'regret', 'regretting', 'regrets'],
            answer: 0,
            why: 'would have + 과거분사 — 과거에 대한 가정입니다.',
          },
          {
            q: '"처음 봐" 에 맞는 말은?',
            options: ['I have never seen this before.', 'I never see this before.', 'I did never see this.', 'I have not never seen this.'],
            answer: 0,
            why: '경험은 현재완료 + never 로 말합니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['It only lasts a minute.', 'It only last a minute.', 'It lasts only minute.', 'It is only lasting a minute.'],
            answer: 0,
            why: '3인칭 단수 lasts 가 맞고 only 는 동사 앞에 둡니다.',
          },
        ],
        real: {
          qEn: 'Describe a moment you were glad you did not give up.',
          qKo: '포기하지 않아서 다행이었던 순간을 말해 보세요.',
        },
      },
      {
        title: '축제가 끝난 뒤',
        scene: '학원물 · 빈 강변 — 사람들이 하나둘 돌아간다',
        art: 'street',
        roles: { a: '하루(나)', b: '유타' },
        dialog: [
          { who: 'B', en: 'Do you want to wait until the street is quiet?', ko: '거리가 조용해질 때까지 기다릴래?' },
          { who: 'A', en: 'Ten more minutes. I do not want to go home yet.', ko: '10분만 더. 아직 집에 가기 싫어.' },
          { who: 'B', en: 'Was the festival that good?', ko: '축제가 그렇게 좋았어?' },
          { who: 'A', en: 'It was not the fireworks. It was not being alone for once.', ko: '불꽃 때문이 아니야. 처음으로 혼자가 아니었던 거지.' },
          { who: 'B', en: 'You could have said that earlier.', ko: '그 말을 더 일찍 해도 됐는데.' },
          { who: 'A', en: 'I know. I am saying it now.', ko: '알아. 지금 말하는 거야.' },
        ],
        notes: [
          { tag: '가정', title: 'You could have said that earlier.', body: '"그렇게 말할 수도 있었잖아" — 과거의 아쉬움을 담은 표현입니다.' },
          { tag: '동명사', title: 'not being alone', body: '동명사의 부정은 not + -ing 입니다.' },
          { tag: '대동사', title: 'It was not the fireworks.', body: 'It 은 앞서 나온 상황 전체를 가리킵니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "It was not ___ alone for once."',
            options: ['being', 'be', 'been', 'to be'],
            answer: 0,
            why: '전치사 없이 주격 보어로 쓰인 동명사 being 입니다.',
          },
          {
            q: '"10분만 더" 에 맞는 말은?',
            options: ['Ten more minutes.', 'Ten minutes more than.', 'More ten minutes.', 'Ten minutes again.'],
            answer: 0,
            why: '수량 + more + 명사 — "10분만 더".',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['I do not want to go home yet.', 'I do not want go home yet.', 'I want not to go home yet.', 'I do not wanting to go home yet.'],
            answer: 0,
            why: 'want to + 동사원형, 부정은 do not want to.',
          },
        ],
        real: {
          qEn: 'Tell someone what made a good day good for you.',
          qKo: '좋았던 하루가 왜 좋았는지 누군가에게 말해 보세요.',
        },
      },
    ],
  },
  {
    id: 'an-hideout',
    mode: 'anime',
    catId: 'an-hideout',
    catLabel: '비밀 아지트 작전',
    title: '비밀 아지트 작전 — 작전 회의',
    scene: '추리 · 지하 아지트 — 벽에 학교 지도가 붙어 있다',
    art: 'desk',
    roles: { a: '미오(나)', b: '켄' },
    dialog: [
      { who: 'B', en: 'The plan is simple. We get in, take the photo, and leave.', ko: '계획은 간단해. 들어가서 사진만 찍고 나오는 거야.' },
      { who: 'A', en: 'Nothing about that plan is simple. There are cameras at both doors.', ko: '그 계획 중 간단한 건 없어. 양쪽 문에 카메라가 있어.' },
      { who: 'B', en: 'Then we use the window above the gym.', ko: '그럼 체육관 위 창문을 쓰지.' },
      { who: 'A', en: 'That window has not opened in years.', ko: '그 창문은 몇 년째 안 열렸어.' },
      { who: 'B', en: 'Which is exactly why nobody watches it.', ko: '바로 그래서 아무도 그 창문을 안 봐.' },
      { who: 'A', en: 'Fine. But if the alarm goes off, we run separately.', ko: '좋아. 하지만 경보가 울리면 따로 도망가.' },
    ],
    notes: [
      { tag: '패턴', title: 'Nothing about that plan is simple.', body: '전체 부정으로 강조합니다. "Nothing about it is easy."' },
      { tag: '현재완료', title: 'has not opened in years', body: '기간 + 현재완료 — "몇 년째 ~하지 않았다".' },
      { tag: '조건', title: 'if the alarm goes off', body: 'go off 는 경보가 울리다는 뜻입니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "That window has not opened ___ years."',
        options: ['in', 'for the', 'since', 'during'],
        answer: 0,
        why: '현재완료에서 "몇 년째"는 in years 로도 씁니다.',
      },
      {
        q: '"경보가 울리면" 에 맞는 말은?',
        options: ['If the alarm goes off', 'If the alarm goes on', 'If the alarm rings up', 'If the alarm is going off now'],
        answer: 0,
        why: 'go off = (경보가) 울리다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['We run separately.', 'We run separate.', 'We running separately.', 'We separately run away each.'],
        answer: 0,
        why: '부사 separately 가 동사를 꾸밉니다.',
      },
    ],
    real: {
      qEn: 'Explain a plan to your team and say what to do if it fails.',
      qKo: '팀에게 계획을 설명하고 실패하면 어떻게 할지 말해 보세요.',
    },
    variants: [
      {
        title: '작전 당일',
        scene: '추리 · 복도 — 발소리가 다가온다',
        art: 'desk',
        roles: { a: '미오(나)', b: '켄' },
        dialog: [
          { who: 'B', en: 'Someone is coming up the stairs. Get behind the lockers.', ko: '누가 계단을 올라와. 사물함 뒤로 숨어.' },
          { who: 'A', en: 'I cannot see the door from here. How many are there?', ko: '여기서는 문이 안 보여. 몇 명이야?' },
          { who: 'B', en: 'Two. They are talking about the gym, not us.', ko: '둘. 우리가 아니라 체육관 이야기를 하고 있어.' },
          { who: 'A', en: 'Then we wait. Nobody moves until they pass.', ko: '그럼 기다려. 지나갈 때까지 아무도 움직이지 마.' },
          { who: 'B', en: 'They stopped. One of them is opening the door.', ko: '멈췄어. 한 명이 문을 열고 있어.' },
          { who: 'A', en: 'Change of plan. We leave now, through the window.', ko: '계획 변경. 지금 창문으로 나가.' },
        ],
        notes: [
          { tag: '현재진행', title: 'Someone is coming up the stairs.', body: '지금 일어나는 일을 급하게 알릴 때 씁니다.' },
          { tag: '패턴', title: 'Nobody moves until they pass.', body: 'until + 현재형 — "지나갈 때까지".' },
          { tag: '표현', title: 'Change of plan.', body: '"계획 변경" — 즉시 방향을 바꿀 때 쓰는 짧은 말입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "Nobody moves ___ they pass."',
            options: ['until', 'during', 'while', 'unless'],
            answer: 0,
            why: 'until + 절 — "~할 때까지".',
          },
          {
            q: '"계획 변경" 에 맞는 말은?',
            options: ['Change of plan.', 'Plan change it.', 'Changing plan.', 'Plan is change.'],
            answer: 0,
            why: 'Change of plan. 이 관용적으로 쓰입니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['How many are there?', 'How many there are?', 'How much are there?', 'How many is there?'],
            answer: 0,
            why: '의문문 어순 How many are there? 입니다.',
          },
        ],
        real: {
          qEn: 'Warn your friend quickly that someone is coming, and change the plan.',
          qKo: '누가 오고 있음을 친구에게 빨리 알리고 계획을 바꿔 보세요.',
        },
      },
      {
        title: '다음 날 아침',
        scene: '추리 · 교실 — 두 사람이 아무 일 없던 얼굴로 앉아 있다',
        art: 'desk',
        roles: { a: '미오(나)', b: '켄' },
        dialog: [
          { who: 'B', en: 'Did anyone ask about yesterday?', ko: '어제 일로 누가 물어봤어?' },
          { who: 'A', en: 'The teacher asked why the window was open.', ko: '선생님이 창문이 왜 열려 있었는지 물으셨어.' },
          { who: 'B', en: 'What did you say?', ko: '뭐라고 했어?' },
          { who: 'A', en: 'That it was hot in the gym. It was not a lie.', ko: '체육관이 더웠다고 했어. 거짓말은 아니야.' },
          { who: 'B', en: 'You are better at this than I thought.', ko: '생각보다 이 일에 재능 있네.' },
          { who: 'A', en: 'Let us not make it a habit.', ko: '습관으로 만들지는 말자.' },
        ],
        notes: [
          { tag: '간접의문문', title: 'asked why the window was open', body: '의문사절은 평서문 어순(주어+동사)으로 씁니다.' },
          { tag: '패턴', title: 'better at this than I thought', body: 'be good at + 명사 — "이 일을 잘하다".' },
          { tag: '표현', title: 'make it a habit', body: '"습관으로 만들다". "Let us not make it a habit."' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "The teacher asked why the window ___ open."',
            options: ['was', 'were', 'is', 'been'],
            answer: 0,
            why: '간접의문문 안에서는 평서문 어순과 시제 일치를 지킵니다.',
          },
          {
            q: '"생각보다 재능 있네" 에 맞는 말은?',
            options: ['You are better at this than I thought.', 'You are better in this than I thought.', 'You are more good at this that I thought.', 'You are better at this as I thought.'],
            answer: 0,
            why: 'be good at → 비교급 better at + than.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Let us not make it a habit.', 'Let us not to make it a habit.', 'Let us make not a habit.', 'Let us not making it a habit.'],
            answer: 0,
            why: 'Let us not + 동사원형 — "~하지 말자".',
          },
        ],
        real: {
          qEn: 'Answer a teacher’s question truthfully without telling everything.',
          qKo: '선생님 질문에 모든 걸 말하지 않으면서도 사실대로 답해 보세요.',
        },
      },
    ],
  },
  {
    id: 'an-sports',
    mode: 'anime',
    catId: 'an-sports',
    catLabel: '학원 스포츠 결승',
    title: '학원 스포츠 결승 — 작전 타임',
    scene: '스포츠 · 운동장 — 후반 10분, 한 골 차로 지고 있다',
    art: 'hobby',
    roles: { a: '서준(나)', b: '코치' },
    dialog: [
      { who: 'B', en: 'Ten minutes left. You are tired, but they are more tired.', ko: '10분 남았어. 너희도 지쳤지만 상대가 더 지쳤다.' },
      { who: 'A', en: 'Their left side is open. I can get behind it.', ko: '상대 왼쪽이 비어 있어요. 그 뒤로 들어갈 수 있습니다.' },
      { who: 'B', en: 'Then do it once, not five times. Make it count.', ko: '그럼 다섯 번이 아니라 한 번만 해. 한 번을 제대로 써.' },
      { who: 'A', en: 'If I go, who covers my side?', ko: '제가 올라가면 제 자리는 누가 맡죠?' },
      { who: 'B', en: 'Ji-hoon will. He has been waiting for that all game.', ko: '지훈이가 맡는다. 경기 내내 그걸 기다렸어.' },
      { who: 'A', en: 'Then tell him to be ready. I am going on the next ball.', ko: '그럼 준비하라고 해 주세요. 다음 공에 올라갑니다.' },
    ],
    notes: [
      { tag: '비교', title: 'they are more tired', body: '형용사 비교급으로 상대 상태를 비교합니다.' },
      { tag: '표현', title: 'Make it count.', body: '"한 번을 값지게 써라" — 기회를 살리라는 말입니다.' },
      { tag: '현재완료진행', title: 'has been waiting all game', body: '경기 내내 계속 기다려 왔다는 뜻입니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Make it ___."',
        options: ['count', 'counting', 'counted', 'counts'],
        answer: 0,
        why: 'make it count — "값지게 쓰다"라는 관용 표현입니다.',
      },
      {
        q: '"경기 내내 기다렸어" 에 맞는 말은?',
        options: ['He has been waiting all game.', 'He waited all game long time.', 'He is waiting all game.', 'He has waited all game now.'],
        answer: 0,
        why: '계속 이어진 기다림은 현재완료진행이 자연스럽습니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['Who covers my side?', 'Who cover my side?', 'Who is cover my side?', 'Who does covers my side?'],
        answer: 0,
        why: '의문문에서 who 는 3인칭 단수 취급 — Who covers ~?',
      },
    ],
    real: {
      qEn: 'Give your team one clear instruction for the last ten minutes.',
      qKo: '마지막 10분 동안 팀에게 분명한 지시를 하나 내려 보세요.',
    },
    variants: [
      {
        title: '동점 골',
        scene: '스포츠 · 골대 앞 — 공이 골문으로 향한다',
        art: 'hobby',
        roles: { a: '서준(나)', b: '코치' },
        dialog: [
          { who: 'B', en: 'That was your run. You waited for it all half.', ko: '방금 그게 네가 노린 돌파였어. 전반 내내 기다렸지.' },
          { who: 'A', en: 'I almost shot too early. The keeper moved first.', ko: '거의 너무 일찍 슛할 뻔했어요. 골키퍼가 먼저 움직였거든요.' },
          { who: 'B', en: 'So you waited one more second. That is the whole difference.', ko: '그래서 1초 더 기다린 거야. 그게 전부야.' },
          { who: 'A', en: 'There are still five minutes. We cannot relax.', ko: '아직 5분 남았어요. 방심할 수 없습니다.' },
          { who: 'B', en: 'Nobody relaxes. Keep the ball in their half.', ko: '아무도 방심하지 마. 공은 상대 진영에 두고.' },
          { who: 'A', en: 'Understood. Five minutes of the same.', ko: '알겠습니다. 똑같이 5분만 더.' },
        ],
        notes: [
          { tag: '가정', title: 'I almost shot too early', body: 'almost 는 "하마터면 ~할 뻔"입니다. 과거 동사와 함께 씁니다.' },
          { tag: '표현', title: 'That is the whole difference.', body: '"그게 전부야" — 차이가 그것 하나라는 강조입니다.' },
          { tag: '명령', title: 'Keep the ball in their half.', body: 'keep + 목적어 + 장소 — "공을 ~에 두다".' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I almost ___ too early."',
            options: ['shot', 'shoot', 'shooting', 'shoots'],
            answer: 0,
            why: 'almost 는 과거 동사와 함께 "하마터면 ~할 뻔"을 만듭니다.',
          },
          {
            q: '"아직 5분 남았어" 에 맞는 말은?',
            options: ['There are still five minutes.', 'There is still five minutes.', 'It still has five minutes.', 'Five minutes are still left over.'],
            answer: 0,
            why: '복수 five minutes 에는 There are 가 맞습니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['We cannot relax.', 'We cannot relaxing.', 'We not can relax.', 'We cannot to relax.'],
            answer: 0,
            why: 'cannot + 동사원형입니다.',
          },
        ],
        real: {
          qEn: 'Describe the moment you nearly made a mistake but held back.',
          qKo: '하마터면 실수할 뻔했지만 참아 낸 순간을 말해 보세요.',
        },
      },
      {
        title: '경기 후 탈의실',
        scene: '스포츠 · 탈의실 — 경기가 끝나고 모두 지쳐 앉아 있다',
        art: 'hobby',
        roles: { a: '서준(나)', b: '후배' },
        dialog: [
          { who: 'B', en: 'I missed the last pass. I am sorry.', ko: '마지막 패스를 놓쳤어요. 죄송합니다.' },
          { who: 'A', en: 'You did not miss it. I passed too late.', ko: '네가 놓친 게 아니야. 내가 너무 늦게 패스했어.' },
          { who: 'B', en: 'But we lost because of that.', ko: '그래도 그 때문에 졌잖아요.' },
          { who: 'A', en: 'We lost as a team, and we will train as a team.', ko: '우리는 팀으로 졌고, 팀으로 훈련할 거야.' },
          { who: 'B', en: 'Then I will stay for extra practice tomorrow.', ko: '그럼 내일 남아서 더 연습할게요.' },
          { who: 'A', en: 'Good. I will stay with you.', ko: '좋아. 나도 같이 남을게.' },
        ],
        notes: [
          { tag: '패턴', title: 'We lost as a team', body: 'as a team = 팀으로서. 책임을 함께 지는 표현입니다.' },
          { tag: '조동사', title: 'I passed too late', body: 'too + 부사 — "너무 늦게". late → too late.' },
          { tag: '미래', title: 'I will stay with you.', body: 'will + 동사원형으로 약속합니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "We lost ___ a team."',
            options: ['as', 'like', 'for', 'with'],
            answer: 0,
            why: 'as a team = 팀으로서.',
          },
          {
            q: '"너무 늦게 패스했어" 에 맞는 말은?',
            options: ['I passed too late.', 'I passed late too much.', 'I passed so late much.', 'I too passed late.'],
            answer: 0,
            why: 'too late = 너무 늦게.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['I will stay for extra practice.', 'I will stay to extra practice.', 'I will stay extra practice for.', 'I stay will extra practice.'],
            answer: 0,
            why: 'stay for + 명사 — "~을 위해 남다".',
          },
        ],
        real: {
          qEn: 'Take responsibility for a mistake without blaming a teammate.',
          qKo: '팀원을 탓하지 않고 실수의 책임을 지는 말을 해 보세요.',
        },
      },
    ],
  },
];
