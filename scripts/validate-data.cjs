/* 데이터 자체를 검사한다 — 단어 250+ / 패턴 150+, 문항, 연습 5문항, 실전 질문 50개/카테고리, 대화 6대사 */
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!DOCTYPE html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/' });
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.localStorage = dom.window.localStorage;
global.SpeechSynthesisUtterance = undefined;
const { api } = require('../tmp/domtest.bundle.cjs');
const errors = [];
const ok = (cond, msg) => { if (!cond) errors.push(msg); };

const words = api.wordQuestions('all');
const patterns = api.patternQuestions('all');
ok(api.wordQuestions('opic').length > 0 && api.wordQuestions('daily').length > 0, '단어 트랙 분리');
ok(words.length === 2 * new Set(words.map((q) => q.term)).size, '단어 문항 = 단어 × 2 (' + words.length + ')');
ok(patterns.length === 3 * new Set(patterns.map((q) => q.term)).size, '패턴 문항 = 패턴 × 3 (' + patterns.length + ')');

[...words, ...patterns].forEach((q) => {
  ok(q.options.length === 4, q.qid + ' 보기 개수 ' + q.options.length);
  ok(new Set(q.options).size === 4, q.qid + ' 보기 중복');
  ok(q.options[q.answer] === q.answerText, q.qid + ' 정답 인덱스 불일치');
  ok(q.qid === q.qid && !!q.exEn && !!q.exKo && !!q.note, q.qid + ' 해설 누락');
  if (q.label === '예문 빈칸에 들어갈 단어' || q.label === '예문 빈칸 채우기') {
    ok(q.prompt.indexOf('____') >= 0, q.qid + ' 빈칸 표시 없음');
    ok(q.exEn.toLowerCase().indexOf(q.answerText.toLowerCase()) >= 0, q.qid + ' 예문에 정답 없음');
  }
});

const lessons = [
  ...api.tourLessons,
  ...api.feelLessons,
  ...api.opicLessons(),
  ...api.songLessons,
  ...api.movieLessons(),
  ...api.animeLessons(),
  ...api.fairytaleLessons(),
];
ok(api.tourLessons.length === 10, '관광 레슨 10 (' + api.tourLessons.length + ')');
ok(api.feelLessons.length === 3, '느낌 레슨 3');
ok(api.opicLessons().length === 36, 'OPIC 레슨 36 (' + api.opicLessons().length + ')');
ok(api.songLessons.length === 1, '노래 레슨 1 (' + api.songLessons.length + ')');
ok(api.movieLessons().length === 5, '영화 레슨 5 (' + api.movieLessons().length + ')');
ok(api.animeLessons().length === 5, '애니메이션 레슨 5 (' + api.animeLessons().length + ')');
ok(api.fairytaleLessons().length === 6, '동화 레슨 6 (' + api.fairytaleLessons().length + ')');
ok(new Set(lessons.map((l) => l.id)).size === lessons.length, '레슨 id 중복');
/** 노래 모드 — 가사가 길어 대사 수·세트 수 규칙이 다르다 (구간 라벨 + 줄마다 손으로 쓴 note) */
const songIds = new Set(api.songLessons.map((l) => l.id));
/** 영화·애니메이션·동화 — 장면마다 기본 1 + 다른 대화 2 = 3세트 */
const sceneModeIds = new Set([...api.movieLessons(), ...api.animeLessons(), ...api.fairytaleLessons()].map((l) => l.id));

lessons.forEach((l) => {
  ok(songIds.has(l.id) ? l.dialog.length >= 12 : l.dialog.length === 6, l.id + ' 대화 ' + l.dialog.length);
  ok(l.dialog.every((d) => d.who === 'A' || d.who === 'B'), l.id + ' 화자');
  ok(l.dialog.every((d) => d.en && d.ko), l.id + ' 대사 해석 누락');
  ok(l.notes.length >= 3, l.id + ' 설명 ' + l.notes.length);
  ok(songIds.has(l.id) ? l.quiz.length >= 3 && l.quiz.length <= 4 : l.quiz.length === 3, l.id + ' 퀴즈 ' + l.quiz.length);
  l.quiz.forEach((q, i) => {
    ok(q.options.length === 4, l.id + ' 퀴즈' + i + ' 보기');
    ok(q.answer >= 0 && q.answer < q.options.length, l.id + ' 퀴즈' + i + ' 정답 범위');
    ok(!!q.why, l.id + ' 퀴즈' + i + ' 해설 없음');
  });
  ok(!!l.real.qEn && !!l.real.qKo, l.id + ' 실전 질문');
  ok(!!l.roles.a && !!l.roles.b && l.roles.a !== l.roles.b, l.id + ' 역할명');
  ok(!!l.title && !!l.scene && !!l.art, l.id + ' 제목·장면');
});

