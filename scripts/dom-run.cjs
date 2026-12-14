/* jsdom 으로 빌드된 React 앱을 실제로 눌러 보는 통합 시험 — v2.6.0
   튜토리얼 5단계(대화 세트 전환·전체 듣기) · 단어/문장 패턴 퀴즈 · 표현 복습(오래된 순) · 기록 */
const { JSDOM } = require('jsdom');

const dom = new JSDOM('<!DOCTYPE html><html lang="ko"><body><div id="root"></div></body></html>', {
  url: 'http://localhost:8912/english-speaking/',
  pretendToBeVisual: true,
});

global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.HTMLElement = dom.window.HTMLElement;
global.HTMLTextAreaElement = dom.window.HTMLTextAreaElement;
global.Element = dom.window.Element;
global.Node = dom.window.Node;
global.Event = dom.window.Event;
global.MouseEvent = dom.window.MouseEvent;
global.localStorage = dom.window.localStorage;
global.sessionStorage = dom.window.sessionStorage;
global.requestAnimationFrame = (cb) => setTimeout(cb, 0);
global.cancelAnimationFrame = (id) => clearTimeout(id);
global.IS_REACT_ACT_ENVIRONMENT = false;
dom.window.scrollTo = () => {};

const { mount, api } = require('../tmp/domtest.bundle.cjs');

const results = [];
function check(name, ok, detail) {
  results.push({ name, ok: !!ok, detail: detail || '' });
  if (!ok) console.log('FAIL', name, '|', detail || '');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const wait = () => sleep(25);
const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '<none>');
const all = (sel) => Array.from(document.querySelectorAll(sel));
const has = (t) => document.body.textContent.replace(/\s+/g, ' ').indexOf(t) >= 0;
const btn = (t, scope) => (scope ? Array.from(scope.querySelectorAll('button')).find((b) => text(b).indexOf(t) >= 0) : all('button').find((b) => text(b).indexOf(t) >= 0));
const ls = dom.window.localStorage;

function setTextarea(el, value) {
  const setter = Object.getOwnPropertyDescriptor(dom.window.HTMLTextAreaElement.prototype, 'value').set;
  setter.call(el, value);
  el.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
}

function setInput(el, value) {
  const setter = Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set;
  setter.call(el, value);
  el.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
}

async function click(el) {
  if (!el) throw new Error('요소를 찾지 못했습니다');
  el.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, cancelable: true }));
  await wait();
}

/** 사이드 서랍 열고 그 안의 메뉴를 누른다 */
async function openMenu() {
  const menu = document.querySelector('.menu-btn');
  if (menu) await click(menu);
  const wrap = document.querySelector('.drawer-wrap');
  if (!wrap || !wrap.querySelector('.drawer')) throw new Error('서랍이 열리지 않았습니다');
  return wrap;
}

async function goTo(label) {
  const drawer = await openMenu();
  const target =
    label === '기록'
      ? drawer.querySelector('.dr-me')
      : Array.from(drawer.querySelectorAll('.dr-quick')).find((b) => text(b).indexOf(label) >= 0);
  await click(target);
}

/** 문제 카드의 qid 로 정답 번호를 알아내 그 보기를 누른다 */
async function answerQuiz(card) {
  const qid = card.getAttribute('data-qid');
  const q = api.questionByQid(qid);
  const options = Array.from(card.querySelectorAll('.quiz-opt'));
  await click(options[q.answer]);
  return { qid, q, options };
}

