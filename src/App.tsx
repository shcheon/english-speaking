import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import ChangelogDialog from './components/ChangelogDialog';
import CourseTab, { type CourseMode, type CourseStep } from './components/CourseTab';
import ExamLogTab from './components/ExamLogTab';
import ExamTab from './components/ExamTab';
import Header from './components/Header';
import InfoDialog from './components/InfoDialog';
import LoadingScreen from './components/LoadingScreen';
import ReviewTab from './components/ReviewTab';
import SidePanel from './components/SidePanel';
import StatsTab from './components/StatsTab';
import Toast from './components/Toast';
import { courseExamItem, grammarForTrack, situationsForTrack, type CourseTrack } from './data/course';
import { OPIC_SITUATIONS } from './data/opic';
import { SITUATIONS } from './data/situations';
import type { InfoKind } from './data/info';
import { ALL_ITEMS } from './lib/items';
import { gradeAnswer, WEAK_TARGET, weaknessSummary } from './lib/exam';
import * as store from './lib/storage';
import { speakText } from './lib/tts';
import type {
  AppView,
  ExamFeedback,
  ExamRecord,
  LessonItem,
  SituationCategory,
  WeakTagId,
} from './lib/types';

interface AppState {
  /** 지금 보고 있는 화면 — 사이드 서랍에서 고른다 */
  view: AppView;
  filter: string;
  reviewCat: string;
  reviewLimit: number;
  /** 학습 모드 4단계 — 고른 트랙·모드·코스·단계 */
  courseTrack: CourseTrack;
  courseMode: CourseMode;
  courseId: string;
  courseStep: CourseStep;
  /** 실전 모드 — 트랙과 지금 고른 상황(OPIc은 유형 묶음) */
  examTrack: CourseTrack;
  examCatId: string;
  /** 실전 모드에서 지금 받은 질문의 번호 (상황 안에서) */
  examQIdx: number;
  /** 상황 목록 대신 따로 띄운 문제 — 복습장에서 가져온 문장. 다음 질문으로 넘어가면 지운다. */
  examItem: LessonItem | null;
}

/** 트랙은 세션 동안 기억한다 — 새로 고쳐도 방금 고른 트랙으로 열린다. */
function readTrack(key: string): CourseTrack {
  try {
    return sessionStorage.getItem(key) === 'opic' ? 'opic' : 'daily';
  } catch {
    return 'daily';
  }
}

const VIEWS: AppView[] = ['course', 'exam', 'examlog', 'review', 'stats'];

function initialState(): AppState {
  const savedView = store.getSessionTab();
  return {
    view: VIEWS.some((v) => v === savedView) ? (savedView as AppView) : 'course',
    filter: 'all',
    reviewCat: 'all',
    reviewLimit: 40,
    courseTrack: readTrack('eng_course_track'),
    courseMode: null,
    courseId: '',
    courseStep: 1,
    examTrack: readTrack('eng_exam_track'),
    examCatId: 'airport',
    examQIdx: 0,
    examItem: null,
  };
}

