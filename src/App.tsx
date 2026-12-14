import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import Header from './components/Header';
import LessonTab from './components/LessonTab';
import ReviewTab from './components/ReviewTab';
import StatsTab from './components/StatsTab';
import Toast from './components/Toast';
import { SITUATIONS } from './data/situations';
import { ALL_ITEMS, generateItem, typeLabel } from './lib/generator';
import { checkGrammar, reviewAnswer } from './lib/grammar';
import * as store from './lib/storage';
import { speakText } from './lib/tts';
import type { CheckResult, LessonItem, PuzzleWord } from './lib/types';

type Tab = 'lesson' | 'review' | 'stats';
type Mode = 'answer' | 'model';

interface AppState {
  tab: Tab;
  catId: string;
  qIdx: number;
  qMasked: boolean;
  mode: Mode;
  /** 모범 답변 훈련 단계 — 1. 듣기 · 2. 맞추기 · 3. 표현 팁 */
  step: number;
  revealed: boolean;
  filter: string;
  reviewCat: string;
  reviewLimit: number;
  genType: string;
  /** 생성 문제를 보고 있으면 그 문제, 아니면 null */
  genItem: LessonItem | null;
  jumpOpen: boolean;
}

interface PuzzleState {
  itemId: string;
  words: PuzzleWord[];
  picked: number[];
}

function initialState(): AppState {
  const savedTab = store.getSessionTab();
  const savedCat = store.getSessionCat();
  return {
    tab: savedTab === 'review' || savedTab === 'stats' ? savedTab : 'lesson',
    catId: SITUATIONS.some((c) => c.id === savedCat) ? savedCat : 'airport',
    qIdx: 0,
    qMasked: false,
    mode: 'answer',
    step: 1,
    revealed: false,
    filter: 'all',
    reviewCat: 'all',
    reviewLimit: 40,
    genType: 'all',
    genItem: null,
    jumpOpen: false,
  };
}

