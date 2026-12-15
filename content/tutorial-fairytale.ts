/**
 * 📖 튜토리얼 학습 — 동화 모드 (v3.5.0)
 *
 * 퍼블릭 도메인 이야기(이솝 우화 · 안데르센)를 **대화로 다시 쓴** 오리지널 각색이다.
 * 원문 문장을 옮겨 적지 않고, 학습자가 한 역할(오른쪽 말풍선)을 맡아 따라 말할 수 있게
 * 6대사 · 중요 표현 3개 · 연습 3문항 · 실전 질문으로 만들었다.
 *
 * 카테고리 6편 × 대화 3세트 = 18세트.
 */

import type { TutorialLesson } from '../src/data/tutorial';
import { FAIRYTALE_LESSONS_PART2 } from './tutorial-fairytale-2';

const FAIRYTALE_BASE: TutorialLesson[] = [
  {
    id: 'ft-hare-tortoise',
    mode: 'fairytale',
    catId: 'ft-hare-tortoise',
    catLabel: '토끼와 거북이',
    title: '토끼와 거북이 — 느려도 멈추지 않으면',
    scene: '숲길 결승선 — 토끼가 거북이에게 달리기 경주를 걸어온다',
    art: 'travel',
    roles: { a: '거북이(나)', b: '토끼' },
    dialog: [
      { who: 'B', en: 'You want to race me? Really? You can barely move.', ko: '나랑 경주한다고? 진심이야? 넌 겨우 움직이는 수준인데.' },
      { who: 'A', en: 'Yes. All the way to the big oak tree at the end of the road.', ko: '응. 길 끝에 있는 큰 참나무까지.' },
      { who: 'B', en: 'I could run there in a minute and take a nap on the way.', ko: '난 1분이면 뛰어가고 가는 길에 낮잠도 잘 수 있어.' },
      { who: 'A', en: 'Maybe. But I will keep walking until I get there.', ko: '그럴지도. 하지만 난 도착할 때까지 계속 걸을 거야.' },
      { who: 'B', en: 'Fine. See you at the finish line — if you ever get there.', ko: '좋아. 결승선에서 보자고, 거기까지 온다면 말이지.' },
      { who: 'A', en: 'I will. Slowly, but I will.', ko: '갈 거야. 느리더라도 반드시.' },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'keep + 동사-ing',
        body: '멈추지 않고 계속한다는 뜻입니다. "I will keep walking." / "She kept trying." 처럼 진행형을 붙여 씁니다.',
      },
      {
        tag: '표현',
        title: 'all the way to ~',
        body: '"~까지 쭉" — 거리 전체를 가로지른다는 느낌입니다. "All the way to the oak tree."',
      },
      {
        tag: '부사',
        title: 'Slowly, but I will.',
        body: '반복되는 말을 줄여 강조합니다. will 하나만 남겨도 "그럴 것이다"가 분명해집니다.',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I will keep ___ until I get there."',
        options: ['walking', 'walk', 'to walk', 'walked'],
        answer: 0,
        why: 'keep 은 뒤에 동사-ing 를 붙여 "계속 ~하다"를 만듭니다.',
      },
      {
        q: '"길 끝까지" 에 맞는 말은?',
        options: ['all the way to the end of the road', 'all the road to end', 'the all way end', 'way all to the end'],
        answer: 0,
        why: 'all the way to + 장소 — "~까지 쭉"이라는 관용 표현입니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['You can barely move.', 'You can move barely.', 'You barely can moving.', 'You can move hardly.'],
        answer: 0,
        why: 'barely 는 조동사 뒤·본동사 앞에 옵니다. barely move = 겨우 움직이다.',
      },
    ],
    real: {
      qEn: 'Tell a friend about a time you kept going even though you were slower than everyone else.',
      qKo: '남들보다 느렸지만 계속 해 나간 경험을 친구에게 말해 보세요.',
    },
    variants: [
      {
        title: '토끼가 낮잠든 사이',
        scene: '숲길 중턱 — 토끼가 나무 그늘에서 눈을 감는다',
        art: 'travel',
        roles: { a: '거북이(나)', b: '토끼' },
        dialog: [
          { who: 'B', en: 'I am so far ahead that I can sleep for an hour.', ko: '난 너무 앞서 있어서 한 시간은 잘 수 있겠어.' },
          { who: 'A', en: 'You do not have to sleep. You just have to keep going.', ko: '잘 필요는 없잖아. 그냥 계속 가면 되는데.' },
          { who: 'B', en: 'Wake me when you pass me. I want to see your face.', ko: '네가 날 지나가면 깨워 줘. 네 표정이 보고 싶거든.' },
          { who: 'A', en: 'I will not wake you. I have a race to finish.', ko: '안 깨울 거야. 난 경주를 끝내야 하니까.' },
          { who: 'B', en: 'Suit yourself. The tree is right there.', ko: '마음대로 해. 나무는 바로 저기 있는데.' },
          { who: 'A', en: 'Yes. And I am still walking toward it.', ko: '그래. 그리고 난 아직 그쪽으로 걷고 있어.' },
        ],
        notes: [
          { tag: '패턴', title: 'so ~ that …', body: '정도와 결과를 한 문장에 담습니다. "I am so far ahead that I can sleep."' },
          { tag: '조동사', title: 'do not have to', body: '필요 없다는 뜻입니다. must not(하면 안 된다)과 꼭 구분하세요.' },
          { tag: '표현', title: 'Suit yourself.', body: '"마음대로 해" — 상대의 선택을 흘려보낼 때 쓰는 짧은 표현입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I am ___ far ahead that I can sleep."',
            options: ['so', 'such', 'too', 'very'],
            answer: 0,
            why: 'so + 형용사 + that 절 — "너무 ~해서 …하다"입니다.',
          },
          {
            q: '"잘 필요는 없어" 에 맞는 말은?',
            options: ['You do not have to sleep.', 'You must not sleep.', 'You do not need sleeping.', 'You have not to sleep.'],
            answer: 0,
            why: '필요 없음은 do not have to 입니다. must not 은 금지입니다.',
          },
          {
            q: '"마음대로 해" 에 해당하는 말은?',
            options: ['Suit yourself.', 'Do your suit.', 'Your own way do.', 'As you want it.'],
            answer: 0,
            why: 'Suit yourself 가 "하고 싶은 대로 해"라는 관용 표현입니다.',
          },
        ],
        real: {
          qEn: 'Someone says they do not need to prepare because they are already good. What do you tell them?',
          qKo: '누군가 이미 잘하니까 준비할 필요 없다고 말합니다. 뭐라고 말하시겠어요?',
        },
      },
      {
        title: '결승선에서',
        scene: '큰 참나무 아래 결승선 — 거북이가 먼저 도착해 있다',
        art: 'travel',
        roles: { a: '거북이(나)', b: '토끼' },
        dialog: [
          { who: 'B', en: 'How did you get here before me? That makes no sense.', ko: '어떻게 나보다 먼저 왔어? 말이 안 되는데.' },
          { who: 'A', en: 'I never stopped. That is all.', ko: '한 번도 멈추지 않았어. 그게 전부야.' },
          { who: 'B', en: 'I was faster than you the whole time.', ko: '난 내내 너보다 빨랐어.' },
          { who: 'A', en: 'You were. But being fast is not the same as finishing.', ko: '그랬지. 하지만 빠른 것과 끝내는 것은 다르잖아.' },
          { who: 'B', en: 'Next time I will not take a nap.', ko: '다음엔 낮잠 안 잘 거야.' },
          { who: 'A', en: 'Next time I will still keep walking.', ko: '다음에도 난 계속 걸을 거야.' },
        ],
        notes: [
          { tag: '패턴', title: 'the same as ~', body: '"~와 같다"는 비교 표현입니다. "Being fast is not the same as finishing."' },
          { tag: '대동사', title: 'You were.', body: '앞 문장의 동사를 그대로 받아 짧게 인정합니다. "You were (faster)."' },
          { tag: '시제', title: 'I was faster the whole time', body: '과거의 상태는 was/were. the whole time 은 "내내"입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "Being fast is not the same ___ finishing."',
            options: ['as', 'than', 'like', 'to'],
            answer: 0,
            why: 'the same as 가 정해진 짝입니다.',
          },
          {
            q: '"한 번도 멈추지 않았어" 에 맞는 말은?',
            options: ['I never stopped.', 'I did not stop never.', 'I have not never stopped.', 'I never stop it.'],
            answer: 0,
            why: 'never 는 부정의 뜻을 담아 do not 없이 씁니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['That makes no sense.', 'That makes not sense.', 'That no makes sense.', 'That makes none sense.'],
            answer: 0,
            why: 'make no sense = 말이 안 되다. 정해진 표현입니다.',
          },
        ],
        real: {
          qEn: 'Explain to a friend why finishing something matters more than being fast.',
          qKo: '빠른 것보다 끝내는 것이 왜 중요한지 친구에게 설명해 보세요.',
        },
      },
    ],
  },
  {
    id: 'ft-fox-grapes',
    mode: 'fairytale',
    catId: 'ft-fox-grapes',
    catLabel: '여우와 포도',
    title: '여우와 포도 — 손이 닿지 않는 것',
    scene: '포도밭 담장 아래 — 여우가 높이 매달린 포도를 올려다본다',
    art: 'street',
    roles: { a: '여우(나)', b: '까마귀' },
    dialog: [
      { who: 'A', en: 'Those grapes look perfect. I have to get them.', ko: '저 포도 정말 좋아 보여. 꼭 먹어야겠어.' },
      { who: 'B', en: 'They are higher than they look. Are you sure you can reach them?', ko: '보이는 것보다 높아. 정말 닿을 수 있겠어?' },
      { who: 'A', en: 'I will jump. I have jumped higher than this before.', ko: '뛰어오를 거야. 이보다 높은 것도 뛰었어.' },
      { who: 'B', en: 'That was three tries ago. Your legs are shaking.', ko: '벌써 세 번 뛰었잖아. 다리가 떨리고 있어.' },
      { who: 'A', en: 'They are probably sour anyway. I did not want them.', ko: '어차피 시겠지. 원래 안 먹으려고 했어.' },
      { who: 'B', en: 'You wanted them a minute ago. It is fine to say you cannot reach them.', ko: '1분 전엔 먹고 싶어 했잖아. 못 닿는다고 말해도 괜찮아.' },
    ],
    notes: [
      { tag: '패턴', title: 'higher than they look', body: '겉보기와 실제를 비교합니다. "The line is longer than it looks."' },
      { tag: '표현', title: 'anyway', body: '이미 끝난 판단을 흘려보낼 때 문장 끝에 둡니다. "They are sour anyway."' },
      { tag: '조동사', title: 'It is fine to ~', body: '인정해도 괜찮다고 다독입니다. "It is fine to say you cannot reach them."' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "They are higher ___ they look."',
        options: ['than', 'then', 'as', 'that'],
        answer: 0,
        why: '비교급 higher 뒤에는 than 이 옵니다.',
      },
      {
        q: '"원래 안 먹으려고 했어" 에 가까운 말은?',
        options: ['I did not want them anyway.', 'I did not want them any way.', 'I wanted them not anyway.', 'I not wanted them.'],
        answer: 0,
        why: 'anyway 는 문장 끝에 붙여 "어차피"를 나타냅니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['Are you sure you can reach them?', 'Are you sure can you reach them?', 'Do you sure reach them?', 'Are you sure to reach?'],
        answer: 0,
        why: '의문문 안의 절은 평서문 어순(you can)을 씁니다.',
      },
    ],
    real: {
      qEn: 'Something you wanted turned out to be out of reach. Tell a friend honestly what happened.',
      qKo: '갖고 싶던 것이 손에 닿지 않았던 일을 친구에게 솔직하게 말해 보세요.',
    },
    variants: [
      {
        title: '세 번째 도전',
        scene: '포도밭 — 여우가 돌을 모아 발판을 만든다',
        art: 'street',
        roles: { a: '여우(나)', b: '다람쥐' },
        dialog: [
          { who: 'B', en: 'What are you doing with all those stones?', ko: '그 돌들로 뭐 하려는 거야?' },
          { who: 'A', en: 'I am making a step. If I stand higher, I can reach the grapes.', ko: '발판을 만드는 중이야. 더 높이 서면 포도에 닿을 수 있어.' },
          { who: 'B', en: 'That might actually work. Let me help you carry some.', ko: '그거 정말 될지도 몰라. 내가 좀 나를게.' },
          { who: 'A', en: 'Thank you. I did not expect help today.', ko: '고마워. 오늘 도움을 받을 줄은 몰랐어.' },
          { who: 'B', en: 'Now climb carefully. The stones are not steady.', ko: '이제 조심히 올라가. 돌이 단단하지 않아.' },
          { who: 'A', en: 'I made it. These grapes are worth every jump.', ko: '해냈어. 이 포도는 뛴 값이 충분해.' },
        ],
        notes: [
          { tag: '패턴', title: 'If + 현재, can ~', body: '조건과 결과를 한 문장에. "If I stand higher, I can reach the grapes."' },
          { tag: '표현', title: 'might actually work', body: '가능성 + 의외성입니다. actually 는 "정말로/의외로"의 뉘앙스입니다.' },
          { tag: '형용사', title: 'steady', body: '흔들리지 않는 상태입니다. "The stones are not steady."' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "If I stand higher, I ___ reach the grapes."',
            options: ['can', 'will can', 'could have', 'am able'],
            answer: 0,
            why: 'if 절이 현재형이면 결과절은 can/will 로 받습니다.',
          },
          {
            q: '"도와줄게" 를 가장 자연스럽게 말한 것은?',
            options: ['Let me help you carry some.', 'Let me to help you carry some.', 'I let help you carry.', 'Let me helping you.'],
            answer: 0,
            why: 'Let me + 동사원형 — "내가 ~할게"의 제안 표현입니다.',
          },
          {
            q: '"뛴 값이 충분해" 에 가까운 말은?',
            options: ['worth every jump', 'worth of every jump', 'worthy every jump', 'worth to jump'],
            answer: 0,
            why: 'worth + 명사 — "~할 가치가 있다"입니다.',
          },
        ],
        real: {
          qEn: 'You found a way to reach something that was too high. Describe how you did it.',
          qKo: '너무 높아서 닿지 않던 것을 어떻게든 얻어 낸 방법을 설명해 보세요.',
        },
      },
      {
        title: '여우가 인정한 날',
        scene: '해 질 녘 포도밭 — 여우가 까마귀와 다시 만난다',
        art: 'street',
        roles: { a: '여우(나)', b: '까마귀' },
        dialog: [
          { who: 'B', en: 'You are back. Are the grapes sour today too?', ko: '또 왔네. 오늘도 포도가 시다고?' },
          { who: 'A', en: 'No. I will be honest with you — I could not reach them.', ko: '아니. 솔직히 말할게, 난 저기에 닿지 못했어.' },
          { who: 'B', en: 'That is a different answer from yesterday.', ko: '어제랑은 다른 대답이네.' },
          { who: 'A', en: 'Yesterday I was embarrassed. Saying they were sour was easier.', ko: '어제는 창피했어. 시다고 말하는 게 더 쉬웠거든.' },
          { who: 'B', en: 'So what will you do now?', ko: '그럼 이제 어떻게 할 거야?' },
          { who: 'A', en: 'Come back with a ladder. And stop pretending.', ko: '사다리를 가져올 거야. 그리고 속이는 건 그만두고.' },
        ],
        notes: [
          { tag: '표현', title: 'be honest with you', body: '솔직하게 말할 때 씁니다. "I will be honest with you — I could not reach them."' },
          { tag: '비교', title: 'easier', body: 'easy → easier. "-y"로 끝나는 형용사는 y를 i로 바꿉니다.' },
          { tag: '패턴', title: 'stop + 동사-ing', body: '"~하는 것을 그만두다". stop pretending = 속이는 것을 그만두다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I will be honest ___ you."',
            options: ['with', 'to', 'for', 'at'],
            answer: 0,
            why: 'be honest with somebody 가 정해진 짝입니다.',
          },
          {
            q: 'easy 의 비교급은?',
            options: ['easier', 'more easy', 'easiest', 'easy more'],
            answer: 0,
            why: '-y 로 끝나면 y 를 i 로 바꾸고 -er 를 붙입니다.',
          },
          {
            q: '"속이는 건 그만둘 거야" 에 맞는 말은?',
            options: ['I will stop pretending.', 'I will stop pretend.', 'I will stop to pretending.', 'I will stop the pretend.'],
            answer: 0,
            why: 'stop 뒤에는 동사-ing — stop pretending.',
          },
        ],
        real: {
          qEn: 'Admit to a friend something you could not do, and say what you will try next.',
          qKo: '못 했던 일을 친구에게 인정하고, 다음에 무엇을 해 볼지 말해 보세요.',
        },
      },
    ],
  },
  {
    id: 'ft-ugly-duckling',
    mode: 'fairytale',
    catId: 'ft-ugly-duckling',
    catLabel: '미운 오리 새끼',
    title: '미운 오리 새끼 — 다른 모습으로 태어난 오리',
    scene: '연못가 — 다른 오리들과 색이 다른 새끼가 혼자 서 있다',
    art: 'memory',
    roles: { a: '회색 오리(나)', b: '어미 오리' },
    dialog: [
      { who: 'B', en: 'Why are you standing apart from the others?', ko: '왜 다른 애들과 떨어져 서 있니?' },
      { who: 'A', en: 'They say I look strange. They will not swim with me.', ko: '애들이 내가 이상하게 생겼대요. 같이 헤엄치지 않으려고 해요.' },
      { who: 'B', en: 'You are bigger and greyer, but you swim better than any of them.', ko: '넌 더 크고 회색이지만, 누구보다 헤엄을 잘 치잖니.' },
      { who: 'A', en: 'That does not help when nobody wants to be near me.', ko: '아무도 곁에 있고 싶어 하지 않으면 그런 건 소용없어요.' },
      { who: 'B', en: 'Winter will be long. Stay close to me until it passes.', ko: '겨울이 길 거야. 지나갈 때까지 내 곁에 있으렴.' },
      { who: 'A', en: 'All right. I will wait and see what I become.', ko: '알겠어요. 기다리면서 내가 어떻게 될지 지켜볼게요.' },
    ],
    notes: [
      { tag: '비교', title: 'better than any of them', body: '최상급 대신 비교급 + any of 로 "누구보다 낫다"를 말합니다.' },
      { tag: '패턴', title: 'until it passes', body: 'until 은 "~할 때까지". 뒤에는 현재형으로 미래를 나타냅니다.' },
      { tag: '표현', title: 'wait and see', body: '"두고 보자" — 결과를 기다리겠다는 짧은 표현입니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "You swim better ___ any of them."',
        options: ['than', 'then', 'as', 'from'],
        answer: 0,
        why: '비교급 뒤에는 than 이 옵니다.',
      },
      {
        q: 'until 절에 알맞은 형태: "Stay close to me until winter ___."',
        options: ['passes', 'will pass', 'passed', 'is passing'],
        answer: 0,
        why: 'until 절에서는 미래 일도 현재형으로 씁니다.',
      },
      {
        q: '"왜 떨어져 서 있니?" 에 맞는 말은?',
        options: ['Why are you standing apart from the others?', 'Why you stand apart?', 'Why are you stand apart?', 'Why do you standing apart?'],
        answer: 0,
        why: '현재 진행 의문문은 are you + -ing 입니다.',
      },
    ],
    real: {
      qEn: 'Tell a friend about a time you felt different from everyone around you.',
      qKo: '주변 사람들과 다르다고 느꼈던 때를 친구에게 말해 보세요.',
    },
    variants: [
      {
        title: '혼자 보낸 겨울',
        scene: '얼어붙은 연못 — 갈대 사이에 몸을 웅크린 새끼',
        art: 'memory',
        roles: { a: '회색 오리(나)', b: '지나가던 기러기' },
        dialog: [
          { who: 'B', en: 'You are still here? The pond is almost frozen.', ko: '아직 여기 있었어? 연못이 거의 얼었는데.' },
          { who: 'A', en: 'I have nowhere else to go. The others left without me.', ko: '다른 데 갈 곳이 없어요. 애들은 나를 두고 떠났어요.' },
          { who: 'B', en: 'Come with us. We fly south tomorrow morning.', ko: '우리랑 같이 가자. 내일 아침에 남쪽으로 날아가.' },
          { who: 'A', en: 'I do not know if I can fly that far.', ko: '그렇게 멀리 날 수 있을지 모르겠어요.' },
          { who: 'B', en: 'Then fly as far as you can. We will wait at the river.', ko: '그럼 갈 수 있는 데까지 날아. 우리가 강에서 기다릴게.' },
          { who: 'A', en: 'Thank you. Nobody has waited for me before.', ko: '고마워요. 누가 나를 기다려 준 적은 없었어요.' },
        ],
        notes: [
          { tag: '대명사', title: 'nowhere else', body: '"다른 어디도 아닌" — nowhere else to go = 갈 곳이 달리 없다.' },
          { tag: '패턴', title: 'as far as you can', body: '능력의 한계까지. "Fly as far as you can."' },
          { tag: '현재완료', title: 'Nobody has waited for me', body: '지금까지의 경험을 현재완료로 말합니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I have ___ else to go."',
            options: ['nowhere', 'nothing', 'no', 'not'],
            answer: 0,
            why: '장소라면 nowhere else — "달리 갈 곳이 없다"입니다.',
          },
          {
            q: '"갈 수 있는 데까지" 에 맞는 말은?',
            options: ['as far as you can', 'as far as you are', 'so far you can', 'far as can you'],
            answer: 0,
            why: 'as ~ as you can 은 능력의 한계를 나타냅니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Nobody has waited for me before.', 'Nobody waited for me before now ever.', 'Nobody has wait for me.', 'Nobody did waited for me.'],
            answer: 0,
            why: '지금까지의 경험은 현재완료 has waited 로 말합니다.',
          },
        ],
        real: {
          qEn: 'Invite someone who is alone to join you, and tell them what you will do to help.',
          qKo: '혼자인 사람에게 함께 하자고 말하고, 어떻게 도울지 말해 보세요.',
        },
      },
      {
        title: '봄이 온 연못',
        scene: '봄 연못 — 물에 비친 하얀 날개를 처음 본 순간',
        art: 'memory',
        roles: { a: '회색 오리(나)', b: '어미 오리' },
        dialog: [
          { who: 'B', en: 'Look at your reflection. Do you see what I see?', ko: '물에 비친 네 모습을 봐. 내가 보는 게 보이니?' },
          { who: 'A', en: 'I am white. I was never white before.', ko: '나 하얗네요. 전에는 한 번도 하얗지 않았는데.' },
          { who: 'B', en: 'You were never a duckling. You were a swan all along.', ko: '넌 오리 새끼가 아니었어. 처음부터 백조였던 거야.' },
          { who: 'A', en: 'So the winter was not a punishment.', ko: '그럼 겨울은 벌이 아니었네요.' },
          { who: 'B', en: 'It was just winter. And you came through it.', ko: '그냥 겨울이야. 그리고 넌 그걸 견뎌 냈어.' },
          { who: 'A', en: 'I would like to swim with the others now.', ko: '이제 다른 애들과 같이 헤엄치고 싶어요.' },
        ],
        notes: [
          { tag: '표현', title: 'all along', body: '"처음부터 죽" — 알고 보니 그랬다는 뉘앙스입니다.' },
          { tag: '패턴', title: 'come through it', body: '어려움을 견뎌 내다. "You came through it."' },
          { tag: '조동사', title: 'I would like to ~', body: '정중하게 바람을 말합니다. want to 보다 부드럽습니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "You were a swan ___ along."',
            options: ['all', 'whole', 'every', 'long'],
            answer: 0,
            why: 'all along = 처음부터 줄곧. 정해진 표현입니다.',
          },
          {
            q: '"그걸 견뎌 냈어" 에 맞는 말은?',
            options: ['You came through it.', 'You came it through.', 'You through came it.', 'You came over it.'],
            answer: 0,
            why: 'come through something = 어려움을 견뎌 내다.',
          },
          {
            q: '가장 정중한 표현은?',
            options: ['I would like to swim with the others.', 'I want swimming with others.', 'I would like swimming others.', 'I like to swim with others now please.'],
            answer: 0,
            why: 'would like to + 동사원형이 정중한 바람 표현입니다.',
          },
        ],
        real: {
          qEn: 'Describe a hard time that turned out to be the start of something good.',
          qKo: '힘들었던 시기가 알고 보니 좋은 일의 시작이었던 경험을 말해 보세요.',
        },
      },
    ],
  },
];

/** 동화 6편 — 앞 3편(기본 파일) + 뒤 3편(part2) */
export const FAIRYTALE_LESSONS: TutorialLesson[] = [...FAIRYTALE_BASE, ...FAIRYTALE_LESSONS_PART2];
