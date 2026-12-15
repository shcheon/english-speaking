/**
 * 튜토리얼 학습 — 🎵 노래 모드 (v2.10.0).
 *
 * 첫 곡: Queen — Bohemian Rhapsody (1975, *A Night at the Opera*).
 * 가사 전문은 저작권이 있어 그대로 싣지 않고, 곡의 구간(Ballad Intro → Mama Verse →
 * Guitar Solo / Farewell → Operatic Section → Hard Rock → Outro)마다 학습할 구절만
 * 짧게 인용한다. 인용한 줄마다 한국어 해석과 학습 포인트(note)는 직접 쓴다.
 * → 개념 화면은 파트 머리말과 함께 전체 가사 흐름을 스크롤로 보여 주고,
 *   말풍선을 누르면 해석 + 배울 점이 펼쳐진다.
 */

import type { TutorialCategory, TutorialLesson } from './tutorial';

/** 노래 모드의 카테고리 — 곡 하나가 카테고리 하나 */
export const SONG_CATEGORIES: TutorialCategory[] = [
  {
    id: 'queen-bohemian',
    label: 'Queen — Bohemian Rhapsody',
    icon: '🎵',
    sub: '1975 · A Night at the Opera · 발라드·오페라·하드록 6분',
  },
];

export const SONG_LESSONS: TutorialLesson[] = [
  {
    id: 'song-bohemian',
    mode: 'song',
    catId: 'queen-bohemian',
    catLabel: 'Queen — Bohemian Rhapsody',
    title: 'Bohemian Rhapsody — 여섯 구간으로 듣는 표현',
    scene: 'Queen, 1975년 A Night at the Opera 수록 — 한 곡 안에서 발라드·오페라·하드록이 차례로 바뀐다',
    art: 'stage',
    roles: { a: '나(가사)', b: '합창·기타' },
    dialog: [
      /* ---------- Ballad Intro ---------- */
      {
        who: 'A',
        part: 'Ballad Intro',
        en: 'Is this the real life? Is this just fantasy?',
        ko: '이게 실제 삶인가? 그저 환상인가?',
        note: 'is this ~? 는 눈앞의 것을 확인하는 가장 짧은 의문문 — real life(현실)와 fantasy(환상)를 나란히 놓아 대비를 만듭니다.',
      },
      {
        who: 'A',
        en: 'Caught in a landslide, no escape from reality',
        ko: '산사태에 휩쓸린 채, 현실에서는 빠져나갈 곳도 없네',
        note: 'be caught in ~ 은 “~에 휘말리다” — caught in the rain · caught in traffic 처럼 일상에서 그대로 씁니다. no escape from ~ 은 “~에서 벗어날 길이 없다”.',
      },
      {
        who: 'A',
        en: 'Open your eyes, look up to the skies and see',
        ko: '눈을 떠, 하늘을 올려다보고 봐',
        note: '명령문 세 개를 이어 붙인 줄 — 명령문은 주어 you 를 지우고 동사원형으로 시작합니다. look up to the sky 는 “하늘을 올려다보다”, look at 은 “(시선을 두고) 보다”.',
      },

      /* ---------- Mama Verse ---------- */
      {
        who: 'A',
        part: 'Mama Verse',
        en: "Mama, life had just begun, but now I've gone and thrown it all away",
        ko: '엄마, 삶은 이제 막 시작됐는데 이제 와서 그걸 전부 던져 버렸어',
        note: 'had just begun 은 “막 시작됐었다”는 과거완료 — 지금보다 앞선 시점을 배경으로 깔 때 씁니다. have gone and p.p. 는 “결국 ~해 버렸다”는 후회 섞인 구어 표현.',
      },
      {
        who: 'A',
        en: "If I'm not back again this time tomorrow, carry on, carry on as if nothing really matters",
        ko: '내일 이 시간까지 돌아오지 않는다면, 계속해 줘, 아무 일도 없던 것처럼',
        note: 'if 절은 미래 일도 현재형(I’m not back)으로 말합니다. as if + 문장은 “마치 ~인 것처럼”. carry on 은 “계속하다” — 전화로 “잠시만 기다려 주세요(Carry on a moment)”에도 씁니다.',
      },
      {
        who: 'B',
        en: 'Too late, my time has come',
        ko: '너무 늦었어, 내 시간이 왔어',
        note: '현재완료 has come 은 지금 막 그 상태에 닿았다는 뜻 — my time has come / the time has come 은 “때가 됐다”는 정해진 표현입니다.',
      },

      /* ---------- Guitar Solo / Farewell ---------- */
      {
        who: 'A',
        part: 'Guitar Solo / Farewell',
        en: "Sends shivers down my spine, body's aching all the time",
        ko: '등줄기를 오싹하게 하고, 몸은 내내 쑤셔',
        note: 'send shivers down one’s spine 은 “등골이 오싹하다” — 무서울 때도, 감동했을 때도 씁니다. body’s aching 은 body is aching 의 축약으로, 진행형이 “지금도 계속”을 담습니다.',
      },
      {
        who: 'A',
        en: "Goodbye everybody, I've got to go",
        ko: '모두 안녕, 난 가야 해',
        note: 'I’ve got to = I have got to = I must. 구어에서 가장 흔한 “가야 해 / 해야 해”이고, 더 줄이면 gotta 입니다.',
      },
      {
        who: 'A',
        en: 'Gotta leave you all behind and face the truth',
        ko: '너희 모두를 뒤에 두고 진실을 마주해야 해',
        note: 'leave A behind 는 “A를 두고 떠나다 / 뒤에 남기다” — leave your bag behind(가방을 두고 내리다)처럼 일상에서도 씁니다. face the truth 는 “현실을 직시하다”.',
      },

      /* ---------- Operatic Section ---------- */
      {
        who: 'A',
        part: 'Operatic Section',
        en: 'I see a little silhouetto of a man',
        ko: '작은 남자의 실루엣이 보여',
        note: 'see + 목적어는 “~이 보인다”. a little 은 “작은”이라는 형용사이고, silhouetto 는 이탈리아어 축소형(silhouette + -etto) — 오페라 흉내를 내는 곡의 장치입니다.',
      },
      {
        who: 'A',
        en: 'Easy come, easy go, will you let me go?',
        ko: '쉽게 왔으니 쉽게 가는 거지 — 날 보내줄래?',
        note: 'Easy come, easy go 는 “얻기 쉬운 것은 잃기도 쉽다”는 관용구 — 돈·기회 이야기에 그대로 씁니다. let me go 는 “보내주다, 놓아주다”.',
      },
      {
        who: 'B',
        en: 'Thunderbolt and lightning, very, very frightening me',
        ko: '천둥 번개, 아주 아주 나를 무섭게 하지',
        note: 'frighten 은 “무섭게 만들다”는 타동사라 목적어가 필요합니다 — frightening me. 내가 무섭다는 I’m frightened / I’m scared 로 말합니다.',
      },

      /* ---------- Hard Rock ---------- */
      {
        who: 'A',
        part: 'Hard Rock',
        en: 'So you think you can stone me and spit in my eye?',
        ko: '그래, 너는 나에게 돌을 던지고 눈에 침을 뱉을 수 있다고 생각해?',
        note: 'think you can + 동사원형은 “~할 수 있다고 생각하다”. stone 은 명사지만 동사로 쓰면 “돌을 던지다”. spit in one’s eye 는 “모욕하다”는 관용 표현.',
      },
      {
        who: 'A',
        en: 'So you think you can love me and leave me to die?',
        ko: '그래, 날 사랑해 놓고 죽게 내버려 둘 수 있다고 생각해?',
        note: 'leave + 목적어 + to부정사는 “~하게 내버려 두다” — leave me to die. leave it to me(나에게 맡겨)처럼 leave 의 쓰임은 넓습니다.',
      },
      {
        who: 'A',
        en: 'Just gotta get out, just gotta get right outta here',
        ko: '그냥 빠져나가야 해, 여기서 당장 나가야 해',
        note: 'get out 은 “나가다”, right 는 “바로·당장”을 강조하는 부사(right now · right away). outta 는 out of 의 구어 축약입니다.',
      },

      /* ---------- Outro ---------- */
      {
        who: 'A',
        part: 'Outro',
        en: 'Nothing really matters, anyone can see',
        ko: '아무것도 정말 중요하지 않아, 누구나 알 수 있지',
        note: 'nothing + 긍정 동사 = “아무것도 ~하지 않다”. really 는 동사 앞에 와서 “정말로”를 강조하고, anyone can see 는 “누가 봐도 알 수 있다”.',
      },
      {
        who: 'A',
        en: 'Nothing really matters, nothing really matters to me',
        ko: '아무것도 정말 중요하지 않아, 내게는 아무것도',
        note: 'matter to + 사람 = “~에게 중요하다”. It doesn’t matter to me(내겐 상관없어)와 같은 틀 — 사람을 붙일 때 전치사 to 를 꼭 씁니다.',
      },
      {
        who: 'A',
        en: 'Any way the wind blows',
        ko: '바람 부는 대로',
        note: 'any way + 주어 + 동사는 “~하는 대로” — whatever way the wind blows 를 줄인 구어체입니다. 앞 문장과 이어 “결국 흘러가는 대로”라는 여운을 남깁니다.',
      },
    ],
    notes: [
      {
        tag: '패턴',
        title: 'be caught in ~ / no escape from ~',
        body: '“~에 휘말리다 / ~에서 벗어날 수 없다”. caught in the rain, caught in traffic, caught in the middle 처럼 상황에 갇힌 느낌을 한 번에 말합니다.',
      },
      {
        tag: '표현',
        title: 'carry on · I’ve got to · face the truth',
        body: 'carry on 은 “계속하다”, I’ve got to 는 “~해야 해”, face the truth 는 “현실을 직시하다”. 셋 다 회화에서 그대로 쓰는 덩어리 표현입니다.',
      },
      {
        tag: '관용',
        title: 'easy come, easy go · send shivers down one’s spine',
        body: '쉽게 얻은 것은 쉽게 잃는다 / 등골이 오싹하다. 관용구는 단어를 하나씩 해석하지 말고 통째로 외워야 바로 나옵니다.',
      },
      {
        tag: '문법',
        title: 'if 절은 현재형으로 미래를 말한다',
        body: '“If I’m not back tomorrow” 처럼 if 안에서는 미래 일도 현재형을 씁니다. 결과 절에 carry on 같은 요청·명령을 붙이면 “~하면 ~해 줘”가 됩니다.',
      },
    ],
    quiz: [
      {
        q: '빈칸에 알맞은 말: “___ in a landslide, no escape from reality.”',
        options: ['Caught', 'Catch', 'Catching', 'Catches'],
        answer: 0,
        why: 'be caught in ~ 은 “~에 휘말리다”로, 과거분사 caught 를 씁니다. 주어 없이 시작하는 가사라 be 동사가 생략된 형태입니다.',
      },
      {
        q: '“Easy come, easy go” 의 뜻으로 가장 가까운 것은?',
        options: ['쉽게 얻은 것은 잃기도 쉽다', '천천히 가야 오래 간다', '오는 사람 가는 사람 있다', '쉬운 길이 좋은 길이다'],
        answer: 0,
        why: 'come(오다)과 go(가다)를 대칭으로 놓아 “얻기 쉬운 것은 잃기도 쉽다”는 뜻을 만듭니다.',
      },
      {
        q: '빈칸에 알맞은 말: “Sends shivers ___ my spine.”',
        options: ['down', 'up', 'on', 'along'],
        answer: 0,
        why: '등줄기를 타고 내려가는 느낌이라 down 을 씁니다. send shivers down one’s spine 으로 통째로 외워 두세요.',
      },
      {
        q: '“Gotta leave you all behind and face the truth” 에서 leave A behind 의 뜻은?',
        options: ['A를 두고 떠나다', 'A를 데리고 가다', 'A를 돌려주다', 'A를 기다리다'],
        answer: 0,
        why: 'leave behind 는 “뒤에 남겨 두고 가다”. 가방을 두고 내릴 때도 I left my bag behind 라고 합니다.',
      },
    ],
    real: {
      qEn:
        'Think of a time you had to leave something behind and face the truth. What happened, and what did you tell yourself to carry on?',
      qKo:
        '무언가를 뒤에 두고 현실을 마주해야 했던 때가 있나요? 무슨 일이 있었고, 계속 나아가려고 스스로에게 뭐라고 말했나요? 오늘 배운 표현(carry on · face the truth · leave behind · easy come, easy go · caught in ~)을 넣어 답해 보세요.',
    },
  },
];