/* 대화 세트(다른 대화로 바꾸기) — 레슨마다 10세트, 세트마다 대화·연습·실전이 온전한지 */
lessons.forEach((l) => {
  const sets = api.lessonSets(l);
  /* v3.5.0 — 영화·애니메이션·동화는 장면마다 3세트, 나머지는 10세트 이상 */
  const want = songIds.has(l.id) ? 1 : sceneModeIds.has(l.id) ? 3 : 10;
  ok(sets.length >= want, l.id + ' 대화 세트 ' + sets.length + ' (최소 ' + want + ')');
  ok(new Set(sets.map((s) => s.dialog[0].en)).size === sets.length, l.id + ' 대화 세트 첫 대사가 서로 같음');
  ok(new Set(sets.map((s) => s.real.qEn)).size === sets.length, l.id + ' 실전 질문이 서로 같음');
  sets.forEach((s, si) => {
    const tag = l.id + ' 세트' + (si + 1);
    ok(songIds.has(l.id) ? s.dialog.length >= 12 : s.dialog.length === 6, tag + ' 대화 ' + s.dialog.length);
    ok(s.dialog.every((d) => (d.who === 'A' || d.who === 'B') && !!d.en && !!d.ko), tag + ' 대사');
    ok(s.notes.length >= 3, tag + ' 설명 ' + s.notes.length);
    ok(s.notes.every((n) => !!n.tag && !!n.title && !!n.body), tag + ' 설명 내용 누락');
    ok(songIds.has(l.id) ? s.quiz.length >= 3 && s.quiz.length <= 4 : s.quiz.length === 3, tag + ' 퀴즈 ' + s.quiz.length);
    s.quiz.forEach((q, i) => {
      ok(q.options.length === 4, tag + ' 퀴즈' + i + ' 보기');
      ok(new Set(q.options).size === 4, tag + ' 퀴즈' + i + ' 보기 중복');
      ok(q.answer >= 0 && q.answer < q.options.length, tag + ' 퀴즈' + i + ' 정답 범위');
      ok(!!q.why, tag + ' 퀴즈' + i + ' 해설 없음');
    });
    ok(!!s.real.qEn && !!s.real.qKo, tag + ' 실전 질문');
    ok(!!s.roles.a && !!s.roles.b && s.roles.a !== s.roles.b, tag + ' 역할명');
    ok(!!s.title && !!s.scene && !!s.art, tag + ' 제목·장면');
    ok(s.dialog.every((d) => d.en.trim().length > 0 && d.ko.trim().length > 0), tag + ' 빈 대사');
  });
});

/* v3.3.0 — 연습 화면은 언제나 5문항 (손으로 쓴 문항 + 대사에서 만든 문항) */
lessons.forEach((l) => {
  api.lessonSets(l).forEach((s, si) => {
    const quiz = api.practiceQuizzes(s);
    ok(quiz.length === 5, l.id + ' 세트' + (si + 1) + ' 연습 문항 ' + quiz.length);
    quiz.forEach((q, qi) => {
      ok(q.options.length >= 2 && q.options.length <= 4, l.id + ' 연습' + qi + ' 보기 ' + q.options.length);
      ok(q.answer >= 0 && q.answer < q.options.length, l.id + ' 연습' + qi + ' 정답 범위');
      ok(q.options[q.answer] !== undefined, l.id + ' 연습' + qi + ' 정답 없음');
      ok(!!q.why, l.id + ' 연습' + qi + ' 해설 없음');
    });
  });
});

/* v3.3.0 — 실전 질문은 카테고리마다 50개 이상 (관광 10 · 느낌 3 · OPIc 6) */
ok(words.length / 2 >= 250, '단어 250개 이상 (' + words.length / 2 + ')');
ok(patterns.length / 3 >= 150, '문장 패턴 150개 이상 (' + patterns.length / 3 + ')');
Object.keys(api.tourExam).forEach((catId) => {
  const list = api.examQuestionsFor('tour', catId);
  ok(list.length >= 50, '관광 ' + catId + ' 실전 질문 ' + list.length);
  ok(new Set(list.map((q) => q.q)).size === list.length, '관광 ' + catId + ' 질문 중복');
});
Object.keys(api.feelExam).forEach((catId) => {
  const list = api.examQuestionsFor('feel', catId);
  ok(list.length >= 50, '느낌 ' + catId + ' 실전 질문 ' + list.length);
  ok(new Set(list.map((q) => q.q)).size === list.length, '느낌 ' + catId + ' 질문 중복');
});
api.opicTypes.forEach((type) => {
  const list = api.examQuestionsFor('opic', type.id);
  ok(list.length >= 50, 'OPIc ' + type.id + ' 실전 질문 ' + list.length);
});
[api.tourExam, api.feelExam].forEach((bank) => {
  Object.keys(bank).forEach((catId) => {
    bank[catId].forEach((q) => {
      ok(!!q.q && !!q.k, catId + ' 질문·뜻 누락');
      ok(/[A-Za-z]/.test(q.q), catId + ' 영어가 아닌 질문: ' + q.q);
    });
  });
});

/* 튜토리얼 퀴즈 보기 회전이 정답 위치를 흩뿌리는지 */
const positions = new Set();
lessons.forEach((l) => api.prepareTutorialQuiz(l.quiz).forEach((q) => positions.add(q.answer)));
ok(positions.size >= 3, '튜토리얼 정답 위치 분포 ' + [...positions].join(','));