(async () => {
  mount(document.getElementById('root'));
  await sleep(1400);

  /* ---------- 1. 첫 화면 ---------- */
  check('앱 제목', has('영어스피킹'));
  check('첫 화면 = 튜토리얼 학습', text(document.querySelector('.title-row h1')) === '튜토리얼 학습', text(document.querySelector('.title-row h1')));
  check('스텝퍼 5단계', all('.stepper .step-unit').length === 5, String(all('.stepper .step-unit').length));
  check('모드 카드 3개', all('.mode-card').length === 3, String(all('.mode-card').length));
  check('모드 이름', has('관광여행') && has('느낌·경험 말하기') && has('OPIC 시험'));

  /* ---------- 2. 사이드 서랍 구성 ---------- */
  let drawer = await openMenu();
  check('학습 3메뉴', all('.dr-quick-title').map(text).join(',').indexOf('튜토리얼 학습,단어,문장 패턴,실전 모드') === 0, all('.dr-quick-title').map(text).join(','));
  check('복습 필요만 제거', text(drawer).indexOf('복습 필요만') < 0);
  check('실전 기록 메뉴 제거', text(drawer).indexOf('실전 기록') < 0, text(drawer).slice(-160));
  check('표현 복습 메뉴', text(drawer).indexOf('표현 복습') >= 0);
  await click(drawer.querySelector('.drawer-backdrop'));

  /* ---------- 3. 단어 퀴즈 ---------- */
  await goTo('단어');
  check('단어 화면', text(document.querySelector('.title-row h1')) === '단어', text(document.querySelector('.title-row h1')));
  check('단어 필터 3개', all('#tab-words .strip .chip').length === 3, String(all('#tab-words .strip .chip').length));
  const totalWords = api.wordQuestions('all').length;
  const opicWords = api.wordQuestions('opic').length;
  const dailyWords = api.wordQuestions('daily').length;
  check('단어 전체 문항', has('0/' + totalWords), text(document.querySelector('.quiz-status')));
  let card = document.querySelector('.quiz-card');
  check('단어 문제 카드', !!card);
  check('단어 보기 4개', all('.quiz-card .quiz-opt').length === 4, String(all('.quiz-card .quiz-opt').length));
  const firstWord = await answerQuiz(card);
  check('단어 정답 표시', has('정답이에요'));
  check('단어 해설(예문·뜻)', has(firstWord.q.exKo) && has(firstWord.q.exEn), firstWord.q.exKo);
  const wordMark = ls.getItem('eng_word_q_' + firstWord.qid);
  let wordMarkObj = null;
  try {
    wordMarkObj = JSON.parse(wordMark || 'null');
  } catch {
    wordMarkObj = null;
  }
  check('맞힌 단어 저장', !!wordMarkObj && !!wordMarkObj.masteredAt && !!wordMarkObj.lastReviewedAt, String(wordMark));
  check('단어 진행 1문항', has('1/' + totalWords), text(document.querySelector('.quiz-status')));
  await click(btn('다음 문제'));
  const secondCard = document.querySelector('.quiz-card');
  check('다음 단어 문제', !!secondCard && secondCard.getAttribute('data-qid') !== firstWord.qid);
  check('맞힌 문제 재출제 없음', secondCard && secondCard.getAttribute('data-qid') !== firstWord.qid);

  /* 필터 — OPIc 빈출 24단어 × 2 = 48문항 */
  await click(btn('OPIc 빈출', document.querySelector('#tab-words .strip')));
  check('OPIc 필터 문항', has('/' + opicWords), text(document.querySelector('.quiz-status')));
  check('필터 바꾸면 문항 풀 교체', text(document.querySelector('.quiz-status')).indexOf('/' + opicWords) >= 0, text(document.querySelector('.quiz-status')));
  await click(btn('일상·여행 필수', document.querySelector('#tab-words .strip')));
  check('일상 필터 문항', has('/' + dailyWords), text(document.querySelector('.quiz-status')));

  /* ---------- 4. 문장 패턴 퀴즈 3유형 ---------- */
  await goTo('문장 패턴');
  check('패턴 화면', text(document.querySelector('.title-row h1')) === '문장 패턴');
  check('패턴 전체 문항', has('0/' + api.patternQuestions('all').length), text(document.querySelector('.quiz-status')));
  const labels = [];
  for (let i = 0; i < 6; i += 1) {
    const c = document.querySelector('.quiz-card');
    if (!c) break;
    labels.push(text(c.querySelector('.type-badge')));
    await answerQuiz(c);
    check('패턴 해설 표시 ' + i, has('정답이에요'));
    const nextBtn = btn('다음 문제');
    if (nextBtn) await click(nextBtn);
  }
  const uniqLabels = labels.filter((v, i, a) => a.indexOf(v) === i);
  check('패턴 3유형 섞임', uniqLabels.length >= 2, uniqLabels.join(' / '));
  check('패턴 정답 저장', Object.keys(ls).some((k) => k.indexOf('eng_pattern_q_') === 0));

  /* ---------- 5. 표현 복습 — 오래된 순 ---------- */
  await goTo('표현 복습');
  const markOf = (qid) => {
    const prefix = qid.indexOf('w-') === 0 ? 'eng_word_q_' : 'eng_pattern_q_';
    return JSON.parse(ls.getItem(prefix + qid) || '{}');
  };
  const solvedIds = Object.keys(ls)
    .filter((k) => k.indexOf('eng_word_q_') === 0 || k.indexOf('eng_pattern_q_') === 0)
    .map((k) => k.slice(k.indexOf('eng_word_q_') === 0 ? 'eng_word_q_'.length : 'eng_pattern_q_'.length))
    .filter((qid) => !!api.questionByQid(qid));
  check('복습 = 맞힌 문제만', solvedIds.length > 0, String(solvedIds.length));
  const byOldest = solvedIds
    .slice()
    .sort((a, b) => new Date(markOf(a).lastReviewedAt || 0).getTime() - new Date(markOf(b).lastReviewedAt || 0).getTime());
  const reviewCard = document.querySelector('.quiz-card');
  check('복습 카드', !!reviewCard);
  check(
    '복습은 가장 오래된 문제부터',
    reviewCard && byOldest.slice(0, 3).indexOf(reviewCard.getAttribute('data-qid')) >= 0,
    (reviewCard ? reviewCard.getAttribute('data-qid') : '') + ' vs ' + byOldest.slice(0, 3).join(','),
  );
  check('복습 카드에 마지막 학습일', has('마지막 학습일:'), text(reviewCard));
  const reviewQid = reviewCard.getAttribute('data-qid');
  const beforeIso = markOf(reviewQid);
  await sleep(5);
  await answerQuiz(reviewCard);
  const afterIso = markOf(reviewQid);
  check(
    '복습 다시 맞히면 lastReviewedAt 갱신',
    afterIso.lastReviewedAt !== beforeIso.lastReviewedAt && afterIso.masteredAt === beforeIso.masteredAt,
    JSON.stringify(beforeIso) + ' → ' + JSON.stringify(afterIso),
  );

  /* ---------- 6. 튜토리얼 5단계 — 관광여행 ---------- */
  await goTo('튜토리얼 학습');
  await click(btn('관광여행'));
  check('2단계 카테고리 10개', all('.cat-card').length === 10, String(all('.cat-card').length));
  check('카테고리 이름', has('공항·수하물') && has('호텔 체크인·요청') && has('현지인 스몰토크'));
  await click(btn('호텔 체크인·요청', document.querySelector('.cat-grid')));
  await wait();
  const hotelLesson = api.tourLessons.find((l) => l.catId === 'hotel');
  check('3단계 장면 배경 SVG', !!document.querySelector('.scene-art'), 'scene-art');
  check('3단계 이름 = 말풍선 위 한 줄', text(document.querySelector('.turn-dialog .bubble-who')) === hotelLesson.roles.a, text(document.querySelector('.turn-dialog .bubble-who')));
  check('역할 태그(중복 노출) 없음', !document.querySelector('.role-row') && !document.querySelector('.role-chip'));
  check('대화 진행 1 / 6', has('1 / 6'), text(document.querySelector('.dialog-progress')));
  check('대사 한 개만', all('.turn-dialog .bubble-row').length === 1, String(all('.turn-dialog .bubble-row').length));
  check('한국어 숨김 기본', all('.turn-dialog .bubble-ko').length === 0);
  await click(btn('Next'));
  check('Next → 2 / 6', has('2 / 6'), text(document.querySelector('.dialog-progress')));
  check('Next → 두 대사', all('.turn-dialog .bubble-row').length === 2, String(all('.turn-dialog .bubble-row').length));
  await click(btn('한국어 보기'));
  check('한국어 보기 켜짐', all('.turn-dialog .bubble-ko').length === 2, String(all('.turn-dialog .bubble-ko').length));
  await click(btn('한국어 숨기기'));
  check('한국어 다시 숨김', all('.turn-dialog .bubble-ko').length === 0);
  await click(btn('‹ Prev'));
  check('Prev → 1 / 6', has('1 / 6'), text(document.querySelector('.dialog-progress')));
  for (let i = 0; i < 5; i += 1) {
    const next = btn('Next');
    if (next && !next.disabled) await click(next);
  }
  check('마지막 대사 6 / 6', has('6 / 6'), text(document.querySelector('.dialog-progress')));
  check('대화 끝나면 핵심 설명', !!document.querySelector('.notes-card'));
  check('핵심 설명 4개', all('.notes-card .note-list li').length === 4, String(all('.notes-card .note-list li').length));
  check('핵심 설명 태그', has('패턴') && has('관사'), text(document.querySelector('.notes-card')));

  /* ---------- 6-1. 다른 대화로 바꾸기 — 개념·연습·실전이 함께 바뀐다 ---------- */
  const hotelSets = api.lessonSets(hotelLesson);
  check('대화 세트 3개', hotelSets.length === 3, String(hotelSets.length));
  check('대화 1 / 3 표시', has('1 / 3'), text(document.querySelector('.set-count')));
  const sceneBefore = text(document.querySelector('.scene-desc'));
  await click(document.querySelector('.set-switch .set-btn'));
  check('다른 대화 → 2 / 3', has('2 / 3'), text(document.querySelector('.set-count')));
  check('다른 대화 → 장면이 바뀐다', text(document.querySelector('.scene-desc')) !== sceneBefore && has(hotelSets[1].scene.slice(0, 14)), text(document.querySelector('.scene-desc')));
  check('다른 대화 → 대화 처음부터', has('1 / 6'), text(document.querySelector('.dialog-progress')));
  check('다른 대화 → 그 세트의 첫 대사', has(hotelSets[1].dialog[0].en.slice(0, 20)), text(document.querySelector('.turn-dialog')));
  await click(document.querySelector('.set-switch .set-btn'));
  check('다시 누르면 3 / 3', has('3 / 3'), text(document.querySelector('.set-count')));
  await click(document.querySelector('.set-switch .set-btn'));
  check('한 바퀴 돌면 1 / 3', has('1 / 3'), text(document.querySelector('.set-count')));
  await click(document.querySelector('.set-switch .set-btn'));

  /* ---------- 6-2. 전체 듣기 — 한 대사씩 자동으로 넘어간다 ---------- */
  const synth = {
    speaking: false,
    speak(u) {
      synth.speaking = true;
      setTimeout(() => {
        synth.speaking = false;
        if (u && u.onend) u.onend();
      }, 30);
    },
    cancel() {
      synth.speaking = false;
    },
    getVoices() {
      return [];
    },
  };
  dom.window.speechSynthesis = synth;
  global.SpeechSynthesisUtterance = function (text) {
    this.text = text;
    this.lang = 'en-US';
    this.rate = 1;
  };
  await click(btn('전체 듣기'));
  check('전체 듣기 → 정지 버튼', has('정지') && !!document.querySelector('.dialog-play-btn.is-on'), text(document.querySelector('.dialog-play-btn')));
  await sleep(120);
  const autoProgress = text(document.querySelector('.dialog-progress'));
  check('전체 듣기 → 다음 대사로 자동 진행', autoProgress !== '1 / 6', autoProgress);
  const playingBubbles = all('.turn-dialog .bubble-row').length;
  check('자동 진행 → 말풍선이 이어서 쌓임', playingBubbles > 1, String(playingBubbles));
  await click(btn('정지'));
  const stoppedAt = text(document.querySelector('.dialog-progress'));
  const stoppedBubbles = all('.turn-dialog .bubble-row').length;
  await sleep(140);
  check('정지하면 그 자리에서 멈춤', text(document.querySelector('.dialog-progress')) === stoppedAt && all('.turn-dialog .bubble-row').length === stoppedBubbles, stoppedAt + ' → ' + text(document.querySelector('.dialog-progress')));
  check('정지 → 전체 듣기 버튼으로', has('전체 듣기'), text(document.querySelector('.dialog-play-btn')));
  delete global.SpeechSynthesisUtterance;
  delete dom.window.speechSynthesis;

  /* 4단계 연습 — 고른 세트(2/3)의 문항이어야 한다 */
  const tourSet = hotelSets[1];
  await click(btn('다음 단계 · 연습하기'));
  check('연습 문항 3개', all('.turn-quiz').length === 3, String(all('.turn-quiz').length));
  check('연습도 같은 세트', has(tourSet.quiz[0].q.slice(0, 16)), text(document.querySelector('.turn-quiz')));
  check('연습 화면에 세트 표시', has('2 / 3'), text(document.querySelector('#tab-course .set-switch')));
  const prepared = api.prepareTutorialQuiz(tourSet.quiz);
  for (let i = 0; i < prepared.length; i += 1) {
    const item = document.querySelectorAll('.turn-quiz')[i];
    const opts = item.querySelectorAll('.quiz-opt');
    check('연습 보기 4개 ' + i, opts.length === 4, String(opts.length));
    await click(opts[prepared[i].answer]);
    check('연습 즉시 해설 ' + i, text(item).indexOf('정답') >= 0 && text(item).indexOf(prepared[i].why.slice(0, 12)) >= 0, text(item).slice(0, 90));
  }
  check('연습 정답 3', has('정답 3'), text(document.querySelector('.course-head')));

  /* 5단계 실전 */
  await click(btn('다음 단계 · 실전 문제'));
  check('실전 질문 = 같은 세트', has(tourSet.real.qEn.slice(0, 20)), text(document.querySelector('.exam-q')));
  check('실전 질문은 영어만', !document.querySelector('#tab-course .exam-q-block .course-ko'));
  check('질문 도구는 우측 상단 아이콘 2개', all('.exam-q-tools .q-ico').length === 2, String(all('.exam-q-tools .q-ico').length));
  check('듣기 아이콘 aria-label', document.querySelector('.exam-q-tools .q-play').getAttribute('aria-label') === '질문 듣기');
  check('한국어 아이콘 = 한', text(document.querySelector('.exam-q-tools .q-ko')) === '한', text(document.querySelector('.exam-q-tools .q-ko')));
  check('천천히 듣기 제거', !has('0.8x'));
  await click(document.querySelector('.exam-q-tools .q-ko'));
  check('질문 한국어 보기', text(document.querySelector('.exam-q-block')).indexOf(tourSet.real.qKo.slice(0, 12)) >= 0, text(document.querySelector('.exam-q-block')).slice(0, 60));
  check('한국어 아이콘 켜짐 표시', !!document.querySelector('.exam-q-tools .q-ko.is-on'));
  await click(document.querySelector('.exam-q-tools .q-ko'));
  check('질문 한국어 숨기기', !document.querySelector('#tab-course .exam-q-block .course-ko'));
  check('답변은 기록 화면으로 안내', has('기록 → 튜토리얼 답변'), text(document.querySelector('.exam-hint')));

  /* ---------- 6-3. 한→영 도우미 (구글 번역) ---------- */
  const trCalls = [];
  const okFetch = async (url) => {
    trCalls.push(String(url));
    return { ok: true, json: async () => [[['Could I change rooms?', '방을 바꿀 수 있을까요?', null, null]], null, 'ko'] };
  };
  global.fetch = okFetch;
  dom.window.fetch = okFetch;
  await click(btn('한→영 단어·표현 도우미'));
  check('도우미 펼침', !!document.querySelector('.tr-body'));
  setInput(document.querySelector('.tr-input'), '방을 바꿀 수 있을까요?');
  await wait();
  await click(btn('번역하기'));
  await sleep(60);
  check('구글 번역 호출', trCalls.length === 1 && trCalls[0].indexOf('translate.googleapis.com') > 0, trCalls[0] || 'none');
  check('번역 결과 표시', has('Could I change rooms?'), text(document.querySelector('.tr-result')));
  check('번역 결과 듣기·넣기 버튼', has('듣기') && has('내 답변에 넣기'), text(document.querySelector('.tr-acts')));
  await click(btn('내 답변에 넣기'));
  await wait();
  check('답변에 번역 넣기', (document.querySelector('.exam-answer').value || '').indexOf('Could I change rooms?') >= 0, document.querySelector('.exam-answer').value);

  const badFetch = async () => {
    throw new Error('network');
  };
  global.fetch = badFetch;
  dom.window.fetch = badFetch;
  setInput(document.querySelector('.tr-input'), '따로 계산해 주세요');
  await wait();
  await click(btn('번역하기'));
  await sleep(60);
  const trLink = Array.from(document.querySelectorAll('.tr-fail a')).find((a) => (a.getAttribute('href') || '').indexOf('translate.google.com') > 0);
  check('번역 실패 → 구글 번역 새 탭 안내', !!trLink, trLink ? trLink.getAttribute('href').slice(0, 60) : text(document.querySelector('.tr-fail')));
  delete global.fetch;
  delete dom.window.fetch;
  setTextarea(document.querySelector('.exam-answer'), 'I have a reservation under the name Kim, and could I get a quiet room?');
  await wait();
  await click(btn('답변 제출하고 기록에 남기기'));
  const tutLog = JSON.parse(ls.getItem('eng_tutorial_log') || '[]');
  check('실전 답변 저장', tutLog.length === 1 && tutLog[0].answer.indexOf('quiet room') >= 0, JSON.stringify(tutLog[0] || {}).slice(0, 120));
  check('저장 항목 = 질문·모드·카테고리·날짜', tutLog[0].mode === 'tour' && tutLog[0].modeLabel === '관광여행' && tutLog[0].catLabel === '호텔 체크인·요청' && typeof tutLog[0].at === 'number', JSON.stringify(tutLog[0] || {}).slice(0, 200));
  check('실전 화면에는 답변 목록을 두지 않는다', !document.querySelector('#tab-course .tut-log'), 'tut-log');
  const promptLink = Array.from(document.querySelectorAll('a')).find((a) => (a.getAttribute('href') || '').indexOf('prompt:') === 0);
  check('피클 AI 검토 링크', !!promptLink, promptLink ? promptLink.getAttribute('href') : 'none');

  /* ---------- 7. 느낌·경험 — 카테고리 생략 ---------- */
  await click(all('.stepper .step-btn')[0]);
  await click(btn('느낌·경험 말하기'));
  check('느낌·경험은 바로 개념', has('1 / 6') && !!document.querySelector('.scene-art'), text(document.querySelector('.dialog-progress')));
  check('스텝퍼 카테고리 생략 표시', !!document.querySelector('.step-unit.is-skip'), 'is-skip');
  check('느낌 첫 대사 이름 = 나', text(document.querySelector('.turn-dialog .bubble-who')) === '나', text(document.querySelector('.turn-dialog .bubble-who')));
  await click(btn('Next'));
  check('느낌 상대 이름 = Jenny(친구)', all('.turn-dialog .bubble-who').map(text).indexOf('Jenny(친구)') >= 0, all('.turn-dialog .bubble-who').map(text).join(','));

  /* ---------- 8. OPIC — 유형 × 상황 ---------- */
  await click(all('.stepper .step-btn')[0]);
  await click(btn('OPIC 시험'));
  check('OPIC 유형 6 + 상황 6', all('#tab-course .course-pick').length === 12, String(all('#tab-course .course-pick').length));
  await click(btn('과거 경험', document.querySelector('.course-list')));
  const lists = all('#tab-course .course-list');
  await click(btn('국내·해외여행', lists[1]));
  await click(btn('다음 단계 · 개념 보기'));
  check('OPIC 조합 레슨', has('국내·해외여행 · 과거 경험'), text(document.querySelector('.scene-title')));
  check('OPIC 면접관 이름', text(document.querySelector('.turn-dialog .bubble-who')) === 'Ava(면접관)', text(document.querySelector('.turn-dialog .bubble-who')));
  check('면접관 질문은 왼쪽 말풍선', !!document.querySelector('.turn-dialog .bubble-row.is-you'));
  await click(btn('Next'));
  check('내 답변은 오른쪽 파란 말풍선', !!document.querySelector('.turn-dialog .bubble-row.is-me') && all('.turn-dialog .bubble-row.is-me').length === 1);

  /* ---------- 9. 기록 ---------- */
  await goTo('기록');
  const drawerNow = await openMenu();
  check('사이드 메뉴 이름 = 기록', text(drawerNow.querySelector('.dr-sec[aria-label="기록"] .dr-label')).indexOf('기록') >= 0, text(drawerNow.querySelector('.dr-sec[aria-label="기록"] .dr-label')));
  await click(document.querySelector('.drawer-backdrop'));
  check('기록 화면 제목', text(document.querySelector('.title-row h1')) === '기록', text(document.querySelector('.title-row h1')));
  check('기록 세그먼트 3개', all('#tab-stats .seg-btn').length === 3, String(all('#tab-stats .seg-btn').length));
  check('맞힌 단어 목록', has('맞힌 단어'));
  check('맞힌 날짜 표시', /\d{4}-\d{2}-\d{2}/.test(text(document.querySelector('.master-list'))), text(document.querySelector('.master-list')).slice(0, 80));
  check('맞힌 문장 패턴 목록', has('맞힌 문장 패턴'));
  await click(btn('튜토리얼 답변', document.querySelector('#tab-stats .seg-row')));
  check('튜토리얼 답변 세그먼트', has('quiet room'), text(document.querySelector('#tab-stats')).slice(0, 200));
  await click(btn('실전 기록', document.querySelector('#tab-stats .seg-row')));
  check('실전 기록 세그먼트', has('실전 기록 0건'), text(document.querySelector('#tab-stats')).slice(0, 160));

  /* ---------- 10. 초기화 (단어 화면에서 그 종류만) ---------- */
  await goTo('단어');
  await click(btn('맞힌 단어 문제 초기화'));
  await click(btn('정말 초기화'));
  check('단어 초기화', !Object.keys(ls).some((k) => k.indexOf('eng_word_q_') === 0), Object.keys(ls).filter((k) => k.indexOf('eng_') === 0).join(','));
  check('패턴 기록 유지', Object.keys(ls).some((k) => k.indexOf('eng_pattern_q_') === 0));

  /* ---------- 11. 음성 실패 안내 (jsdom 에는 speechSynthesis 가 없다) ---------- */
  await click(document.querySelector('.quiz-card .bubble-play'));
  check('음성 실패 안내', has('음성을 재생하지 못했어요.'), text(document.querySelector('.toast')));

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  if (failed.length) {
    console.log('실패 목록:');
    failed.forEach((f) => console.log(' -', f.name, '|', f.detail));
    process.exit(1);
  }
})();
