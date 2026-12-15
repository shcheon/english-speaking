/**
 * 🎬 튜토리얼 학습 — 영화 모드 (v3.5.0)
 *
 * 실제 영화 대사를 옮기지 않고, **장르별 오리지널 장면**을 새로 썼다.
 * 장르 하나가 카테고리 하나이고, 장면마다 대화 3세트(기본 + 다른 대화 2)가 붙는다.
 * 영화 5장르 × 3세트 = 15세트.
 */

import type { TutorialLesson } from '../src/data/tutorial';

export const MOVIE_LESSONS: TutorialLesson[] = [
  {
    id: 'mv-airport',
    mode: 'movie',
    catId: 'mv-airport',
    catLabel: '공항 재회',
    title: '공항 재회 — 5년 만의 입국장',
    scene: '로맨스 · 국제선 입국장 — 비행기에서 내린 사람들 사이로 낯익은 얼굴',
    art: 'airport',
    roles: { a: '서연(나)', b: '도현' },
    dialog: [
      { who: 'A', en: 'Do-hyun? I thought you moved to Berlin years ago.', ko: '도현 씨? 몇 년 전에 베를린으로 갔다고 들었는데요.' },
      { who: 'B', en: 'I did. I am back for three weeks — my sister is getting married.', ko: '갔었지. 세 주 동안 돌아왔어. 여동생이 결혼하거든.' },
      { who: 'A', en: 'That is a long trip for a wedding.', ko: '결혼식 하나에 참 먼 길을 왔네요.' },
      { who: 'B', en: 'Some things are worth the flight. You look exactly the same.', ko: '어떤 건 비행할 가치가 있어. 하나도 안 변했네.' },
      { who: 'A', en: 'I am not sure that is a compliment after five years.', ko: '5년 만에 그 말이 칭찬인지는 모르겠어요.' },
      { who: 'B', en: 'Let me buy you a coffee and explain.', ko: '커피 한 잔 사 줄 테니 설명할게.' },
    ],
    notes: [
      { tag: '패턴', title: 'I thought you moved', body: '과거의 오해를 꺼낼 때 thought + 과거형. "I thought you were in Berlin."' },
      { tag: '표현', title: 'worth the flight', body: 'worth + 명사 — "~할 가치가 있다". "Some things are worth the flight."' },
      { tag: '시제', title: 'I did.', body: '앞선 동사를 그대로 받는 대동사입니다. "I moved." 대신 "I did."' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Some things are worth the ___."',
        options: ['flight', 'fly', 'flying', 'to fly'],
        answer: 0,
        why: 'worth 뒤에는 명사가 옵니다 — worth the flight.',
      },
      {
        q: '"5년 만에" 에 맞는 말은?',
        options: ['after five years', 'after five year', 'in five years later', 'since five years'],
        answer: 0,
        why: 'after + 기간 — "~ 만에"는 after five years 입니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['I am back for three weeks.', 'I am back since three weeks.', 'I am back during three weeks.', 'I back for three weeks.'],
        answer: 0,
        why: '앞으로의 체류 기간은 for three weeks 입니다.',
      },
    ],
    real: {
      qEn: 'You run into someone you have not seen for years at an airport. Start the conversation.',
      qKo: '공항에서 몇 년 만에 만난 사람에게 먼저 말을 걸어 보세요.',
    },
    variants: [
      {
        title: '출발 20분 전',
        scene: '로맨스 · 탑승구 앞 — 두 사람의 비행기 시간이 겹친다',
        art: 'airport',
        roles: { a: '서연(나)', b: '도현' },
        dialog: [
          { who: 'B', en: 'Gate 12? That is my flight too.', ko: '12번 게이트? 그것도 내 비행기인데.' },
          { who: 'A', en: 'So we have twenty minutes and no way to avoid each other.', ko: '그럼 20분 동안 서로 피할 방법이 없네요.' },
          { who: 'B', en: 'Do you want to avoid me?', ko: '나 피하고 싶어?' },
          { who: 'A', en: 'I did for about three years. It got tiring.', ko: '3년쯤은 그랬어요. 이제 지겹네요.' },
          { who: 'B', en: 'Then let us use the twenty minutes well.', ko: '그럼 그 20분을 잘 써 보자.' },
          { who: 'A', en: 'Start with why you never wrote back.', ko: '왜 답장을 한 번도 안 했는지부터 말해 봐요.' },
        ],
        notes: [
          { tag: '패턴', title: 'no way to ~', body: '"~할 방법이 없다". "We have no way to avoid each other."' },
          { tag: '표현', title: 'It got tiring.', body: '상태의 변화는 get + 형용사. "It got tiring." = 지겨워졌다.' },
          { tag: '명령', title: 'Start with ~', body: '"~부터 시작해" — 대화의 순서를 정할 때 씁니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "We have no way ___ avoid each other."',
            options: ['to', 'for', 'of', 'that'],
            answer: 0,
            why: 'way to + 동사원형 — "~할 방법"입니다.',
          },
          {
            q: '"지겨워졌다" 에 맞는 말은?',
            options: ['It got tiring.', 'It got tired.', 'It was tire.', 'It became tire.'],
            answer: 0,
            why: '사람이 아닌 대상이 지루하게 만들면 -ing, 상태 변화는 got + tiring.',
          },
          {
            q: '"답장을 한 번도 안 했다" 에 맞는 말은?',
            options: ['You never wrote back.', 'You did never write back.', 'You never wrote to back.', 'You not wrote back.'],
            answer: 0,
            why: 'never 는 not 없이 쓰고, write back = 답장하다.',
          },
        ],
        real: {
          qEn: 'You have twenty minutes with someone you have avoided for years. What do you ask first?',
          qKo: '몇 년 동안 피해 온 사람과 20분을 보내게 되었습니다. 무엇부터 물어보시겠어요?',
        },
      },
      {
        title: '마중 나온 사람',
        scene: '로맨스 · 입국장 로비 — 꽃을 든 사람이 서 있다',
        art: 'airport',
        roles: { a: '서연(나)', b: '도현' },
        dialog: [
          { who: 'B', en: 'These are for you. I was not sure you would come out this gate.', ko: '이거 너 줄 거야. 네가 이 문으로 나올지 확신이 없었어.' },
          { who: 'A', en: 'You waited without knowing? How long?', ko: '모르면서 기다린 거예요? 얼마나요?' },
          { who: 'B', en: 'Since the flight landed. About an hour.', ko: '비행기가 도착한 때부터. 한 시간쯤.' },
          { who: 'A', en: 'That is either very sweet or very foolish.', ko: '아주 다정하거나, 아주 바보 같거나 둘 중 하나네요.' },
          { who: 'B', en: 'Most things I do are both.', ko: '내가 하는 일은 대부분 둘 다야.' },
          { who: 'A', en: 'Then walk me to the taxi stand and tell me everything.', ko: '그럼 택시 타는 곳까지 걸으면서 다 이야기해 줘요.' },
        ],
        notes: [
          { tag: '표현', title: 'either A or B', body: '"A이거나 B". 두 가능성 중 하나를 말합니다.' },
          { tag: '현재완료', title: 'Since the flight landed', body: 'since + 과거 시점 — 지금까지 이어지는 기간입니다.' },
          { tag: '패턴', title: 'walk me to ~', body: '"나를 ~까지 데려다줘". walk/take/drive + 사람 + to + 장소.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "That is ___ very sweet or very foolish."',
            options: ['either', 'neither', 'both', 'whether'],
            answer: 0,
            why: 'either A or B — "A이거나 B"입니다.',
          },
          {
            q: '"비행기가 도착한 때부터" 에 맞는 말은?',
            options: ['Since the flight landed', 'Since the flight lands', 'From the flight landing it', 'For the flight landed'],
            answer: 0,
            why: 'since 뒤에는 과거 시점의 절이 옵니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Walk me to the taxi stand.', 'Walk me until the taxi stand.', 'Walk me at the taxi stand.', 'Walk to me the taxi stand.'],
            answer: 0,
            why: 'walk somebody to + 장소 — "~까지 데려다주다".',
          },
        ],
        real: {
          qEn: 'Someone waited for you a long time without being sure you would come. Thank them.',
          qKo: '올지 확신도 없이 오래 기다린 사람에게 고마움을 전해 보세요.',
        },
      },
    ],
  },
  {
    id: 'mv-courtroom',
    mode: 'movie',
    catId: 'mv-courtroom',
    catLabel: '법정·수사',
    title: '법정 추리 — 알리바이가 무너지는 순간',
    scene: '추리 · 법정 — 증인이 어젯밤 9시에 집에 있었다고 말한다',
    art: 'talk',
    roles: { a: '검사(나)', b: '증인' },
    dialog: [
      { who: 'A', en: 'You told the police you were home all evening. Is that correct?', ko: '경찰에 저녁 내내 집에 있었다고 하셨죠. 맞습니까?' },
      { who: 'B', en: 'That is right. I did not leave the house after seven.', ko: '맞습니다. 7시 이후로는 집을 나가지 않았습니다.' },
      { who: 'A', en: 'Then how do you explain this parking ticket from nine fifteen?', ko: '그럼 9시 15분 주차 위반 딱지는 어떻게 설명하시겠습니까?' },
      { who: 'B', en: 'That cannot be mine. Somebody must have used my car.', ko: '그건 제 게 아닙니다. 누군가 제 차를 썼나 봅니다.' },
      { who: 'A', en: 'The camera shows you getting out of the driver seat.', ko: '카메라에 피고인이 운전석에서 내리는 모습이 찍혔습니다.' },
      { who: 'B', en: 'I want to speak to my lawyer before I answer that.', ko: '그 질문에 답하기 전에 변호사와 이야기하고 싶습니다.' },
    ],
    notes: [
      { tag: '패턴', title: 'You told the police ~', body: '과거에 한 진술을 확인할 때 씁니다. told + 사람 + 내용.' },
      { tag: '조동사', title: 'must have + 과거분사', body: '"분명 ~했을 것이다" — 과거에 대한 강한 추측입니다.' },
      { tag: '현재분사', title: 'getting out of the driver seat', body: 'see + 목적어 + -ing — 동작이 진행되는 모습을 봤다는 뜻입니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "Somebody must have ___ my car."',
        options: ['used', 'use', 'using', 'uses'],
        answer: 0,
        why: 'must have 뒤에는 과거분사가 옵니다.',
      },
      {
        q: '"9시 15분의 딱지" 에 맞는 말은?',
        options: ['a parking ticket from nine fifteen', 'a parking ticket of nine fifteen', 'a ticket parking at nine fifteen', 'a parking nine fifteen ticket'],
        answer: 0,
        why: '시점은 from + 시각으로 붙입니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['I want to speak to my lawyer.', 'I want speak my lawyer.', 'I want speaking to my lawyer.', 'I want to talk my lawyer.'],
        answer: 0,
        why: 'speak to somebody — 전치사 to 가 필요합니다.',
      },
    ],
    real: {
      qEn: 'Ask a witness two questions that test their story.',
      qKo: '증인의 진술을 확인할 질문 두 가지를 해 보세요.',
    },
    variants: [
      {
        title: '수사실의 타임라인',
        scene: '추리 · 경찰서 수사실 — 화이트보드에 시각이 적혀 있다',
        art: 'talk',
        roles: { a: '형사(나)', b: '목격자' },
        dialog: [
          { who: 'A', en: 'Walk me through what you saw, from the beginning.', ko: '처음부터 보신 것을 순서대로 말씀해 주세요.' },
          { who: 'B', en: 'I was closing the shop when I heard glass break.', ko: '가게를 닫고 있었는데 유리가 깨지는 소리를 들었어요.' },
          { who: 'A', en: 'What time was that, exactly?', ko: '그게 정확히 몇 시였죠?' },
          { who: 'B', en: 'A little after ten. The church bell had just rung.', ko: '10시 조금 넘었어요. 교회 종이 막 울렸거든요.' },
          { who: 'A', en: 'Did you see anyone leave the building?', ko: '건물에서 나가는 사람을 보셨습니까?' },
          { who: 'B', en: 'A man in a grey coat. He was walking, not running.', ko: '회색 코트를 입은 남자요. 뛰지 않고 걸어서 갔어요.' },
        ],
        notes: [
          { tag: '패턴', title: 'Walk me through ~', body: '"하나씩 설명해 주세요" — 수사·회의에서 자주 쓰는 표현입니다.' },
          { tag: '시제', title: 'I was closing when I heard', body: '과거진행 + when + 과거 — 어떤 일이 일어나던 중이었음을 보여 줍니다.' },
          { tag: '표현', title: 'a little after ten', body: '"10시 조금 넘어서" — a little after/before 로 시각을 어림합니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I was closing the shop ___ I heard glass break."',
            options: ['when', 'while', 'during', 'as soon'],
            answer: 0,
            why: '진행 중인 일에 끼어든 사건은 when 절로 붙입니다.',
          },
          {
            q: '"하나씩 설명해 주세요" 에 맞는 말은?',
            options: ['Walk me through what you saw.', 'Walk me what you saw.', 'Walk through me what saw.', 'Walk me to what you saw.'],
            answer: 0,
            why: 'walk somebody through something — 순서대로 설명하다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['He was walking, not running.', 'He walked, not ran.', 'He was walk, not run.', 'He is walking not run.'],
            answer: 0,
            why: '과거의 진행 모습은 was walking 으로 말합니다.',
          },
        ],
        real: {
          qEn: 'Describe to a detective what you saw last night, in order.',
          qKo: '어젯밤 본 것을 형사에게 순서대로 설명해 보세요.',
        },
      },
      {
        title: '반전 — 다른 목격자',
        scene: '추리 · 법정 — 두 번째 증인이 자리에서 일어난다',
        art: 'talk',
        roles: { a: '변호인(나)', b: '증인' },
        dialog: [
          { who: 'A', en: 'You said the street was empty. Was it?', ko: '거리가 비어 있었다고 하셨죠. 정말 그랬습니까?' },
          { who: 'B', en: 'As far as I could see, yes.', ko: '제가 볼 수 있는 한에서는요.' },
          { who: 'A', en: 'Then why does the video show three people on that corner?', ko: '그럼 영상에는 왜 그 모퉁이에 세 사람이 찍혀 있죠?' },
          { who: 'B', en: 'I did not notice them. It was dark.', ko: '못 봤습니다. 어두웠거든요.' },
          { who: 'A', en: 'One of them was wearing the same coat as my client.', ko: '그중 한 명이 제 의뢰인과 같은 코트를 입고 있었습니다.' },
          { who: 'B', en: 'I may have been mistaken about the coat.', ko: '코트에 대해서는 제가 착각했을 수도 있습니다.' },
        ],
        notes: [
          { tag: '표현', title: 'As far as I could see', body: '"내가 본 바로는" — 판단의 범위를 밝히는 표현입니다.' },
          { tag: '패턴', title: 'may have been', body: '"~였을지도 모른다" — 과거에 대한 가능성입니다.' },
          { tag: '전치사', title: 'mistaken about ~', body: '"~에 대해 착각하다"는 mistaken about 입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I may have been mistaken ___ the coat."',
            options: ['about', 'of', 'for', 'at'],
            answer: 0,
            why: 'mistaken about something — "~에 대해 착각하다".',
          },
          {
            q: '"내가 본 바로는" 에 맞는 말은?',
            options: ['As far as I could see', 'As far as I see it was', 'So far I could see', 'As long as I saw'],
            answer: 0,
            why: 'as far as I could see 가 "볼 수 있는 한"입니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['It was dark.', 'It were dark.', 'It had dark.', 'It is dark yesterday.'],
            answer: 0,
            why: '과거의 상태는 It was dark 입니다.',
          },
        ],
        real: {
          qEn: 'Point out a contradiction in someone’s statement, politely.',
          qKo: '상대 진술의 모순을 정중하게 짚어 보세요.',
        },
      },
    ],
  },
  {
    id: 'mv-space',
    mode: 'movie',
    catId: 'mv-space',
    catLabel: '우주선·SF',
    title: '우주선 위기 — 산소가 40분 남았다',
    scene: 'SF · 우주선 조종실 — 경보음과 함께 산소 잔량이 떨어진다',
    art: 'transit',
    roles: { a: '선장(나)', b: '항법사' },
    dialog: [
      { who: 'B', en: 'Captain, the oxygen tank is losing pressure faster than we planned.', ko: '선장님, 산소 탱크가 예상보다 빨리 압력이 떨어지고 있습니다.' },
      { who: 'A', en: 'How long do we have if nothing changes?', ko: '아무것도 바뀌지 않으면 얼마나 버틸 수 있나?' },
      { who: 'B', en: 'Forty minutes. Maybe less.', ko: '40분입니다. 어쩌면 더 짧을 수도 있습니다.' },
      { who: 'A', en: 'Then we seal the lab and move everyone to the bridge.', ko: '그럼 실험실을 봉쇄하고 모두 조종실로 옮겨.' },
      { who: 'B', en: 'What about the samples in the lab?', ko: '실험실의 시료는 어떻게 합니까?' },
      { who: 'A', en: 'They are not worth a life. Seal it.', ko: '목숨보다 값지지 않아. 봉쇄해.' },
    ],
    notes: [
      { tag: '비교', title: 'faster than we planned', body: '계획과 실제를 비교합니다. 비교급 + than + 절.' },
      { tag: '패턴', title: 'How long do we have?', body: '"얼마나 남았나" — 시간 여유를 묻는 표현입니다.' },
      { tag: '표현', title: 'not worth a life', body: 'worth + 명사 — "목숨만큼 값지지 않다".' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "How long do we ___ if nothing changes?"',
        options: ['have', 'has', 'got', 'take'],
        answer: 0,
        why: '시간 여유는 have 로 묻습니다 — How long do we have?',
      },
      {
        q: '"산소가 떨어지고 있다" 에 맞는 말은?',
        options: ['The oxygen is running out.', 'The oxygen runs out it.', 'The oxygen is run out.', 'The oxygen has out.'],
        answer: 0,
        why: 'run out = 다 떨어지다. 진행형 is running out 이 자연스럽습니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['What about the samples in the lab?', 'What about samples in lab?', 'How about is the samples?', 'What the samples about?'],
        answer: 0,
        why: 'What about + 명사 — "~는 어떻게 하지?"입니다.',
      },
    ],
    real: {
      qEn: 'You must make a hard choice in an emergency. Explain it to your crew.',
      qKo: '비상 상황에서 어려운 결정을 내려야 합니다. 대원들에게 설명해 보세요.',
    },
    variants: [
      {
        title: '수리하러 나가다',
        scene: 'SF · 에어록 — 우주복을 입은 대원이 밖으로 나가려 한다',
        art: 'transit',
        roles: { a: '선장(나)', b: '기관장' },
        dialog: [
          { who: 'B', en: 'I can fix the valve from outside. It will take ten minutes.', ko: '밖에서 밸브를 고칠 수 있습니다. 10분이면 됩니다.' },
          { who: 'A', en: 'Ten minutes in that debris field? That is a risk I am not sure I can take.', ko: '그 파편 지대에서 10분이라고? 내가 감수할 수 있을지 모르겠는 위험인데.' },
          { who: 'B', en: 'If I do not go, nobody gets home.', ko: '제가 안 나가면 아무도 집에 못 갑니다.' },
          { who: 'A', en: 'Then you go, but we pull you in at nine minutes. No arguments.', ko: '그럼 나가. 하지만 9분에 끌어들인다. 이견 없이.' },
          { who: 'B', en: 'Understood. Keep the tether tight.', ko: '알겠습니다. 안전줄은 팽팽하게 유지해 주세요.' },
          { who: 'A', en: 'Come back with the same number of fingers you left with.', ko: '나갈 때 손가락 개수 그대로 돌아와.' },
        ],
        notes: [
          { tag: '패턴', title: 'a risk I can take', body: '관계대명사 that 이 생략된 형태입니다. "a risk (that) I can take".' },
          { tag: '조건', title: 'If I do not go, nobody gets home.', body: '조건문에서 미래는 현재형으로 씁니다.' },
          { tag: '명령', title: 'No arguments.', body: '재론 없이라는 짧은 지시입니다. 회의·작전에서 자주 씁니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "If I do not go, nobody ___ home."',
            options: ['gets', 'will gets', 'get', 'is get'],
            answer: 0,
            why: 'if 절이 현재형이면 주절은 현재/미래형으로 받습니다.',
          },
          {
            q: '"이견 없이" 에 해당하는 말은?',
            options: ['No arguments.', 'Not argument.', 'No argue.', 'Without argues.'],
            answer: 0,
            why: 'No arguments. 가 "재론 없이"라는 지시 표현입니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Keep the tether tight.', 'Keep tight the tether.', 'Hold the tether tightly keep.', 'Keep the tether tightly.'],
            answer: 0,
            why: 'keep + 목적어 + 형용사 — keep the tether tight.',
          },
        ],
        real: {
          qEn: 'Explain to your team why a risky plan is the only option.',
          qKo: '위험한 계획이 유일한 선택지인 이유를 팀에게 설명해 보세요.',
        },
      },
      {
        title: '지구와의 마지막 교신',
        scene: 'SF · 통신실 — 지구에서 마지막 신호가 들어온다',
        art: 'transit',
        roles: { a: '선장(나)', b: '통신 담당' },
        dialog: [
          { who: 'B', en: 'Earth is asking if we want to abort the mission.', ko: '지구에서 임무를 중단할지 묻고 있습니다.' },
          { who: 'A', en: 'Tell them we are two hours from the answer they have waited ten years for.', ko: '10년을 기다린 답까지 두 시간 남았다고 전해.' },
          { who: 'B', en: 'If we stay, we may not have enough fuel to come back.', ko: '남으면 돌아올 연료가 부족할 수도 있습니다.' },
          { who: 'A', en: 'I know what it costs. Ask them anyway.', ko: '무엇을 치르는지 알아. 그래도 물어봐.' },
          { who: 'B', en: 'They say the decision is ours.', ko: '결정은 우리 몫이라고 합니다.' },
          { who: 'A', en: 'Then we stay. Log it, and thank them for trusting us.', ko: '그럼 남는다. 기록하고, 믿어 줘서 고맙다고 전해.' },
        ],
        notes: [
          { tag: '패턴', title: 'two hours from ~', body: '"~까지 두 시간 남았다" — from 뒤에 목표 시점이 옵니다.' },
          { tag: '의문사절', title: 'I know what it costs', body: 'what 절이 know 의 목적어입니다. "무엇을 치르는지 안다".' },
          { tag: '소유격', title: 'the decision is ours', body: 'ours = our decision. 반복을 피하는 소유대명사입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "We are two hours ___ the answer."',
            options: ['from', 'to', 'until', 'for'],
            answer: 0,
            why: 'two hours from + 시점 — "~까지 두 시간 남음".',
          },
          {
            q: '"결정은 우리 몫이다" 에 맞는 말은?',
            options: ['The decision is ours.', 'The decision is our.', 'The decision is us.', 'The decision is our’s.'],
            answer: 0,
            why: '소유대명사 ours 를 씁니다. our’s 는 틀린 표기입니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Ask them anyway.', 'Ask anyway them.', 'Ask to them anyway.', 'Anyway ask them.'],
            answer: 0,
            why: 'ask + 사람 + anyway — "그래도 물어봐".',
          },
        ],
        real: {
          qEn: 'Persuade your team to continue when quitting would be safer.',
          qKo: '그만두는 편이 안전할 때 팀을 설득해 계속해 보세요.',
        },
      },
    ],
  },
  {
    id: 'mv-cafe',
    mode: 'movie',
    catId: 'mv-cafe',
    catLabel: '카페 첫 만남',
    title: '카페 첫 만남 — 주문 하나로 시작된 대화',
    scene: '로맨틱 코미디 · 골목 카페 — 마지막 남은 창가 자리를 두고 마주친 두 사람',
    art: 'cafe',
    roles: { a: '지우(나)', b: '민재' },
    dialog: [
      { who: 'B', en: 'Is this seat taken? Every other table is full.', ko: '이 자리 주인 있나요? 다른 테이블은 다 찼네요.' },
      { who: 'A', en: 'It is all yours. I was about to leave anyway.', ko: '앉으세요. 어차피 나가려던 참이었어요.' },
      { who: 'B', en: 'Then stay for one more coffee. My treat.', ko: '그럼 커피 한 잔만 더 하세요. 제가 살게요.' },
      { who: 'A', en: 'You do not even know my name.', ko: '제 이름도 모르시잖아요.' },
      { who: 'B', en: 'I am Min-jae. Now you know mine.', ko: '전 민재예요. 이제 제 이름은 아시네요.' },
      { who: 'A', en: 'Fine. One coffee, and you explain why this place is always full.', ko: '좋아요. 커피 한 잔, 그리고 여기가 왜 늘 만석인지 설명해 주세요.' },
    ],
    notes: [
      { tag: '표현', title: 'My treat.', body: '"내가 살게" — 계산을 내겠다는 짧은 표현입니다.' },
      { tag: '패턴', title: 'be about to ~', body: '"막 ~하려던 참이다". "I was about to leave."' },
      { tag: '표현', title: 'It is all yours.', body: '"네 거야, 마음껏 써" — 자리·물건을 양보할 때 씁니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "I was about ___ leave."',
        options: ['to', 'for', 'of', 'at'],
        answer: 0,
        why: 'be about to + 동사원형 — "막 ~하려던 참".',
      },
      {
        q: '"내가 살게" 에 맞는 말은?',
        options: ['My treat.', 'My pay.', 'I treat you it.', 'Mine pay.'],
        answer: 0,
        why: 'My treat. 가 계산을 내겠다는 관용 표현입니다.',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['Is this seat taken?', 'Is this seat take?', 'Does this seat taken?', 'Is taken this seat?'],
        answer: 0,
        why: '수동의 의미는 be + 과거분사 — Is this seat taken?',
      },
    ],
    real: {
      qEn: 'Ask a stranger at a café if you can share their table, and start a conversation.',
      qKo: '카페에서 낯선 사람에게 자리를 같이 써도 되는지 물어보고 대화를 시작해 보세요.',
    },
    variants: [
      {
        title: '주문을 잘못 들은 날',
        scene: '로맨틱 코미디 · 카운터 — 두 사람의 음료가 바뀌어 나온다',
        art: 'cafe',
        roles: { a: '지우(나)', b: '민재' },
        dialog: [
          { who: 'B', en: 'I think this is yours. I asked for a decaf.', ko: '이건 당신 것 같아요. 전 디카페인을 주문했거든요.' },
          { who: 'A', en: 'You are right. Mine has the extra shot.', ko: '맞네요. 제 건 샷이 하나 더 들어갔어요.' },
          { who: 'B', en: 'So you are the reason I will be awake until three.', ko: '그럼 제가 새벽 3시까지 깨어 있는 건 당신 때문이네요.' },
          { who: 'A', en: 'I will take the blame if you let me buy you a decaf.', ko: '디카페인을 제가 사 드리면 그 책임은 제가 질게요.' },
          { who: 'B', en: 'Deal. But you have to sit with me while I drink it.', ko: '좋아요. 대신 마시는 동안 같이 앉아 있어야 해요.' },
          { who: 'A', en: 'That is the strangest invitation I have had all year.', ko: '올해 받은 초대 중에 제일 이상하네요.' },
        ],
        notes: [
          { tag: '패턴', title: 'You are the reason I ~', body: '"네 덕분에 내가 ~하다" — 원인을 사람으로 지목합니다.' },
          { tag: '표현', title: 'Take the blame', body: '"책임을 지다". "I will take the blame."' },
          { tag: '표현', title: 'Deal.', body: '"좋아, 그렇게 하자" — 제안을 받아들이는 한 단어입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "You are the reason I will be ___ until three."',
            options: ['awake', 'wake', 'awaken', 'waking'],
            answer: 0,
            why: '형용사 awake — "깨어 있는" 상태입니다.',
          },
          {
            q: '"내가 살게" 에 가까운 말은?',
            options: ['Let me buy you a decaf.', 'Let me to buy you a decaf.', 'I buy you a decaf let.', 'Let me buying you a decaf.'],
            answer: 0,
            why: 'Let me + 동사원형 — "내가 ~할게".',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['That is the strangest invitation I have had all year.', 'That is the strangest invitation I had all year ever.', 'That is stranger invitation I have all year.', 'That is the most strange invitation I had all year.'],
            answer: 0,
            why: '최상급 the strangest + 현재완료 경험 I have had 이 자연스럽습니다.',
          },
        ],
        real: {
          qEn: 'Your order got mixed up with a stranger’s. Turn it into a conversation.',
          qKo: '낯선 사람과 주문이 뒤바뀌었습니다. 그것을 대화로 이어 가 보세요.',
        },
      },
      {
        title: '비 오는 날의 우산',
        scene: '로맨틱 코미디 · 카페 출입구 — 비가 쏟아진다',
        art: 'cafe',
        roles: { a: '지우(나)', b: '민재' },
        dialog: [
          { who: 'B', en: 'You have been standing here for ten minutes. Waiting for the rain to stop?', ko: '10분째 여기 서 있네요. 비가 그치길 기다리는 거예요?' },
          { who: 'A', en: 'I did not bring an umbrella, and my bus leaves in five minutes.', ko: '우산을 안 가져왔는데 버스가 5분 뒤에 있어요.' },
          { who: 'B', en: 'We can share mine. It is not far to the stop.', ko: '제 우산 같이 써요. 정류장까지 멀지 않아요.' },
          { who: 'A', en: 'We would both get wet. That umbrella is tiny.', ko: '둘 다 젖을 거예요. 그 우산 너무 작아요.' },
          { who: 'B', en: 'Then we will get wet together. Much better than alone.', ko: '그럼 같이 젖죠. 혼자 젖는 것보다 훨씬 낫네요.' },
          { who: 'A', en: 'All right. But if I miss my bus, you are driving me home.', ko: '좋아요. 하지만 버스 놓치면 집까지 태워다 주셔야 해요.' },
        ],
        notes: [
          { tag: '현재완료진행', title: 'have been standing', body: '지금까지 계속된 동작을 강조합니다. for ten minutes 와 잘 어울립니다.' },
          { tag: '비교', title: 'Much better than alone', body: 'much 는 비교급을 강하게 만듭니다. "much better", "much easier".' },
          { tag: '패턴', title: 'if I miss ~, you are driving me', body: '조건 + 현재진행으로 가벼운 협박(농담)을 표현합니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "You have been ___ here for ten minutes."',
            options: ['standing', 'stand', 'stood', 'stands'],
            answer: 0,
            why: 'have been + -ing — 지금까지 계속된 동작입니다.',
          },
          {
            q: '"훨씬 낫다" 에 맞는 말은?',
            options: ['Much better.', 'Very better.', 'More better.', 'Much good.'],
            answer: 0,
            why: '비교급 강조는 much — much better.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['We can share mine.', 'We can share my.', 'We can share to mine.', 'We can sharing mine.'],
            answer: 0,
            why: '소유대명사 mine = my umbrella.',
          },
        ],
        real: {
          qEn: 'Offer to share something with a stranger on a rainy day.',
          qKo: '비 오는 날 낯선 사람에게 무언가를 함께 쓰자고 제안해 보세요.',
        },
      },
    ],
  },
  {
    id: 'mv-office',
    mode: 'movie',
    catId: 'mv-office',
    catLabel: '회사 프레젠테이션',
    title: '회사 발표 — 3분 안에 설득하기',
    scene: '드라마 · 회의실 — 임원들 앞에서 새 프로젝트를 발표한다',
    art: 'desk',
    roles: { a: '팀장(나)', b: '임원' },
    dialog: [
      { who: 'A', en: 'Thank you for the time. I will keep this to three minutes.', ko: '시간 내 주셔서 감사합니다. 3분 안에 끝내겠습니다.' },
      { who: 'B', en: 'Three minutes is shorter than your last proposal.', ko: '3분이라, 지난번 제안보다 짧네요.' },
      { who: 'A', en: 'We learned from that one. This version costs half as much.', ko: '그때 배웠습니다. 이번 안은 비용이 절반입니다.' },
      { who: 'B', en: 'And what do we get for the other half?', ko: '그럼 나머지 절반으로 우리가 얻는 건 뭡니까?' },
      { who: 'A', en: 'A launch in eight weeks instead of six months.', ko: '6개월 대신 8주 만에 출시하는 것입니다.' },
      { who: 'B', en: 'Show me the eight-week plan. If it holds, you have my vote.', ko: '8주 계획을 보여 주세요. 맞아떨어지면 찬성하겠습니다.' },
    ],
    notes: [
      { tag: '패턴', title: 'keep this to three minutes', body: '"~ 안으로 줄이다" — keep + 목적어 + to + 한도.' },
      { tag: '비교', title: 'half as much', body: '"절반 정도" — half as much as ~. 비용·양을 비교합니다.' },
      { tag: '조건', title: 'If it holds, you have my vote.', body: '조건이 맞으면 결과를 약속하는 짧은 문장입니다.' },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: "This version costs half as ___ as the last one."',
        options: ['much', 'many', 'more', 'most'],
        answer: 0,
        why: '셀 수 없는 비용은 half as much as 입니다.',
      },
      {
        q: '"3분 안에 끝내겠습니다" 에 맞는 말은?',
        options: ['I will keep this to three minutes.', 'I will keep this in three minutes.', 'I will finish this to three minutes.', 'I will keep three minutes this.'],
        answer: 0,
        why: 'keep something to + 한도 — "~ 안으로 지키다".',
      },
      {
        q: '가장 자연스러운 말은?',
        options: ['If it holds, you have my vote.', 'If it hold, you have my vote.', 'If it holds, you have my voting.', 'If it will hold, you have my vote.'],
        answer: 0,
        why: 'if 절은 현재형 holds, 주절은 현재형으로 결과를 말합니다.',
      },
    ],
    real: {
      qEn: 'Present a plan to your boss in three minutes and ask for a decision.',
      qKo: '상사에게 3분 안에 계획을 발표하고 결정을 요청해 보세요.',
    },
    variants: [
      {
        title: '질의응답 — 예산이 잘렸다',
        scene: '드라마 · 회의실 — 발표 뒤 예산 질문이 쏟아진다',
        art: 'desk',
        roles: { a: '팀장(나)', b: '재무 임원' },
        dialog: [
          { who: 'B', en: 'Your numbers assume the budget stays the same. It will not.', ko: '숫자가 예산이 그대로라고 가정하고 있네요. 그렇지 않습니다.' },
          { who: 'A', en: 'Then let me show what we can do with twenty percent less.', ko: '그럼 20퍼센트 줄어든 예산으로 무엇을 할 수 있는지 보여 드리겠습니다.' },
          { who: 'B', en: 'That is a big cut. What goes first?', ko: '큰 삭감인데요. 무엇부터 줄입니까?' },
          { who: 'A', en: 'The second phase. We can start it next year if the first one works.', ko: '2단계입니다. 1단계가 잘 되면 내년에 시작할 수 있습니다.' },
          { who: 'B', en: 'And who decides whether it works?', ko: '그게 잘 됐는지는 누가 판단합니까?' },
          { who: 'A', en: 'You do. I will bring the numbers every month.', ko: '임원님이 하시면 됩니다. 매달 숫자를 가져오겠습니다.' },
        ],
        notes: [
          { tag: '패턴', title: 'assume ~', body: '"~라고 가정하다". "Your numbers assume the budget stays the same."' },
          { tag: '표현', title: 'What goes first?', body: '삭감·축소에서 "무엇부터 없애나"를 묻는 표현입니다.' },
          { tag: '대동사', title: 'You do.', body: '앞 문장의 decide 를 받는 대동사입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "What can we do ___ twenty percent less?"',
            options: ['with', 'by', 'for', 'at'],
            answer: 0,
            why: 'do something with + 자원 — "~을 가지고 무엇을 하다".',
          },
          {
            q: '"무엇부터 줄입니까?" 에 가까운 말은?',
            options: ['What goes first?', 'What go first?', 'What is first going?', 'What first goes out?'],
            answer: 0,
            why: 'What goes first? 가 "무엇부터 시작하나"의 자연스러운 표현입니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['I will bring the numbers every month.', 'I will bring the numbers all month.', 'I bring numbers each months.', 'I will take the numbers every month.'],
            answer: 0,
            why: 'every month = 매달. bring 은 가져오다입니다.',
          },
        ],
        real: {
          qEn: 'Your budget was cut by twenty percent. Explain what you will keep and what you will drop.',
          qKo: '예산이 20퍼센트 줄었습니다. 무엇을 남기고 무엇을 줄일지 설명해 보세요.',
        },
      },
      {
        title: '발표 첫 문장',
        scene: '드라마 · 회의실 — 발표 30초 전, 노트북이 켜지지 않는다',
        art: 'desk',
        roles: { a: '팀장(나)', b: '동료' },
        dialog: [
          { who: 'B', en: 'The projector is not reading your laptop. Do you want to borrow mine?', ko: '프로젝터가 노트북을 못 읽네요. 제 것을 빌릴래요?' },
          { who: 'A', en: 'Please. And open slide four for me.', ko: '부탁해요. 그리고 4번 슬라이드 좀 열어 주세요.' },
          { who: 'B', en: 'You are not nervous at all?', ko: '하나도 안 떨려요?' },
          { who: 'A', en: 'I am. I just stopped waiting for the nerves to go away.', ko: '떨려요. 그냥 떨림이 사라지길 기다리는 걸 그만뒀을 뿐이에요.' },
          { who: 'B', en: 'Then say the first sentence and the rest will follow.', ko: '그럼 첫 문장만 말해 봐요. 나머지는 따라올 거예요.' },
          { who: 'A', en: 'Right. First sentence: we are losing customers we already paid for.', ko: '맞아요. 첫 문장은 이겁니다. 우리는 이미 돈을 쓴 고객을 잃고 있습니다.' },
        ],
        notes: [
          { tag: '패턴', title: 'stop waiting for ~', body: '"~을 기다리는 것을 그만두다" — stop + -ing 입니다.' },
          { tag: '현재진행', title: 'we are losing customers', body: '지금 진행 중인 문제를 발표 첫 문장으로 쓰면 긴장이 생깁니다.' },
          { tag: '관계대명사', title: 'customers we already paid for', body: '목적격 관계대명사 that 이 생략된 형태입니다.' },
        ],
        quiz: [
          {
            q: '빈칸에 알맞은 말: "I stopped ___ for the nerves to go away."',
            options: ['waiting', 'wait', 'to wait', 'waited'],
            answer: 0,
            why: 'stop + -ing — "~하는 것을 그만두다".',
          },
          {
            q: '"하나도 안 떨려요?" 에 맞는 말은?',
            options: ['You are not nervous at all?', 'You are not nervous any?', 'Are you not nervous at nothing?', 'You have no nervous?'],
            answer: 0,
            why: 'not ~ at all = 전혀 ~아니다.',
          },
          {
            q: '가장 자연스러운 말은?',
            options: ['Do you want to borrow mine?', 'Do you want borrow mine?', 'Do you want borrowing mine?', 'Want you borrow mine?'],
            answer: 0,
            why: 'want to + 동사원형이 맞습니다.',
          },
        ],
        real: {
          qEn: 'Give the first sentence of a presentation that makes people listen.',
          qKo: '사람들이 귀를 기울이게 만드는 발표 첫 문장을 말해 보세요.',
        },
      },
    ],
  },
];
