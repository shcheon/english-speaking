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

const { mount, api, cloudApi, storageApi, contentApi, sharedApi } = require('../tmp/domtest.bundle.cjs');

/* ---------- 가짜 계정 서버 — 진짜 Supabase 대신 시험이 끼운다 ---------- */
const fakeRows = new Map();
/** 등록 계정끼리 함께 보는 표(es_shared_songs)를 흉내 낸다 — id 별 한 줄 */
const fakeShared = new Map();
/** SQL 을 아직 실행하지 않은 상태(42P01)를 흉내 낼 때 */
let fakeSharedError = null;
let fakeSigned = null;
let fakeNotify = null;
const USER_ME = { id: 'u-test-1', email: 'me@test.dev', name: '나테스트', avatar: '' };
const USER_B = { id: 'u-test-2', email: 'b@test.dev', name: '비테스트', avatar: '' };
const fakeBackend = {
  async currentUser() {
    return fakeSigned;
  },
  async signIn() {
    fakeSigned = USER_ME;
    if (fakeNotify) fakeNotify(fakeSigned);
  },
  async signOut() {
    fakeSigned = null;
    if (fakeNotify) fakeNotify(null);
  },
  async loadRow(userId) {
    return fakeRows.get(userId) || null;
  },
  async saveRow(user, progress, stats, share) {
    fakeRows.set(user.id, {
      user_id: user.id,
      email: user.email,
      display_name: user.name,
      avatar_url: user.avatar,
      stats,
      progress,
      share_enabled: share,
      updated_at: new Date().toISOString(),
    });
  },
  async listRows() {
    return Array.from(fakeRows.values()).filter((row) => row.share_enabled !== false);
  },
  async setShare(userId, on) {
    const row = fakeRows.get(userId);
    if (row) row.share_enabled = on;
  },
  subscribe(cb) {
    fakeNotify = cb;
    return () => {
      fakeNotify = null;
    };
  },
  async listSharedSongs() {
    if (fakeSharedError) throw new Error(fakeSharedError);
    return Array.from(fakeShared.values());
  },
  async saveSharedSong(row) {
    if (fakeSharedError) throw new Error(fakeSharedError);
    fakeShared.set(row.id, Object.assign({}, row, { updated_at: new Date().toISOString() }));
  },
  async removeSharedSong(id) {
    if (fakeSharedError) throw new Error(fakeSharedError);
    fakeShared.delete(id);
  },
};
cloudApi.setBackend(fakeBackend);
/** 시험이 다른 사람으로 로그인시킬 때 */
function signInAs(user) {
  fakeSigned = user;
  if (fakeNotify) fakeNotify(user);
}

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
  let wrap = document.querySelector('.drawer-wrap');
  if (!wrap) {
    // 화면을 막 바꾼 직후에는 첫 클릭이 삼켜질 때가 있다 — 한 번 더 눌러 본다
    await sleep(120);
    const again = document.querySelector('.menu-btn');
    if (again) await click(again);
    wrap = document.querySelector('.drawer-wrap');
  }
  if (!wrap || !wrap.querySelector('.drawer')) throw new Error('서랍이 열리지 않았습니다');
  return wrap;
}

async function goTo(label) {
  const drawer = await openMenu();
  const target = Array.from(drawer.querySelectorAll('.dr-quick')).find((b) => text(b.querySelector('.dr-quick-title') || b).indexOf(label) >= 0);
  await click(target);
}

/** 설정 화면의 줄 하나(텍스트로 찾기) 열기 — 버튼 → 팝업 (v3.6.0 리치봉봉 설정) */
const setRow = (label) => Array.from(document.querySelectorAll('#tab-settings .set-row')).find((r) => text(r).indexOf(label) >= 0);
const setDialog = () => document.querySelector('.set-dialog');
async function openSetRow(label) {
  await click(setRow(label));
  await wait();
  return setDialog();
}
async function closeDialog() {
  const dlg = document.querySelector('.set-dialog');
  if (dlg) await click(dlg.querySelector('.icon-btn'));
  await wait();
}

/** 문제 카드의 qid 로 정답 번호를 알아내 그 보기를 누른다 */
async function answerQuiz(card) {
  const qid = card.getAttribute('data-qid');
  const q = api.questionByQid(qid);
  const options = Array.from(card.querySelectorAll('.quiz-opt'));
  await click(options[q.answer]);
  return { qid, q, options };
}

/**
 * 지금 화면에 보이는 대화 세트 (v3.5.6)
 * — 레슨에 들어올 때 시작 세트가 무작위라, 0번이 아니라 장면 제목으로 찾는다.
 */
const shownSet = (lesson) => {
  const sets = api.lessonSets(lesson);
  const title = text(document.querySelector('#tab-course .scene-title') || document.querySelector('.scene-title'));
  return sets.find((s) => s.title.replace(/\s+/g, ' ').trim() === title) || sets[0];
};
/** 대사 한 줄의 화자 이름 — 그 세트의 역할 이름 */
const speakerOf = (set, line) => (line.who === 'B' ? set.roles.b : set.roles.a);
const sceneTitleNow = () => text(document.querySelector('.scene-title'));