export default function App() {
  const [st, setSt] = useState<AppState>(initialState);
  /** localStorage 를 직접 읽어 그리는 값(별표·마스터·연속일수)을 다시 계산시키는 신호 */
  const [, force] = useReducer((n: number) => n + 1, 0);
  const [toast, setToast] = useState<{ text: string; id: number } | null>(null);
  const toastSeq = useRef(0);

  /** 학습 모드 4단계 — 4단계 응용 문제의 입력·채점 */
  const [courseAnswer, setCourseAnswer] = useState('');
  const [courseSubmitted, setCourseSubmitted] = useState(false);
  const [courseFeedback, setCourseFeedback] = useState<ExamFeedback | null>(null);

  /** 실전 모드 — 입력 · 제출 결과 · 쌓인 기록 */
  const [examAnswer, setExamAnswer] = useState('');
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examFeedback, setExamFeedback] = useState<ExamFeedback | null>(null);
  const [examLog, setExamLog] = useState<ExamRecord[]>(() => store.loadExamLog());
  const weakness = useMemo(() => weaknessSummary(examLog), [examLog]);

  /** 서랍·팝업 — 리치봉봉과 같은 배치 */
  const [sideOpen, setSideOpen] = useState(false);
  const [changelogOpen, setChangelogOpen] = useState(false);
  const [infoKind, setInfoKind] = useState<InfoKind | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  /** 첫 그림이 빈 카드로 깜빡이지 않게 글꼴 준비를 잠깐 기다린다. */
  const [showBoot, setShowBoot] = useState(true);
  const [bootLeaving, setBootLeaving] = useState(false);

  const patch = useCallback((p: Partial<AppState>) => setSt((s) => ({ ...s, ...p })), []);

  const notify = useCallback((text: string) => {
    toastSeq.current += 1;
    setToast({ text, id: toastSeq.current });
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem('eng_course_track', st.courseTrack);
      sessionStorage.setItem('eng_exam_track', st.examTrack);
    } catch {
      /* 기억 못 해도 이번 화면은 그대로 돈다 */
    }
  }, [st.courseTrack, st.examTrack]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1900);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    let alive = true;
    const hide = () => {
      if (!alive) return;
      setBootLeaving(true);
      window.setTimeout(() => {
        if (alive) setShowBoot(false);
      }, 260);
    };
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const min = new Promise<void>((resolve) => window.setTimeout(resolve, 260));
    const max = new Promise<void>((resolve) => window.setTimeout(resolve, 900));
    void Promise.race([Promise.all([fonts, min]).then(() => undefined), max]).then(hide);
    return () => {
      alive = false;
    };
  }, []);

  /** 왼쪽 가장자리에서 오른쪽으로 쓸면(스와이프) 사이드 서랍을 연다 — 리치봉봉과 같은 제스처. */
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;
    const onStart = (event: TouchEvent) => {
      if (document.body.classList.contains('is-locked')) {
        tracking = false;
        return;
      }
      const touch = event.touches[0];
      if (!touch) return;
      startX = touch.clientX;
      startY = touch.clientY;
      tracking = startX <= 36;
    };
    const onEnd = (event: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      const horizontal = Math.abs(dx) > Math.abs(dy) * 1.3;
      if (horizontal && dx >= 52) setSideOpen(true);
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, []);

  const say = useCallback(
    (text: string, rate: number) => speakText(text, rate, () => notify('음성을 재생하지 못했어요.')),
    [notify],
  );

  /* ---------- 학습 모드(4단계)의 지금 코스 ---------- */

  const courseLesson =
    st.courseMode === 'situation'
      ? situationsForTrack(st.courseTrack).find((s) => s.id === st.courseId) ?? null
      : st.courseMode === 'grammar'
        ? grammarForTrack(st.courseTrack).find((g) => g.id === st.courseId) ?? null
        : null;

  const courseItem = useMemo<LessonItem | null>(
    () => (courseLesson ? courseExamItem(courseLesson.label, courseLesson.exam, courseLesson.phrases) : null),
    [courseLesson],
  );

  /* 코스를 바꾸면 4단계 답변은 새로 시작한다 */
  useEffect(() => {
    setCourseAnswer('');
    setCourseSubmitted(false);
    setCourseFeedback(null);
  }, [courseItem?.id]);

  /* ---------- 실전 모드의 지금 질문 ---------- */

  const examCats = useMemo<SituationCategory[]>(
    () => (st.examTrack === 'opic' ? OPIC_SITUATIONS : SITUATIONS.filter((c) => c.id !== 'opic')),
    [st.examTrack],
  );
  const examCat = useMemo(
    () => examCats.find((c) => c.id === st.examCatId) ?? examCats[0],
    [examCats, st.examCatId],
  );
  const examQIdx = st.examQIdx < examCat.items.length ? st.examQIdx : 0;
  const examItem = useMemo<LessonItem>(
    () => st.examItem ?? { ...examCat.items[examQIdx], catId: examCat.id, catLabel: examCat.label },
    [st.examItem, examCat, examQIdx],
  );

  /* 그 문항에 마지막으로 낸 실전 답변을 다시 채워 둔다 */
  useEffect(() => {
    setExamAnswer(store.getExamAnswer(examItem.id));
    setExamSubmitted(false);
    setExamFeedback(null);
  }, [examItem.id]);

  /* ---------- 학습 모드(4단계) ---------- */

  const setCourseTrack = (track: CourseTrack) => {
    if (st.courseTrack === track) return;
    patch({ courseTrack: track, courseId: '', courseStep: 1 });
  };

  const setCourseMode = (mode: 'situation' | 'grammar') => {
    if (st.courseMode === mode) return;
    patch({ courseMode: mode, courseId: '', courseStep: 1 });
  };

  const selectCourse = (id: string) => {
    patch({ courseId: id, courseStep: 1 });
  };

  const setCourseStep = (step: CourseStep) => {
    patch({ courseStep: step });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const submitCourse = () => {
    const text = courseAnswer.trim();
    if (!text) {
      notify('영어로 답을 적은 뒤 제출해 주세요.');
      return;
    }
    if (!courseItem) return;
    setCourseFeedback(gradeAnswer(text, courseItem));
    setCourseSubmitted(true);
    notify('채점했어요. ① 잘한 점 ② 아쉬운 점 ③ 보완점을 확인해 보세요.');
  };

  /* ---------- 실전 모드 ---------- */

  /** 아직 마스터하지 않은 문장 중에서 하나 — 다 했으면 전체에서 */
  const pickExamIdx = (c: SituationCategory): number => {
    const pending = c.items.map((it, i) => (store.isDone(it.id) ? -1 : i)).filter((i) => i >= 0);
    const pool = pending.length ? pending : c.items.map((_, i) => i);
    return pool[Math.floor(Math.random() * pool.length)] ?? 0;
  };

  const selectExamCat = (catId: string) => {
    const target = examCats.find((c) => c.id === catId) || examCats[0];
    patch({ examCatId: target.id, examQIdx: pickExamIdx(target), examItem: null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const setExamTrack = (track: CourseTrack) => {
    if (st.examTrack === track) return;
    const cats = track === 'opic' ? OPIC_SITUATIONS : SITUATIONS.filter((c) => c.id !== 'opic');
    const first = cats[0];
    patch({ examTrack: track, examCatId: first.id, examQIdx: pickExamIdx(first), examItem: null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const anotherExamQuestion = () => {
    const next = pickExamIdx(examCat);
    patch({
      examItem: null,
      examQIdx: next === examQIdx && examCat.items.length > 1 ? (next + 1) % examCat.items.length : next,
    });
  };

  const nextExamQuestion = () => {
    patch({ examItem: null, examQIdx: (examQIdx + 1) % examCat.items.length });
  };

  const submitExam = () => {
    const text = examAnswer.trim();
    if (!text) {
      notify('영어로 답을 적은 뒤 제출해 주세요.');
      return;
    }
    const feedback = gradeAnswer(text, examItem);
    const record: ExamRecord = {
      id: 'ex_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      itemId: examItem.id,
      catId: examItem.catId,
      catLabel: examItem.catLabel,
      qEn: examItem.qEn,
      qKo: examItem.qKo,
      answer: text,
      at: feedback.at,
      feedback,
      modelEn: examItem.en,
      modelKo: examItem.ko,
    };
    store.saveExamRecord(record);
    store.saveExamAnswer(examItem, text);
    setExamLog(store.loadExamLog());
    setExamFeedback(feedback);
    setExamSubmitted(true);
    if (!store.isDone(examItem.id)) {
      store.setDone(examItem.id, true);
      store.bumpStreak();
    }
    force();
    notify('제출했어요. ① 잘한 점 ② 아쉬운 점 ③ 보완점을 확인해 보세요.');
  };

  /** 약점 태그를 누르면 그 약점을 바로 연습할 곳으로 — 학습 모드 코스 2단계나 실전 모드 */
  const practiceWeak = (id: WeakTagId) => {
    const target = WEAK_TARGET[id];
    if (target.view === 'exam') {
      const cats = target.track === 'opic' ? OPIC_SITUATIONS : SITUATIONS.filter((c) => c.id !== 'opic');
      const c = cats.find((x) => x.id === target.catId) ?? cats[0];
      patch({
        view: 'exam',
        examTrack: target.track ?? 'daily',
        examCatId: c.id,
        examQIdx: pickExamIdx(c),
        examItem: null,
      });
      store.setSessionTab('exam');
    } else {
      patch({
        view: 'course',
        courseTrack: readTrack('eng_course_track'),
        courseMode: target.mode ?? null,
        courseId: target.id ?? '',
        courseStep: 2,
      });
      store.setSessionTab('course');
    }
    setSideOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleStar = () => {
    const on = !store.isStar(examItem.id);
    store.setStar(examItem.id, on);
    notify(on ? '복습장에 별표로 저장했어요.' : '별표를 해제했어요.');
    force();
  };

  const removeExamRecord = (id: string) => {
    store.removeExamRecord(id);
    setExamLog(store.loadExamLog());
    notify('실전 기록 한 건을 지웠어요.');
  };

  /* ---------- 복습장에서 연습하기 ---------- */

  /** 복습장의 문장(300문장이든 저장한 생성 문제든)을 실전 모드에 띄워 그대로 답하게 한다 */
  const practice = (id: string) => {
    const target = ALL_ITEMS.find((x) => x.id === id);
    if (!target) return;
    patch({ view: 'exam', examItem: target });
    store.setSessionTab('exam');
    setSideOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  /* ---------- 기록 초기화 ---------- */

  const resetAll = () => {
    store.resetProgress();
    notify('학습 기록을 초기화했어요.');
    force();
  };

  /* ---------- 화면 전환 · 사이드 서랍 ---------- */

  const selectView = useCallback(
    (view: AppView) => {
      // 실전 모드로 들어올 때는 그 상황에서 아직 안 한 질문을 새로 받는다.
      if (view === 'exam' && st.view !== 'exam') {
        patch({ view, examQIdx: pickExamIdx(examCat), examItem: null });
      } else {
        patch({ view });
      }
      store.setSessionTab(view);
      setSideOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [patch, st.view, examCat],
  );

  const openReview = useCallback(
    (filter: string) => {
      patch({ filter, reviewLimit: 40, view: 'review' });
      store.setSessionTab('review');
      setSideOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [patch],
  );

  const closeSide = useCallback(() => {
    setSideOpen(false);
    menuBtnRef.current?.focus({ preventScroll: true });
  }, []);

  /* ---------- 머리에 보이는 지표 ---------- */

  const streak = store.getStreak();
  const doneCount = ALL_ITEMS.filter((it) => store.isDone(it.id)).length;
  const starCount = ALL_ITEMS.filter((it) => store.isStar(it.id)).length;
  const todoCount = ALL_ITEMS.length - doneCount;

  if (showBoot) return <LoadingScreen leaving={bootLeaving} />;

  return (
    <>
      <div className="app">
        <Header
          view={st.view}
          streak={streak}
          done={doneCount}
          total={ALL_ITEMS.length}
          menuBtnRef={menuBtnRef}
          menuOpen={sideOpen}
          onOpenMenu={() => setSideOpen(true)}
        />

        <div className="view-fade" key={st.view}>
          {st.view === 'course' && (
            <CourseTab
              track={st.courseTrack}
              onSetTrack={setCourseTrack}
              mode={st.courseMode}
              id={st.courseId}
              step={st.courseStep}
              answer={courseAnswer}
              submitted={courseSubmitted}
              feedback={courseFeedback}
              onSetMode={setCourseMode}
              onSelect={selectCourse}
              onStep={setCourseStep}
              onSpeak={say}
              onAnswerChange={setCourseAnswer}
              onSubmit={submitCourse}
              onRetry={() => setCourseSubmitted(false)}
            />
          )}

          {st.view === 'exam' && (
            <ExamTab
              cats={examCats}
              track={st.examTrack}
              onSetTrack={setExamTrack}
              cat={examCat}
              item={examItem}
              custom={st.examItem !== null}
              index={examQIdx + 1}
              answer={examAnswer}
              submitted={examSubmitted}
              feedback={examFeedback}
              onSelectCat={selectExamCat}
              onAnother={anotherExamQuestion}
              onSpeak={say}
              onAnswerChange={(value) => {
                setExamAnswer(value);
                store.saveExamAnswer(examItem, value);
              }}
              onSubmit={submitExam}
              onRetry={() => setExamSubmitted(false)}
              onNext={nextExamQuestion}
              starred={store.isStar(examItem.id)}
              onToggleStar={toggleStar}
              onNotice={notify}
            />
          )}

          {st.view === 'examlog' && (
            <ExamLogTab
              records={examLog}
              onSpeak={say}
              onRemove={removeExamRecord}
              onStartExam={() => selectView('exam')}
            />
          )}

          {st.view === 'review' && (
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

          {st.view === 'stats' && (
            <StatsTab
              onReset={resetAll}
              examCount={examLog.length}
              onOpenExamLog={() => selectView('examlog')}
              weak={weakness}
              onPracticeWeak={practiceWeak}
            />
          )}
        </div>
      </div>

      {sideOpen ? (
        <SidePanel
          view={st.view}
          streak={streak}
          done={doneCount}
          total={ALL_ITEMS.length}
          starCount={starCount}
          todoCount={todoCount}
          examCount={examLog.length}
          onClose={closeSide}
          onSelectView={selectView}
          onReviewFilter={openReview}
          onOpenChangelog={() => {
            setSideOpen(false);
            setChangelogOpen(true);
          }}
          onOpenInfo={(kind) => {
            setSideOpen(false);
            setInfoKind(kind);
          }}
        />
      ) : null}

      {changelogOpen ? <ChangelogDialog onClose={() => setChangelogOpen(false)} /> : null}
      {infoKind ? <InfoDialog initial={infoKind} onClose={() => setInfoKind(null)} /> : null}

      <Toast text={toast ? toast.text : null} />
    </>
  );
}