export default function App() {
  const [st, setSt] = useState<AppState>(initialState);
  /** localStorage 를 직접 읽어 그리는 값(별표·마스터·연속일수)을 다시 계산시키는 신호 */
  const [, force] = useReducer((n: number) => n + 1, 0);
  const [answer, setAnswer] = useState('');
  const [check, setCheck] = useState<CheckResult | null>(null);
  const [combo, setCombo] = useState(0);
  const [puzzle, setPuzzle] = useState<PuzzleState>({ itemId: '', words: [], picked: [] });
  const [toast, setToast] = useState<{ text: string; id: number } | null>(null);
  const toastSeq = useRef(0);

  const patch = useCallback((p: Partial<AppState>) => setSt((s) => ({ ...s, ...p })), []);

  const notify = useCallback((text: string) => {
    toastSeq.current += 1;
    setToast({ text, id: toastSeq.current });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1900);
    return () => window.clearTimeout(t);
  }, [toast]);

  const say = useCallback(
    (text: string, rate: number) => speakText(text, rate, () => notify('음성을 재생하지 못했어요.')),
    [notify],
  );

  /* ---------- 지금 보고 있는 상황과 문제 ---------- */

  const cat = useMemo(() => SITUATIONS.find((c) => c.id === st.catId) || SITUATIONS[0], [st.catId]);
  const qIdx = st.qIdx < cat.items.length ? st.qIdx : 0;
  const item = useMemo<LessonItem>(
    () => st.genItem ?? { ...cat.items[qIdx], catId: cat.id, catLabel: cat.label },
    [st.genItem, cat, qIdx],
  );

  /* 답변 초안은 문제마다 따로 저장한다 (eng_ans_<id>) */
  useEffect(() => {
    setAnswer(store.getAnswer(item.id));
  }, [item.id]);

  /* ---------- 단어 블록 퍼즐 ---------- */

  const initPuzzle = useCallback((it: LessonItem) => {
    const indexed: PuzzleWord[] = it.en.split(/\s+/).map((w, i) => ({ w, i }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = indexed[i];
      indexed[i] = indexed[j];
      indexed[j] = tmp;
    }
    setPuzzle({ itemId: it.id, words: indexed, picked: [] });
  }, []);

  /* 2단계로 들어가면 그 문제의 단어를 새로 섞는다 */
  useEffect(() => {
    if (st.mode === 'model' && st.step === 2 && puzzle.itemId !== item.id) initPuzzle(item);
  }, [st.mode, st.step, puzzle.itemId, item, initPuzzle]);

  const evaluatePuzzle = (picked: number[], words: PuzzleWord[], it: LessonItem) => {
    const target = it.en.split(/\s+/);
    if (picked.length !== target.length) return;
    const built = picked.map((i) => words[i].w).join(' ');
    if (built === it.en) {
      const next = combo + 1;
      setCombo(next);
      store.saveBestCombo(next);
      if (!store.isDone(it.id)) {
        store.setDone(it.id, true);
        store.bumpStreak();
      }
      if (it.gen) store.rememberGenItem(it);
      patch({ revealed: true });
      notify('🎉 정답! ' + next + ' 콤보 달성!');
      say(it.en, 1);
      force();
    } else {
      setCombo(0);
      notify('단어 순서를 다시 맞춰 볼까요?');
    }
  };

  const pickWord = (idx: number) => {
    const picked = [...puzzle.picked, idx];
    setPuzzle((p) => ({ ...p, picked }));
    evaluatePuzzle(picked, puzzle.words, item);
  };

  const unpickWord = (pos: number) => {
    setPuzzle((p) => ({ ...p, picked: p.picked.filter((_, i) => i !== pos) }));
  };

  const resetPuzzle = () => {
    initPuzzle(item);
    patch({ revealed: false });
  };

  /* ---------- 질문 이동 ---------- */

  const selectCat = (catId: string) => {
    patch({ catId, qIdx: 0, revealed: false, genItem: null, jumpOpen: false });
    store.setSessionCat(catId);
  };

  const randomQuestion = () => {
    const pick = ALL_ITEMS[Math.floor(Math.random() * ALL_ITEMS.length)];
    const target = SITUATIONS.find((c) => c.id === pick.catId) || SITUATIONS[0];
    patch({
      genItem: null,
      catId: pick.catId,
      qIdx: Math.max(0, target.items.findIndex((x) => x.id === pick.id)),
      revealed: false,
      qMasked: true,
    });
    store.setSessionCat(pick.catId);
    say(pick.qEn, 1);
    notify('⚡ 랜덤 기습 질문! 소리로 듣고 답해 보세요');
  };

  const generateNew = () => {
    const res = generateItem(st.catId, st.genType, store.getGenRecent());
    store.pushGenRecent(res.sig);
    patch({ genItem: res.item, revealed: false, qMasked: false, mode: 'answer', step: 1 });
    setCheck(null);
    if (res.item.pattern) notify(typeLabel(res.item.type) + ' · ' + res.item.pattern);
    else notify(typeLabel(res.item.type) + ' 문제를 만들었어요');
    say(res.item.qEn, 1);
  };

  const jumpTo = (idx: number) => {
    patch({ genItem: null, qIdx: idx, revealed: false, jumpOpen: false });
  };

  const prevQuestion = () => {
    patch({ genItem: null, qIdx: (qIdx - 1 + cat.items.length) % cat.items.length, revealed: false });
  };

  const nextQuestion = () => {
    patch({ genItem: null, qIdx: (qIdx + 1) % cat.items.length, revealed: false });
  };

  /* ---------- 답변·검토 ---------- */

  const changeAnswer = (value: string) => {
    setAnswer(value);
    store.saveAnswer(item, value);
  };

  const runCheck = () => {
    setCheck({ grammar: checkGrammar(answer), review: reviewAnswer(answer, item) });
  };

  const applyFix = (corrected: string) => {
    setAnswer(corrected);
    store.saveAnswer(item, corrected);
    setCheck({ grammar: checkGrammar(corrected), review: reviewAnswer(corrected, item) });
    notify('수정 문장을 반영했어요.');
  };

  /* ---------- 별표 · 마스터 ---------- */

  const toggleStar = () => {
    const on = !store.isStar(item.id);
    store.setStar(item.id, on);
    if (item.gen) store.rememberGenItem(item);
    notify(on ? '복습장에 별표로 저장했어요.' : '별표를 해제했어요.');
    force();
  };

  const toggleDone = () => {
    const on = !store.isDone(item.id);
    store.setDone(item.id, on);
    if (on) {
      store.bumpStreak();
      notify('마스터 완료!');
    }
    if (item.gen) store.rememberGenItem(item);
    force();
  };

  /* ---------- 복습장에서 연습하기 ---------- */

  const practice = (id: string) => {
    const curated = ALL_ITEMS.find((x) => x.id === id);
    let nextCatId = st.catId;
    if (curated) {
      nextCatId = curated.catId;
      const target = SITUATIONS.find((c) => c.id === curated.catId) || SITUATIONS[0];
      patch({
        genItem: null,
        catId: curated.catId,
        qIdx: Math.max(0, target.items.findIndex((x) => x.id === id)),
      });
    } else {
      const g = store.loadGenSaved().find((x) => x.id === id);
      if (!g) return;
      nextCatId = g.catId;
      patch({ genItem: g, catId: g.catId });
    }
    patch({ tab: 'lesson', mode: 'model', step: 3, revealed: false, jumpOpen: false });
    store.setSessionTab('lesson');
    store.setSessionCat(nextCatId);
  };

  /* ---------- 기록 초기화 ---------- */

  const resetAll = () => {
    store.resetProgress();
    setAnswer('');
    setCheck(null);
    notify('학습 기록을 초기화했어요.');
    force();
  };

  const setTab = (tab: Tab) => {
    patch({ tab });
    store.setSessionTab(tab);
  };

  return (
    <>
      <div className="app">
        <Header />

        <nav className="tabs">
          {(
            [
              ['lesson', '기습 질문'],
              ['review', '표현·복습장'],
              ['stats', '내 기록'],
            ] as const
          ).map(([id, label]) => (
            <button key={id} className={'tab-btn' + (st.tab === id ? ' active' : '')} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </nav>

        {st.tab === 'lesson' && (
          <LessonTab
            cat={cat}
            item={item}
            qIdx={qIdx}
            qMasked={st.qMasked}
            mode={st.mode}
            step={st.step}
            revealed={st.revealed}
            jumpOpen={st.jumpOpen}
            genType={st.genType}
            combo={combo}
            puzzleWords={puzzle.words}
            puzzlePicked={puzzle.picked}
            answer={answer}
            feedback={store.getFeedback(item.id)}
            check={check}
            onSelectCat={selectCat}
            onRandom={randomQuestion}
            onGenerate={generateNew}
            onSetGenType={(t) => patch({ genType: t })}
            onToggleJump={() => patch({ jumpOpen: !st.jumpOpen })}
            onJump={jumpTo}
            onPrev={prevQuestion}
            onNext={nextQuestion}
            onToggleMask={() => patch({ qMasked: !st.qMasked })}
            onSpeak={say}
            onSetMode={(mode) => patch({ mode })}
            onSetStep={(step) => patch({ step, revealed: false })}
            onToggleReveal={() => patch({ revealed: !st.revealed })}
            onAnswerChange={changeAnswer}
            onCheck={runCheck}
            onApplyFix={applyFix}
            onPick={pickWord}
            onUnpick={unpickWord}
            onResetPuzzle={resetPuzzle}
            onStar={toggleStar}
            onDone={toggleDone}
          />
        )}

        {st.tab === 'review' && (
          <ReviewTab
            filter={st.filter}
            reviewCat={st.reviewCat}
            reviewLimit={st.reviewLimit}
            onFilter={(filter) => patch({ filter, reviewLimit: 40 })}
            onReviewCat={(reviewCat) => patch({ reviewCat, reviewLimit: 40 })}
            onMore={() => patch({ reviewLimit: st.reviewLimit + 40 })}
            onSpeak={say}
            onJumpTo={practice}
          />
        )}

        {st.tab === 'stats' && <StatsTab onReset={resetAll} />}
      </div>

      <Toast text={toast ? toast.text : null} />
    </>
  );
}