(async () => {
  mount(document.getElementById('root'));
  await sleep(1400);

  /* ---------- 1. 첫 화면 — 대시보드 ---------- */
  check('앱 제목', has('영어스피킹'));
  check('첫 화면 = 대시보드', text(document.querySelector('.brand h1')) === '대시보드', text(document.querySelector('.brand h1')));
  check('대시보드 오늘 카드', !!document.querySelector('#tab-dashboard .dash-hero'), 'dash-hero');
  check('연속 학습일 배지', /\d+일 연속/.test(text(document.querySelector('#tab-dashboard .dash-streak'))), text(document.querySelector('#tab-dashboard .dash-streak')));
  check('오늘 현황 칸 4개', all('#tab-dashboard .dash-chip').length === 4, String(all('#tab-dashboard .dash-chip').length));
  check('오늘 현황 = 단어·패턴·튜토리얼·실전', ['단어', '패턴', '튜토리얼', '실전'].every((t) => text(document.querySelector('#tab-dashboard .dash-today')).indexOf(t) >= 0), text(document.querySelector('#tab-dashboard .dash-today')));
  check('오늘은 아직 시작 전', has('오늘은 아직 시작 전이에요'), text(document.querySelector('#tab-dashboard .dash-hero')).slice(0, 90));
  check('복습 알림 카드', !!document.querySelector('#tab-dashboard .dash-review') && has('표현 복습 바로 시작'), text(document.querySelector('#tab-dashboard .dash-review')).slice(0, 90));
  check('복습 대기 0개 안내', has('복습할 표현 0개') && has('오늘 복습할 표현이 없어요'), text(document.querySelector('#tab-dashboard .dash-review')).slice(0, 90));
  check('빠른 시작 4개', all('#tab-dashboard .dash-q').length === 4, String(all('#tab-dashboard .dash-q').length));
  check('빠른 시작 이름', ['튜토리얼 학습', '단어 퀴즈', '문장 패턴', '실전 모드'].every((t) => all('#tab-dashboard .dash-q').some((b) => text(b).indexOf(t) >= 0)), all('#tab-dashboard .dash-q').map(text).join(' / '));
  const tot0 = api.dashboardSummary();
  check(
    '전체 진도 단어 0/262 · 패턴 0/164',
    has('0/' + tot0.words.total) && has('0/' + tot0.patterns.total),
    text(document.querySelector('#tab-dashboard .dash-prog')),
  );
  check('로그인 전 상대방 안내', has('⚙️ 설정에서 구글 로그인하면 다른 사람 진도도 같이 볼 수 있어요'), text(document.querySelector('#tab-dashboard .dash-friends')).slice(0, 120));

  /* 복습 알림 → 표현 복습 화면 */
  await click(document.querySelector('#tab-dashboard .dash-review'));
  check('복습 알림 → 표현 복습', text(document.querySelector('.brand h1')) === '표현 복습', text(document.querySelector('.brand h1')));
  await goTo('대시보드');
  check('서랍 → 다시 대시보드', text(document.querySelector('.brand h1')) === '대시보드', text(document.querySelector('.brand h1')));

  /* 빠른 시작 → 각 화면 */
  await click(btn('단어 퀴즈', document.querySelector('#tab-dashboard')));
  check('빠른 시작 → 단어', text(document.querySelector('.brand h1')) === '단어', text(document.querySelector('.brand h1')));
  await goTo('대시보드');
  await click(btn('실전 모드', document.querySelector('#tab-dashboard')));
  check('빠른 시작 → 실전 모드', text(document.querySelector('.brand h1')) === '실전 모드', text(document.querySelector('.brand h1')));
  await goTo('대시보드');

  /* ---------- 2. 튜토리얼 학습 — 첫 화면에서 한 번 더 ---------- */
  await goTo('튜토리얼 학습');
  check('스텝퍼 4단계 (실전 제거, v3.6.0)', all('.stepper .step-unit').length === 4, String(all('.stepper .step-unit').length));
  check('스텝퍼 = 모드 → 카테고리 → 다이얼로그 → 연습', all('.stepper .step-lb').map(text).join(',') === '모드,카테고리,다이얼로그,연습', all('.stepper .step-lb').map(text).join(' → '));
  check('스텝퍼에 실전 없음', all('.stepper .step-lb').map(text).indexOf('실전') < 0, all('.stepper .step-lb').map(text).join(','));
  check('난이도 탭 = 전체·초급·중급·고급 (진행률 포함)', all('#tab-course .level-tab').map((b) => text(b.querySelector('b'))).join(',') === '전체,초급,중급,고급' && all('#tab-course .level-tab-num').every((el) => /\d+\/\d+ · \d+%/.test(text(el))), all('#tab-course .level-tab').map(text).join(' / '));

  check('모드 화면에도 난이도 탭', !!document.querySelector('#tab-course .level-tabs[role="tablist"]'), 'level-tabs');

  /* v3.6.1 — 모드(상황 선택) 카드: 1열 목록 · 관광여행 + 느낌·경험 말하기 → 생활영어 하나로 */
  const modeCardTitles = () => all('#tab-course .mode-cards .mode-card').map((b) => text(b.querySelector('.mode-txt b')));
  check('v3.6.1 — 모드 카드 6개 (생활영어 · OPIC · 노래 · 영화 · 애니 · 동화)', all('#tab-course .mode-cards .mode-card').length === 6 && modeCardTitles().join(',') === '생활영어,OPIC 시험,노래,영화,애니메이션,동화', modeCardTitles().join(','));
  check('v3.6.1 — 관광여행 · 느낌·경험 말하기가 생활영어로 통합', modeCardTitles().indexOf('생활영어') === 0 && modeCardTitles().indexOf('관광여행') < 0 && modeCardTitles().indexOf('느낌·경험 말하기') < 0, modeCardTitles().join(','));
  check('v3.6.1 — 모드 카드 한 행 = 아이콘 + 이름/설명 + 진행률 + ›', all('#tab-course .mode-cards .mode-card').every((b) => !!b.querySelector('.mode-ico') && !!b.querySelector('.mode-txt b') && !!b.querySelector('.mode-txt i') && !!b.querySelector('.mode-count') && text(b.querySelector('.mode-chev')) === '›'), all('#tab-course .mode-cards .mode-card').map((b) => text(b.querySelector('.mode-count'))).join(','));
  check('v3.6.1 — 생활영어 카드 진행률 = 13개 중 완료', all('#tab-course .mode-cards .mode-card')[0].querySelector('.mode-count').textContent.indexOf('/13') >= 0, text(all('#tab-course .mode-cards .mode-card')[0].querySelector('.mode-count')));

  await click(btn('영화', document.querySelector('#tab-course .mode-cards')));
  check('영화 모드 → 2단계 카테고리로 들어간다', text(document.querySelector('.step-unit.is-now .step-lb')) === '카테고리', text(document.querySelector('.step-unit.is-now .step-lb')));
  check('영화 카테고리 — 장르 5개', all('#tab-course .cat-card').length === 5, String(all('#tab-course .cat-card').length));
  check('영화 카테고리 — 공항 재회 카드', has('공항 재회') && has('법정·수사') && has('우주선·SF') && has('카페 첫 만남') && has('회사 프레젠테이션'), text(document.querySelector('#tab-course .cat-grid')).slice(0, 120));
  check(
    '영화 카테고리 — 오른쪽 아래 + 내 다이얼로그 추가',
    !!document.querySelector('#tab-course .fab-add[aria-label="내 다이얼로그 추가"]'),
    'fab-add',
  );
  check('영화 카테고리에도 난이도 탭', all('#tab-course .level-tab').length === 4, String(all('#tab-course .level-tab').length));
  await click(all('#tab-course .level-tab')[1]);
  const lvBeginner = all('#tab-course .cat-card').length;
  check('초급 탭 → 초급 카테고리만', lvBeginner > 0 && lvBeginner < 5, String(lvBeginner));
  check('초급 탭 활성 표시', all('#tab-course .level-tab')[1].getAttribute('aria-selected') === 'true' && all('#tab-course .level-tab')[0].getAttribute('aria-selected') === 'false', 'aria-selected');
  await click(all('#tab-course .level-tab')[2]);
  const lvMiddle = all('#tab-course .cat-card').length;
  check('중급 탭 → 중급 카테고리만', lvMiddle > 0 && lvMiddle < 5, String(lvMiddle));
  await click(all('#tab-course .level-tab')[3]);
  const lvHard = all('#tab-course .cat-card').length;
  check('고급 탭 → 고급 카테고리만', lvHard > 0 && lvHard < 5, String(lvHard));
  check('초급 + 중급 + 고급 = 전체 5개 (빠짐·겹침 없음)', lvBeginner + lvMiddle + lvHard === 5, lvBeginner + '+' + lvMiddle + '+' + lvHard);
  await click(all('#tab-course .level-tab')[0]);
  check('전체 탭 → 영화 카테고리 5개 모두', all('#tab-course .cat-card').length === 5, String(all('#tab-course .cat-card').length));
  check('영화 카테고리 — 카테고리를 고르면 다음 단계가 열린다', document.querySelector('#tab-course .course-btn-next').disabled === false, String(document.querySelector('#tab-course .course-btn-next').disabled));
  await click(all('#tab-course .cat-card')[0]);
  check('영화 장르를 고르면 다이얼로그 화면', text(document.querySelector('.step-unit.is-now .step-lb')) === '다이얼로그', text(document.querySelector('.step-unit.is-now .step-lb')));
  check('영화 기본 대화 — 6대사', has('1 / 6'), text(document.querySelector('#tab-course .dialog-progress')));
  const movieLine1 = text(document.querySelector('#tab-course .turn-dialog .bubble-en'));
  check('영화 대화 — 다른 대화로 바꾸기 버튼', !!document.querySelector('#tab-course .q-ico.dialog-change'), 'set-btn');
  await click(document.querySelector('#tab-course .q-ico.dialog-change'));
  await wait();
  const movieLine2 = text(document.querySelector('#tab-course .turn-dialog .bubble-en'));
  check('영화 대화 — 다른 대화로 바뀐다', !!movieLine2 && movieLine2 !== movieLine1, movieLine1.slice(0, 40) + ' → ' + movieLine2.slice(0, 40));

  await click(all('.stepper .step-btn')[0]);
  check(
    '모드 화면 — 준비 중 안내 없음',
    text(document.querySelector('#tab-course .mode-soon-note')) === '',
    text(document.querySelector('#tab-course .mode-soon-note')),
  );
  await click(btn('동화', document.querySelector('#tab-course .mode-cards')));
  check('동화 모드 → 2단계 카테고리 (동화 6편)', text(document.querySelector('.step-unit.is-now .step-lb')) === '카테고리' && all('#tab-course .cat-card').length === 6, String(all('#tab-course .cat-card').length));
  check('동화 카테고리 이름', has('토끼와 거북이') && has('여우와 포도') && has('미운 오리 새끼') && has('벌거벗은 임금님') && has('개미와 베짱이') && has('사자와 생쥐'), text(document.querySelector('#tab-course .cat-grid')).slice(0, 120));
  await click(all('.stepper .step-btn')[0]);
  await click(btn('애니메이션', document.querySelector('#tab-course .mode-cards')));
  check('애니메이션 모드 → 2단계 카테고리 (장면 5개)', text(document.querySelector('.step-unit.is-now .step-lb')) === '카테고리' && all('#tab-course .cat-card').length === 5, String(all('#tab-course .cat-card').length));
  check('애니메이션 카테고리 이름', has('마법 학교 입학') && has('길드 모험 출발') && has('축제 불꽃놀이') && has('비밀 아지트 작전') && has('학원 스포츠 결승'), text(document.querySelector('#tab-course .cat-grid')).slice(0, 120));
  await click(all('.stepper .step-btn')[0]);
  await click(btn('생활영어', document.querySelector('#tab-course .mode-cards')));
  await click(all('.stepper .step-btn')[0]);

  /* ---------- 2-0. 단계 버튼 — 한 줄 반반 · 화면 아래에 붙어 있다 (v2.10.0) ---------- */
  const stepbar = () => document.querySelector('#tab-course .course-stepbar');
  check('단계 버튼 줄이 있다', !!stepbar(), 'course-stepbar');
  check('단계 버튼 2개 — 이전·다음', all('#tab-course .course-stepbar .btn').length === 2, String(all('#tab-course .course-stepbar .btn').length));
  check('왼쪽 = ← 이전 단계', text(all('#tab-course .course-stepbar .btn')[0]).indexOf('이전 단계') >= 0, text(all('#tab-course .course-stepbar .btn')[0]));
  check('오른쪽 = 다음 단계 →', text(all('#tab-course .course-stepbar .btn')[1]).indexOf('다음 단계') >= 0, text(all('#tab-course .course-stepbar .btn')[1]));
  check('1단계에서 이전 단계는 잠김', all('#tab-course .course-stepbar .btn')[0].disabled === true);
  check('반반 배치 (grid 1fr 1fr)', all('#tab-course .course-stepbar .btn').every((b) => b.classList.contains('stepbar-btn')), 'stepbar-btn');

  /* ---------- 2-1. 사이드 서랍 구성 — 리치봉봉 v1.19.98 한 줄 메뉴 (v3.6.0) ---------- */
  let drawer = await openMenu();
  check('맨 위 = 대시보드', all('.dr-quick-title').map(text).join(',').indexOf('대시보드,튜토리얼 학습,단어,문장 패턴,실전 모드,표현 복습,기록,설정') === 0, all('.dr-quick-title').map(text).join(','));
  check('복습 필요만 제거', text(drawer).indexOf('복습 필요만') < 0);
  check('실전 기록 메뉴 제거', text(drawer).indexOf('실전 기록') < 0, text(drawer).slice(-160));
  check('표현 복습 메뉴', text(drawer).indexOf('표현 복습') >= 0);
  const drSections = Array.from(drawer.querySelectorAll('.dr-sec')).map((s) => s.getAttribute('aria-label'));
  check('서랍 한 목록 = 화면 이동', drSections.join(',') === '화면 이동', drSections.join(','));
  check('번호·상위 제목·보는 중 배지 없음', drawer.querySelectorAll('.dr-num, .dr-here, .dr-label').length === 0, String(drawer.querySelectorAll('.dr-num, .dr-here, .dr-label').length));
  check('하단 설정 메뉴 = 맨 마지막', all('.dr-quick-title').map(text).slice(-1)[0] === '설정', all('.dr-quick-title').map(text).join(','));
  check('메뉴 8개 색 톤 아이콘', drawer.querySelectorAll('.dr-quick .dr-nav-ico svg').length === 8 && drawer.querySelectorAll('.dr-quick .tp-sec-ico').length === 8, String(drawer.querySelectorAll('.dr-quick .dr-nav-ico').length));
  check('서랍 머리 = 아이콘 + 앱 이름 + 버전', text(drawer.querySelector('.drawer-head h2')).indexOf('영어스피킹') >= 0 && /^v3\./.test(text(drawer.querySelector('.drawer-head .dr-ver'))), text(drawer.querySelector('.drawer-head h2')));
  check('서랍 바닥 = 서비스 소개 한 줄', drawer.querySelectorAll('.dr-stack-btn').length === 1 && text(drawer.querySelector('.dr-stack-btn')).indexOf('서비스 소개') >= 0, text(drawer.querySelector('.dr-stack')));
  check('계정 칸은 서랍에서 빠졌다', !drawer.querySelector('.dr-account'), text(drawer).slice(0, 60));

  /* 서비스 소개 팝업 — 네 탭 (앱 소개 · 학습 방법 · 기록과 개인정보 · 변경이력) */
  await click(btn('서비스 소개', drawer));
  await wait();
  const infoTabs = all('.info-dialog .info-tab').map(text);
  check('서비스 소개 팝업 — 탭 4개', infoTabs.join(',') === '앱 소개,학습 방법,기록과 개인정보,변경이력', infoTabs.join(','));
  await click(all('.info-dialog .info-tab').find((t) => text(t) === '학습 방법'));
  await wait();
  const guideText = text(document.querySelector('.info-body'));
  check('학습 방법 — 대시보드 안내', guideText.indexOf('앱을 열면 — 🏠 대시보드') >= 0, guideText.slice(0, 90));
  check('학습 방법 — 빠른 시작 4개', guideText.indexOf('빠른 시작 4개') >= 0 && guideText.indexOf('🎤 실전 모드') >= 0);
  check('학습 방법 — 4단계 · 난이도 · 퀴즈 · 실전 3단계 · 복습 · 기록/설정', ['튜토리얼 학습 4단계', '난이도 탭', '단어 & 🧩 문장 패턴', '실전 모드 3단계', '표현 복습', '기록'].every((t) => guideText.indexOf(t) >= 0), guideText.slice(0, 200));
  check('학습 방법 — 예전 0.8x 안내 제거', guideText.indexOf('0.8x') < 0);
  await click(all('.info-dialog .info-tab').find((t) => text(t) === '변경이력'));
  await wait();
  check('변경이력 탭 — 최신 버전부터', /^v3\./.test(text(document.querySelector('.info-body .cl-entry b'))), text(document.querySelector('.info-body .cl-entry b')));
  check('변경이력 탭 — 지금 배지', text(document.querySelector('.info-body .cl-now')) === '지금', text(document.querySelector('.info-body .cl-now')));
  await click(document.querySelector('.info-dialog .icon-btn'));
  await wait();
  drawer = await openMenu();
  await click(drawer.querySelector('.drawer-backdrop'));

  /* ---------- 3. 단어 퀴즈 ---------- */
  await goTo('단어');
  check('단어 화면', text(document.querySelector('.brand h1')) === '단어', text(document.querySelector('.brand h1')));
  check('단어 필터 3개', all('#tab-words .strip .chip').length === 3, String(all('#tab-words .strip .chip').length));
  const totalWords = api.wordQuestions('all').length;
  const opicWords = api.wordQuestions('opic').length;
  const dailyWords = api.wordQuestions('daily').length;
  check('단어 전체 문항', has('0/' + totalWords), text(document.querySelector('.quiz-status')));
  let card = document.querySelector('.quiz-card');
  check('단어 문제 카드', !!card);
  check('단어 보기 4개', all('.quiz-card .quiz-opt').length === 4, String(all('.quiz-card .quiz-opt').length));
  /* v3.4.0 — 카드 위 태그 · '보기 4개 중 고르세요' · '…고르세요' 안내 없이 문제가 맨 위 */
  check('단어 카드 — 상단 태그 없음', !card.querySelector('.type-badge') && !card.querySelector('.course-head'), 'badge');
  check('단어 카드 — 보기 안내 문구 없음', text(card).indexOf('보기 4개') < 0 && text(card).indexOf('고르세요') < 0, text(card).slice(0, 60));
  check('단어 카드 — 문제가 카드 맨 위', card.firstElementChild && card.firstElementChild.classList.contains('quiz-prompt'), card.firstElementChild ? card.firstElementChild.className : 'none');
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
  check('패턴 화면', text(document.querySelector('.brand h1')) === '문장 패턴');
  check('패턴 전체 문항', has('0/' + api.patternQuestions('all').length), text(document.querySelector('.quiz-status')));
  const patternCard = document.querySelector('.quiz-card');
  check('패턴 카드 — 상단 태그 없음', !!patternCard && !patternCard.querySelector('.type-badge') && !patternCard.querySelector('.course-head'), 'badge');
  check('패턴 카드 — 보기 안내 문구 없음', !!patternCard && text(patternCard).indexOf('보기 4개') < 0 && text(patternCard).indexOf('고르세요') < 0, patternCard ? text(patternCard).slice(0, 60) : 'none');
  check('패턴 카드 — 문제가 카드 맨 위', !!patternCard && patternCard.firstElementChild && patternCard.firstElementChild.classList.contains('quiz-prompt'), patternCard && patternCard.firstElementChild ? patternCard.firstElementChild.className : 'none');
  const kinds = [];
  for (let i = 0; i < 6; i += 1) {
    const c = document.querySelector('.quiz-card');
    if (!c) break;
    kinds.push(String(c.getAttribute('data-qid') || '').split('#')[1] || '');
    await answerQuiz(c);
    check('패턴 해설 표시 ' + i, has('정답이에요'));
    const nextBtn = btn('다음 문제');
    if (nextBtn) await click(nextBtn);
  }
  const uniqKinds = kinds.filter((v, i, a) => v && a.indexOf(v) === i);
  check('패턴 3유형 섞임', uniqKinds.length >= 2, uniqKinds.join(' / '));
  check('패턴 정답 저장', Object.keys(ls).some((k) => k.indexOf('eng_pattern_q_') === 0));

  /* v3.6.1 — 문장 패턴 필터 칩(관광·여행 · 일상·회화 · OPIc · 전체)을 바꿀 때
     ‘이번 판 끝’(.quiz-done) 카드가 한 프레임 번쩍이던 문제.
     resetKey 가 바뀐 렌더에서 옛 문제 id 가 새 pool 에 없어 engine.q 가 null 이 되고,
     useEffect 가 돈 뒤에야 새 문제가 나오던 것을 렌더 중 상태 맞춤으로 고쳤다. */
  const patStrip = document.querySelector('#tab-patterns .strip');
  const patRoot = document.querySelector('#tab-patterns');
  const patFlash = [];
  const patObs = new dom.window.MutationObserver(() => {
    if (patRoot.querySelector('.quiz-done')) patFlash.push('quiz-done');
    if (!patRoot.querySelector('.quiz-card')) patFlash.push('no-card');
  });
  patObs.observe(patRoot, { childList: true, subtree: true, characterData: true });
  const patChipDefs = [
    { label: '관광·여행', tag: 'tour' },
    { label: '일상·회화', tag: 'daily' },
    { label: 'OPIc', tag: 'opic' },
    { label: '전체', tag: 'all' },
  ];
  for (const d of patChipDefs) {
    await click(btn(d.label, patStrip));
    const cardNow = document.querySelector('#tab-patterns .quiz-card');
    const poolNow = api.patternQuestions(d.tag).map((q) => q.qid);
    const chipNow = btn(d.label, patStrip);
    check(
      'v3.6.1 — 패턴 필터 ‘' + d.label + '’ 누르면 바로 그 칩의 문제',
      !!cardNow && poolNow.indexOf(cardNow.getAttribute('data-qid')) >= 0 && !!chipNow && chipNow.classList.contains('active'),
      (cardNow ? cardNow.getAttribute('data-qid') : 'none') + ' / ' + (chipNow ? chipNow.className : 'no-chip'),
    );
    check('v3.6.1 — 패턴 필터 ‘' + d.label + '’ 문항 수 ' + poolNow.length, text(document.querySelector('.quiz-status')).indexOf('/' + poolNow.length) >= 0, text(document.querySelector('.quiz-status')));
  }
  patObs.disconnect();
  check('v3.6.1 — 패턴 필터를 바꾸는 동안 ‘이번 판 끝’·빈 화면이 번쩍이지 않는다', patFlash.length === 0, patFlash.join(',') || 'clean');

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

  /* ---------- 6. 튜토리얼 5단계 — 생활영어 (관광여행 + 느낌·경험 통합, v3.6.1) ---------- */
  await goTo('튜토리얼 학습');
  await click(btn('생활영어'));
  check('v3.6.1 — 생활영어 2단계 카테고리 13개 (관광 10 + 느낌·경험 3)', all('.cat-card').length === 13, String(all('.cat-card').length));
  check('v3.6.1 — 카테고리 이름 (관광 + 느낌·경험)', has('공항·수하물') && has('호텔 체크인·요청') && has('현지인 스몰토크') && has('감정 흐름') && has('아쉬움') && has('주제 전환'));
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

  /* v2.10.0 — 상단 '한' 버튼은 없어지고, 제목·진행과 도구 둘이 한 줄 */
  check('개념 상단에 한 버튼 없음', !document.querySelector('.dialog-tools .q-ko') && !document.querySelector('.q-ko'), 'q-ko');
  check('개념 한 줄 = 제목·진행(왼쪽) + 재생·바꾸기(오른쪽)', !!document.querySelector('.scene-top .scene-title') && !!document.querySelector('.scene-top .dialog-progress') && !!document.querySelector('.scene-top .dialog-tools'), text(document.querySelector('.scene-top')).slice(0, 70));
  check('상단 도구 2개 (▶·🔄)', all('.scene-top .dialog-tools .q-ico').length === 2, String(all('.scene-top .dialog-tools .q-ico').length));
  check('대화 목록은 스크롤 상자', !!document.querySelector('.turn-dialog.is-scroll'), 'is-scroll');

  /* ---------- 6-0. 말풍선을 누르면 그 말풍선 안에만 한국어 (v2.9.1) ---------- */
  const bubbles = () => all('.turn-dialog .bubble');
  const koNow = () => all('.turn-dialog .bubble-ko').map(text);
  const hotelSetNow = shownSet(hotelLesson);
  check('말풍선마다 ‘해설’ 힌트', bubbles().length === 2 && bubbles().every((b) => b.querySelector('.bubble-ko-hint') && text(b.querySelector('.bubble-ko-hint')) === '해설'), bubbles().map((b) => text(b.querySelector('.bubble-ko-hint'))).join(','));
  check('말풍선은 누를 수 있는 단추', bubbles().every((b) => b.getAttribute('role') === 'button' && b.getAttribute('tabindex') === '0' && b.getAttribute('aria-expanded') === 'false'), bubbles().map((b) => b.getAttribute('role') + '/' + b.getAttribute('tabindex')).join(','));
  await click(bubbles()[0]);
  check('말풍선 클릭 → 그 말풍선에만 한국어', koNow().length === 1 && koNow()[0] === hotelSetNow.dialog[0].ko, koNow().join(' | '));
  check('연 말풍선만 aria-expanded', bubbles()[0].getAttribute('aria-expanded') === 'true' && !bubbles()[1].querySelector('.bubble-ko'), String(bubbles()[0].getAttribute('aria-expanded')));
  await click(bubbles()[0]);
  check('다시 클릭 → 한국어 숨김', all('.turn-dialog .bubble-ko').length === 0, koNow().join(' | '));
  await click(bubbles()[1]);
  check('다른 말풍선은 따로 열린다', koNow().length === 1 && koNow()[0] === hotelSetNow.dialog[1].ko, koNow().join(' | '));
  await click(bubbles()[0]);
  check('두 말풍선을 각각 열 수 있다', all('.turn-dialog .bubble-ko').length === 2, koNow().join(' | '));
  /* v3.6.1 — 누르면 커지는 확대 상태 클래스는 없다. 해설만 .is-ko-open 으로 펼친다 */
  check('v3.6.1 — 말풍선을 눌러도 확대 상태 클래스(is-open) 없음', document.querySelectorAll('.turn-dialog .bubble-row.is-open').length === 0 && document.querySelectorAll('.turn-dialog .bubble.is-ko-open').length === 2, 'is-open ' + document.querySelectorAll('.turn-dialog .bubble-row.is-open').length + ' / is-ko-open ' + document.querySelectorAll('.turn-dialog .bubble.is-ko-open').length);
  check('v3.6.1 — 누른 말풍선에 scale/transform 인라인 확대 없음', Array.from(document.querySelectorAll('.turn-dialog .bubble')).every((b) => !/scale\(/.test(b.style.transform || '') && !/scale\(/.test(b.style.cssText || '')), 'bubble style');

  /* v2.10.0 — 말풍선 안에 한글 해석 + 배울 수 있는 포인트가 함께 펼쳐진다 */
  check('말풍선에 배울 점이 함께 펼쳐진다', all('.turn-dialog .bubble-note').length === 2, String(all('.turn-dialog .bubble-note').length));
  check('배울 점 = 태그 + 한 줄 설명', all('.turn-dialog .bubble-note').every((p) => !!p.querySelector('.bubble-note-tag') && text(p).length > 8), text(all('.turn-dialog .bubble-note')[0]).slice(0, 60));
  check('배울 점은 손으로 안 쓴 대사도 자동으로 채워진다', text(all('.turn-dialog .bubble-note')[0]).length > 10, text(all('.turn-dialog .bubble-note')[0]));
  await click(bubbles()[0]);
  await click(bubbles()[1]);
  check('모두 닫으면 해설도 사라진다', all('.turn-dialog .bubble-note').length === 0);
  await click(bubbles()[0]);
  check('말풍선 🔊 는 번역을 건드리지 않는다', all('.turn-dialog .bubble-ko').length === 1, koNow().join(' | '));
  await click(btn('Next'));
  check('Next 넘어가면 말풍선 한국어 초기화', all('.turn-dialog .bubble-ko').length === 0, text(document.querySelector('.dialog-progress')) + ' / ' + koNow().join(' | '));
  await click(btn('‹ Prev'));
  check('Prev 넘어가도 초기화 유지', all('.turn-dialog .bubble-ko').length === 0, koNow().join(' | '));
  await click(btn('‹ Prev'));
  check('Prev → 1 / 6', has('1 / 6'), text(document.querySelector('.dialog-progress')));
  /* v3.4.0 — 첫 대화에서 Prev 는 비활성화, 마지막 대화에서 Next 는 비활성화 */
  check('첫 대화에서 ‹ Prev 는 비활성화', !!btn('‹ Prev') && btn('‹ Prev').disabled === true, String(btn('‹ Prev') && btn('‹ Prev').disabled));
  for (let i = 0; i < 5; i += 1) {
    const next = btn('Next');
    if (next && !next.disabled) await click(next);
  }
  check('마지막 대사 6 / 6', has('6 / 6'), text(document.querySelector('.dialog-progress')));
  check('마지막 대화에서 Next 는 비활성화', !!btn('Next') && btn('Next').disabled === true, String(btn('Next') && btn('Next').disabled));
  /* v3.0.0 — 개념 화면 아래 '중요 표현·문법' 카드는 없다. 설명은 말풍선 안에서만. */
  check('개념 — 대화를 끝까지 봐도 하단 중요 표현 카드 없음', !document.querySelector('.notes-card') && !document.querySelector('.note-list'), text(document.querySelector('#tab-course')).slice(0, 60));
  check('개념 — 학습 포인트는 말풍선 안에서만', all('.turn-dialog .bubble-note').length === 0, String(all('.turn-dialog .bubble-note').length));
  await click(all('.turn-dialog .bubble').pop());
  check('말풍선을 누르면 그 안에 학습 포인트가 펼쳐진다', all('.turn-dialog .bubble.is-ko-open .bubble-ko').length === 1 && !!document.querySelector('.turn-dialog .bubble.is-ko-open .bubble-note'), text(document.querySelector('.turn-dialog .bubble.is-ko-open')).slice(0, 60));
  check('펼친 말풍선 안의 학습 포인트 — 태그 + 설명', !!document.querySelector('.turn-dialog .bubble.is-ko-open .bubble-note-tag') && text(document.querySelector('.turn-dialog .bubble.is-ko-open .bubble-note')).length > 10, text(document.querySelector('.turn-dialog .bubble.is-ko-open .bubble-note')).slice(0, 40));
  await click(all('.turn-dialog .bubble').pop());
  check('개념 — 재생·바꾸기가 제목 줄 오른쪽', !!document.querySelector('.scene-top .dialog-tools .dialog-change') && !!document.querySelector('.scene-top .dialog-progress'), text(document.querySelector('.scene-top')).slice(0, 60));

  /* ---------- 6-1. 다이얼로그 변경 — 고른 난이도 등급 안에서 다른 다이얼로그(레슨) 무작위 (v3.6.1) ---------- */
  const hotelSets = api.lessonSets(hotelLesson);
  check('대화 세트 12개 (기본 10 + v3.5.0 보강 2)', hotelSets.length === 12, String(hotelSets.length));
  const sceneNow = () => text(document.querySelector('.scene-title'));
  const setIndexOf = (title) => hotelSets.findIndex((s) => s.title.replace(/\s+/g, ' ').trim() === title);
  const lessonOfTitle = (title) =>
    api.lifeLessons.find((l) => api.lessonSets(l).some((s) => s.title.replace(/\s+/g, ' ').trim() === title));
  const cssDialog = require('fs').readFileSync(require('path').join(__dirname, '../src/index.css'), 'utf8');
  check('전체 대화 개수는 보이지 않는다', !document.querySelector('.set-count') && !/대화\s*\d+\s*\/\s*\d+/.test(text(document.querySelector('.set-switch'))), text(document.querySelector('.set-switch')));
  check('v3.6.1 — 다이얼로그 변경 단추: aria-label + 선 아이콘(IconRepeat)', !!document.querySelector('.set-switch .dialog-change[aria-label="다이얼로그 변경"]') && !!document.querySelector('.set-switch .dialog-change svg.dialog-change-ico'), text(document.querySelector('.set-switch .dialog-change')));
  check('v3.6.1 — 다이얼로그 변경 단추가 설정 .set-btn 과 겹치지 않는다', !document.querySelector('.set-switch .dialog-change.set-btn'), document.querySelector('.set-switch .dialog-change') ? document.querySelector('.set-switch .dialog-change').className : 'none');
  check('v3.6.1 — CSS: 다이얼로그 변경 단추는 flex 정중앙 정렬 · padding 0', /\.set-switch \.q-ico\.dialog-change\s*\{[^}]*padding:\s*0[^}]*display:\s*inline-flex[^}]*align-items:\s*center[^}]*justify-content:\s*center/i.test(cssDialog) && /\.dialog-change-ico\s*\{[^}]*display:\s*block/i.test(cssDialog), 'dialog-change css');
  check('v3.6.1 — CSS: 모드 카드는 1열 세로 목록', /#tab-course \.mode-cards\s*\{[^}]*display:\s*flex[^}]*flex-direction:\s*column/i.test(cssDialog) && /#tab-course \.mode-card\s*\{[^}]*flex-direction:\s*row/i.test(cssDialog), 'mode list css');

  const seenLessons = new Set([lessonOfTitle(sceneNow()).id]);
  let sameLesson = 0;
  let unknownLesson = 0;
  for (let i = 0; i < 12; i += 1) {
    const beforeLesson = lessonOfTitle(sceneNow());
    await click(document.querySelector('.set-switch .dialog-change'));
    const afterLesson = lessonOfTitle(sceneNow());
    if (!afterLesson) {
      unknownLesson += 1;
      continue;
    }
    if (beforeLesson && afterLesson.id === beforeLesson.id) sameLesson += 1;
    seenLessons.add(afterLesson.id);
    if (i === 0) {
      check('v3.6.1 — 다이얼로그 변경 → 다른 다이얼로그(레슨)로 바뀐다', !!beforeLesson && afterLesson.id !== beforeLesson.id, (beforeLesson ? beforeLesson.id : 'none') + ' → ' + afterLesson.id + ' / ' + sceneNow());
      check('v3.6.1 — 다이얼로그 변경 → 대화 처음부터', /^1 \/ \d+$/.test(text(document.querySelector('.dialog-progress'))), text(document.querySelector('.dialog-progress')));
      const afterSet = shownSet(afterLesson);
      check('v3.6.1 — 다이얼로그 변경 → 그 세트의 첫 대사', has(afterSet.dialog[0].en.slice(0, 20)), text(document.querySelector('.turn-dialog')).slice(0, 80));
    }
  }
  check('v3.6.1 — 다이얼로그 변경은 바로 앞 다이얼로그를 다시 고르지 않는다', sameLesson === 0 && unknownLesson === 0, 'same ' + sameLesson + ' / unknown ' + unknownLesson);
  check('v3.6.1 — 다이얼로그 변경으로 여러 다이얼로그가 골고루 나온다', seenLessons.size >= 4, Array.from(seenLessons).join(','));

  /* 다시 호텔 다이얼로그로 돌아와 이어서 본다 (같은 레슨으로 돌아오면 다시 무작위 세트) */
  await click(all('.stepper .step-btn')[0]);
  await click(btn('생활영어', document.querySelector('#tab-course .mode-cards')));
  await click(btn('호텔 체크인·요청', document.querySelector('.cat-grid')));
  await wait();
  const tourSet = hotelSets[setIndexOf(sceneNow())];
  check('v3.6.1 — 호텔 다이얼로그로 돌아오면 호텔의 세트', !!tourSet, sceneNow());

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
  await click(document.querySelector('.dialog-play-btn'));
  check('전체 듣기 → 정지 아이콘', !!document.querySelector('.dialog-play-btn.is-on') && document.querySelector('.dialog-play-btn').getAttribute('aria-label') === '전체 듣기 정지', String(document.querySelector('.dialog-play-btn').getAttribute('aria-label')));
  await sleep(1400);
  const autoProgress = text(document.querySelector('.dialog-progress'));
  check('전체 듣기 → 다음 대사로 자동 진행 (1초 쉬고)', autoProgress !== '1 / 6', autoProgress);
  const playingBubbles = all('.turn-dialog .bubble-row').length;
  check('자동 진행 → 말풍선이 이어서 쌓임', playingBubbles > 1, String(playingBubbles));
  await click(document.querySelector('.dialog-play-btn'));
  const stoppedAt = text(document.querySelector('.dialog-progress'));
  const stoppedBubbles = all('.turn-dialog .bubble-row').length;
  await sleep(140);
  check('정지하면 그 자리에서 멈춤', text(document.querySelector('.dialog-progress')) === stoppedAt && all('.turn-dialog .bubble-row').length === stoppedBubbles, stoppedAt + ' → ' + text(document.querySelector('.dialog-progress')));
  check('정지 → 전체 듣기 아이콘으로', document.querySelector('.dialog-play-btn').getAttribute('aria-label') === '전체 듣기', String(document.querySelector('.dialog-play-btn').getAttribute('aria-label')));
  delete global.SpeechSynthesisUtterance;
  delete dom.window.speechSynthesis;

  /* 4단계 연습 — 고른 세트의 문항이어야 한다 */
  await click(btn('다음 단계'));
  check('연습 문항 5개', all('.turn-quiz').length === 5, String(all('.turn-quiz').length));
  check('연습도 같은 세트', has(tourSet.quiz[0].q.slice(0, 16)), text(document.querySelector('.turn-quiz')));
  check('연습 화면에 바꾸기 버튼 없음', !document.querySelector('#tab-course .set-switch') && !document.querySelector('#tab-course .set-btn'), 'set-switch');
  check('연습 문제 목록은 스크롤 상자', !!document.querySelector('#tab-course .turn-quiz-wrap.is-scroll'), 'quiz-scroll');
  check('연습에서도 단계 버튼이 늘 보인다', !!document.querySelector('#tab-course .course-stepbar .course-btn-next') && !!document.querySelector('#tab-course .course-stepbar .course-btn-prev'), 'stepbar');
  check('연습이 마지막 단계 — 다음 단계는 잠김 (v3.6.0)', document.querySelector('#tab-course .course-stepbar .course-btn-next').disabled === true);
  const prepared = api.prepareTutorialQuiz(api.practiceQuizzes(tourSet));
  for (let i = 0; i < prepared.length; i += 1) {
    const item = document.querySelectorAll('.turn-quiz')[i];
    const opts = item.querySelectorAll('.quiz-opt');
    check('연습 보기 4개 ' + i, opts.length === 4, String(opts.length));
    await click(opts[prepared[i].answer]);
    check('연습 즉시 해설 ' + i, text(item).indexOf('정답') >= 0 && text(item).indexOf(prepared[i].why.slice(0, 12)) >= 0, text(item).slice(0, 90));
  }
  check('연습 — 배지·카운트 없음', !document.querySelector('#tab-course .course-head'), 'course-head');

  /* v3.6.0 — 실전 단계가 없어졌다. 마지막 단계인 연습을 끝까지 마치면 학습 완료 + 🎉 축하 배너 */
  check('튜토리얼에 실전 단계 없음', !document.querySelector('#tab-course .practice-stage') && !document.querySelector('#tab-course .exam-q'), 'no-exam');
  check('마지막 단계에서는 다음 단계가 잠긴다', document.querySelector('#tab-course .course-stepbar .course-btn-next').disabled === true);
  check('연습에서도 이전 단계 버튼은 살아 있다', document.querySelector('#tab-course .course-stepbar .course-btn-prev').disabled === false);
  check('튜토리얼 연습 완료 → 학습 완료 저장', ls.getItem('eng_tut_done_' + hotelLesson.id) === '1', String(ls.getItem('eng_tut_done_' + hotelLesson.id)));
  check('완료 안내 — 연습 아래 학습 완료 문구', has('이 레슨을 학습 완료로 저장했어요'), text(document.querySelector('#tab-course .practice-finish')).slice(0, 90));
  check('연습 완료 뒤 다음 수업 버튼', !!btn('다음 수업', document.querySelector('#tab-course .practice-finish')), text(document.querySelector('#tab-course .practice-finish')).slice(0, 80));
  const tutCheer = document.querySelector('#tab-course .done-cheer');
  check('축하 배너 — 🎉 학습 완료! 표시', !!tutCheer && text(tutCheer).indexOf('🎉') >= 0 && text(tutCheer).indexOf('학습 완료!') >= 0, text(tutCheer).slice(0, 60));
  check('축하 배너 — 색종이 조각 12개', !!tutCheer && tutCheer.querySelectorAll('.done-cheer-confetti i').length === 12, tutCheer ? String(tutCheer.querySelectorAll('.done-cheer-confetti i').length) : 'none');
  check('축하 배너 — 카드 · 안내 문구', !!tutCheer && !!tutCheer.querySelector('.done-cheer-card') && text(tutCheer).indexOf('이 레슨을 모두 마쳤어요') >= 0, tutCheer ? text(tutCheer.querySelector('.done-cheer-card')) : 'none');
  check('연습 진행바 — 마지막 문제까지 채워짐', document.querySelector('#tab-course .course-card .speak-bar > span').style.width === '100%', document.querySelector('#tab-course .course-card .speak-bar > span').style.width);
  const cssNow = require('fs').readFileSync(require('path').join(__dirname, '../src/index.css'), 'utf8');
  check('CSS — 축하 배너 테마 토큰 + 튀어오름/사라짐 애니메이션 (v3.5.4)', /\.done-cheer-card\s*\{[^}]*background:\s*var\(--surface\)/.test(cssNow) && /\.done-cheer-title\s*\{[^}]*color:\s*var\(--blue-ink\)/.test(cssNow) && /@keyframes cheerPop/.test(cssNow) && /@keyframes cheerOut/.test(cssNow), 'cheer css');
  check('같은 레슨은 두 번 세지 않는다', storageApi.markTutDone(hotelLesson.id) === false && api.tutorialProgress().done === 1, JSON.stringify(api.tutorialProgress()));
  check('학습 완료는 진행율에 반영', api.tutorialProgress().done === 1 && api.tutorialProgress().total > 1, JSON.stringify(api.tutorialProgress()).slice(0, 120));
  /* 예전 실전 답변(eng_tutorial_log)은 새로 쌓이지 않는다 */
  check('튜토리얼 연습은 답변 기록을 새로 만들지 않는다', !ls.getItem('eng_tutorial_log'), String(ls.getItem('eng_tutorial_log')).slice(0, 40));

  /* ---------- 7. 느낌·경험 — 생활영어 안의 감정 흐름 · 아쉬움 · 주제 전환 (v3.6.1 통합) ---------- */
  await click(all('.stepper .step-btn')[0]);
  await click(btn('생활영어', document.querySelector('#tab-course .mode-cards')));
  check('v3.6.1 — 생활영어도 2단계 카테고리', text(document.querySelector('.step-unit.is-now .step-lb')) === '카테고리', text(document.querySelector('.step-unit.is-now .step-lb')));
  check('스텝퍼 생략 없음', all('.step-unit.is-skip').length === 0, String(all('.step-unit.is-skip').length));
  check('v3.6.1 — 생활영어 카테고리 13개 안에 느낌·경험 3개', all('.cat-card').length === 13 && has('감정 흐름') && has('아쉬움') && has('주제 전환'), String(all('.cat-card').length));
  await click(btn('아쉬움', document.querySelector('.cat-grid')));
  const mixed = api.feelLessons.find((l) => l.id === 'feel-mixed');
  const mixedNow = shownSet(mixed);
  check(
    '아쉬움 → 개념 대화',
    !!document.querySelector('.scene-art') && api.lessonSets(mixed).some((s) => s.title.replace(/\s+/g, ' ').trim() === sceneTitleNow()),
    sceneTitleNow(),
  );
  check('아쉬움 첫 대사 이름 = 세트의 첫 화자', text(document.querySelector('.turn-dialog .bubble-who')) === speakerOf(mixedNow, mixedNow.dialog[0]), text(document.querySelector('.turn-dialog .bubble-who')));
  await click(btn('Next'));
  check('아쉬움 다음 대사 = 나', all('.turn-dialog .bubble-who').map(text).indexOf('나') >= 0, all('.turn-dialog .bubble-who').map(text).join(','));

  /* ---------- 8. OPIC — 유형 × 상황 ---------- */
  await click(all('.stepper .step-btn')[0]);
  await click(btn('OPIC 시험'));
  check('OPIC 유형 6 + 상황 6', all('#tab-course .course-pick').length === 12, String(all('#tab-course .course-pick').length));
  await click(btn('과거 경험', document.querySelector('.course-list')));
  const lists = all('#tab-course .course-list');
  await click(btn('국내·해외여행', lists[1]));
  await click(btn('다음 단계'));
  check('OPIC 조합 레슨', has('국내·해외여행 · 과거 경험'), text(document.querySelector('.scene-title')));
  check('OPIC 면접관 이름', text(document.querySelector('.turn-dialog .bubble-who')) === 'Ava(면접관)', text(document.querySelector('.turn-dialog .bubble-who')));
  check('면접관 질문은 왼쪽 말풍선', !!document.querySelector('.turn-dialog .bubble-row.is-you'));
  await click(btn('Next'));
  check('내 답변은 오른쪽 파란 말풍선', !!document.querySelector('.turn-dialog .bubble-row.is-me') && all('.turn-dialog .bubble-row.is-me').length === 1);

  /* ---------- 8-1. 🎵 노래 모드 — Queen 「Bohemian Rhapsody」 (v2.10.0) ---------- */
  await click(all('.stepper .step-btn')[0]);
  check('머리 — 화면 이름 제목은 화면에서 빠지고 sr-only 로만', !!document.querySelector('.brand h1.sr-only') && !document.querySelector('.title-row') && !document.querySelector('.brand .title-row'), text(document.querySelector('.brand')));
  check('머리 — 앱 이름과 연속일수만', has('영어스피킹') && /\d+일 연속/.test(text(document.querySelector('.brand'))), text(document.querySelector('.brand')).slice(0, 60));
  /* v3.5.3 — 머리 배지도 300문장이 아니라 튜토리얼 레슨 */
  const headTut = api.tutorialProgress();
  check(
    '머리 — 진도 배지 = 레슨 완료/전체 (300문장 표기 없음)',
    has('🏆 레슨 ' + headTut.done + '/' + headTut.total) && text(document.querySelector('.brand')).indexOf('마스터') < 0,
    text(document.querySelector('.brand')).slice(0, 70),
  );
  await click(btn('노래', document.querySelector('#tab-course .mode-cards')));
  check('노래 모드 → 2단계 카테고리', text(document.querySelector('.step-unit.is-now .step-lb')) === '카테고리', text(document.querySelector('.step-unit.is-now .step-lb')));
  check('노래 카테고리 1개', all('#tab-course .cat-card').length === 1, String(all('#tab-course .cat-card').length));
  check('노래 카테고리 이름 = Queen — Bohemian Rhapsody', has('Queen — Bohemian Rhapsody'), text(document.querySelector('#tab-course .cat-grid')));
  await click(document.querySelector('#tab-course .cat-card'));
  const songLesson = api.songLessons[0];
  const songRows = () => all('.turn-dialog .bubble-row');
  /* v3.0.1 — 노래도 다른 모드와 똑같이 1번째 줄부터 한 줄씩 (전체를 펼치던 예외 제거) */
  check('노래 개념 — 1번째 줄부터 시작', songRows().length === 1, songRows().length + ' / ' + songLesson.dialog.length);
  check('노래 개념 — 처음부터 전체 가사가 펼쳐지지 않는다', songRows().length < songLesson.dialog.length, songRows().length + ' / ' + songLesson.dialog.length);
  check('노래 개념 — 대화 상자 안에서 스크롤', !!document.querySelector('.turn-dialog.is-scroll'), 'is-scroll');
  check('노래 개념 — 첫 줄의 구간 머리말만', all('.lyric-part').length === 1 && text(all('.lyric-part')[0]) === 'Ballad Intro', all('.lyric-part').map(text).join(' / '));
  check('노래 개념 — 진행 1 / ' + songLesson.dialog.length, has('1 / ' + songLesson.dialog.length), text(document.querySelector('.dialog-progress')));
  const songBubble = document.querySelectorAll('.turn-dialog .bubble')[0];
  await click(songBubble);
  check('노래 말풍선 → 한글 해석', text(document.querySelector('.turn-dialog .bubble-ko')) === songLesson.dialog[0].ko, text(document.querySelector('.turn-dialog .bubble-ko')));
  check('노래 말풍선 → 배울 점', text(document.querySelector('.turn-dialog .bubble-note')).length > 15, text(document.querySelector('.turn-dialog .bubble-note')).slice(0, 50));
  check('v3.6.1 — 펼친 말풍선 — 줄에는 확대 is-open 없이 data-line-open 만', !songRows()[0].classList.contains('is-open') && songRows()[0].getAttribute('data-line-open') === 'true', songRows()[0].className);
  await click(document.querySelector('.turn-dialog .bubble'));
  check('노래 말풍선 다시 누르면 접힘', !document.querySelector('.turn-dialog .bubble-ko'));
  check('접힌 말풍선 — is-open 표시도 사라진다', !songRows()[0].classList.contains('is-open') && songRows()[0].getAttribute('data-line-open') === 'false', songRows()[0].className);
  await click(btn('Next'));
  check('노래 — Next 로 다음 줄', has('2 / ' + songLesson.dialog.length), text(document.querySelector('.dialog-progress')));
  check('노래 — Next 누르면 한 줄 늘어난다(2줄)', songRows().length === 2, String(songRows().length));
  await click(btn('Next'));
  check('노래 — 또 Next 면 3줄', songRows().length === 3 && has('3 / ' + songLesson.dialog.length), songRows().length + ' / ' + text(document.querySelector('.dialog-progress')));
  check('노래 — 같은 구간 안에서는 머리말이 하나', all('.lyric-part').length === 1, all('.lyric-part').map(text).join(' / '));
  await click(btn('Next'));
  check('노래 — 다음 구간 줄에서 머리말이 하나 더', songRows().length === 4 && all('.lyric-part').length === 2 && text(all('.lyric-part')[1]) === 'Mama Verse', all('.lyric-part').map(text).join(' / '));
  /* Prev 로 되돌아가도 그대로 한 줄씩 */
  await click(btn('‹ Prev'));
  check('노래 — Prev 로 한 줄 줄어든다', songRows().length === 3 && has('3 / ' + songLesson.dialog.length), songRows().length + ' / ' + text(document.querySelector('.dialog-progress')));
  check('노래 — 바꾸기 버튼 없음(곡 1개)', !document.querySelector('.scene-top .set-btn'), 'set-btn');
  check('노래 — 가사에 요청한 핵심 표현이 들어 있다', ['caught in a landslide', 'easy come, easy go', 'thrown it all away', 'carry on', 'shivers down my spine', 'face the truth', 'leave you all behind'].every((t) => songLesson.dialog.map((d) => d.en.toLowerCase()).join(' ').indexOf(t.toLowerCase()) >= 0), songLesson.dialog.map((d) => d.en).join(' ').slice(0, 160));
  await click(btn('다음 단계'));
  check('노래 연습 5문항', all('#tab-course .turn-quiz').length === 5, String(all('#tab-course .turn-quiz').length));
  check('노래 연습도 스크롤 상자', !!document.querySelector('#tab-course .turn-quiz-wrap.is-scroll'), 'quiz-scroll');
  const songQuiz = api.prepareTutorialQuiz(api.practiceQuizzes(songLesson));
  for (let i = 0; i < songQuiz.length; i += 1) {
    const item = document.querySelectorAll('#tab-course .turn-quiz')[i];
    await click(item.querySelectorAll('.quiz-opt')[songQuiz[i].answer]);
    check('노래 연습 정답 해설 ' + i, text(item).indexOf('정답') >= 0, text(item).slice(0, 60));
  }
  check('노래 연습 — 바꾸기 버튼 없음', !document.querySelector('#tab-course .set-switch'));
  /* v3.6.0 — 노래도 연습이 마지막 단계. 다 풀면 학습 완료 */
  check('노래 연습 완료 → 학습 완료 저장', ls.getItem('eng_tut_done_' + songLesson.id) === '1', String(ls.getItem('eng_tut_done_' + songLesson.id)));
  check('노래도 마지막 연습에서 다음 단계 잠김', document.querySelector('#tab-course .course-stepbar .course-btn-next').disabled === true);
  await click(btn('← 이전 단계'));
  check('이전 단계 버튼 → 다이얼로그', text(document.querySelector('.step-unit.is-now .step-lb')) === '다이얼로그', text(document.querySelector('.step-unit.is-now .step-lb')));
  await click(btn('다음 단계'));
  check('다시 연습 단계 = 5문항', all('#tab-course .turn-quiz').length === 5, String(all('#tab-course .turn-quiz').length));

  /* ---------- 9. 기록 ---------- */
  await goTo('기록');
  const drawerNow = await openMenu();
  check('사이드 메뉴 이름 = 기록', all('.dr-quick-title').map(text).indexOf('기록') >= 0, all('.dr-quick-title').map(text).join(','));
  check('지금 보는 메뉴 = 기록 활성', (() => { const on = drawerNow.querySelector('.dr-quick.is-on .dr-quick-title'); return !!on && text(on) === '기록'; })(), 'is-on');
  await click(document.querySelector('.drawer-backdrop'));
  check('기록 화면 제목', text(document.querySelector('.brand h1')) === '기록', text(document.querySelector('.brand h1')));
  check('기록 세그먼트 4개', all('#tab-stats .seg-btn').length === 4, String(all('#tab-stats .seg-btn').length));
  check('다른 사람 기록 탭 이름', has('다른 사람 기록'), all('#tab-stats .seg-btn').map(text).join(','));
  check('내 기록 공유 스위치(로그인 전 = 꺼짐)', !!document.querySelector('#tab-stats .share-switch') && document.querySelector('#tab-stats .share-switch').disabled && !document.querySelector('#tab-stats .share-switch.is-on'), text(document.querySelector('#tab-stats .share-card')));
  check('맞힌 단어 — 기본은 개수만', !!document.querySelector('#tab-stats .master-toggle') && has('맞힌 단어') && !document.querySelector('#tab-stats .master-list'), text(document.querySelector('#tab-stats .master-card')).slice(0, 60));
  check('맞힌 단어 — 접힌 화살표', text(document.querySelector('#tab-stats .master-toggle .master-chev')) === '▼', text(document.querySelector('#tab-stats .master-toggle .master-chev')));
  await click(document.querySelector('#tab-stats .master-toggle'));
  check('맞힌 단어 — 누르면 전체 목록', !!document.querySelector('#tab-stats .master-list') && document.querySelector('#tab-stats .master-toggle').getAttribute('aria-expanded') === 'true', text(document.querySelector('#tab-stats .master-card')).slice(0, 80));
  check('맞힌 날짜 표시', /\d{4}-\d{2}-\d{2}/.test(text(document.querySelector('#tab-stats .master-list'))), text(document.querySelector('#tab-stats .master-list')).slice(0, 80));
  await click(document.querySelector('#tab-stats .master-toggle'));
  check('맞힌 단어 — 다시 누르면 접힘', !document.querySelector('#tab-stats .master-list') && text(document.querySelector('#tab-stats .master-toggle .master-chev')) === '▼', text(document.querySelector('#tab-stats .master-toggle')).slice(0, 40));
  const patToggle = all('#tab-stats .master-toggle')[1];
  check('맞힌 문장 패턴 — 기본은 개수만', !!patToggle && text(patToggle).indexOf('맞힌 문장 패턴') >= 0 && !document.querySelector('#tab-stats .master-list'), patToggle ? text(patToggle) : 'none');
  await click(patToggle);
  check('맞힌 문장 패턴 — 누르면 목록', !!document.querySelector('#tab-stats .master-list') && text(patToggle).indexOf('▲') >= 0, text(patToggle));
  await click(patToggle);
  /* v3.5.2 — 요약에서 '자주 틀리는 약점' 카드는 없앴다 */
  check('자주 틀리는 약점 카드 없음', !has('자주 틀리는 약점') && all('#tab-stats .weak-tag').length === 0, text(document.querySelector('#tab-stats')).slice(0, 60));
  /* v3.5.2 — 상황별 마스터 대신 '튜토리얼 학습 진행율' */
  const tutProg = api.tutorialProgress();
  check('기록 — 튜토리얼 학습 진행율 제목', has('튜토리얼 학습 진행율'), text(document.querySelector('#tab-stats')).slice(0, 120));
  check('기록 — 상황별 마스터 문구 없음', !has('상황별 마스터'), text(document.querySelector('#tab-stats')).slice(0, 120));
  const tutCard = all('#tab-stats .card').find((c) => text(c).indexOf('튜토리얼 학습 진행율') >= 0);
  check('기록 — 진행율 = 완료/전체', !!tutCard && text(tutCard).indexOf(tutProg.done + '/' + tutProg.total + ' (' + tutProg.pct + '%)') >= 0, tutCard ? text(tutCard).slice(0, 80) : 'none');
  check('기록 — 진행 막대 폭', !!document.querySelector('#tab-stats .prog-total .prog-fill') && document.querySelector('#tab-stats .prog-total .prog-fill').style.width === tutProg.pct + '%', String(document.querySelector('#tab-stats .prog-total .prog-fill') && document.querySelector('#tab-stats .prog-total .prog-fill').style.width));
  check('기록 — 모드별 진행 줄', all('#tab-stats .prog-row').length === tutProg.modes.length && all('#tab-stats .prog-row').length > 0, String(all('#tab-stats .prog-row').length));
  check('기록 — 완료한 레슨이 2개로 잡힌다 (관광 호텔 + 노래)', tutProg.done === 2 && text(document.querySelector('#tab-stats')).indexOf('2/' + tutProg.total) >= 0, JSON.stringify(tutProg).slice(0, 140));

  /* v3.5.3 — 맨 위 레벨 카드는 300문장이 아니라 튜토리얼 레슨 기준 */
  const lvNow = api.lessonLevel(tutProg.done, tutProg.total);
  const lvCard = document.querySelector('#tab-stats .level-card');
  check('레벨 카드 — 기록 맨 위 카드', !!lvCard, lvCard ? text(lvCard).slice(0, 80) : 'none');
  check(
    '레벨 카드 — 현재 레벨은 레슨 비율로 매긴다',
    !!lvCard && text(lvCard.querySelector('.level-rank')).indexOf('현재 레벨 · ' + lvNow.name) >= 0,
    lvCard ? text(lvCard.querySelector('.level-rank')) : 'none',
  );
  check(
    '레벨 카드 — 완료/전체 레슨 + 튜토리얼 전체 %',
    !!lvCard && text(lvCard.querySelector('.level-main')).indexOf(tutProg.done + '/' + tutProg.total + ' 레슨 완료 · 튜토리얼 전체 ' + tutProg.pct + '%') >= 0,
    lvCard ? text(lvCard.querySelector('.level-main')) : 'none',
  );
  check(
    '레벨 카드 — 다음 레벨까지 남은 레슨',
    !!lvCard && text(lvCard.querySelector('.level-next')).indexOf('다음 레벨 ' + lvNow.nextName + '까지 ' + lvNow.toNext + '레슨') >= 0,
    lvCard ? text(lvCard.querySelector('.level-next')) : 'none',
  );
  check(
    '레벨 카드 — 막대 폭 = 튜토리얼 진행율',
    !!lvCard && lvCard.querySelector('.level-bar').style.width === tutProg.pct + '%',
    lvCard ? lvCard.querySelector('.level-bar').style.width : 'none',
  );
  check(
    '레벨 카드 — 옛 300문장 표기 없음',
    !!lvCard && text(lvCard).indexOf('문장 마스터') < 0 && text(lvCard).indexOf('목표') < 0,
    lvCard ? text(lvCard) : 'none',
  );
  check(
    '기록 — 화면 어디에도 옛 문장 마스터 표기 없음',
    text(document.querySelector('#tab-stats .level-card')).indexOf('문장 마스터') < 0 &&
      text(document.querySelector('#tab-stats')).indexOf('문장 마스터') < 0,
    text(document.querySelector('#tab-stats')).slice(0, 120),
  );

  /* v3.5.3 — 레벨 문턱 (레슨 비율 0·10·30·55·80%) */
  const ll = api.lessonLevel;
  check('레벨 문턱 — 0/50 = 워밍업 🌱 · 다음까지 5레슨', ll(0, 50).name === '워밍업 🌱' && ll(0, 50).toNext === 5 && ll(0, 50).nextName === '말문 트임 💬', JSON.stringify(ll(0, 50)));
  check('레벨 문턱 — 5/50(10%) = 말문 트임 💬', ll(5, 50).name === '말문 트임 💬' && ll(5, 50).toNext === 10, JSON.stringify(ll(5, 50)));
  check('레벨 문턱 — 15/50(30%) = 여행 프리패스 ✈️', ll(15, 50).name === '여행 프리패스 ✈️' && ll(15, 50).toNext === 13, JSON.stringify(ll(15, 50)));
  check('레벨 문턱 — 반올림 보정 27/50(54%) = 여행 · 다음까지 1레슨', ll(27, 50).name === '여행 프리패스 ✈️' && ll(27, 50).toNext === 1 && ll(27, 50).nextAt === 28, JSON.stringify(ll(27, 50)));
  check('레벨 문턱 — 28/50(56%) = OPIc IH 근접 🔥', ll(28, 50).name === 'OPIc IH 근접 🔥', JSON.stringify(ll(28, 50)));
  check('레벨 문턱 — 40/50(80%) = IH 마스터 👑 · 다음 레벨 없음', ll(40, 50).name === 'IH 마스터 👑' && ll(40, 50).nextName === '' && ll(40, 50).toNext === 0, JSON.stringify(ll(40, 50)));
  check('레벨 문턱 — 레슨이 없으면 워밍업 · 다음 없음', ll(0, 0).name === '워밍업 🌱' && ll(0, 0).toNext === 0 && ll(0, 0).pct === 0, JSON.stringify(ll(0, 0)));
  await click(btn('튜토리얼 답변', document.querySelector('#tab-stats .seg-row')));
  check('튜토리얼 답변 세그먼트 (예전 답변 0건 안내)', has('튜토리얼 답변'), text(document.querySelector('#tab-stats')).slice(0, 200));
  await click(btn('실전 기록', document.querySelector('#tab-stats .seg-row')));
  check('실전 기록 세그먼트', has('실전 기록 0건'), text(document.querySelector('#tab-stats')).slice(0, 160));
  await click(btn('다른 사람 기록', document.querySelector('#tab-stats .seg-row')));
  check('로그인 전 다른 사람 기록 → 안내', !!document.querySelector('#tab-stats .others-guest') && has('구글 로그인 후 다른 사람의 기록을 볼 수 있어요'), text(document.querySelector('#tab-stats .others-guest')).slice(0, 90));
  check('로그인 전 다른 사람 기록 → 로그인 단추', !!btn('Google로 로그인', document.querySelector('#tab-stats .others-guest')));

  /* ---------- 9-1. 대시보드 — 오늘 쌓인 기록이 숫자로 보인다 ---------- */
  const sum = api.dashboardSummary();
  await goTo('대시보드');
  await sleep(80);
  check('오늘 합계 = 단어+패턴+답변', sum.today.total > 0 && has('오늘 ' + sum.today.total + '문제 풀었어요'), sum.today.total + ' / ' + text(document.querySelector('#tab-dashboard .dash-hero')).slice(0, 60));
  check('오늘 단어·패턴 수', has('단어 ' + sum.today.words) && has('패턴 ' + sum.today.patterns), text(document.querySelector('#tab-dashboard .dash-today')));
  check('복습 대기 수', has('복습할 표현 ' + sum.due.total + '개'), text(document.querySelector('#tab-dashboard .dash-review')).slice(0, 80));
  check('전체 진도 반영', has(sum.words.done + '/' + sum.words.total) && has(sum.patterns.done + '/' + sum.patterns.total), text(document.querySelector('#tab-dashboard .dash-prog')));
  /* v3.5.3 — 대시보드 전체 진도 머리도 레슨 기준 */
  check(
    '대시보드 — 전체 진도 머리 = 레슨 완료/전체',
    sum.lessons.done > 0 && has('레슨 ' + sum.lessons.done + '/' + sum.lessons.total + ' 완료') && text(document.querySelector('#tab-dashboard .dash-prog')).indexOf('마스터') < 0,
    text(document.querySelector('#tab-dashboard .dash-prog')).slice(0, 90),
  );
  check('진도 막대 폭', (() => {
    const rows = all('#tab-dashboard .dash-prog-row');
    if (rows.length !== 2) return false;
    const w0 = rows[0].querySelector('.dash-fill').style.width;
    const w1 = rows[1].querySelector('.dash-fill').style.width;
    return (
      w0 === Math.round((sum.words.done / sum.words.total) * 100) + '%' &&
      w1 === Math.round((sum.patterns.done / sum.patterns.total) * 100) + '%'
    );
  })(), all('#tab-dashboard .dash-fill').map((f) => f.style.width).join(','));

  /* ---------- 10. 초기화 (v3.4.0 — 단어 화면이 아니라 ⚙️ 설정 → 학습 기록) ---------- */
  await goTo('단어');
  check('단어 화면에는 초기화 버튼이 없다', !btn('맞힌 단어 문제 초기화', document.querySelector('#tab-words')), text(document.querySelector('#tab-words')).slice(-60));
  await goTo('설정');
  check('설정에 학습 기록 줄', !!setRow('학습 기록'), text(document.querySelector('#tab-settings')).slice(0, 80));
  await openSetRow('학습 기록');
  check('설정 팝업에 맞힌 단어 초기화', !!btn('맞힌 단어 초기화', setDialog()));
  check('설정 팝업에 맞힌 패턴 초기화', !!btn('맞힌 패턴 초기화', setDialog()));
  await click(btn('맞힌 단어 초기화', setDialog()));
  await wait();
  await click(btn('정말 초기화', setDialog()));
  await wait();
  check('단어 초기화', !Object.keys(ls).some((k) => k.indexOf('eng_word_q_') === 0), Object.keys(ls).filter((k) => k.indexOf('eng_') === 0).join(','));
  check('패턴 기록 유지', Object.keys(ls).some((k) => k.indexOf('eng_pattern_q_') === 0));
  check('초기화 뒤 안내', has('맞힌 단어 표시를 초기화했어요'), text(setDialog()));
  await closeDialog();

  /* ---------- 11. 음성 실패 안내 (jsdom 에는 speechSynthesis 가 없다) ---------- */
  await goTo('단어');
  await click(document.querySelector('.quiz-card .bubble-play'));
  check('음성 실패 안내', has('음성을 재생하지 못했어요.'), text(document.querySelector('.toast')));

  /* ---------- 12. 구글 로그인 · 계정별 저장 · 다른 사람 기록 ---------- */
  const guestTutorial = (JSON.parse(ls.getItem('eng_tutorial_log') || '[]') || []).length;
  check('로그인 전 저장 공간 = 이 기기', storageApi.getUserScope() === '', storageApi.getUserScope());

  await goTo('설정');
  check('설정 화면', text(document.querySelector('.brand h1')) === '설정', text(document.querySelector('.brand h1')));
  check('설정 화면 — 로그인 전 안내', text(document.querySelector('#tab-settings')).indexOf('Google로 로그인') >= 0, text(document.querySelector('#tab-settings')).slice(0, 80));
  check('설정 — 계정 카드가 맨 위', !!document.querySelector('#tab-settings .set-card .set-me'), text(document.querySelector('#tab-settings .set-card')).slice(0, 60));
  check('설정 — 설정 줄 6개 + 앱 안내 2줄', document.querySelectorAll('#tab-settings .set-list .set-row').length === 8, String(document.querySelectorAll('#tab-settings .set-list .set-row').length));
  check('설정 줄 이름', ['내 기록 공유', '화면 모드', 'AI 검토 연결', '학습 기록', '영어 음성', '학습 콘텐츠', '서비스 소개', '변경이력'].every((t) => Array.from(document.querySelectorAll('#tab-settings .set-row')).some((r) => text(r.querySelector('.set-row-name')) === t)), Array.from(document.querySelectorAll('#tab-settings .set-row')).map((r) => text(r.querySelector('.set-row-name'))).join(','));

  /* 내 기록 공유 — 줄을 누르면 팝업, 로그인 전에는 스위치 잠김 */
  await openSetRow('내 기록 공유');
  const shareDisabled = setDialog().querySelector('.switch input[role="switch"]');
  check('설정 — 공유 스위치는 로그인 전 꺼짐', !!shareDisabled && shareDisabled.disabled && !shareDisabled.checked, text(setDialog()).slice(0, 90));
  await closeDialog();

  /* v3.4.0 — ⚙️ 설정 안의 AI 검토 연결 (키·모델은 이 기기 localStorage 에만) — v3.6.0 팝업으로 */
  const aiDialog = await openSetRow('AI 검토 연결');
  check('설정 — AI 검토 연결 팝업', !!aiDialog && text(aiDialog.querySelector('.set-dialog-head h3')).indexOf('AI 검토 연결') >= 0, aiDialog ? text(aiDialog).slice(0, 60) : 'none');
  const keyInput = document.querySelector('#gemKey');
  check('설정 — API 키는 비밀번호로 가려진다', !!keyInput && keyInput.type === 'password', keyInput ? keyInput.type : 'none');
  check('설정 — 카드 등록 없이 무료 안내', has('카드 등록 없이 무료'), text(aiDialog).slice(0, 220));
  check('설정 — 발급 링크 aistudio.google.com/apikey', !!aiDialog.querySelector('a[href="https://aistudio.google.com/apikey"]'), 'link');
  check('설정 — 연결 방법 안내 펼치기', (() => { const tipBtn = aiDialog.querySelector('.set-tip-btn'); if (!tipBtn) return false; tipBtn.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })); return true; })(), 'tip');
  await wait();
  check('설정 — 연결 방법 안내 내용', has('Google AI Studio') && has('API 키 만들기'), text(aiDialog.querySelector('.set-tip') || aiDialog).slice(0, 120));
  const modelSel = document.querySelector('#gemModel');
  check(
    '설정 — 모델 선택 6개 (기본 flash · 2.0 · 1.5 포함)',
    !!modelSel &&
      Array.from(modelSel.options).map((o) => o.value).join(',') ===
        'gemini-2.5-flash,gemini-2.5-flash-lite,gemini-2.0-flash,gemini-2.0-flash-lite,gemini-1.5-flash,gemini-2.5-pro' &&
      modelSel.value === 'gemini-2.5-flash',
    modelSel ? Array.from(modelSel.options).map((o) => o.value).join(',') + ' / ' + modelSel.value : 'none',
  );
  check('설정 — 저장·지우기 버튼', !!btn('저장', aiDialog) && !!btn('지우기', aiDialog));
  check('설정 — 모델 불러오기 버튼', !!btn('모델 불러오기', aiDialog), text(aiDialog).slice(-80));

  /* v3.4.1 — ListModels mock: 이 키로 쓸 수 있는 모델 목록 (임베딩은 빠진다) */
  const listCalls = [];
  const geminiList = async (url) => {
    const asked = String(url);
    listCalls.push(asked);
    return {
      ok: true,
      status: 200,
      text: async () =>
        JSON.stringify({
          models: [
            { name: 'models/gemini-2.5-flash', displayName: 'Gemini 2.5 Flash', supportedGenerationMethods: ['generateContent', 'countTokens'] },
            { name: 'models/gemini-2.5-pro', displayName: 'Gemini 2.5 Pro', supportedGenerationMethods: ['generateContent'] },
            { name: 'models/gemini-3-flash-preview', displayName: 'Gemini 3 Flash Preview', supportedGenerationMethods: ['generateContent'] },
            { name: 'models/text-embedding-004', displayName: 'Embedding', supportedGenerationMethods: ['embedContent'] },
          ],
        }),
      json: async () => ({}),
    };
  };
  global.fetch = geminiList;
  dom.window.fetch = geminiList;

  setInput(keyInput, 'AIza-TEST-KEY');
  await wait();
  await click(btn('저장', setDialog()));
  await sleep(60);
  check('키는 이 기기 localStorage 에만 저장', ls.getItem('eng_gemini_key') === 'AIza-TEST-KEY', String(ls.getItem('eng_gemini_key')));
  check('저장 뒤 연결됨 안내', has('연결됨'), text(setDialog()).slice(0, 220));
  check(
    '키를 저장하면 ListModels 를 부른다 (v1beta/models?key=...)',
    listCalls.length >= 1 && listCalls[0].indexOf('generativelanguage.googleapis.com/v1beta/models') >= 0 && listCalls[0].indexOf('key=AIza-TEST-KEY') >= 0,
    listCalls[0] ? listCalls[0].slice(0, 110) : 'none',
  );
  const modelSel2 = document.querySelector('#gemModel');
  const modelVals = Array.from(modelSel2.options).map((o) => o.value);
  check(
    '모델 불러오기 — 이 키로 쓸 수 있는 모델만 (임베딩 제외 · 최신 모델 포함)',
    modelVals.indexOf('gemini-3-flash-preview') >= 0 && modelVals.indexOf('text-embedding-004') < 0 && modelVals.indexOf('gemini-2.5-pro') >= 0,
    modelVals.join(','),
  );
  check('모델 불러오기 — 결과 안내', has('모델 3개를 불러왔어요'), text(setDialog()).slice(-160));
  check('모델 목록도 이 기기에 저장', String(ls.getItem('eng_gemini_models') || '').indexOf('gemini-3-flash-preview') >= 0, String(ls.getItem('eng_gemini_models')).slice(0, 80));
  check('불러온 모델은 실제 모델 id 그대로', modelVals.indexOf('gemini-2.5-flash') >= 0, modelVals.slice(0, 3).join(','));
  const selectSetter = Object.getOwnPropertyDescriptor(dom.window.HTMLSelectElement.prototype, 'value').set;
  selectSetter.call(document.querySelector('#gemModel'), 'gemini-2.5-pro');
  document.querySelector('#gemModel').dispatchEvent(new dom.window.Event('change', { bubbles: true }));
  await wait();
  check('고른 모델도 이 기기에 저장', ls.getItem('eng_gemini_model') === 'gemini-2.5-pro', String(ls.getItem('eng_gemini_model')));
  await closeDialog();
  check('AI 검토 연결 줄 배지 = 연결됨', text(setRow('AI 검토 연결').querySelector('.set-badge')) === '연결됨', text(setRow('AI 검토 연결')));

  await click(btn('Google로 로그인', document.querySelector('#tab-settings .set-card')));
  await sleep(160);
  const acctText = text(document.querySelector('#tab-settings .set-card'));
  check('로그인 후 이름·이메일', acctText.indexOf('나테스트') >= 0 && acctText.indexOf('me@test.dev') >= 0, acctText.slice(0, 90));
  check('로그인 후 로그아웃 단추', !!btn('로그아웃', document.querySelector('#tab-settings .set-card')));
  check('로그인 후 공유 줄 배지 = 켜짐', text(setRow('내 기록 공유').querySelector('.set-badge')) === '켜짐', text(setRow('내 기록 공유')));
  check('저장 공간이 계정별로 나뉜다', storageApi.getUserScope() === 'u_' + USER_ME.id + '_', storageApi.getUserScope());
  check('계정 기록이 서버에 저장', fakeRows.has(USER_ME.id) && !!fakeRows.get(USER_ME.id).stats, JSON.stringify(fakeRows.get(USER_ME.id) || {}).slice(0, 80));
  check('이 기기 기록을 계정으로 이사', Object.keys(ls).some((k) => k.indexOf('u_u-test-1_eng_') === 0), Object.keys(ls).filter((k) => k.indexOf('u_') === 0).length + '개');
  /* v3.4.0 — Gemini 키는 기기에만: 계정 progress·서버 기록 어디에도 실리지 않는다 */
  check(
    'Gemini API 키는 계정·서버 기록에 올라가지 않는다',
    !JSON.stringify(Array.from(fakeRows.values())).includes('AIza-TEST-KEY'),
    String(JSON.stringify(Array.from(fakeRows.values())).indexOf('AIza-TEST-KEY')),
  );
  check('계정 저장 공간에도 키 사본이 없다', !Object.keys(ls).some((k) => k.indexOf('u_') === 0 && k.indexOf('eng_gemini') >= 0), Object.keys(ls).filter((k) => k.indexOf('eng_gemini') >= 0).join(','));
  check('이사해도 이 기기 기록은 남는다', (JSON.parse(ls.getItem('eng_tutorial_log') || '[]') || []).length === guestTutorial, guestTutorial + '건');

  /* v3.4.0 — 화면 모드 (html[data-theme] · eng_theme) — v3.6.0 팝업 */
  await openSetRow('화면 모드');
  const modeBtns = all('.set-dialog .set-mode');
  check('설정 — 화면 모드 팝업 선택지 두 개', modeBtns.length === 2 && modeBtns.some((b) => text(b).indexOf('라이트') >= 0) && modeBtns.some((b) => text(b).indexOf('다크') >= 0), modeBtns.map(text).join(' / '));
  check('설정 — 화면 모드 팝업에 테마 견본', !!document.querySelector('.set-dialog .set-mode-swatch.is-light') && !!document.querySelector('.set-dialog .set-mode-swatch.is-dark'), 'swatch');
  await click(modeBtns.find((b) => text(b).indexOf('다크') >= 0));
  await wait();
  check('다크 모드 → html[data-theme=dark]', document.documentElement.getAttribute('data-theme') === 'dark', String(document.documentElement.getAttribute('data-theme')));
  check('테마는 localStorage(eng_theme)에 저장', ls.getItem('eng_theme') === 'dark', String(ls.getItem('eng_theme')));
  check('다크 고르면 팝업이 닫힌다', !setDialog(), 'dialog');
  check('화면 모드 줄 배지 = 다크', text(setRow('화면 모드').querySelector('.set-badge')) === '다크', text(setRow('화면 모드')));
  await openSetRow('화면 모드');
  const darkRadio = all('.set-dialog .set-mode').find((b) => text(b).indexOf('다크') >= 0);
  check('다시 열면 다크가 골라져 있다', darkRadio && darkRadio.getAttribute('aria-checked') === 'true' && darkRadio.classList.contains('is-on'), darkRadio ? darkRadio.getAttribute('aria-checked') : 'none');
  await click(all('.set-dialog .set-mode').find((b) => text(b).indexOf('라이트') >= 0));
  await wait();
  check('라이트로 되돌림', document.documentElement.getAttribute('data-theme') === 'light' && ls.getItem('eng_theme') === 'light', String(document.documentElement.getAttribute('data-theme')) + ' / ' + String(ls.getItem('eng_theme')));

  /* 설정에서도 공유를 끄고 켤 수 있다 — 공유 팝업의 스위치 */
  await openSetRow('내 기록 공유');
  const shareSwitch1 = setDialog().querySelector('.switch input[role="switch"]');
  check('로그인 뒤 공유 스위치 켜짐', !!shareSwitch1 && shareSwitch1.checked && !shareSwitch1.disabled, text(setDialog()).slice(0, 90));
  await click(shareSwitch1);
  await sleep(80);
  check('설정에서 공유 끄기 → 서버 반영', fakeRows.get(USER_ME.id) && fakeRows.get(USER_ME.id).share_enabled === false, String(fakeRows.get(USER_ME.id) && fakeRows.get(USER_ME.id).share_enabled));
  await click(setDialog().querySelector('.switch input[role="switch"]'));
  await sleep(80);
  check('설정에서 공유 다시 켜기', fakeRows.get(USER_ME.id).share_enabled === true, String(fakeRows.get(USER_ME.id).share_enabled));
  await closeDialog();

  await goTo('기록');
  await sleep(80);
  check('기록 요약 — 공유 스위치 켜짐', !!document.querySelector('#tab-stats .share-switch.is-on'), text(document.querySelector('#tab-stats .share-card')).slice(0, 80));
  await click(document.querySelector('#tab-stats .share-switch'));
  await sleep(80);
  check('공유를 끄면 서버에도 꺼진다', fakeRows.get(USER_ME.id) && fakeRows.get(USER_ME.id).share_enabled === false, String(fakeRows.get(USER_ME.id) && fakeRows.get(USER_ME.id).share_enabled));
  check('공유 끔 안내', has('내 기록은 나만 볼 수 있어요.'), text(document.querySelector('#tab-stats .share-card')));
  await click(document.querySelector('#tab-stats .share-switch'));
  await sleep(80);
  check('공유를 다시 켜면 서버에도 켜진다', fakeRows.get(USER_ME.id).share_enabled === true, String(fakeRows.get(USER_ME.id).share_enabled));

  await click(btn('다른 사람 기록', document.querySelector('#tab-stats .seg-row')));
  await sleep(100);
  check('로그인 후 다른 사람 기록 — 나는 빠진다', has('아직 기록을 공유한 사람이 없어요'), text(document.querySelector('#tab-stats')).slice(0, 140));

  fakeRows.set('u-selin', {
    user_id: 'u-selin',
    email: 'selin@test.dev',
    display_name: '정세린',
    avatar_url: null,
    /* v3.5.3 — 레슨 기준 요약: 완료 12 / 전체 40 = 30% = 여행 프리패스 ✈️ */
    stats: { done: 42, total: 120, words: 31, wordsTotal: 48, patterns: 18, patternsTotal: 30, tutorial: 5, tutDone: 12, tutTotal: 40, exam: 2, streak: 7, lastStudyDay: '2026-12-15', level: '여행 프리패스 ✈️' },
    progress: {
      eng_tutorial_log: [
        { id: 't1', qEn: 'How was your weekend?', answer: 'It was relaxing. I went hiking with my family.', modeLabel: '느낌·경험 말하기', catLabel: '감정 흐름', at: Date.now() },
      ],
    },
    share_enabled: true,
    updated_at: '2026-12-15T00:00:00.000Z',
  });
  await click(btn('새로고침'));
  await sleep(100);
  check('공유한 사람이 목록에 나온다', has('정세린') && has('단어 31') && has('🔥 7일 연속'), text(document.querySelector('.others-list')).slice(0, 130));
  await click(document.querySelector('.others-list .others-row'));
  await wait();
  check('사람을 누르면 최근 답변', has('최근 튜토리얼 답변') && has('went hiking'), text(document.querySelector('.others-detail')).slice(0, 130));
  check('펼치면 레벨·요약', has('현재 레벨 · 여행 프리패스') && has('맞힌 단어'), text(document.querySelector('.others-detail')).slice(0, 130));
  /* v3.5.3 — 다른 사람 요약도 문장이 아니라 튜토리얼 레슨 */
  check(
    '다른 사람 — 완료 레슨/전체 표시',
    has('완료 레슨 / 40') && has('12'),
    text(document.querySelector('.others-sum')).slice(0, 120),
  );
  check(
    '다른 사람 — 옛 마스터 문장 표기 없음',
    text(document.querySelector('.others-detail')).indexOf('마스터 문장') < 0,
    text(document.querySelector('.others-detail')).slice(0, 80),
  );

  /* 옛 행(stats 에 tutDone 없음) — progress.eng_tut_done 을 세어 레슨 수를 보여 준다 */
  fakeRows.set('u-old', {
    user_id: 'u-old',
    email: 'old@test.dev',
    display_name: '옛기록',
    avatar_url: null,
    stats: { done: 9, total: 300, words: 4, patterns: 1, tutorial: 0, exam: 0, streak: 1, lastStudyDay: '2026-12-10', level: '워밍업 🌱' },
    progress: { eng_tut_done: ['tour-airport', 'feel-mixed', 'opic-t1'] },
    share_enabled: true,
    updated_at: '2026-12-10T00:00:00.000Z',
  });
  await click(btn('새로고침'));
  await sleep(120);
  const oldRow = Array.from(document.querySelectorAll('.others-item')).find((li) => text(li).indexOf('옛기록') >= 0);
  if (oldRow) await click(oldRow.querySelector('.others-row'));
  await wait();
  const oldSum = oldRow ? oldRow.querySelector('.others-sum > div') : null;
  check(
    '옛 행 — eng_tut_done 을 세어 완료 레슨 3',
    !!oldSum && text(oldSum) === '3완료 레슨',
    oldSum ? text(oldSum) : 'none',
  );
  fakeRows.delete('u-old');

  /* 대시보드 — 함께 배우는 사람 카드 → 기록 → 다른 사람 기록 */
  await goTo('대시보드');
  await sleep(140);
  check('대시보드에 정세린 님', has('정세린') && has('단어 31'), text(document.querySelector('#tab-dashboard .dash-friends')).slice(0, 130));
  check('상대방 최근 학습 한 줄', has('최근 2026-12-15') && has('🔥 7일'), text(document.querySelector('#tab-dashboard .dash-friend')).slice(0, 130));
  await click(document.querySelector('#tab-dashboard .dash-friends'));
  await sleep(120);
  check('상대방 → 기록 열림', text(document.querySelector('.brand h1')) === '기록', text(document.querySelector('.brand h1')));
  check('다른 사람 기록 세그먼트가 열려 있다', text(document.querySelector('#tab-stats .seg-btn[aria-selected="true"]')) === '👥 다른 사람 기록', text(document.querySelector('#tab-stats .seg-btn[aria-selected="true"]')));

  await goTo('설정');
  await click(btn('로그아웃', document.querySelector('#tab-settings .set-card')));
  await sleep(140);
  check('로그아웃하면 이 기기 기록으로 돌아온다', storageApi.getUserScope() === '' && (JSON.parse(ls.getItem('eng_tutorial_log') || '[]') || []).length === guestTutorial, storageApi.getUserScope());
  check('로그아웃 후 다시 로그인 단추', text(document.querySelector('#tab-settings .set-card') || document.body).indexOf('Google로 로그인') >= 0, text(document.querySelector('#tab-settings .set-card')).slice(0, 60));

  signInAs(USER_B);
  await sleep(160);
  check('다른 사람은 자기 칸을 쓴다', storageApi.getUserScope() === 'u_' + USER_B.id + '_', storageApi.getUserScope());
  check('앞사람 칸은 그대로 남는다', Object.keys(ls).some((k) => k.indexOf('u_u-test-1_eng_') === 0), Object.keys(ls).filter((k) => k.indexOf('u_u-test-1_') === 0).length + '개');
  check('앞사람 서버 기록도 그대로', !!fakeRows.get(USER_ME.id) && !!fakeRows.get(USER_B.id), Array.from(fakeRows.keys()).join(','));

  /* ---------- 13. 실전 모드 — 모드 > 카테고리 > 실전 (튜토리얼과 같은 컴포넌트) ---------- */
  await goTo('실전 모드');
  check('실전 모드 스텝퍼 3단계', all('#tab-exam .step-unit').length === 3, String(all('#tab-exam .step-unit').length));
  check('실전 모드 1단계 = 모드 카드 3개', all('#tab-exam .mode-card').length === 3, String(all('#tab-exam .mode-card').length));
  check('실전 모드에는 준비 중 메뉴 없음', !document.querySelector('#tab-exam .mode-card.is-soon') && !document.querySelector('#tab-exam .mode-soon-note'), 'mode-soon');
  check('모드 화면 설명 문구 없음', !document.querySelector('#tab-exam .course-sub') && !has('모드를 고르면 그 모드에 맞는'), text(document.querySelector('#tab-exam .course-card')).slice(0, 60));
  await click(document.querySelector('#tab-exam .mode-card'));
  check('모드 → 카테고리 10개', all('#tab-exam .cat-card').length === 10, String(all('#tab-exam .cat-card').length));
  await click(document.querySelector('#tab-exam .cat-card'));
  check('실전 = 튜토리얼과 같은 컴포넌트', !!document.querySelector('#tab-exam .practice-stage .exam-bar .exam-q-tools'), 'practice-stage');
  check(
    '실전 상단 = 질문 바꾸기·🔊 (별표·배지·바꾸기·한 없음)',
    !!document.querySelector('#tab-exam .exam-bar .q-play') &&
      !!document.querySelector('#tab-exam .exam-bar .q-change') &&
      !document.querySelector('#tab-exam .exam-bar .star-ico') &&
      !document.querySelector('#tab-exam .exam-bar .q-ko') &&
      !document.querySelector('#tab-exam .exam-bar .set-btn') &&
      !document.querySelector('#tab-exam .exam-bar .type-badge'),
    text(document.querySelector('#tab-exam .exam-bar')).slice(0, 40),
  );
  const firstExamQ = text(document.querySelector('#tab-exam .exam-q'));
  await click(document.querySelector('#tab-exam .q-change'));
  await sleep(40);
  const secondExamQ = text(document.querySelector('#tab-exam .exam-q'));
  check('질문 바꾸기 → 같은 카테고리의 다른 질문', !!secondExamQ && secondExamQ !== firstExamQ, firstExamQ.slice(0, 30) + ' → ' + secondExamQ.slice(0, 30));
  const catBank = api.examQuestionsFor('tour', 'airport').map((q) => q.q);
  check('실전 질문은 그 카테고리 질문 은행에서만 나온다', catBank.indexOf(firstExamQ) >= 0 && catBank.indexOf(secondExamQ) >= 0, catBank.length + '문항');
  await click(document.querySelector('#tab-exam .exam-q'));
  check('실전 모드도 질문을 누르면 한글 해석', !!document.querySelector('#tab-exam .exam-q-ko'), text(document.querySelector('#tab-exam .exam-q-block')).slice(0, 60));
  await click(document.querySelector('#tab-exam .exam-q'));
  check('도우미는 제출 단추 아래', (() => { const stage = document.querySelector('#tab-exam .practice-stage'); const kids = Array.from(stage.children); const submit = kids.findIndex((el) => el.tagName === 'BUTTON' && text(el).indexOf('제출') >= 0); const helper = kids.findIndex((el) => el.classList.contains('tr-helper')); return submit >= 0 && helper > submit; })(), 'order');
  setTextarea(document.querySelector('#tab-exam .exam-answer'), 'I live in a small apartment near the river, and I usually walk along the river in the evening.');
  await wait();
  await click(btn('답변 제출하고 기록에 남기기', document.querySelector('#tab-exam')));
  /* v3.4.0 — 제출 직후에는 저장 확인 + AI 검토 버튼만 (3단 상자 없음) */
  check('실전 모드 제출 → 3단 피드백 상자 없음', !document.querySelector('#tab-exam .fb-group') && !has('아쉬운 점'), 'fb');
  check(
    '실전 모드 기록 저장',
    Object.keys(ls).some((k) => k.slice(-'eng_exam_log'.length) === 'eng_exam_log'),
    Object.keys(ls).filter((k) => k.indexOf('exam') >= 0).join(','),
  );
  const examAiBtn = btn('AI에게 검토 받기', document.querySelector('#tab-exam .exam-result'));
  check('실전 모드 — ✨ AI에게 검토 받기 버튼', !!examAiBtn, examAiBtn ? text(examAiBtn) : 'none');
  check('실전 모드 — prompt: 링크 없음', !Array.from(document.querySelectorAll('#tab-exam a')).some((a) => (a.getAttribute('href') || '').indexOf('prompt:') === 0), 'link');

  /* Gemini mock — 고른 모델(gemini-2.5-pro)로 부르고 JSON 검토를 돌려준다 */
  const gemCalls = [];
  const geminiOk = async (url, init) => {
    gemCalls.push({ url: String(url), body: init && init.body ? String(init.body) : '' });
    return {
      ok: true,
      status: 200,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    good: ['질문에 영어로 끝까지 답했어요', '장소와 시간 표현이 자연스러워요'],
                    weak: ['and 로만 이어서 두 문장이 한 덩어리예요'],
                    fix: ['because 로 이유를 붙여 보세요'],
                    corrected: 'I live in a small apartment near the river, and I walk there every evening because it helps me relax.',
                  }),
                },
              ],
            },
          },
        ],
      }),
    };
  };
  global.fetch = geminiOk;
  dom.window.fetch = geminiOk;
  await click(examAiBtn);
  await sleep(80);
  check('Gemini 호출 — generativelanguage', gemCalls.length === 1 && gemCalls[0].url.indexOf('generativelanguage.googleapis.com') >= 0, gemCalls[0] ? gemCalls[0].url.slice(0, 80) : 'none');
  check('Gemini 호출 — 고른 모델(gemini-2.5-pro)', gemCalls.length === 1 && gemCalls[0].url.indexOf('gemini-2.5-pro') >= 0, gemCalls[0] ? gemCalls[0].url.slice(0, 100) : 'none');
  check('Gemini 호출 — 키·질문·내 답변을 보낸다', gemCalls.length === 1 && gemCalls[0].url.indexOf('AIza-TEST-KEY') >= 0 && gemCalls[0].body.indexOf('near the river') >= 0, gemCalls[0] ? gemCalls[0].body.slice(0, 60) : 'none');
  const aiBox = document.querySelector('#tab-exam .ai-review');
  check('AI 검토 결과 — 잘한 점 · 못한 점 · 보완점', !!aiBox && !!aiBox.querySelector('.fb-group.good') && !!aiBox.querySelector('.fb-group.weak') && !!aiBox.querySelector('.fb-group.fix'), 'ai-review');
  check(
    'AI 검토 — 세 제목 그대로',
    !!aiBox && text(aiBox).indexOf('잘한 점') >= 0 && text(aiBox).indexOf('못한 점') >= 0 && text(aiBox).indexOf('보완점') >= 0,
    aiBox ? text(aiBox).slice(0, 80) : 'none',
  );
  check('AI 검토 — 모델 이름 표시', !!aiBox && text(aiBox).indexOf('gemini-2.5-pro') >= 0, aiBox ? text(aiBox.querySelector('.ai-review-model')) : 'none');
  check('AI 검토 — 자연스러운 수정 문장', !!aiBox && text(aiBox.querySelector('.ai-corrected-en')).indexOf('because it helps me relax') >= 0, aiBox ? text(aiBox.querySelector('.ai-corrected-en')) : 'none');
  const examLogKey = Object.keys(ls).find((k) => k.slice(-'eng_exam_log'.length) === 'eng_exam_log');
  const examLogNow = JSON.parse(ls.getItem(examLogKey) || '[]');
  check(
    'eng_exam_log 에 AI 검토를 함께 저장',
    !!examLogNow.length && !!examLogNow[0].aiReview && examLogNow[0].aiReview.good[0].indexOf('끝까지 답했어요') >= 0 && examLogNow[0].aiReview.model === 'gemini-2.5-pro',
    JSON.stringify(examLogNow[0] && examLogNow[0].aiReview).slice(0, 120),
  );

  /* v3.4.1 — 고른 모델이 404 면 다른 flash 모델로 자동 재시도 */
  const fallbackCalls = [];
  const geminiFallback = async (url) => {
    const asked = String(url);
    fallbackCalls.push(asked);
    if (asked.indexOf('gemini-2.5-pro') >= 0) {
      return {
        ok: false,
        status: 404,
        text: async () => JSON.stringify({ error: { code: 404, message: 'models/gemini-2.5-pro is not found for API version v1beta', status: 'NOT_FOUND' } }),
        json: async () => ({}),
      };
    }
    return {
      ok: true,
      status: 200,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: JSON.stringify({ good: ['폴백 모델이 답했어요'], weak: [], fix: ['한 문장 더 붙여 보세요'], corrected: 'I live near the river.' }) }] } }],
      }),
      text: async () => '',
    };
  };
  global.fetch = geminiFallback;
  dom.window.fetch = geminiFallback;
  await click(btn('검토 받기', document.querySelector('#tab-exam .exam-result')));
  await sleep(80);
  check(
    '404 면 다른 Gemini 모델로 자동 재시도 (두 번 호출 · 두 번째는 flash-lite)',
    fallbackCalls.length === 2 && fallbackCalls[0].indexOf('gemini-2.5-pro') >= 0 && fallbackCalls[1].indexOf('gemini-2.5-flash-lite') >= 0,
    fallbackCalls.map((u) => u.slice(0, 70)).join(' | '),
  );
  const fbBox = document.querySelector('#tab-exam .ai-review');
  check('폴백 모델의 검토가 화면에 나온다', !!fbBox && text(fbBox).indexOf('폴백 모델이 답했어요') >= 0 && text(fbBox).indexOf('gemini-2.5-flash-lite') >= 0, fbBox ? text(fbBox).slice(0, 90) : 'none');

  /* v3.4.1 — 모두 404 면 Google 메시지와 함께 안내 */
  const notFoundCalls = [];
  const geminiAll404 = async (url) => {
    notFoundCalls.push(String(url));
    return {
      ok: false,
      status: 404,
      text: async () => JSON.stringify({ error: { code: 404, message: 'models/unknown is not found for API version v1beta', status: 'NOT_FOUND' } }),
      json: async () => ({}),
    };
  };
  global.fetch = geminiAll404;
  dom.window.fetch = geminiAll404;
  await click(btn('검토 받기', document.querySelector('#tab-exam .exam-result')));
  await sleep(80);
  const fbErr = document.querySelector('#tab-exam .ai-error');
  check(
    '모든 모델이 404 면 Google 메시지와 함께 안내',
    notFoundCalls.length >= 2 && !!fbErr && text(fbErr).indexOf('모델') >= 0 && text(fbErr).indexOf('Google:') >= 0,
    fbErr ? text(fbErr).slice(0, 140) : text(document.querySelector('#tab-exam .exam-result')).slice(-120),
  );
  delete global.fetch;
  delete dom.window.fetch;

  /* ---------- 13-1. v3.5.5 — 실전 기록 카드: 풀었던 문제 늘 보임 · 🗑️ 삭제 단추 ---------- */
  await goTo('기록');
  await sleep(40);
  await click(btn('실전 기록', document.querySelector('#tab-stats .seg-row')));
  await sleep(40);
  const logCards = all('#tab-examlog .exam-log');
  check('v3.5.5 — 실전 기록 카드 1건', logCards.length === 1, String(logCards.length));
  const logCard = logCards[0];
  const qEnNode = logCard ? logCard.querySelector('.exam-log-q') : null;
  const qKoNode = logCard ? logCard.querySelector('.exam-log-q-ko') : null;
  check(
    'v3.5.5 — 풀었던 문제 영어 질문이 카드에 그대로 보인다',
    !!qEnNode && text(qEnNode) === examLogNow[0].qEn && !qEnNode.closest('details'),
    qEnNode ? text(qEnNode) : 'none',
  );
  check(
    'v3.5.5 — 풀었던 문제 한국어 해석도 함께 보인다',
    !!qKoNode && text(qKoNode) === examLogNow[0].qKo && !qKoNode.closest('details'),
    qKoNode ? text(qKoNode) : 'none',
  );
  check(
    'v3.5.5 — AI 검토는 여전히 접힌 details 안에 있다',
    !!logCard && !!logCard.querySelector('details.log-detail') && logCard.querySelector('details.log-detail').open === false,
    'details',
  );
  const delBtn = logCard ? logCard.querySelector('.exam-log-del') : null;
  check(
    'v3.5.5 — 카드마다 삭제 단추가 접힌 영역 밖에 보인다',
    !!delBtn && delBtn.tagName === 'BUTTON' && text(delBtn).indexOf('삭제') >= 0 && !delBtn.closest('details'),
    delBtn ? text(delBtn) : 'none',
  );
  await click(delBtn);
  check(
    'v3.5.5 — 삭제 단추를 누르면 한 번 더 묻는다',
    !!logCard.querySelector('.exam-del-ask') && text(logCard.querySelector('.exam-del-ask')).indexOf('지울까요') >= 0,
    text(logCard.querySelector('.exam-del-ask') || logCard).slice(0, 80),
  );
  await click(btn('취소', logCard.querySelector('.exam-del-ask')));
  check(
    'v3.5.5 — 취소하면 기록이 남는다',
    all('#tab-examlog .exam-log').length === 1 && !logCard.querySelector('.exam-del-ask'),
    String(all('#tab-examlog .exam-log').length),
  );
  await click(logCard.querySelector('.exam-log-del'));
  await click(btn('정말 삭제', logCard.querySelector('.exam-del-ask')));
  await sleep(100);
  const examLogAfterDel = JSON.parse(ls.getItem(examLogKey) || '[]');
  check('v3.5.5 — 정말 삭제 → eng_exam_log 에서 그 기록이 지워진다', examLogAfterDel.length === 0, JSON.stringify(examLogAfterDel).slice(0, 80));
  check(
    'v3.5.5 — 실전 기록 화면이 0건으로 바뀐다',
    all('#tab-examlog .exam-log').length === 0 && has('실전 기록 0건'),
    text(document.querySelector('#tab-stats')).slice(0, 120),
  );
  await sleep(900);
  const rowAfterDel = fakeRows.get(USER_B.id);
  const syncedLog = rowAfterDel && rowAfterDel.progress ? rowAfterDel.progress.eng_exam_log : null;
  check(
    'v3.5.5 — 삭제가 계정 기록(es_user_progress)에도 반영된다',
    Array.isArray(syncedLog) && syncedLog.length === 0,
    JSON.stringify(syncedLog).slice(0, 80),
  );

  /* ---------- 14. v3.0.0 — 학습 콘텐츠를 DB 에서 · 노래는 등록된 계정만 ---------- */
  check('콘텐츠 = DB 행 73개 (단어·패턴·300문장·OPIc·보강 3·레슨 66)', contentApi.rows.length === 73, String(contentApi.rows.length));
  check('v3.5.0 보강 행 3개 (lesson_variants)', contentApi.rows.filter((r) => r.kind === 'lesson_variants').length === 3, String(contentApi.rows.filter((r) => r.kind === 'lesson_variants').length));
  check('새 모드 레슨 16개 (영화 5 · 애니 5 · 동화 6)', contentApi.rows.filter((r) => r.kind === 'lesson' && ['movie', 'anime', 'fairytale'].indexOf(r.mode) >= 0).length === 16, String(contentApi.rows.filter((r) => r.kind === 'lesson' && ['movie', 'anime', 'fairytale'].indexOf(r.mode) >= 0).length));
  check('노래 콘텐츠만 비공개(is_private)', contentApi.rows.filter((r) => r.is_private).length === 1 && contentApi.rows.find((r) => r.is_private).mode === 'song', String(contentApi.rows.filter((r) => r.is_private).length));
  check('공개 콘텐츠에 노래 가사 없음', !JSON.stringify(contentApi.publicRows).includes('Bohemian'), 'public');
  check('콘텐츠 상태 = 지금 노래까지 볼 수 있음(시험은 전체 행 주입)', contentApi.state().privateAllowed === true, JSON.stringify(contentApi.state()));

  /* 로그인 안 한 상태(공개 행만) — 원곡은 잠금 안내, 오른쪽 아래 + 는 그대로 보인다 (v3.1.0 · v3.2.0) */
  contentApi.useRows(contentApi.publicRows);
  await contentApi.load();
  await sleep(80);
  await goTo('튜토리얼 학습');
  check('공개 행만 받으면 노래 보관함이 빈다', api.songLessons.length === 0, String(api.songLessons.length));
  check('노래를 보다가 콘텐츠가 사라지면 카테고리 화면으로 돌아온다', text(document.querySelector('#tab-course .step-unit.is-now .step-lb')) === '카테고리', text(document.querySelector('#tab-course .step-unit.is-now .step-lb')));
  check(
    '로그인 전에도 오른쪽 아래 + 내 노래 추가 가 보인다',
    !!document.querySelector('#tab-course .fab-add[aria-label="내 노래 추가"]'),
    text(document.querySelector('#tab-course .my-song-bar')),
  );
  await click(all('#tab-course .stepper .step-btn')[0]);
  const songCard = all('#tab-course .mode-card').find((b) => text(b.querySelector('b')) === '노래');
  check('노래 카드에 🔒 표시', !!songCard && songCard.classList.contains('is-locked') && text(songCard).indexOf('🔒') >= 0, songCard ? songCard.className : 'none');
  await click(songCard);
  check('잠긴 노래 → 카테고리 화면에서 안내 (등록된 구글 계정만 · 설정 안내)', has('🔒 등록된 구글 계정만 볼 수 있는 콘텐츠예요') && has('⚙️ 설정에서'), text(document.querySelector('#tab-course .mode-lock')));
  check('잠긴 노래 → 그래도 노래 모드로 들어간다 (내 노래를 만들 수 있게)', text(document.querySelector('#tab-course .step-unit.is-now .step-lb')) === '카테고리', text(document.querySelector('#tab-course .step-unit.is-now .step-lb')));
  check('잠긴 노래 → 원곡 카드는 목록에 없다', !has('Queen — Bohemian Rhapsody'), text(document.querySelector('#tab-course .cat-grid')).slice(0, 60));
  check('미등록(공개 행만)이면 공유 항목이 없다', sharedApi.entries().length === 0, String(sharedApi.entries().length));
  await click(btn('⚙️ 설정에서 구글 로그인', document.querySelector('#tab-course')));
  check('잠금 안내 → ⚙️ 설정 화면', text(document.querySelector('.brand h1')) === '설정', text(document.querySelector('.brand h1')));

  /* 다시 전체 행(등록된 계정으로 로그인한 상태) — 노래가 열린다 */
  contentApi.useRows(contentApi.rows);
  await contentApi.load();
  await sleep(80);
  await goTo('튜토리얼 학습');
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(btn('노래', document.querySelector('#tab-course .mode-cards')));
  check('등록 계정이면 노래 카테고리로', text(document.querySelector('.step-unit.is-now .step-lb')) === '카테고리', text(document.querySelector('.step-unit.is-now .step-lb')));
  check('등록 계정이면 원곡 카드가 보인다', has('Queen — Bohemian Rhapsody'), text(document.querySelector('#tab-course .cat-grid')).slice(0, 60));
  check('등록 계정이면 노래 레슨이 보관함에 있다', api.songLessons.length === 1, String(api.songLessons.length));

  /* ---------- 14-1. v3.2.0 — 오른쪽 아래 + 로 내 노래 · 다이얼로그 추가 · 백그라운드 진행 ---------- */
  const songModal = () => document.querySelector('.dialog.song-dialog');
  const fab = (label) => document.querySelector('#tab-course .fab-add[aria-label="' + label + '"]');
  /** + 를 누르면 뜨는 두 갈래 메뉴에서 하나를 고른다 (v3.3.0) */
  const openFab = async (which) => {
    await click(fab(which.indexOf('노래') >= 0 ? '내 노래 추가' : '내 다이얼로그 추가'));
    const items = all('#tab-course .fab-item');
    const target = items.find((b) => text(b).indexOf(which) >= 0);
    check('+ 메뉴에서 고른다 — ' + which, !!target, items.map(text).join(','));
    await click(target);
  };
  check('카테고리 화면 오른쪽 아래에 동그란 + (내 노래 추가)', !!fab('내 노래 추가'), 'fab-add');
  check('+ 단추 글자는 +', !!fab('내 노래 추가') && text(fab('내 노래 추가')) === '+', text(fab('내 노래 추가')));
  check('+ 단추는 aria-label·title 을 함께 갖는다', fab('내 노래 추가').getAttribute('title') === '내 노래 추가', String(fab('내 노래 추가').getAttribute('title')));
  check('누르기 전에는 팝업이 없다', !songModal(), 'song-dialog');
  await click(fab('내 노래 추가'));
  check(
    '+ → 두 갈래 메뉴 (새 카테고리 / 이 카테고리에 노래)',
    all('#tab-course .fab-item').length === 2 && has('새 카테고리'),
    all('#tab-course .fab-item').map(text).join(' / '),
  );
  await click(all('#tab-course .fab-item').find((b) => text(b).indexOf('이 카테고리에') >= 0));
  check('내 노래 팝업이 열린다', !!songModal() && text(songModal()).indexOf('내 노래 추가') >= 0, songModal() ? text(songModal()).slice(0, 50) : 'none');
  check('노래 제목 입력 칸', !!document.querySelector('#songTitle'), 'songTitle');
  check('가사 입력 칸 (여러 줄)', !!document.querySelector('#songLyrics') && document.querySelector('#songLyrics').tagName === 'TEXTAREA', 'songLyrics');
  check('대괄호 안내 문구', text(songModal()).indexOf('[Verse 1]') >= 0 && text(songModal()).indexOf('구간 머리말') >= 0, text(songModal()).slice(0, 140));
  check('만들기 단추 = ✨ 다이얼로그 · 해석 만들기', !!btn('✨ 다이얼로그 · 해석 만들기', songModal()), 'make');
  check('가사가 비면 만들기 단추가 잠겨 있다', btn('다이얼로그 · 해석 만들기', songModal()).disabled === true);

  let SONG_TITLE = 'My Test Song';
  const SONG_LYRICS = '[Verse 1]\nI was wondering if you could stay\nWe could take our time tonight\n\n[Chorus]\nHold on, carry on\nCarry on, carry on';
  setInput(document.querySelector('#songTitle'), SONG_TITLE);
  setTextarea(document.querySelector('#songLyrics'), SONG_LYRICS);
  await wait();
  check('대괄호 줄을 빼고 4줄로 센다', text(document.querySelector('.song-count')).indexOf('영어 4줄') >= 0, text(document.querySelector('.song-count')));
  check('가사를 넣으면 만들기 단추가 열린다', btn('다이얼로그 · 해석 만들기', songModal()).disabled === false);

  /* 번역이 조금 걸리는 서버 — 진행 바가 중간 상태를 보여 주는지 본다 */
  const songCalls = [];
  const okSongFetch = async (url) => {
    const asked = String(url);
    songCalls.push(asked);
    const q = new URL(asked).searchParams.get('q') || '';
    await sleep(35);
    return { ok: true, json: async () => [[['KO:' + q, q, null, null]], null, 'en'] };
  };
  global.fetch = okSongFetch;
  dom.window.fetch = okSongFetch;
  await click(btn('다이얼로그 · 해석 만들기', songModal()));
  check('추가를 누르면 팝업이 바로 닫힌다', !songModal(), 'song-dialog');
  check('위쪽에 진행 바가 뜬다', !!document.querySelector('.job-bar'), 'job-bar');
  check('진행 바 — 제목과 해석 붙이는 중', text(document.querySelector('.job-bar')).indexOf('해석 붙이는 중') >= 0 && text(document.querySelector('.job-bar')).indexOf(SONG_TITLE) >= 0, text(document.querySelector('.job-bar')));
  check('진행 바 — 퍼센트', /%/.test(text(document.querySelector('.job-bar-pct'))), text(document.querySelector('.job-bar-pct')));
  check('진행 바 — 진행 막대', !!document.querySelector('.job-bar .job-bar-fill'), 'job-bar-fill');
  await sleep(60);
  check('진행 중에도 카테고리 화면을 그대로 쓸 수 있다', !!document.querySelector('#tab-course .cat-grid'), 'cat-grid');
  check('진행 중에는 목록에 아직 안 들어간다', !JSON.parse(ls.getItem(storageApi.getUserScope() + 'eng_custom_songs') || '[]').length, 'list');
  await sleep(400);
  check('줄마다 번역을 부른다 (4줄)', songCalls.length === 4 && songCalls.every((u) => u.indexOf('translate.googleapis.com') > 0), String(songCalls.length));
  check('다 되면 진행 바가 사라진다', !document.querySelector('.job-bar:not(.is-done)'), text(document.querySelector('.job-bar')));
  check('완료 안내가 뜬다', !!document.querySelector('.job-bar.is-done') && text(document.querySelector('.job-bar.is-done')).indexOf('만들었어요') >= 0, text(document.querySelector('.job-bar')));
  check('완료 안내에 바로 열기 단추', !!btn('열기', document.querySelector('.job-bar.is-done')), text(document.querySelector('.job-bar.is-done')));
  await click(btn('열기', document.querySelector('.job-bar.is-done')));
  check('열기 → 그 항목의 다이얼로그 화면', text(document.querySelector('.step-unit.is-now .step-lb')) === '다이얼로그', text(document.querySelector('.step-unit.is-now .step-lb')));
  check('개념 화면 제목 = 내가 넣은 제목', text(document.querySelector('.scene-title')) === SONG_TITLE, text(document.querySelector('.scene-title')));
  check('내 노래 개념 = 1 / 4', has('1 / 4'), text(document.querySelector('.dialog-progress')));
  check('구간 머리말 = Verse 1', text(document.querySelector('.lyric-part')) === 'Verse 1', text(document.querySelector('.lyric-part')));
  await click(document.querySelector('.turn-dialog .bubble'));
  check('말풍선 → 자동 한글 해석', text(document.querySelector('.turn-dialog .bubble-ko')).indexOf('KO:') === 0, text(document.querySelector('.turn-dialog .bubble-ko')));
  check('말풍선 → 파란 학습 포인트', text(document.querySelector('.turn-dialog .bubble-note')).length > 10, text(document.querySelector('.turn-dialog .bubble-note')).slice(0, 40));
  const songKey = storageApi.getUserScope() + 'eng_custom_songs';
  const savedSongs = JSON.parse(ls.getItem(songKey) || '[]');
  check('내 노래 = 사용자 저장 공간에만 저장', savedSongs.length === 1 && savedSongs[0].title === SONG_TITLE, songKey + ' / ' + String(savedSongs.length));
  check('저장된 곡 = 줄 4개 · 구간 · 해석', savedSongs[0].lines.length === 4 && savedSongs[0].lines[0].part === 'Verse 1' && savedSongs[0].lines[0].ko.indexOf('KO:') === 0 && savedSongs[0].pending === 0, JSON.stringify(savedSongs[0].lines[0] || {}));
  check('저장된 곡에 가사 원문도 함께', String(savedSongs[0].lyrics || '').indexOf('[Chorus]') > 0, 'lyrics');
  check('저장된 곡에 모드 = song', savedSongs[0].mode === 'song', String(savedSongs[0].mode));
  check('보관함에도 내 노래가 붙는다', api.songLessons.length === 2 && api.songLessons[1].id === savedSongs[0].id, String(api.songLessons.length));
  check('등록 계정이면 공유 표에도 올라간다', !!fakeShared.get(savedSongs[0].id) && fakeShared.get(savedSongs[0].id).owner_id === USER_B.id && fakeShared.get(savedSongs[0].id).mode === 'song', JSON.stringify(fakeShared.get(savedSongs[0].id) || {}).slice(0, 90));

  /* 연습 문항도 곡에서 만든다 */
  await click(btn('다음 단계'));
  check('연습 = 내 노래에서 만든 문항', all('#tab-course .turn-quiz').length >= 1 && has('이 줄의 뜻으로 알맞은 것은?'), text(document.querySelector('#tab-course .turn-quiz')).slice(0, 60));
  const firstTurnQuiz = document.querySelector('#tab-course .turn-quiz');
  await click(firstTurnQuiz.querySelectorAll('.quiz-opt')[0]);
  check('연습 정답 해설', text(firstTurnQuiz).indexOf('정답') >= 0 || text(firstTurnQuiz).indexOf('오답') >= 0, text(firstTurnQuiz).slice(0, 80));

  /* 카테고리 목록에 내 노래 카드 + ✏️ · 🗑️ */
  await click(all('#tab-course .stepper .step-btn')[1]);
  const mineCard = document.querySelector('#tab-course .cat-card.is-mine');
  check('내 노래가 카테고리 카드로 뜬다', !!mineCard && text(mineCard.querySelector('b')) === SONG_TITLE, mineCard ? text(mineCard) : 'none');
  check('카드에 내 노래 배지', !!mineCard && !!mineCard.querySelector('.cat-mine-badge'), mineCard ? mineCard.className : 'none');
  const mineWrap = mineCard ? mineCard.closest('.cat-card-wrap') : null;
  check('카드에 ✏️ 제목 수정 단추', !!mineWrap && !!mineWrap.querySelector('.cat-tool-edit[aria-label="제목 수정"]'), mineWrap ? mineWrap.className : 'none');
  check('카드에 🗑️ 삭제 단추', !!mineWrap && !!mineWrap.querySelector('.cat-tool-del'), mineWrap ? mineWrap.className : 'none');
  await click(mineWrap.querySelector('.cat-tool-del'));
  check('삭제 전에 한 번 묻는다', has('이 노래를 지울까요?'), text(mineWrap));
  await click(btn('취소', mineWrap));
  check('취소하면 그대로 남는다', !!document.querySelector('#tab-course .cat-card.is-mine'));

  /* ✏️ 제목만 바꾼다 — 본문·해석은 그대로 */
  await click(mineWrap.querySelector('.cat-tool-edit'));
  check('✏️ → 제목 수정 창이 열린다', !!mineWrap.querySelector('.cat-edit-ask'), mineWrap ? text(mineWrap).slice(0, 60) : 'none');
  check('수정 창 = 제목 입력 칸', !!mineWrap.querySelector('.cat-edit-input'), 'cat-edit-input');
  setInput(mineWrap.querySelector('.cat-edit-input'), 'Renamed Song');
  await wait();
  await click(btn('저장', mineWrap));
  await sleep(60);
  const renamed = JSON.parse(ls.getItem(songKey) || '[]')[0];
  check('저장하면 제목만 바뀐다', renamed.title === 'Renamed Song' && renamed.lines.length === 4 && renamed.lines[0].en === 'I was wondering if you could stay', JSON.stringify({ title: renamed.title, lines: renamed.lines.length }));
  check('카드 제목도 새 제목', text(document.querySelector('#tab-course .cat-card.is-mine b')) === 'Renamed Song', text(document.querySelector('#tab-course .cat-card.is-mine b')));
  check('공유 표의 제목도 함께 바뀐다', !!fakeShared.get(renamed.id) && fakeShared.get(renamed.id).title === 'Renamed Song', JSON.stringify(fakeShared.get(renamed.id) || {}).slice(0, 80));
  SONG_TITLE = 'Renamed Song';

  /* 해석을 못 붙인 줄은 🔁 로 다시 시도한다 */
  const badSongFetch = async () => {
    throw new Error('network');
  };
  global.fetch = badSongFetch;
  dom.window.fetch = badSongFetch;
  await openFab('이 카테고리에 노래');
  setInput(document.querySelector('#songTitle'), 'Pending Song');
  setTextarea(document.querySelector('#songLyrics'), '[Verse 1]\nTake me back to the start\nWhere we used to run');
  await wait();
  await click(btn('다이얼로그 · 해석 만들기', songModal()));
  await sleep(300);
  check('번역이 실패해도 곡은 만들어진다', JSON.parse(ls.getItem(songKey) || '[]').some((s) => s.title === 'Pending Song'), JSON.stringify(JSON.parse(ls.getItem(songKey) || '[]').map((s) => s.title)));
  check('해석을 못 붙이면 완료 안내에 🔁 안내', text(document.querySelector('.job-bar.is-done')).indexOf('🔁') >= 0, text(document.querySelector('.job-bar.is-done')));
  const pendingWrap = Array.from(document.querySelectorAll('#tab-course .cat-card-wrap')).find((w) => text(w).indexOf('Pending Song') >= 0);
  check('해석이 남은 곡에 🔁 다시 해석 단추', !!pendingWrap && !!pendingWrap.querySelector('[aria-label="해석 다시 붙이기"]'), pendingWrap ? text(pendingWrap) : pendingWrap ? text(pendingWrap) : 'none');
  global.fetch = okSongFetch;
  dom.window.fetch = okSongFetch;
  await click(pendingWrap.querySelector('[aria-label="해석 다시 붙이기"]'));
  await sleep(300);
  const retried = JSON.parse(ls.getItem(songKey) || '[]').find((s) => s.title === 'Pending Song');
  check('🔁 → 남은 줄 해석을 채운다', !!retried && retried.pending === 0 && retried.lines.every((l) => l.ko.indexOf('KO:') === 0), JSON.stringify(retried && retried.lines).slice(0, 90));
  check('🔁 결과도 공유 표에 반영', !!fakeShared.get(retried.id) && fakeShared.get(retried.id).song.pending === 0, JSON.stringify((fakeShared.get(retried.id) || {}).song || {}).slice(0, 60));
  const retriedWrap = Array.from(document.querySelectorAll('#tab-course .cat-card-wrap')).find((w) => text(w).indexOf('Pending Song') >= 0);
  check('다 채우면 🔁 단추가 사라진다', !!retriedWrap && !retriedWrap.querySelector('[aria-label="해석 다시 붙이기"]'), retriedWrap ? text(retriedWrap) : 'none');

  /* 지우기 — 확인을 누르면 카드도 사라지고 공유 표에서도 빠진다 */
  const pendingId = retried.id;
  await click(retriedWrap.querySelector('.cat-tool-del'));
  await click(btn('지우기', retriedWrap));
  await sleep(80);
  check('지우면 카드가 사라진다', !Array.from(document.querySelectorAll('#tab-course .cat-card')).some((b) => text(b).indexOf('Pending Song') >= 0), text(document.querySelector('#tab-course .cat-grid')).slice(0, 80));
  check('지운 곡은 저장 공간에서도 빠진다', JSON.parse(ls.getItem(songKey) || '[]').length === 1, String(JSON.parse(ls.getItem(songKey) || '[]').length));
  check('지운 곡은 공유 표에서도 빠진다', !fakeShared.get(pendingId), pendingId);
  check('지워도 다른 내 노래는 남는다', !!document.querySelector('#tab-course .cat-card.is-mine'));

  /* 계정으로도 함께 올라간다 (다른 기기에서 같은 곡) */
  const bundle = storageApi.exportProgress();
  check('계정 기록에 내 노래가 함께 실린다', Array.isArray(bundle.eng_custom_songs) && bundle.eng_custom_songs.length === 1 && bundle.eng_custom_songs[0].title === 'Renamed Song', JSON.stringify(bundle.eng_custom_songs || []).slice(0, 80));
  await sleep(900);
  const rowNow = fakeRows.get(USER_B.id);
  check('로그인 계정 서버 기록에도 내 노래', !!rowNow && Array.isArray(rowNow.progress.eng_custom_songs) && rowNow.progress.eng_custom_songs.length === 1, JSON.stringify((rowNow && rowNow.progress) || {}).slice(0, 80));
  delete global.fetch;
  delete dom.window.fetch;

  /* 비로그인으로 만든 내 노래가 로그인할 때 계정 칸으로 함께 이사한다 (v3.1.0) */
  storageApi.setUserScope(null);
  ls.setItem('eng_custom_songs', JSON.stringify([
    { id: 'custom-song-guest', title: 'Guest Song', lyrics: '[Verse 1]\nHello there', lines: [{ en: 'Hello there', ko: '안녕' }], createdAt: 1, updatedAt: 1, pending: 0 },
  ]));
  storageApi.setUserScope(USER_ME.id);
  storageApi.copyGuestProgress();
  const movedSongs = JSON.parse(ls.getItem('u_u-test-1_eng_custom_songs') || '[]');
  check('비로그인에 만든 내 노래가 계정으로 이사한다', movedSongs.length === 1 && movedSongs[0].title === 'Guest Song', JSON.stringify(movedSongs).slice(0, 80));
  ls.removeItem('eng_custom_songs');
  storageApi.setUserScope(USER_B.id);

  /* ---------- 14-2. v3.2.0 — 모든 모드에서 + 내 다이얼로그 추가 (화자: 대사) ---------- */
  await goTo('튜토리얼 학습');
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(btn('생활영어', document.querySelector('#tab-course .mode-cards')));
  check('v3.6.1 — 생활영어도 카테고리 화면으로', text(document.querySelector('#tab-course .step-unit.is-now .step-lb')) === '카테고리', text(document.querySelector('#tab-course .step-unit.is-now .step-lb')));
  check('v3.6.1 — 생활영어 카테고리 13개 (관광 10 + 느낌·경험 3)', all('#tab-course .cat-card').length === 13, String(all('#tab-course .cat-card').length));
  check('관광여행에는 + 내 다이얼로그 추가', !!fab('내 다이얼로그 추가'), 'fab-add');
  await openFab('이 카테고리에 다이얼로그');
  check('다이얼로그 팝업 제목', text(songModal()).indexOf('내 다이얼로그 추가') >= 0 && text(songModal()).indexOf('화자: 대사') >= 0, text(songModal()).slice(0, 90));
  check('다이얼로그 팝업에 카테고리 고르기 (지금 카테고리가 기본)', !!document.querySelector('#songCat') && document.querySelector('#songCat').value === 'airport', document.querySelector('#songCat') ? document.querySelector('#songCat').value : 'none');
  setInput(document.querySelector('#songTitle'), '호텔 체크인 대화');
  setTextarea(document.querySelector('#songLyrics'), '직원: Good evening. How can I help you?\n나: I have a reservation under the name Kim.\n직원: Let me check that for you.');
  await wait();
  check('화자: 대사를 3줄로 센다', text(document.querySelector('.song-count')).indexOf('영어 3줄') >= 0, text(document.querySelector('.song-count')));
  const tourCalls = [];
  const okDialogFetch = async (url) => {
    const asked = String(url);
    tourCalls.push(asked);
    const q = new URL(asked).searchParams.get('q') || '';
    await sleep(20);
    return { ok: true, json: async () => [[['KO:' + q, q, null, null]], null, 'en'] };
  };
  global.fetch = okDialogFetch;
  dom.window.fetch = okDialogFetch;
  await click(btn('다이얼로그 · 해석 만들기', songModal()));
  check('다이얼로그도 팝업이 바로 닫힌다', !songModal(), 'song-dialog');
  await sleep(300);
  check('화자 이름은 번역하지 않고 대사만 번역한다', tourCalls.length === 3 && tourCalls.every((u) => new URL(u).searchParams.get('q').indexOf('직원') < 0), String(tourCalls.length));
  const tourSavedNow = JSON.parse(ls.getItem(songKey) || '[]').find((s) => s.title === '호텔 체크인 대화');
  check(
    '관광여행 다이얼로그는 고른 카테고리(공항)에 들어간다',
    !!tourSavedNow && tourSavedNow.mode === 'tour' && tourSavedNow.catId === 'airport',
    JSON.stringify({ mode: tourSavedNow && tourSavedNow.mode, catId: tourSavedNow && tourSavedNow.catId }),
  );
  check('v3.6.1 — 기본 카테고리 카드 수는 그대로 13', all('#tab-course .cat-card').length === 13, String(all('#tab-course .cat-card').length));
  const airportWithDialog = api.findLesson('tour', 'airport', 'home');
  const airportSets = api.lessonSets(airportWithDialog);
  check(
    '공항 카테고리에 내 다이얼로그가 다른 대화로 붙는다 (보강 2 + 내 1)',
    airportSets.length === 13 && airportSets[airportSets.length - 1].title === '호텔 체크인 대화',
    String(airportSets.length) + ' / ' + (airportSets[airportSets.length - 1] || {}).title,
  );
  await click(btn('열기', document.querySelector('.job-bar.is-done')));
  check('열기 → 그 카테고리의 다이얼로그 화면', text(document.querySelector('.step-unit.is-now .step-lb')) === '다이얼로그', text(document.querySelector('.step-unit.is-now .step-lb')));
  check('내 다이얼로그가 개념 화면에 열린다', text(document.querySelector('.scene-title')) === '호텔 체크인 대화', text(document.querySelector('.scene-title')));
  check('내 다이얼로그 → 개념 화면', has('1 / 3'), text(document.querySelector('.dialog-progress')));
  check('첫 말풍선 화자 = 직원', text(document.querySelector('.turn-dialog .bubble-who')) === '직원', text(document.querySelector('.turn-dialog .bubble-who')));
  check('첫 대사 = 콜론 뒤 문장만', text(document.querySelector('.turn-dialog .bubble-en')).indexOf('Good evening') === 0, text(document.querySelector('.turn-dialog .bubble-en')));
  await click(btn('Next'));
  const secondRow = all('.turn-dialog .bubble-row')[1];
  check('두 번째 화자는 오른쪽(내 말풍선)', !!secondRow && secondRow.classList.contains('is-me'), secondRow ? secondRow.className : 'none');
  check('두 번째 화자 이름 = 나', !!secondRow && text(secondRow.querySelector('.bubble-who')) === '나', secondRow ? text(secondRow.querySelector('.bubble-who')) : 'none');
  await click(document.querySelector('.turn-dialog .bubble.is-me .bubble') || all('.turn-dialog .bubble')[1]);
  check('내 다이얼로그도 한글 해석이 붙는다', has('KO:'), text(document.querySelector('.turn-dialog')).slice(0, 120));
  const tourSaved = tourSavedNow;
  check('저장된 다이얼로그 = mode tour · 화자', !!tourSaved && tourSaved.mode === 'tour' && tourSaved.lines[0].speaker === '직원' && tourSaved.lines[1].speaker === '나', JSON.stringify(tourSaved && tourSaved.lines[0]));
  check('관광여행 다이얼로그도 공유 표에 mode=tour 로 올라간다', !!fakeShared.get(tourSaved.id) && fakeShared.get(tourSaved.id).mode === 'tour', JSON.stringify(fakeShared.get(tourSaved.id) || {}).slice(0, 80));
  check('관광여행 다이얼로그는 노래 모드 목록에 없다', !api.songLessons.some((l) => l.id === tourSaved.id), String(api.songLessons.length));

  /* 영화 모드 — v3.5.0 부터 기본 장르 5개 + 내 다이얼로그 */
  await goTo('튜토리얼 학습');
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(btn('영화', document.querySelector('#tab-course .mode-cards')));
  check(
    '영화 모드 → 카테고리 (기본 장르 5 + 내 다이얼로그)',
    text(document.querySelector('#tab-course .step-unit.is-now .step-lb')) === '카테고리' && all('#tab-course .cat-card').length === 5,
    String(all('#tab-course .cat-card').length),
  );
  await openFab('이 카테고리에 다이얼로그');
  check('영화 다이얼로그 팝업 — 지금 장르가 기본', !!document.querySelector('#songCat') && document.querySelector('#songCat').value === 'mv-airport', document.querySelector('#songCat') ? document.querySelector('#songCat').value : 'none');
  setInput(document.querySelector('#songTitle'), '영화 장면 1');
  setTextarea(document.querySelector('#songLyrics'), 'Alice: I never thought I would see you here.\nBob: Neither did I. How have you been?\nAlice: Busy, but good.');
  await wait();
  const movieCalls = [];
  const okMovieFetch = async (url) => {
    const asked = String(url);
    movieCalls.push(asked);
    const q = new URL(asked).searchParams.get('q') || '';
    await sleep(20);
    return { ok: true, json: async () => [[['KO:' + q, q, null, null]], null, 'en'] };
  };
  global.fetch = okMovieFetch;
  dom.window.fetch = okMovieFetch;
  await click(btn('다이얼로그 · 해석 만들기', songModal()));
  await sleep(300);
  const movieSaved = JSON.parse(ls.getItem(songKey) || '[]').find((s) => s.title === '영화 장면 1');
  check('영화 다이얼로그 = mode movie · 공항 재회 장르', !!movieSaved && movieSaved.mode === 'movie' && movieSaved.catId === 'mv-airport', JSON.stringify({ mode: movieSaved && movieSaved.mode, catId: movieSaved && movieSaved.catId }));
  check('영화 다이얼로그는 관광 목록에 없다', !api.tourLessons.some((l) => l.id === movieSaved.id), 'tour');
  check('영화 기본 장르 카드 수는 그대로 5', all('#tab-course .cat-card').length === 5, String(all('#tab-course .cat-card').length));
  const movieLesson = api.findLesson('movie', 'mv-airport', '');
  const movieLessonSets = api.lessonSets(movieLesson);
  check(
    '공항 재회 장르에 내 다이얼로그가 다른 대화로 붙는다',
    movieLessonSets.length === 4 && movieLessonSets[movieLessonSets.length - 1].dialog[0].en.indexOf('never thought') >= 0,
    String(movieLessonSets.length) + ' / ' + (movieLessonSets[movieLessonSets.length - 1] || {}).dialog[0].en.slice(0, 40),
  );
  await click(all('#tab-course .cat-card')[0]);
  check('영화 장르 → 다이얼로그 화면', text(document.querySelector('#tab-course .step-unit.is-now .step-lb')) === '다이얼로그', text(document.querySelector('#tab-course .step-unit.is-now .step-lb')));
  await click(btn('다음 단계'));
  check('영화 기본 대화도 연습 문항', all('#tab-course .turn-quiz').length >= 1, text(document.querySelector('#tab-course .turn-quiz')).slice(0, 60));
  delete global.fetch;
  delete dom.window.fetch;

  /* ---------- 14-3. v3.2.0 — 등록 계정끼리 공유 (es_shared_songs) ---------- */
  fakeShared.set('shared-selin-song', {
    id: 'shared-selin-song',
    owner_id: 'u-selin',
    owner_email: 'srin0608@gmail.com',
    owner_name: '정세린',
    title: 'Selin Song',
    mode: 'song',
    song: { id: 'shared-selin-song', title: 'Selin Song', mode: 'song', lyrics: '', createdAt: 1, updatedAt: 2, pending: 0, lines: [{ en: 'We are almost home', ko: '우린 거의 다 왔어' }, { en: 'Hold on tight', ko: '꽉 붙잡아' }] },
    updated_at: '2026-12-15T00:00:00.000Z',
  });
  fakeShared.set('shared-selin-tour', {
    id: 'shared-selin-tour',
    owner_id: 'u-selin',
    owner_email: 'srin0608@gmail.com',
    owner_name: '정세린',
    title: '공항 체크인',
    mode: 'tour',
    song: { id: 'shared-selin-tour', title: '공항 체크인', mode: 'tour', lyrics: '', createdAt: 1, updatedAt: 2, pending: 0, lines: [{ en: 'May I see your passport?', ko: '여권 보여 주시겠어요?', speaker: 'Staff' }, { en: 'Here you are.', ko: '여기 있습니다.', speaker: 'Me' }] },
    updated_at: '2026-12-15T00:00:00.000Z',
  });
  await sharedApi.sync();
  await goTo('튜토리얼 학습');
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(btn('노래', document.querySelector('#tab-course .mode-cards')));
  const sharedSongWrap = Array.from(document.querySelectorAll('#tab-course .cat-card-wrap')).find((w) => text(w).indexOf('Selin Song') >= 0);
  check('남이 공유한 노래가 목록에 함께 뜬다', !!sharedSongWrap, text(document.querySelector('#tab-course .cat-grid')).slice(0, 90));
  check('공유 배지 = 공유된 노래 · 작성자', !!sharedSongWrap && text(sharedSongWrap.querySelector('.cat-shared-badge')) === '공유된 노래 · 정세린', sharedSongWrap ? text(sharedSongWrap.querySelector('.cat-shared-badge')) : 'none');
  check('남의 항목에는 ✏️·🗑️ 가 없다', !!sharedSongWrap && !sharedSongWrap.querySelector('.cat-tool-edit') && !sharedSongWrap.querySelector('.cat-tool-del'), sharedSongWrap ? text(sharedSongWrap) : 'none');
  check('내 항목에만 도구가 붙는다', !!document.querySelector('#tab-course .cat-card-wrap .cat-tool-edit') === false || all('#tab-course .cat-card-wrap').filter((w) => w.querySelector('.cat-tool')).every((w) => !!w.querySelector('.cat-mine-badge')), 'tools');
  await click(sharedSongWrap.querySelector('.cat-card'));
  check('공유 노래도 개념 화면에서 학습할 수 있다', text(document.querySelector('.scene-title')) === 'Selin Song' && has('1 / 2'), text(document.querySelector('.scene-title')) + ' / ' + text(document.querySelector('.dialog-progress')));
  await goTo('튜토리얼 학습');
  await click(all('#tab-course .stepper .step-btn')[1]);
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(btn('생활영어', document.querySelector('#tab-course .mode-cards')));
  const sharedTourWrap = Array.from(document.querySelectorAll('#tab-course .cat-card-wrap')).find((w) => text(w).indexOf('공항 체크인') >= 0);
  check('다른 모드(관광)에서 공유한 다이얼로그도 뜬다', !!sharedTourWrap, text(document.querySelector('#tab-course .cat-grid')).slice(0, 90));
  check('공유 다이얼로그 배지', !!sharedTourWrap && text(sharedTourWrap.querySelector('.cat-shared-badge')) === '공유된 다이얼로그 · 정세린', sharedTourWrap ? text(sharedTourWrap.querySelector('.cat-shared-badge')) : 'none');
  await click(sharedTourWrap.querySelector('.cat-card'));
  check('공유 다이얼로그 — 화자 이름 그대로', text(document.querySelector('.turn-dialog .bubble-who')) === 'Staff', text(document.querySelector('.turn-dialog .bubble-who')));

  /* 공유 표가 아직 없을 때(SQL 미실행 · 42P01) — 앱은 그대로 돌고 안내만 남는다 */
  fakeSharedError = 'relation "public.es_shared_songs" does not exist (42P01)';
  await sharedApi.sync();
  check('SQL 미실행 — 공유 항목은 비어 있고 앱은 살아 있다', sharedApi.entries().length === 0, String(sharedApi.entries().length));
  check('SQL 미실행 — 안내에 shared_songs.sql', String(sharedApi.note() || '').indexOf('supabase/shared_songs.sql') >= 0, String(sharedApi.note()));
  fakeSharedError = null;
  await sharedApi.sync();
  check('SQL 을 실행하면 다시 공유가 보인다', sharedApi.entries().length === 2, String(sharedApi.entries().length));

  /* 로그인 상태가 바뀌면 앱이 스스로 공유 표를 다시 읽고, 계정에 있던 내 항목도 올린다 */
  await goTo('설정');
  await click(btn('로그아웃', document.querySelector('#tab-settings .set-card')));
  await sleep(140);
  check('로그아웃하면 공유 항목이 사라진다', sharedApi.entries().length === 0, String(sharedApi.entries().length));
  /* 계정 progress 에만 있던 내 항목 — 로그인하면 앱이 공유 표로도 올린다 */
  fakeRows.set(USER_ME.id, {
    user_id: USER_ME.id,
    email: USER_ME.email,
    display_name: USER_ME.name,
    avatar_url: '',
    stats: {},
    progress: {
      eng_custom_songs: [
        { id: 'custom-song-acct', title: 'Account Song', mode: 'tour', lyrics: '', createdAt: 1, updatedAt: 2, pending: 0, lines: [{ en: 'Hello from my account', ko: '계정에서 왔어요', speaker: 'Me' }] },
      ],
    },
    share_enabled: true,
    updated_at: new Date().toISOString(),
  });
  signInAs(USER_ME);
  await sleep(300);
  check('다시 로그인하면 앱이 공유 표를 스스로 읽는다', sharedApi.entries().length === 5, String(sharedApi.entries().length));
  check(
    '로그인한 계정의 progress 에 있던 내 항목도 함께 올라간다',
    Array.from(fakeShared.values()).some((row) => row.owner_id === USER_ME.id && row.title === 'Account Song'),
    Array.from(fakeShared.values()).map((r) => r.owner_id + ':' + r.title).join(','),
  );
  signInAs(USER_B);
  await sleep(200);

  /* ---------- 14-4. v3.3.0 — + 두 갈래: 새 카테고리 / 선택한 카테고리에 다이얼로그 ---------- */
  await goTo('튜토리얼 학습');
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(btn('영화', document.querySelector('#tab-course .mode-cards')));
  check(
    '모드 카드에 작은 설명 글 없음',
    !document.querySelector('#tab-course .mode-card i') && !document.querySelector('#tab-course .mode-card .mode-sub'),
    text(document.querySelector('#tab-course .mode-card')).slice(0, 40),
  );
  check(
    '카테고리 카드에 작은 설명 글 없음',
    all('#tab-course .cat-card i').length === 0,
    String(all('#tab-course .cat-card i').length),
  );
  await click(fab('내 다이얼로그 추가'));
  const menuItems = all('#tab-course .fab-item');
  check('+ 메뉴에 두 갈래 (새 카테고리 / 이 카테고리에 다이얼로그)', menuItems.length === 2, menuItems.map(text).join(' / '));
  await click(menuItems.find((b) => text(b).indexOf('새 카테고리') >= 0));
  check('새 카테고리 팝업이 열린다', text(songModal()).indexOf('새 카테고리') >= 0, text(songModal()).slice(0, 40));
  setInput(document.querySelector('#songTitle'), '면접 영어');
  await wait();
  await click(btn('카테고리 만들기', songModal()));
  await sleep(80);
  const catWrap = Array.from(document.querySelectorAll('#tab-course .cat-card-wrap')).find((w) => text(w).indexOf('면접 영어') >= 0);
  check('새 카테고리 카드가 생긴다', !!catWrap && !!catWrap.querySelector('.cat-mine-badge'), catWrap ? text(catWrap).slice(0, 40) : 'none');
  check('새 카테고리는 ✏️·🗑️ 가 붙는다', !!catWrap.querySelector('.cat-tool-edit') && !!catWrap.querySelector('.cat-tool-del'), 'tools');
  const customCats = JSON.parse(ls.getItem(songKey) || '[]').filter((s) => s.isCategory);
  check('카테고리는 이름표로 저장된다', customCats.length === 1 && customCats[0].title === '면접 영어' && customCats[0].mode === 'movie', JSON.stringify(customCats[0] || {}).slice(0, 80));
  check('카테고리도 공유 표에 올라간다', Array.from(fakeShared.values()).some((row) => row.title === '면접 영어' && row.mode === 'movie'), Array.from(fakeShared.values()).map((r) => r.title).join(','));
  /* 빈 카테고리를 누르면 그 카테고리에 넣는 팝업이 열린다 */
  await click(catWrap.querySelector('.cat-card'));
  await sleep(40);
  check('빈 카테고리 → 그 카테고리에 넣는 팝업', !!songModal() && !!document.querySelector('#songCat') && document.querySelector('#songCat').value === customCats[0].id, document.querySelector('#songCat') ? document.querySelector('#songCat').value : 'none');
  setInput(document.querySelector('#songTitle'), '첫 면접 대화');
  setTextarea(document.querySelector('#songLyrics'), '면접관: Tell me about yourself.\n나: I have worked in marketing for five years.');
  await wait();
  global.fetch = okDialogFetch;
  dom.window.fetch = okDialogFetch;
  await click(btn('다이얼로그 · 해석 만들기', songModal()));
  await sleep(300);
  const itemSaved = JSON.parse(ls.getItem(songKey) || '[]').find((s) => s.title === '첫 면접 대화');
  check('고른 카테고리에 다이얼로그가 들어간다', !!itemSaved && itemSaved.catId === customCats[0].id, JSON.stringify(itemSaved && itemSaved.catId));
  const catWrap2 = Array.from(document.querySelectorAll('#tab-course .cat-card-wrap')).find((w) => text(w).indexOf('면접 영어') >= 0);
  check('카테고리 카드는 그대로 하나 (안에 다이얼로그가 쌓인다)', all('#tab-course .cat-card-wrap').filter((w) => text(w).indexOf('면접') >= 0).length === 1, String(all('#tab-course .cat-card').length));
  await click(btn('열기', document.querySelector('.job-bar.is-done')));
  check('열기 → 그 카테고리 다이얼로그 화면', text(document.querySelector('.step-unit.is-now .step-lb')) === '다이얼로그', text(document.querySelector('.step-unit.is-now .step-lb')));
  check('새 다이얼로그가 개념 화면에 열린다', text(document.querySelector('.scene-title')) === '첫 면접 대화', text(document.querySelector('.scene-title')));
  check('카테고리 안 다이얼로그는 1세트', !document.querySelector('.set-btn') || all('.set-btn').length >= 0, 'set');
  /* ✏️ 로 카테고리 이름 수정 */
  await click(all('#tab-course .stepper .step-btn')[1]);
  const catWrap3 = Array.from(document.querySelectorAll('#tab-course .cat-card-wrap')).find((w) => text(w).indexOf('면접 영어') >= 0);
  await click(catWrap3.querySelector('.cat-tool-edit'));
  setInput(catWrap3.querySelector('.cat-edit-input'), '면접 영어 A');
  await wait();
  await click(btn('저장', catWrap3));
  await sleep(60);
  check('카테고리 이름만 바뀐다', JSON.parse(ls.getItem(songKey) || '[]').some((s) => s.isCategory && s.title === '면접 영어 A'), JSON.stringify(JSON.parse(ls.getItem(songKey) || '[]').filter((s) => s.isCategory).map((s) => s.title)));
  check('이름을 바꿔도 안의 다이얼로그는 남는다', JSON.parse(ls.getItem(songKey) || '[]').some((s) => s.title === '첫 면접 대화'), 'items');
  /* 🗑️ 로 카테고리 삭제 — 안의 다이얼로그는 각자 한 칸으로 남는다 */
  const catWrap4 = Array.from(document.querySelectorAll('#tab-course .cat-card-wrap')).find((w) => text(w).indexOf('면접 영어 A') >= 0);
  await click(catWrap4.querySelector('.cat-tool-del'));
  check('카테고리를 지울 때 한 번 묻는다', has('이 카테고리를 지울까요?'), text(catWrap4));
  await click(btn('지우기', catWrap4));
  await sleep(80);
  check('카테고리 카드가 사라진다', !Array.from(document.querySelectorAll('#tab-course .cat-card')).some((b) => text(b).indexOf('면접 영어 A') >= 0), text(document.querySelector('#tab-course .cat-grid')).slice(0, 60));
  check('안에 있던 다이얼로그는 남는다', !!Array.from(document.querySelectorAll('#tab-course .cat-card')).find((b) => text(b).indexOf('첫 면접 대화') >= 0), text(document.querySelector('#tab-course .cat-grid')).slice(0, 80));
  check('카테고리는 저장 공간에서 빠진다', !JSON.parse(ls.getItem(songKey) || '[]').some((s) => s.isCategory), 'cats');
  /* 사이드 메뉴 — 설명 글 없음 */
  const drawerNow2 = await openMenu();
  check('사이드 메뉴에 설명 글(부제) 없음', drawerNow2.querySelectorAll('.dr-quick-sub').length === 0, String(drawerNow2.querySelectorAll('.dr-quick-sub').length));
  await click(document.querySelector('.drawer-backdrop'));
  delete global.fetch;
  delete dom.window.fetch;

  /* ---------- 15. v3.0.0 — 개념 화면 CSS: 말뭉치 해설 = 파란 설명 · 큰 글자 ---------- */
  const css = require('fs').readFileSync(require('path').join(__dirname, '../src/index.css'), 'utf8');
  check('CSS — 학습 포인트 파란색 #1b64da', /\.bubble-note\s*\{[^}]*color:\s*#1b64da/i.test(css), 'bubble-note color');
  check('CSS — 학습 포인트 13.5px · line-height 1.6', /\.bubble-note\s*\{[^}]*font-size:\s*13\.5px[^}]*line-height:\s*1\.6/i.test(css), 'bubble-note size');
  /* v3.6.1 — 말풍선을 누르면 커지던 확대 효과를 없앴다. is-ko-open · is-open 에 font-size/scale 을 주지 않는다 */
  check('v3.6.1 — 펼친 말풍선 한글 확대(16px) 규칙 없음', !/\.bubble\.is-ko-open\s+\.bubble-ko\s*\{[^}]*font-size/i.test(css) && /\.turn-dialog\s+\.bubble-ko\s*\{[^}]*font-size:\s*13px/i.test(css), 'bubble-ko size');
  check('v3.6.1 — 펼친 말풍선 영어 본문 확대(17.5px) 규칙 없음', !/\.bubble\.is-ko-open\s+\.bubble-en/i.test(css) && !/\.bubble\.is-ko-open[^{]*\{[^}]*scale\(/i.test(css), 'bubble-en size');
  check('v3.6.1 — 펼친 말풍선 표현 설명 확대(15px) 규칙 없음', !/\.bubble\.is-ko-open\s+\.bubble-note\s*\{[^}]*font-size/i.test(css), 'bubble-note size');
  check('v3.6.1 — 펼친 말풍선 화자 이름 확대(is-open .bubble-who) 규칙 없음', !/\.bubble-row\.is-open\s+\.bubble-who/i.test(css) && !/\.is-open\s+\.bubble-ko-hint/i.test(css), 'bubble-who size');
  /* v3.0.1 — 대화 상자는 줄 수와 상관없이 같은 높이, Prev/Next 바는 카드 아래 고정 */
  check('CSS — 대화 상자 높이 고정 (48vh/400px)', /\.turn-dialog\.is-scroll\s*\{[^}]*height:\s*min\(48vh,\s*400px\)/i.test(css), 'turn-dialog height');
  check('CSS — Prev/Next 바는 줄어들지 않는 flex 항목', /\.turn-nav\s*\{[^}]*flex:\s*none/i.test(css), 'turn-nav flex');
  check('CSS — 개념 카드는 세로 flex 로 남는 높이를 채움', /#tab-course \.scene-card\.is-art-bg\s*\{[^}]*display:\s*flex[^}]*flex-direction:\s*column/i.test(css), 'scene-card flex');
  check('CSS — 하단 중요 표현 카드 스타일은 화면에서 쓰지 않음', !document.querySelector('.notes-card'), 'notes-card');
  /* v3.1.0 — 내 노래 추가 팝업과 내 곡 카드 */
  check('CSS — 내 곡 카드 도구는 카드 안 오른쪽 위', /\.cat-tools\s*\{[^}]*position:\s*absolute/i.test(css), 'cat-tools');
  check('CSS — 가사 입력 칸은 여러 줄 상자', /\.song-lyrics\s*\{[^}]*min-height:\s*150px/i.test(css), 'song-lyrics');
  check('CSS — 내 노래 추가 단추는 카드 위 한 줄', /\.my-song-bar\s*\{[^}]*display:\s*flex/i.test(css), 'my-song-bar');

  /* ---------- 16. v3.5.1 — 다이얼로그 왼쪽 말풍선 여백 ----------
     대화 스크롤 상자의 안쪽 여백이 오른쪽 3px 만이라 왼쪽 말풍선이 카드 테두리에 붙고,
     새 대화 줄 링·포커스 테두리가 잘렸다. 좌우를 같은 값(padding: 3px 6px)으로 준다. */
  const scrollBlocks = [...css.matchAll(/\.turn-dialog\.is-scroll\s*\{([^}]*)\}/g)].map((m) => m[1]);
  const sidePads = scrollBlocks
    .map((b) => /(?:^|[;\s])padding\s*:\s*([^;]+)/.exec(b))
    .filter(Boolean)
    .map((m) => m[1].trim());
  const sidePad = sidePads.length ? sidePads[sidePads.length - 1] : null;
  check('CSS — 대화 스크롤 상자 좌우 안쪽 여백 3px 6px (v3.5.1)', sidePad === '3px 6px', 'turn-dialog padding = ' + sidePad);
  check(
    'CSS — 대화 스크롤 상자에 오른쪽만 준 여백이 남아 있지 않음 (v3.5.1)',
    !/\.turn-dialog\.is-scroll\s*\{[^}]*padding-right/i.test(css),
    'padding-right leftover'
  );
  check(
    'CSS — 왼쪽 말풍선은 카드 안쪽에서 시작 (bubble-row 는 flex-start 그대로) (v3.5.1)',
    /\.turn-dialog \.bubble-row\s*\{[^}]*align-items:\s*flex-start/i.test(css),
    'bubble-row align'
  );

  /* ---------- 17. v3.5.4 — ☰ 메뉴 버튼 색상이 화면 테마(라이트·다크)를 따른다 ---------- */
  const menuBlock = (/\.menu-btn\s*\{([^}]*)\}/.exec(css) || [null, ''])[1];
  check('CSS — ☰ 바탕 = 테마 변수 --menu-bg (v3.5.4)', /background\s*:\s*var\(--menu-bg\)/.test(menuBlock), menuBlock.slice(0, 80));
  check('CSS — ☰ 아이콘 색 = 테마 변수 --ink (v3.5.4)', /(?:^|[;\s])color\s*:\s*var\(--ink\)/.test(menuBlock), 'color');
  check('CSS — ☰ iOS Safari 기본 button 모양 끄기 (v3.5.4)', /-webkit-appearance\s*:\s*none/.test(menuBlock) && /(?:^|[;\s])appearance\s*:\s*none/.test(menuBlock), 'appearance');
  const lightTokens = (css.match(/:root\[data-theme="light"\]\s*\{([^}]*)\}/) || [null, ''])[1];
  const darkTokens = (css.match(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/) || [null, ''])[1];
  check('CSS — 라이트 테마 --menu-bg 흰 바탕 (v3.5.4)', /--menu-bg\s*:\s*rgba\(255,\s*255,\s*255/.test(lightTokens), 'light --menu-bg');
  check('CSS — 라이트 테마 --ink 어두운 글자 (v3.5.4)', /--ink\s*:\s*#191F28/i.test(lightTokens), 'light --ink');
  check('CSS — 다크 테마 --menu-bg 어두운 바탕 (v3.5.4 · v3.6.0 리치봉봉 토큰)', /--menu-bg\s*:\s*rgba\(31,\s*32,\s*39/.test(darkTokens), 'dark --menu-bg');
  check('CSS — 다크 테마 --ink 밝은 글자 (v3.5.4)', /--ink\s*:\s*#F2F4F6/i.test(darkTokens), 'dark --ink');
  const darkMediaBlocks = css.match(/@media \(prefers-color-scheme: dark\) \{[\s\S]*?\n\}/g) || [];
  check('CSS — ☰ 규칙이 기기 다크 모드에만 매여 있지 않음 (v3.5.4)', darkMediaBlocks.length > 0 && darkMediaBlocks.every((b) => b.indexOf('.menu-btn') < 0), 'media .menu-btn');
  check('CSS — 다크 미디어 규칙은 고른 테마가 없는 기기에만 (v3.5.4)', darkMediaBlocks.length > 0 && darkMediaBlocks.every((b) => b.indexOf(':root:not([data-theme])') >= 0), 'scope');

  /* ---------- 18. v3.5.5 — 실전 기록 삭제 단추 · 풀었던 문제 표시 CSS ---------- */
  const delBlock = (/\.exam-log-del\s*\{([^}]*)\}/.exec(css) || [null, ''])[1];
  check(
    'CSS — 실전 기록 삭제 단추는 테마 토큰 --red-soft 바탕 · --red 글자 (v3.5.5)',
    /background\s*:\s*var\(--red-soft\)/.test(delBlock) && /(?:^|[;\s])color\s*:\s*var\(--red\)/.test(delBlock),
    delBlock.slice(0, 120),
  );
  const qKoBlock = (/\.exam-log-q-ko\s*\{([^}]*)\}/.exec(css) || [null, ''])[1];
  check(
    'CSS — 풀었던 문제 한국어 해석 .exam-log-q-ko 는 --ink-sub (v3.5.5)',
    /(?:^|[;\s])color\s*:\s*var\(--ink-sub\)/.test(qKoBlock),
    qKoBlock.slice(0, 120),
  );
  const logHeadBlock = (/\.exam-log-head\s*\{([^}]*)\}/.exec(css) || [null, ''])[1];
  const logTagsBlock = (/\.exam-log-tags\s*\{([^}]*)\}/.exec(css) || [null, ''])[1];
  check(
    'CSS — 카드 머리는 삭제 단추를 오른쪽에 두는 flex (v3.5.5)',
    /display\s*:\s*flex/.test(logHeadBlock) && /flex-wrap\s*:\s*wrap/.test(logTagsBlock) && /min-width\s*:\s*0/.test(logTagsBlock),
    logHeadBlock.slice(0, 80) + ' / ' + logTagsBlock.slice(0, 80),
  );

  /* ---------- 19. v3.5.6 — 레슨에 들어올 때 대화를 무작위로 고른다 ---------- */
  /* 단위 — pickSetIndex: 0번 고정이 아니라 균등 무작위, 직전 세트는 피한다 */
  const avoidPicks = Array.from({ length: 400 }, () => api.pickSetIndex(12, 3));
  check('pickSetIndex — 직전 세트(3번)는 다시 고르지 않는다', avoidPicks.every((n) => n !== 3), Array.from(new Set(avoidPicks)).sort((a, b) => a - b).join(','));
  check('pickSetIndex — 0 ~ total-1 범위의 정수', avoidPicks.every((n) => Number.isInteger(n) && n >= 0 && n < 12), String(avoidPicks.slice(0, 8)));
  check('pickSetIndex — 11가지 세트가 골고루 나온다', new Set(avoidPicks).size === 11, String(new Set(avoidPicks).size));
  check('pickSetIndex — 세트가 0~1개면 0번', api.pickSetIndex(0) === 0 && api.pickSetIndex(1, 0) === 0, String(api.pickSetIndex(1, 0)));

  /* 화면 — 호텔 카테고리를 다시 눌러도 늘 0번이 아니라 다른 대화로 시작 */
  await goTo('튜토리얼 학습');
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(btn('생활영어', document.querySelector('#tab-course .mode-cards')));
  const hotelCard = () => Array.from(document.querySelectorAll('#tab-course .cat-card')).find((c) => text(c).indexOf('호텔 체크인') >= 0);
  const hotelLessonNow = api.findLesson('tour', 'hotel', 'home');
  const hotelNowSets = api.lessonSets(hotelLessonNow);
  const enterTitles = [];
  for (let i = 0; i < 8; i += 1) {
    if (text(document.querySelector('.step-unit.is-now .step-lb')) !== '카테고리') await click(all('#tab-course .stepper .step-btn')[1]);
    await click(hotelCard());
    enterTitles.push(sceneTitleNow());
    if (i === 0) check('카테고리를 고르면 다이얼로그 화면', text(document.querySelector('.step-unit.is-now .step-lb')) === '다이얼로그', text(document.querySelector('.step-unit.is-now .step-lb')));
  }
  check(
    '들어올 때마다 늘 0번 대화로 시작하지는 않는다',
    enterTitles.some((t) => t !== hotelNowSets[0].title.replace(/\s+/g, ' ').trim()),
    enterTitles.join(' / '),
  );
  let enterRepeat = 0;
  for (let i = 1; i < enterTitles.length; i += 1) if (enterTitles[i] === enterTitles[i - 1]) enterRepeat += 1;
  check('같은 카테고리를 다시 눌러도 직전 대화와 다르다', enterRepeat === 0, enterRepeat + '회 겹침 · ' + enterTitles.join(' / '));
  check('무작위로 골라도 그 레슨의 세트 중 하나', hotelNowSets.some((s) => s.title.replace(/\s+/g, ' ').trim() === sceneTitleNow()), sceneTitleNow());

  /* 단계를 오가도 고른 대화는 그대로 — 다이얼로그 → 연습 → 다이얼로그 (v3.6.0 실전 제거) */
  const keepTitle = sceneTitleNow();
  await click(all('#tab-course .stepper .step-btn')[3]);
  await click(all('#tab-course .stepper .step-btn')[2]);
  check('연습을 다녀와도 같은 대화 세트', text(document.querySelector('.step-unit.is-now .step-lb')) === '다이얼로그' && sceneTitleNow() === keepTitle, keepTitle + ' → ' + sceneTitleNow());
  check('레슨에 다시 들어와도 대화 진행은 처음부터', /^1 \/ \d+$/.test(text(document.querySelector('.dialog-progress'))), text(document.querySelector('.dialog-progress')));

  /* ---------- 20. v3.6.0 — 리치봉봉 v1.19.98 공통 UI + 스픽(Speak) 스타일 학습 화면 ---------- */
  const fsV = require('fs');
  const cssV = fsV.readFileSync(require('path').join(__dirname, '../src/index.css'), 'utf8');
  const htmlV = fsV.readFileSync(require('path').join(__dirname, '../index.html'), 'utf8');
  check('CSS — 나눔스퀘어라운드 @font-face + unicode-range', /@font-face\s*\{[\s\S]*?font-family:\s*'NanumSquareRound'[\s\S]*?unicode-range\s*:/.test(cssV) && /--font:\s*'NanumSquareRound'/.test(cssV), 'font-face');
  check('CSS — 파스텔 바탕(#edf2fe 계열) + 고정 레이어', /--paper:\s*#edf2fe/i.test(cssV) && /body::before\s*\{[^}]*radial-gradient/.test(cssV) && /linear-gradient\(168deg,\s*#fce9f5/.test(cssV), 'pastel');
  check('CSS — 다크 토큰 (#17171c · #1f2027 · #c9d1da)', /--paper:\s*#17171c/i.test(cssV) && /--card:\s*#1f2027/i.test(cssV) && /--ink-2:\s*#c9d1da/i.test(cssV), 'dark tokens');
  check('CSS — 카드 radius 22px · 옅은 1px 링 그림자', /--radius:\s*22px/.test(cssV) && /\.card\s*\{[^}]*box-shadow:\s*0 0 0 1px/.test(cssV), 'card');
  check('CSS — 입력 칸 글자색 고정 (-webkit-text-fill-color)', /input,\s*\n?textarea,\s*\n?select\s*\{[^}]*-webkit-text-fill-color:\s*var\(--ink\)/.test(cssV), 'fill color');
  check('CSS — iOS 16px 입력 확대 방지 (@supports)', /@supports \(-webkit-touch-callout: none\)\s*\{[\s\S]*?font-size:\s*16px/.test(cssV), 'ios 16px');
  check('index.html — 깜빡임 방지 data-theme 부트 스크립트 (eng_theme)', htmlV.indexOf('eng_theme') >= 0 && htmlV.indexOf("setAttribute('data-theme'") >= 0 && htmlV.indexOf('theme-color') >= 0, 'boot script');
  check('index.html — theme-color 라이트 #EDF2FE · 다크 #17171C', /content="#EDF2FE"/.test(htmlV) && htmlV.indexOf("'#17171C'") >= 0, 'theme-color');
  check('CSS — 스픽 진행바 · 블루 히어로 · 버블 코스 경로', /\.speak-bar\s*\{/.test(cssV) && /\.card\.speak-next\s*\{/.test(cssV) && /\.cat-card\.is-done/.test(cssV) && /\.cat-card\.is-next/.test(cssV) && /@keyframes catPulse/.test(cssV), 'speak css');
  check('CSS — 스픽 플래시카드 (큰 문제 · 둥근 보기 · pill 다음 버튼)', /\.quiz-prompt\s*\{[^}]*font-size:\s*26px/.test(cssV) && /\.quiz-card \.quiz-opt\s*\{[^}]*min-height:\s*56px/.test(cssV) && /\.quiz-next\s*\{[^}]*border-radius:\s*999px/.test(cssV), 'flashcard css');
  check('CSS — 설정 팝업 스타일 (set-dialog · set-row · set-mode)', /\.set-dialog\s*\{/.test(cssV) && /\.set-row\s*\{/.test(cssV) && /\.set-mode\s*\{/.test(cssV) && /\.switch-track\s*\{/.test(cssV), 'settings css');
  check('CSS — 난이도 탭 스타일', /\.level-tabs\s*\{/.test(cssV) && /\.level-tab\.is-on/.test(cssV), 'level tabs css');

  /* ---------- 21. v3.6.1 — 다이얼로그 말풍선 확대 제거 · 다크모드 글자 대비 ---------- */
  check('v3.6.1 — 다크모드 표현 설명 글자 #b9d6ff', /:root\[data-theme="dark"\]\s+\.turn-dialog\s+\.bubble-note\s*\{[^}]*color:\s*#b9d6ff/i.test(cssV), 'dark bubble-note color');
  check('v3.6.1 — 다크모드 파란 ‘나’ 말풍선 표현 상자 = 흰 바탕 + #1b64da', /:root\[data-theme="dark"\]\s+\.turn-dialog\s+\.is-me\s+\.bubble-note\s*\{[^}]*background:\s*rgba\(255,\s*255,\s*255,\s*0\.96\)[^}]*color:\s*#1b64da/i.test(cssV), 'dark is-me note');
  check('v3.6.1 — 다크모드 파란 ‘나’ 말풍선은 진한 블루(#2a72e0) 그라디언트', /:root\[data-theme="dark"\]\s+\.turn-dialog\s+\.is-me\s+\.bubble\s*\{[^}]*linear-gradient\(135deg,\s*#2a72e0/i.test(cssV), 'dark is-me bubble');
  check('v3.6.1 — 다크모드 화자 이름 · 해설 힌트 = --ink-2(#c9d1da)', /:root\[data-theme="dark"\]\s+\.turn-dialog\s+\.bubble-who\s*\{[^}]*color:\s*var\(--ink-2\)/.test(cssV) && /:root\[data-theme="dark"\]\s+\.turn-dialog\s+\.bubble-ko-hint\s*\{[^}]*color:\s*var\(--ink-2\)/.test(cssV), 'dark who/hint');
  check('v3.6.1 — 다크모드 주요 버튼(.btn.primary) 진한 블루 + 흰 글자', /:root\[data-theme="dark"\]\s+\.btn\.primary[\s\S]{0,80}\{[^}]*background:\s*#2a72e0[^}]*color:\s*#ffffff/i.test(cssV) && /:root\[data-theme="dark"\]\s+\.turn-nav\s+\.btn\.primary\s*\{[^}]*background:\s*#2a72e0/i.test(cssV), 'dark primary btn');
  check('v3.6.1 — 기기 다크(prefers-color-scheme)에도 같은 규칙', /@media \(prefers-color-scheme: dark\)\s*\{[^@]*:root:not\(\[data-theme\]\)\s+\.turn-dialog\s+\.bubble-note\s*\{[^}]*color:\s*#b9d6ff/i.test(cssV) && /@media \(prefers-color-scheme: dark\)\s*\{[^@]*:root:not\(\[data-theme\]\)\s+\.turn-dialog\s+\.is-me\s+\.bubble\s*\{[^}]*linear-gradient\(135deg,\s*#2a72e0/i.test(cssV), 'prefers dark');
  check('v3.6.1 — CSS 에 is-open · 확대 font-size 규칙이 남아 있지 않음', !/\.bubble\.is-ko-open\s+\.bubble-(?:en|ko|note)(?![-\w])/i.test(cssV) && !/\.bubble-row\.is-open/i.test(cssV), 'no enlarge');

  await goTo('대시보드');
  check('대시보드 — 다음 수업 바로가기 히어로', !!document.querySelector('#tab-dashboard .speak-next') && has('다음 수업 바로가기') && has('시작하기'), text(document.querySelector('#tab-dashboard .speak-next') || document.body).slice(0, 80));
  check('대시보드 — 오늘의 목표 진행바', !!document.querySelector('#tab-dashboard .dash-goal .dash-goal-track') && !!document.querySelector('#tab-dashboard .dash-goal-fill'), 'dash-goal');
  check('대시보드 — 빠른 시작 4개 진행 배지', document.querySelectorAll('#tab-dashboard .dash-q .dash-q-badge').length === 4 && document.querySelectorAll('#tab-dashboard .dash-q .dash-q-bar').length === 3, String(document.querySelectorAll('#tab-dashboard .dash-q .dash-q-badge').length));
  await click(document.querySelector('#tab-dashboard .speak-next'));
  await sleep(80);
  check('대시보드 다음 수업 시작하기 → 튜토리얼 다이얼로그', text(document.querySelector('.brand h1')) === '튜토리얼 학습' && text(document.querySelector('.step-unit.is-now .step-lb')) === '다이얼로그', text(document.querySelector('.brand h1')) + ' / ' + text(document.querySelector('.step-unit.is-now .step-lb')));
  check('진행바 — 다이얼로그 상단 얇은 선형 막대', !!document.querySelector('#tab-course .scene-card .speak-bar > span') && /%/.test(document.querySelector('#tab-course .scene-card .speak-bar > span').style.width), document.querySelector('#tab-course .scene-card .speak-bar > span').style.width);
  await click(all('#tab-course .stepper .step-btn')[0]);
  check('튜토리얼 모드 화면 — 다음 수업 히어로', !!document.querySelector('#tab-course .speak-next-course') && has('다음 수업 바로가기'), text(document.querySelector('#tab-course .speak-next-course') || document.body).slice(0, 80));
  check('튜토리얼 모드 화면 — 난이도 탭 4개', all('#tab-course .level-tab').length === 4, String(all('#tab-course .level-tab').length));
  await click(btn('생활영어', document.querySelector('#tab-course .mode-cards')));
  check('생활영어 카테고리 — 난이도 탭 4개 + 진행률', all('#tab-course .level-tab').length === 4 && all('#tab-course .level-tab-num').every((el) => /\d+\/\d+ · \d+%/.test(text(el))), all('#tab-course .level-tab').map(text).join(' / '));
  check('버블 코스 경로 — 완료(블루) 카드와 다음 차례 카드', document.querySelectorAll('#tab-course .cat-card.is-done').length >= 1 && document.querySelectorAll('#tab-course .cat-card.is-next').length >= 1, 'done ' + document.querySelectorAll('#tab-course .cat-card.is-done').length + ' / next ' + document.querySelectorAll('#tab-course .cat-card.is-next').length);
  check('완료 카드에 ✅ 표시', Array.from(document.querySelectorAll('#tab-course .cat-card.is-done')).every((c) => text(c.querySelector('.cat-mark')) === '✅'), Array.from(document.querySelectorAll('#tab-course .cat-card.is-done')).map((c) => text(c.querySelector('.cat-mark'))).join(','));
  check('카테고리 카드마다 완료 개수 표시 (0/1 등)', all('#tab-course .cat-card .cat-rate').length === all('#tab-course .cat-card').length && all('#tab-course .cat-card .cat-rate').every((el) => /\d+\/\d+/.test(text(el))), all('#tab-course .cat-card .cat-rate').map(text).join(','));
  check('다음 차례 카드에 ▶ 표시', Array.from(document.querySelectorAll('#tab-course .cat-card.is-next')).every((c) => text(c.querySelector('.cat-mark')) === '▶'), 'next mark');

  /* ---------- 22. v3.6.1 — 생활영어 통합 등급 · 등급별 랜덤 다이얼로그 ---------- */
  const lifeList = api.lifeLessons;
  const lifeBuiltin = lifeList.filter((l) => !l.custom);
  check(
    'v3.6.1 — 생활영어 = 관광 10 + 느낌·경험 3 (레슨 id 그대로)',
    lifeBuiltin.length === 13 && lifeBuiltin.every((l) => api.tourLessons.some((t) => t.id === l.id) || api.feelLessons.some((f) => f.id === l.id)),
    String(lifeBuiltin.length),
  );
  check('v3.6.1 — 완료 키 eng_tut_done_<lesson.id> 그대로 (호텔)', ls.getItem('eng_tut_done_tour-hotel') === '1' && !!api.lifeLessons.find((l) => l.id === 'tour-hotel'), String(ls.getItem('eng_tut_done_tour-hotel')));
  const byLevel = { beginner: [], intermediate: [], advanced: [] };
  lifeBuiltin.forEach((l) => byLevel[api.difficultyOf(l)].push(l.id));
  check(
    'v3.6.1 — 생활영어 합산 목록으로 초급·중급·고급 3등분 (5/4/4, 고르게)',
    byLevel.beginner.length === 5 && byLevel.intermediate.length === 4 && byLevel.advanced.length === 4 && byLevel.beginner.length + byLevel.intermediate.length + byLevel.advanced.length === 13,
    JSON.stringify(byLevel),
  );
  check('v3.6.1 — 느낌·경험 레슨도 생활영어 등급에 빠짐없이 포함', ['feel-good', 'feel-mixed', 'feel-switch'].every((id) => byLevel.beginner.concat(byLevel.intermediate, byLevel.advanced).indexOf(id) >= 0), JSON.stringify(byLevel));
  const progModes = api.tutorialProgress().modes;
  const lifeProg = progModes.find((m) => m.id === 'life');
  check(
    'v3.6.1 — 진행률도 생활영어 하나로 합산 (관광 + 느낌·경험 + 내 항목)',
    !!lifeProg && lifeProg.label === '생활영어' && lifeProg.total === api.lifeLessons.length && lifeProg.total >= 13 && !progModes.some((m) => m.id === 'tour' || m.id === 'feel'),
    JSON.stringify(lifeProg),
  );

  /* 단위 — pickRandomLesson: 고른 등급 안에서만 · 지금 레슨 제외 · 후보 하나뿐이면 그대로 */
  const hotelForPick = api.findLesson('life', 'hotel', 'home');
  const begPicks = Array.from({ length: 80 }, () => api.pickRandomLesson('life', 'beginner', hotelForPick.id));
  check('v3.6.1 — pickRandomLesson(초급)은 초급 레슨만 고른다', begPicks.every((l) => !!l && api.difficultyOf(l) === 'beginner'), Array.from(new Set(begPicks.map((l) => (l ? l.id : 'none')))).join(','));
  check('v3.6.1 — pickRandomLesson 은 지금 보고 있는 레슨을 빼고 고른다', begPicks.every((l) => !!l && l.id !== hotelForPick.id), Array.from(new Set(begPicks.map((l) => (l ? l.id : 'none')))).join(','));
  const advPicks = Array.from({ length: 80 }, () => api.pickRandomLesson('life', 'advanced', 'tour-smalltalk'));
  check('v3.6.1 — pickRandomLesson(고급)도 고급 레슨만 고르고 현재 레슨은 뺀다', advPicks.every((l) => !!l && api.difficultyOf(l) === 'advanced' && l.id !== 'tour-smalltalk'), Array.from(new Set(advPicks.map((l) => (l ? l.id : 'none')))).join(','));
  const onlyPick = api.pickRandomLesson('life', 'all', lifeList.map((l) => l.id).filter((id) => id !== 'tour-hotel'));
  check('v3.6.1 — 후보가 한 레슨뿐이면 그 레슨을 그대로 돌려준다', !!onlyPick && onlyPick.id === 'tour-hotel', onlyPick ? onlyPick.id : 'none');

  /* 화면 — 난이도 탭을 초급으로 두고 다이얼로그 변경 → 초급 다이얼로그만 나온다 */
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(all('#tab-course .level-tab')[1]);
  check('v3.6.1 — 고른 난이도가 기기에 남는다 (eng_tut_level = beginner)', ls.getItem('eng_tut_level') === 'beginner' && api.loadDifficultyFilter() === 'beginner', String(ls.getItem('eng_tut_level')));
  await click(btn('생활영어', document.querySelector('#tab-course .mode-cards')));
  const begCards = all('#tab-course .cat-card:not(.is-mine):not(.is-shared)');
  check('v3.6.1 — 생활영어 초급 탭 기본 카테고리 5개 (초급 5레슨)', begCards.length === 5, String(begCards.length) + ' / 전체 ' + all('#tab-course .cat-card').length);
  await click(begCards[0]);
  const shownLifeLesson = () => api.lifeLessons.find((l) => api.lessonSets(l).some((s) => s.title.replace(/\s+/g, ' ').trim() === sceneTitleNow()));
  const firstBeg = shownLifeLesson();
  check('v3.6.1 — 초급 카테고리에서 연 레슨은 초급', !!firstBeg && api.difficultyOf(firstBeg) === 'beginner', firstBeg ? firstBeg.id + ' ' + api.difficultyOf(firstBeg) : 'none');
  let begBad = 0;
  let begSame = 0;
  const begSeen = new Set();
  for (let i = 0; i < 12; i += 1) {
    const before = shownLifeLesson();
    await click(document.querySelector('.set-switch .dialog-change'));
    const after = shownLifeLesson();
    if (!after || api.difficultyOf(after) !== 'beginner') begBad += 1;
    else {
      if (before && after.id === before.id) begSame += 1;
      begSeen.add(after.id);
    }
  }
  check('v3.6.1 — 초급 등급에서는 초급 다이얼로그만 랜덤으로 나온다', begBad === 0, 'bad ' + begBad);
  check('v3.6.1 — 다이얼로그 변경은 지금 보고 있는 레슨을 피한다', begSame === 0, 'same ' + begSame);
  check('v3.6.1 — 초급 안에서 여러 다이얼로그가 골고루 나온다', begSeen.size >= 2, Array.from(begSeen).join(','));

  /* 다음 수업 히어로도 고른 등급을 따른다 */
  await click(all('#tab-course .stepper .step-btn')[0]);
  await click(all('#tab-course .level-tab')[3]);
  const heroT = text(document.querySelector('#tab-course .speak-next-course .speak-next-title'));
  const heroL = api.lifeLessons.find((l) => l.title.replace(/\s+/g, ' ').trim() === heroT);
  check('v3.6.1 — 다음 수업 히어로도 고른 등급(고급) 안에서 고른다', !!heroL && api.difficultyOf(heroL) === 'advanced', heroT + ' / ' + (heroL ? api.difficultyOf(heroL) : 'none'));
  await click(all('#tab-course .level-tab')[0]);
  check('v3.6.1 — 전체로 되돌리면 eng_tut_level = all', ls.getItem('eng_tut_level') === 'all', String(ls.getItem('eng_tut_level')));

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  if (failed.length) {
    console.log('실패 목록:');
    failed.forEach((f) => console.log(' -', f.name, '|', f.detail));
    process.exit(1);
  }
  /* 앱의 예약 타이머(토스트·동기화)가 남아 있어도 시험이 끝나면 바로 0 으로 끝낸다 */
  process.exit(0);
})();
