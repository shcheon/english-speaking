/**
 * 📖 튜토리얼 학습 — 동화 모드 2편 묶음 (v3.5.0)
 * 벌거벗은 임금님 · 개미와 베짱이 · 사자와 생쥐. tutorial-fairytale.ts 가 이어 붙인다.
 */

import type { TutorialLesson } from '../src/data/tutorial';

export const FAIRYTALE_LESSONS_PART2: TutorialLesson[] = [
  {
    id: 'ft-emperors-clothes',
    mode: 'fairytale',
    catId: 'ft-emperors-clothes',
    catLabel: '벌거벗은 임금님',
    title: '벌거벗은 임금님 — 아무도 말하지 않은 것',
    scene: '대궐 마당 — 임금님이 새 옷을 입고 사람들 앞에 선다',
    art: 'stage',
    roles: { a: '재봉사(나)', b: '임금님' },
    dialog: [
      { who: 'B', en: 'Is the cloth ready? Everyone will see it today.', ko: '천은 준비됐나? 오늘 모두가 볼 것이다.' },
      { who: 'A', en: 'It is ready, Your Majesty. Only clever people can see it.', ko: '준비됐습니다, 폐하. 지혜로운 사람만 볼 수 있는 천입니다.' },
      { who: 'B', en: 'Then I will wear it at the parade. Nobody wants to look foolish.', ko: '그럼 행렬에서 입겠다. 누구도 바보처럼 보이고 싶지 않으니까.' },
      { who: 'A', en: 'Of course. Shall I help you put it on?', ko: '물론입니다. 입으시는 걸 도와드릴까요?' },
      { who: 'B', en: 'It feels lighter than I expected. Is that normal?', ko: '생각보다 가볍구나. 이게 정상이냐?' },
      { who: 'A', en: 'That is the finest part of it, Your Majesty.', ko: '바로 그게 이 천의 가장 좋은 점입니다, 폐하.' },
    ],
    notes: [
      { tag: '표현', title: 'Your Majesty', body: '왕·여왕을 부르는 정해진 호칭입니다. 뒤에 이름을 붙이지 않습니다.' },
      { tag: '패턴', title: 'nobody wants to ~', body: '모두가 바라는 바를 부정으로 강조합니다. "Nobody wants to look foolish."' },
      { tag: '비교', title: 'lighter than I expected', body: '비교급 + than + 기대. "The bag is heavier than I expected."' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Nobody wants ___ foolish."',
        options: ['to look', 'look', 'looking', 'looked'],
        answer: 0,
        why: 'want 뒤에 동사가 오면 to 부정사를 씁니다.',
      },
      {
        q: '왕에게 쓰는 호칭은?',
        options: ['Your Majesty', 'Your King', 'Mister King', 'Your High'],
        answer: 0,
        why: '왕·여왕은 Your Majesty 로 부릅니다.',
      },
      {
        q: '"생각보다 가볍다" 에 맞는 말은?',
        options: ['It feels lighter than I expected.', 'It feels light than expected.', 'It feels more light that I expected.', 'It is lighter as I expected.'],
        answer: 0,
        why: '비교급 lighter + than 이 맞습니다.',
      },
    ],
    real: {
      qEn: 'Someone asks you to agree with a plan you think is wrong. What do you say?',
      qKo: '옳지 않다고 생각하는 계획에 동의해 달라고 합니다. 뭐라고 말하시겠어요?',
    },
    variants: [
      {
        title: '행렬이 시작되다',
        scene: '대궐 앞 거리 — 임금님이 행렬의 맨 앞에 선다',
        art: 'stage',
        roles: { a: '구경꾼(나)', b: '이웃' },
        dialog: [
          { who: 'B', en: 'Look at the new clothes. They are beautiful, are they not?', ko: '새 옷 좀 봐. 아름답지, 그렇지?' },
          { who: 'A', en: 'I cannot see any clothes at all.', ko: '난 옷이 전혀 안 보여.' },
          { who: 'B', en: 'Keep your voice down. Everyone says it is the finest cloth.', ko: '목소리 낮춰. 모두가 최고급 천이라고 말하잖아.' },
          { who: 'A', en: 'Everyone can say it. That does not make it true.', ko: '모두가 말할 수는 있지. 그렇다고 사실이 되진 않아.' },
          { who: 'B', en: 'Then why is nobody else saying anything?', ko: '그럼 왜 아무도 말을 안 하는 거지?' },
          { who: 'A', en: 'Because they are all afraid of looking foolish.', ko: '모두 바보처럼 보이는 게 두려우니까.' },
        ],
        notes: [
          { tag: '표현', title: 'Keep your voice down.', body: '"목소리 낮춰" — 조용히 하라는 부드러운 요청입니다.' },
          { tag: '패턴', title: 'That does not make it true.', body: '주장과 사실을 구분하는 표현입니다. make + 목적어 + 형용사.' },
          { tag: '부가의문문', title: 'They are beautiful, are they not?', body: '앞이 긍정이면 뒤는 부정형으로 붙입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "Why is nobody else ___ anything?"',
            options: ['saying', 'say', 'says', 'to say'],
            answer: 0,
            why: 'is nobody else 뒤에는 진행형 -ing 가 옵니다.',
          },
          {
            q: '"목소리 낮춰" 에 맞는 말은?',
            options: ['Keep your voice down.', 'Keep down your voice.', 'Low your voice.', 'Put your voice down.'],
            answer: 0,
            why: 'keep your voice down 이 정해진 표현입니다.',
          },
          {
            q: '부가의문문으로 알맞은 것은?',
            options: ['They are beautiful, are they not?', 'They are beautiful, are not they?', 'They are beautiful, is it not?', 'They are beautiful, do they not?'],
        answer: 0,
        why: 'be 동사 문장은 같은 be 동사로 받습니다.',
      },
    ],
    real: {
      qEn: 'Everyone in a group agrees with something you think is false. Say what you think.',
      qKo: '모두가 사실이 아니라고 생각하는 것에 동의하고 있습니다. 당신의 생각을 말해 보세요.',
    },
  },
      {
        title: '아이의 한마디',
        scene: '행렬이 지나간 뒤 광장 — 한 아이가 손을 든다',
        art: 'stage',
        roles: { a: '아이(나)', b: '어머니' },
        dialog: [
          { who: 'A', en: 'Mother, why is the king wearing no clothes?', ko: '엄마, 임금님은 왜 옷을 안 입고 있어요?' },
          { who: 'B', en: 'Hush. He is wearing the finest cloth in the kingdom.', ko: '쉿. 나라에서 가장 좋은 천을 입고 계신단다.' },
          { who: 'A', en: 'But I can see his arms and his legs.', ko: '그런데 팔도 다리도 다 보여요.' },
          { who: 'B', en: 'You are too young to understand. Just be quiet.', ko: '넌 아직 이해하기 어려워. 그냥 조용히 해.' },
          { who: 'A', en: 'I am not trying to be rude. I am only saying what I see.', ko: '무례하게 굴려는 게 아니에요. 그냥 보이는 대로 말하는 거예요.' },
          { who: 'B', en: 'Then say it quietly. Someone has to say it first.', ko: '그럼 조용히 말하렴. 누군가는 먼저 말해야 하니까.' },
        ],
        notes: [
          { tag: '패턴', title: 'too ~ to …', body: '"너무 ~해서 …할 수 없다". "You are too young to understand."' },
          { tag: '진행형', title: 'why is the king wearing', body: '지금 눈앞의 상황을 묻는 현재진행 의문문입니다.' },
          { tag: '표현', title: 'say what I see', body: '본 것을 그대로 말한다는 뜻입니다. what 절이 목적어 역할을 합니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "You are too young ___ understand."',
            options: ['to', 'for', 'that', 'so'],
            answer: 0,
            why: 'too + 형용사 + to 부정사 — "너무 ~해서 …못하다"입니다.',
          },
          {
            q: '"보이는 대로 말하는 거예요" 에 맞는 말은?',
            options: ['I am only saying what I see.', 'I am only saying what I look.', 'I only say that I see it.', 'I am saying only what I look at.'],
            answer: 0,
            why: 'see 는 "보다"의 뜻으로, what I see = 내가 보는 것.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Someone has to say it first.', 'Someone has say it first.', 'Someone have to saying it.', 'Someone has to saying it.'],
            answer: 0,
            why: 'has to + 동사원형이 맞습니다.',
          },
        ],
        real: {
          qEn: 'You see a problem that everyone else ignores. Tell an adult about it politely.',
          qKo: '모두가 지나치는 문제를 보았습니다. 어른에게 정중하게 말해 보세요.',
        },
      },
    ],
  },
  {
    id: 'ft-ant-grasshopper',
    mode: 'fairytale',
    catId: 'ft-ant-grasshopper',
    catLabel: '개미와 베짱이',
    title: '개미와 베짱이 — 여름날의 선택',
    scene: '여름 들판 — 개미가 곡식을 나르고 베짱이가 노래한다',
    art: 'hobby',
    roles: { a: '개미(나)', b: '베짱이' },
    dialog: [
      { who: 'B', en: 'Why are you working on a day like this? Come and sing with me.', ko: '이런 날에 왜 일해? 나와서 같이 노래하자.' },
      { who: 'A', en: 'I am storing food for the winter. It will be here before we know it.', ko: '겨울에 먹을 걸 쌓아 두는 중이야. 어느새 닥칠 거야.' },
      { who: 'B', en: 'Winter is months away. You worry too much.', ko: '겨울은 몇 달이나 남았어. 너무 걱정이 많아.' },
      { who: 'A', en: 'Maybe. But I would rather work now than be hungry later.', ko: '그럴지도. 그래도 나중에 굶느니 지금 일하는 게 나아.' },
      { who: 'B', en: 'I will enjoy the sun and take my chances.', ko: '난 햇볕을 즐기고 어떻게든 될 거라고 믿을래.' },
      { who: 'A', en: 'Then enjoy it. Just remember where I live when the cold comes.', ko: '그럼 즐겨. 추위가 오면 내가 어디 사는지 기억해.' },
    ],
    notes: [
      { tag: '패턴', title: 'would rather A than B', body: '"B보다 A하겠다". "I would rather work now than be hungry later."' },
      { tag: '표현', title: 'before we know it', body: '"어느새, 금세" — 시간이 빨리 온다는 느낌입니다.' },
      { tag: '표현', title: 'take my chances', body: '결과를 모른 채 해 보다. "I will take my chances."' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I would rather work now ___ be hungry later."',
        options: ['than', 'then', 'that', 'to'],
        answer: 0,
        why: 'would rather A than B — A와 B를 than 으로 잇습니다.',
      },
      {
        q: '"어느새 겨울이 온다" 에 맞는 말은?',
        options: ['Winter will be here before we know it.', 'Winter will be here before we know.', 'Winter comes before we know it will.', 'Winter is here before knowing.'],
        answer: 0,
        why: 'before we know it 이 "어느새"라는 관용 표현입니다.',
      },
      {
        q: '"어떻게든 될 거라고 믿을래" 에 가까운 말은?',
        options: ['I will take my chances.', 'I will take my chance it.', 'I will chance my take.', 'I will take chances of me.'],
        answer: 0,
        why: 'take one’s chances = 해 보고 어떻게 되든 받아들이다.',
      },
    ],
    real: {
      qEn: 'Explain to a friend why you are preparing early for something far away.',
      qKo: '아직 먼 일을 왜 미리 준비하는지 친구에게 설명해 보세요.',
    },
    variants: [
      {
        title: '첫눈이 내린 날',
        scene: '겨울 들판 — 베짱이가 개미 집 앞에 선다',
        art: 'hobby',
        roles: { a: '개미(나)', b: '베짱이' },
        dialog: [
          { who: 'B', en: 'It is colder than I thought. Do you have anything to spare?', ko: '생각보다 훨씬 춥네. 나눠 줄 게 좀 있어?' },
          { who: 'A', en: 'Come in first. You are shaking.', ko: '먼저 들어와. 떨고 있잖아.' },
          { who: 'B', en: 'I should have listened to you in summer.', ko: '여름에 네 말을 들었어야 했어.' },
          { who: 'A', en: 'You did not listen, but you can still eat with me tonight.', ko: '말을 안 들었지만 오늘 밤은 나와 같이 먹어도 돼.' },
          { who: 'B', en: 'Why are you helping me? I laughed at you.', ko: '왜 도와주는 거야? 난 널 비웃었는데.' },
          { who: 'A', en: 'Because being right is not worth watching you freeze.', ko: '내가 맞다는 걸 증명하자고 네가 얼어붙는 걸 볼 수는 없으니까.' },
        ],
        notes: [
          { tag: '조동사', title: 'should have + 과거분사', body: '"~했어야 했는데" — 과거의 후회를 말합니다.' },
          { tag: '패턴', title: 'anything to spare', body: '"나눠 줄 만한 것" — spare 는 여유분을 주다입니다.' },
          { tag: '동명사', title: 'being right is not worth ~', body: 'being 은 문장의 주어로 쓰인 동명사입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I should have ___ to you in summer."',
            options: ['listened', 'listen', 'listening', 'listens'],
            answer: 0,
            why: 'should have 뒤에는 과거분사가 옵니다.',
          },
          {
            q: '"나눠 줄 게 있어?" 에 맞는 말은?',
            options: ['Do you have anything to spare?', 'Do you have anything spare?', 'Have you anything for spare?', 'Do you spare anything have?'],
            answer: 0,
            why: 'to spare 는 "나눠 줄 여유가 있는"이라는 뜻입니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['It is colder than I thought.', 'It is cold than I thought.', 'It is more cold that I thought.', 'It is colder as I thought.'],
            answer: 0,
            why: '비교급 colder + than 입니다.',
          },
        ],
        real: {
          qEn: 'A friend who ignored your advice needs help now. What do you say to them?',
          qKo: '내 조언을 무시했던 친구가 지금 도움을 필요로 합니다. 뭐라고 말하시겠어요?',
        },
      },
      {
        title: '다음 여름의 약속',
        scene: '봄 들판 — 두 친구가 함께 씨앗을 심는다',
        art: 'hobby',
        roles: { a: '개미(나)', b: '베짱이' },
        dialog: [
          { who: 'B', en: 'Teach me how you plan your winter. I want to do it properly this year.', ko: '겨울 준비를 어떻게 하는지 알려 줘. 올해는 제대로 해 보고 싶어.' },
          { who: 'A', en: 'Start in spring. Store a little every week, not everything at once.', ko: '봄에 시작해. 한 번에 다 하지 말고 매주 조금씩 쌓아 둬.' },
          { who: 'B', en: 'That sounds slow. Will it really be enough?', ko: '느려 보이는데. 그걸로 정말 충분할까?' },
          { who: 'A', en: 'It adds up faster than you think. And you can still sing on the way.', ko: '생각보다 빨리 모여. 그리고 가는 길에 노래는 계속 불러도 돼.' },
          { who: 'B', en: 'Then I will sing while I carry the seeds.', ko: '그럼 씨앗을 나르면서 노래할게.' },
          { who: 'A', en: 'That is the best plan I have heard all year.', ko: '올해 들은 계획 중에 제일 좋네.' },
        ],
        notes: [
          { tag: '패턴', title: 'teach me how ~', body: '방법을 배우고 싶을 때 씁니다. "Teach me how you plan your winter."' },
          { tag: '구동사', title: 'add up', body: '"쌓이다, 합쳐지다". 작은 것들이 모여 커진다는 뜻입니다.' },
          { tag: '접속', title: 'while + 주어 + 동사', body: '"~하는 동안". "I will sing while I carry the seeds."' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "Teach me ___ you plan your winter."',
            options: ['how', 'what', 'that', 'which'],
            answer: 0,
            why: '방법을 묻는 절은 how 로 시작합니다.',
          },
          {
            q: '"생각보다 빨리 모여" 에 맞는 말은?',
            options: ['It adds up faster than you think.', 'It adds faster than you think.', 'It is added up fast that you think.', 'It adds up fast as you think.'],
            answer: 0,
            why: 'add up + 비교급 faster than — "생각보다 빨리 쌓인다".',
          },
          {
            q: '"~하는 동안" 에 맞는 접속사는?',
            options: ['while', 'during', 'until', 'unless'],
            answer: 0,
            why: 'while 뒤에는 주어+동사가 옵니다. during 뒤에는 명사만 옵니다.',
          },
        ],
        real: {
          qEn: 'Teach a friend how you prepare for a busy season at work or school.',
          qKo: '바쁜 시기를 어떻게 준비하는지 친구에게 알려 주세요.',
        },
      },
    ],
  },
  {
    id: 'ft-lion-mouse',
    mode: 'fairytale',
    catId: 'ft-lion-mouse',
    catLabel: '사자와 생쥐',
    title: '사자와 생쥐 — 작은 친구의 큰 도움',
    scene: '숲속 — 생쥐가 자고 있는 사자 위로 올라간다',
    art: 'talk',
    roles: { a: '생쥐(나)', b: '사자' },
    dialog: [
      { who: 'B', en: 'Who woke me up? You are standing on my paw.', ko: '누가 날 깨웠지? 내 발 위에 서 있잖아.' },
      { who: 'A', en: 'I am sorry. I did not mean to. I was only looking for seeds.', ko: '죄송해요. 일부러 그런 게 아니에요. 그냥 씨앗을 찾고 있었어요.' },
      { who: 'B', en: 'You are lucky I am not hungry. Why should I let you go?', ko: '내가 배고프지 않은 게 다행이야. 왜 널 보내 줘야 하지?' },
      { who: 'A', en: 'Because one day I might help you. Small as I am.', ko: '언젠가 제가 도와드릴 수 있을지도 모르니까요. 비록 작지만.' },
      { who: 'B', en: 'You? Help me? That is the funniest thing I have heard.', ko: '너? 나를 도와? 오늘 들은 말 중에 제일 웃기네.' },
      { who: 'A', en: 'Laugh if you like. Just remember my promise.', ko: '웃으셔도 좋아요. 제 약속만 기억해 주세요.' },
    ],
    notes: [
      { tag: '표현', title: 'I did not mean to.', body: '일부러 그런 게 아니라고 사과할 때 씁니다. 뒤에 동사를 붙이면 "~하려던 건 아니었다".' },
      { tag: '패턴', title: 'Small as I am', body: '양보의 as — "비록 내가 작지만". 형용사 + as + 주어 + 동사 순서입니다.' },
      { tag: '가정', title: 'I might help you', body: 'might 는 지금보다 약한 가능성입니다. may 보다 한 걸음 물러선 표현입니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I did not ___ to. I was only looking for seeds."',
        options: ['mean', 'meant', 'meaning', 'means'],
        answer: 0,
        why: 'did not 뒤에는 동사원형이 옵니다 — did not mean to.',
      },
      {
        q: '"비록 내가 작지만" 에 맞는 말은?',
        options: ['Small as I am', 'As small I am', 'Small though I be am', 'Though small am I'],
        answer: 0,
        why: '양보의 as 는 형용사 + as + 주어 + 동사 순서입니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['Why should I let you go?', 'Why I should let you go?', 'Why should I letting you go?', 'Why do I should let you go?'],
        answer: 0,
        why: 'should 가 있는 의문문은 Why + should + 주어 + 동사원형입니다.',
      },
    ],
    real: {
      qEn: 'Promise someone that you will help them later, even though you have little to offer now.',
      qKo: '지금은 별로 도울 게 없어도 나중에 돕겠다고 누군가에게 약속해 보세요.',
    },
    variants: [
      {
        title: '덫에 걸린 사자',
        scene: '숲 깊은 곳 — 사자가 사냥꾼의 그물에 묶여 있다',
        art: 'talk',
        roles: { a: '생쥐(나)', b: '사자' },
        dialog: [
          { who: 'A', en: 'Hold still. I will chew through this rope.', ko: '움직이지 마세요. 제가 이 밧줄을 씹어 끊을게요.' },
          { who: 'B', en: 'You will need more than one night for that.', ko: '그걸 하려면 밤 하나로는 부족할 텐데.' },
          { who: 'A', en: 'Then I will come back every night until it is done.', ko: '그럼 다 될 때까지 매일 밤 올게요.' },
          { who: 'B', en: 'I laughed at you once. Why are you doing this?', ko: '난 한 번 널 비웃었는데. 왜 이러는 거지?' },
          { who: 'A', en: 'You let me go when you did not have to.', ko: '필요 없는데도 저를 보내 주셨잖아요.' },
          { who: 'B', en: 'Then pull harder. The rope is nearly through.', ko: '그럼 더 세게 당겨라. 밧줄이 거의 끊어졌다.' },
        ],
        notes: [
          { tag: '표현', title: 'Hold still.', body: '"움직이지 마" — 동물·아이에게 자주 쓰는 짧은 명령입니다.' },
          { tag: '패턴', title: 'until it is done', body: 'until + 현재형으로 미래의 완료 시점을 말합니다.' },
          { tag: '조동사', title: 'did not have to', body: '"그럴 필요가 없었는데" — 상대의 호의를 강조합니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I will come back until it ___ done."',
            options: ['is', 'will be', 'was', 'has been'],
            answer: 0,
            why: 'until 절은 미래 일도 현재형으로 씁니다.',
          },
          {
            q: '"움직이지 마" 에 맞는 말은?',
            options: ['Hold still.', 'Hold steady on.', 'Stay stilling.', 'Keep still you.'],
            answer: 0,
            why: 'Hold still 이 "가만히 있어"라는 관용 표현입니다.',
          },
          {
            q: '"밧줄이 거의 끊어졌다" 에 가까운 말은?',
            options: ['The rope is nearly through.', 'The rope is near through.', 'The rope almost is cutted.', 'The rope is nearly passed.'],
            answer: 0,
            why: 'be through 는 "끊어지다, 끝나다"라는 뜻으로 쓰입니다.',
          },
        ],
        real: {
          qEn: 'A friend helped you once. Tell them how you will pay them back.',
          qKo: '한 번 도움을 받은 친구에게 어떻게 갚을지 말해 보세요.',
        },
      },
      {
        title: '숲의 규칙',
        scene: '숲속 광장 — 동물들이 사자와 생쥐의 이야기를 듣는다',
        art: 'talk',
        roles: { a: '생쥐(나)', b: '곰' },
        dialog: [
          { who: 'B', en: 'They say you saved the lion. Is that true?', ko: '네가 사자를 구했다던데, 사실이야?' },
          { who: 'A', en: 'I chewed the rope. It took four nights.', ko: '밧줄을 씹어 끊었어요. 나흘이 걸렸죠.' },
          { who: 'B', en: 'Four nights for a lion. Why bother?', ko: '사자 하나에 나흘이나. 왜 그랬어?' },
          { who: 'A', en: 'Because he let me go when everyone said he should not.', ko: '모두가 안 된다고 할 때 저를 보내 줬으니까요.' },
          { who: 'B', en: 'So size does not decide who can help.', ko: '그럼 크기가 누가 도울 수 있는지를 정하는 건 아니군.' },
          { who: 'A', en: 'No. Being willing decides it.', ko: '아니요. 돕고자 하는 마음이 정하죠.' },
        ],
        notes: [
          { tag: '패턴', title: 'It took four nights.', body: '걸린 시간은 It took + 시간. "It took four nights."' },
          { tag: '표현', title: 'Why bother?', body: '"왜 굳이?" — 수고를 의아해할 때 쓰는 짧은 표현입니다.' },
          { tag: '의문사절', title: 'who can help', body: '의문사 who 가 이끄는 절이 decide 의 목적어입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "It ___ four nights."',
            options: ['took', 'taked', 'was took', 'taken'],
            answer: 0,
            why: '시간이 걸렸다는 It took + 기간입니다.',
          },
          {
            q: '"왜 굳이 그랬어?" 에 가까운 말은?',
            options: ['Why bother?', 'Why boring?', 'Why you bother it?', 'For what bother?'],
            answer: 0,
            why: 'Why bother? 는 "왜 굳이"라는 관용 표현입니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Size does not decide who can help.', 'Size does not decide who can helps.', 'Size not decide who help.', 'Size does not decides who can help.'],
            answer: 0,
            why: 'does not 뒤에는 동사원형 decide, who can help 는 의문사절입니다.',
          },
        ],
        real: {
          qEn: 'Tell a group what you learned from a small act of kindness.',
          qKo: '작은 친절에서 배운 것을 여러 사람에게 말해 보세요.',
        },
      },
    ],
  },
];