/* 준비 중 메뉴 — v3.5.0 부터 모든 모드에 기본 콘텐츠가 있어 빈 목록이다 */
const soon = api.tutorialSoonModes;
ok(soon.length === 0, '준비 중 메뉴 없음 ' + soon.map((m) => m.label).join(','));
ok(api.tutorialModes.some((m) => m.id === 'song' && m.label === '노래'), '노래 모드 활성');
/* v3.5.0 — 영화·애니메이션·동화까지 7개 모드 모두 기본 콘텐츠를 갖는다 */
ok(api.tutorialModes.length === 7, '튜토리얼 모드 7 (' + api.tutorialModes.length + ')');
ok(api.tutorialModes.filter((m) => m.builtin).length === 7, '기본 콘텐츠 있는 모드 7');
ok(api.tutorialModes.every((m) => m.skipCategory === false), '모든 모드가 카테고리 단계를 거친다');
ok(api.tutorialSoonNote === '콘텐츠를 준비 중이에요. 곧 추가될 예정입니다.', '준비 중 안내 문구');
ok(!soon.some((m) => m.label.indexOf('배우기') >= 0), '준비 중 메뉴 이름에 ‘배우기’ 없음 ' + soon.map((m) => m.label).join(','));
/* v3.5.0 — 새 모드의 카테고리 이름표 */
ok(api.movieCategories.length === 5, '영화 카테고리 5 (' + api.movieCategories.length + ')');
ok(api.animeCategories.length === 5, '애니메이션 카테고리 5 (' + api.animeCategories.length + ')');
ok(api.fairytaleCategories.length === 6, '동화 카테고리 6 (' + api.fairytaleCategories.length + ')');
[...api.movieCategories, ...api.animeCategories, ...api.fairytaleCategories].forEach((c) => {
  ok(!!c.id && !!c.label && !!c.icon && !!c.sub, '새 모드 카테고리 내용 누락 ' + c.id);
});
api.movieCategories.forEach((c) => ok(api.movieLessons().some((l) => l.catId === c.id), '영화 카테고리에 레슨 없음 ' + c.id));
api.animeCategories.forEach((c) => ok(api.animeLessons().some((l) => l.catId === c.id), '애니메이션 카테고리에 레슨 없음 ' + c.id));
api.fairytaleCategories.forEach((c) => ok(api.fairytaleLessons().some((l) => l.catId === c.id), '동화 카테고리에 레슨 없음 ' + c.id));

if (errors.length) {
  console.log('데이터 오류 ' + errors.length + '건');
  errors.slice(0, 30).forEach((e) => console.log(' -', e));
  process.exit(1);
}
/* 사마다 ‘배울 점’ 한 줄 — 손으로 쓴 note 가 없으면 lib/line-note.ts 가 만들어 준다 */
let autoNotes = 0;
let handNotes = 0;
lessons.forEach((l) => {
  api.lessonSets(l).forEach((s) => {
    s.dialog.forEach((d) => {
      const n = api.lineNote(d);
      ok(!!n && !!n.text && n.text.trim().length >= 8, l.id + ' 대사 학습 포인트 누락: ' + d.en);
      ok(!!n.tag, l.id + ' 대사 학습 포인트 태그 누락: ' + d.en);
      if (d.note) handNotes += 1;
      else autoNotes += 1;
    });
  });
});
ok(handNotes >= 18, '손으로 쓴 노래 해설 ' + handNotes);
ok(autoNotes > 2000, '자동 생성 학습 포인트 ' + autoNotes);
api.songLessons[0].dialog.forEach((d) => {
  ok(!!d.note && d.note.trim().length >= 20, '노래 대사 손글 해설: ' + d.en);
  ok(d.en.trim().length > 0 && d.ko.trim().length > 0, '노래 대사 해석: ' + d.en);
});
const songParts = [...new Set(api.songLessons[0].dialog.map((d) => d.part))];
ok(songParts.length === 6, '노래 구간 6개 (' + songParts.join(' / ') + ')');
ok(songParts[0] === 'Ballad Intro' && songParts[5] === 'Outro', '노래 구간 순서 ' + songParts.join(' > '));

console.log('데이터 검증 통과 — 단어 ' + words.length / 2 + '개/' + words.length + '문항 · 패턴 ' + patterns.length / 3 + '개/' + patterns.length + '문항 · 실전 질문 ' + (Object.keys(api.tourExam).reduce((n, c) => n + api.examQuestionsFor('tour', c).length, 0) + Object.keys(api.feelExam).reduce((n, c) => n + api.examQuestionsFor('feel', c).length, 0) + api.opicTypes.reduce((n, t) => n + api.examQuestionsFor('opic', t.id).length, 0)) + ' · 레슨 ' + lessons.length + '개 · 대화 세트 ' + lessons.reduce((n, l) => n + api.lessonSets(l).length, 0) + '세트 · 학습 포인트 ' + (handNotes + autoNotes) + '개(손글 ' + handNotes + '·자동 ' + autoNotes + ')');
