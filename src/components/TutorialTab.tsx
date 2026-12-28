import { Fragment, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import {
  categoriesForMode,
  findLesson,
  lessonSets,
  lessonsForMode,
  meSide,
  modeHasBuiltin,
  pickSetIndex,
  TUTORIAL_MODES,
  TUTORIAL_SOON_NOTE,
  TUTORIAL_USER_ONLY_NOTE,
  type TutorialCategory,
  type TutorialModeId,
  type TutorialVariant,
} from '../data/tutorial';
import {
  cleanSongTitle,
  customSongIds,
  fillMissingTranslations,
  itemNoun,
  customItemCountFor,
  customVariantsFor,
  myCategoriesOf,
  mySongsOf,
  renameCustomSong,
} from '../lib/customSongs';
import { lineNote } from '../lib/line-note';
import { isTutDone, loadCustomSongs, removeCustomSong, type CustomSong } from '../lib/storage';
import { customModesFor } from '../lib/types';
import { IconClose, IconRepeat } from './Icons';
import { nextLesson, sitIdOfLesson, type NextLessonInfo } from '../lib/tutorialProgress';
import { prepareTutorialQuiz } from '../lib/quiz';
import { practiceQuizzes } from '../lib/practice';
import { speechBudget, stopSpeak, type SpeakOptions } from '../lib/tts';
import AddCategoryDialog from './AddCategoryDialog';
import AddSongDialog from './AddSongDialog';
import AiGenerateDialog from './AiGenerateDialog';
import OpicSurveyDialog from './OpicSurveyDialog';
import { loadOpicSurvey, surveyGroups, type OpicSurveyAnswers } from '../lib/opicSurvey';
import { buildOpicExamSet, loadOpicExamSet, opicExamVariant, saveOpicExamSet, type OpicExamItem } from '../lib/opicExamSet';
import type { ExistingScript, GeneratedLine, GeneratedQuiz } from '../lib/aiScript';
import SceneArt from './SceneArt';
import { pickRandomLesson } from '../lib/difficulty';

/* v3.4.0 — 3단계 이름을 '개념' 대신 '다이얼로그' 로 (실제로 보는 것이 대화라서)
   v3.6.0 — 실전을 빼고 4단계(모드 → 카테고리 → 다이얼로그 → 연습)로. 학습 완료는 마지막 연습을 마치면 저장한다 */
const STEP_LABELS = ['유형', '카테고리', '다이얼로그', '연습'];

interface TutorialTabProps {
  mode: TutorialModeId | null;
  /** 관광여행 카테고리 id · OPIC 질문 유형 id · 내가 추가한 항목 id */
  catId: string;
  /** OPIC 상황 id */
  sitId: string;
  /** 1 모드 · 2 카테고리 · 3 다이얼로그 · 4 연습 */
  step: number;
  onMode: (mode: TutorialModeId) => void;
  onCat: (catId: string) => void;
  onSit: (sitId: string) => void;
  onStep: (step: number) => void;
  /** 4단계 연습을 끝까지 마쳤을 때 — 레슨 학습 완료 저장 + 🎉 축하 배너 (v3.6.0) */
  onLessonComplete: () => void;
  onSpeak: (text: string, rate: number, opts?: SpeakOptions) => void;
  /** 노래처럼 등록된 구글 계정만 볼 수 있는 모드가 지금 잠겨 있는지 (v3.0.0) */
  songLocked: boolean;
  /** 로그인한 계정 이메일 — 잠금 안내에 쓴다 */
  signedInEmail: string | null;
  /** 잠금 안내에서 ⚙️ 설정으로 보낸다 */
  onOpenSettings: () => void;
  /** 오른쪽 아래 + 로 추가를 누른 순간 — 팝업은 닫히고 해석 붙이기는 백그라운드로 (v3.2.0) */
  onAddItem: (draft: { title: string; lyrics: string; catId?: string; lines?: GeneratedLine[]; quiz?: GeneratedQuiz[] }) => void;
  /** + → '새 카테고리' (v3.3.0) */
  onAddCategory: (title: string) => void;
  /** 내 카테고리 지우기 — 안의 다이얼로그는 각자 한 칸으로 남는다 */
  onDeleteCategory: (id: string) => void;
  /** 방금 만든 항목 id — 그 항목의 대화 세트를 바로 펼친다 (v3.3.0) */
  focusSetId?: string | null;
  /** 내 항목의 제목·해석이 바뀌었을 때 — 공유 표에도 같은 값을 올린다 */
  onItemSaved: (song: CustomSong) => void;
  /** 내 항목을 지웠을 때 — 공유 표에서도 지운다 */
  onItemDeleted: (id: string) => void;
  /** 공유 표를 못 쓸 때(shared_songs.sql 미실행) 보여 줄 한 줄 */
  sharedNote: string | null;
}

/** 유형별 2단계 화면의 제목·설명 */
function stepTwoCopy(mode: TutorialModeId | null): { title: string; sub: string } {
  if (mode === 'life') {
    return {
      title: '어떤 상황으로 연습할까요?',
      sub: '생활영어 — 공항·호텔·식당·길 찾기부터 감정·경험 이야기까지, 상황을 고르면 그 대화가 시작돼요.',
    };
  }
  if (mode === 'feel') {
    return {
      title: '어떤 느낌 흐름으로 연습할까요?',
      sub: '감정 흐름 · 아쉬움 · 주제 전환 중 하나를 고르면 그 흐름의 대화가 시작돼요.',
    };
  }
  if (mode === 'opic') {
    return {
      title: 'OPIc 시험 세트',
      sub: '배경 설문에 맞춰 실제 시험처럼 문제 유형이 순서대로 출제돼요. 난이도에 따라 질문 깊이와 예시 답변 수준도 달라져요.',
    };
  }
  if (mode === 'song') {
    return {
      title: '어떤 곡으로 연습할까요?',
      sub: '곡을 고르면 파트별 가사를 한 줄씩 보며 표현을 익혀요. 내가 넣은 곡은 줄마다 한글 해석과 배울 점이 함께 붙어요.',
    };
  }
  if (mode === 'movie') {
    return {
      title: '어떤 영화 장르로 연습할까요?',
      sub: '공항 재회 · 법정 추리 · 우주선 위기 · 카페 첫 만남 · 회사 발표 다섯 장면 중 하나를 고르면 대화가 시작돼요. 장면마다 다른 대화로 바꿔 볼 수 있어요.',
    };
  }
  if (mode === 'anime') {
    return {
      title: '어떤 애니메이션 장면으로 연습할까요?',
      sub: '마법 학교 입학 · 길드 모험 · 축제 불꽃놀이 · 비밀 아지트 · 스포츠 결승 다섯 장면 중 하나를 고르면 대화가 시작돼요.',
    };
  }
  if (mode === 'fairytale') {
    return {
      title: '어떤 동화로 연습할까요?',
      sub: '토끼와 거북이 · 여우와 포도 · 미운 오리 새끼 · 벌거벗은 임금님 · 개미와 베짱이 · 사자와 생쥐 여섯 편 중 하나를 고르면 이야기 대화가 시작돼요.',
    };
  }
  return {
    title: '여행에서 만나는 상황',
    sub: '10가지 상황 중 하나를 고르면 그 장면의 대화가 시작돼요.',
  };
}

/**
 * 튜토리얼 학습 — 모드 > 카테고리 > 개념 > 연습 > 실전 5단계.
 * 개념은 한 대사씩 넘기며 보고(Prev/Next), 끝까지 보면 중요 표현·문법 설명이 열린다.
 * 한 레슨에 대화 세트가 여러 개면 '다른 대화로 바꾸기'로 개념·연습·실전을 통째로 바꾼다.
 * v3.2.0 — 모든 모드의 카테고리 화면에서 오른쪽 아래 + 로 내 다이얼로그(·노래)를 추가하고,
 * 내가 넣은 항목은 ✏️ 로 제목을 고치고 🗑️ 로 지울 수 있다. 남이 공유한 항목은 배지만 달고 열어 본다.
 */
export default function TutorialTab({
  mode,
  catId,
  sitId,
  step,
  onMode,
  onCat,
  onSit,
  onStep,
  onLessonComplete,
  onSpeak,
  focusSetId,
  songLocked,
  signedInEmail,
  onOpenSettings,
  onAddItem,
  onAddCategory,
  onDeleteCategory,
  onItemSaved,
  onItemDeleted,
  sharedNote,
}: TutorialTabProps) {
  const lesson = findLesson(mode, catId, sitId);
  const categories = categoriesForMode(mode);
  const sets: TutorialVariant[] = useMemo(() => (lesson ? lessonSets(lesson) : []), [lesson]);
  /**
   * 지금 보여 주는 대화 세트. v3.5.6 — 레슨에 들어올 때마다 늘 0번이 아니라
   * 사용 가능한 세트(레슨 + variants + 내가 추가한 다이얼로그) 중 무작위로 하나를 고른다.
   */
  const [setIdx, setSetIdx] = useState(0);
  /** 같은 카테고리 카드를 다시 눌러도 새 대화로 시작하게 하는 신호 (v3.5.6) */
  const [enterSeq, setEnterSeq] = useState(0);
  /** 마지막으로 고른 세트 — 같은 레슨을 다시 열 때 그 번호를 피하려고 (v3.5.6) */
  const lastSet = useRef<{ lessonId: string; idx: number } | null>(null);
  /** 내 다이얼로그 추가 팝업 (v3.1.0 · 모든 모드 v3.2.0) */
  const [addOpen, setAddOpen] = useState(false);
  /** + 를 눌렀을 때 뜨는 두 갈래 (새 카테고리 / 이 카테고리에 다이얼로그) — v3.3.0 */
  const [addMenu, setAddMenu] = useState(false);
  /* v3.6.11 — 다른 단계·유형·카테고리로 옮기면 + 상세 메뉴를 닫는다 */
  useEffect(() => {
    setAddMenu(false);
  }, [step, mode, catId, sitId]);
  /* 메뉴 밖을 누르거나 Esc 를 누르면 닫는다 */
  useEffect(() => {
    if (!addMenu) return;
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest('.fab-menu, .fab-add')) setAddMenu(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAddMenu(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [addMenu]);
  /** 새 카테고리 이름 팝업 */
  const [catOpen, setCatOpen] = useState(false);
  /** + → 'AI 자동생성' 팝업 (v3.6.7) */
  const [aiGenOpen, setAiGenOpen] = useState(false);
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [survey, setSurvey] = useState<OpicSurveyAnswers | null>(() => loadOpicSurvey());
  /* v3.6.15 — OPIc 시험 세트: 설문 기반 순차 출제 (질문 유형·상황 선택 제거) */
  const [examSet, setExamSet] = useState<OpicExamItem[] | null>(() => loadOpicExamSet(loadOpicSurvey()));
  const [examActive, setExamActive] = useState(false);
  /* v3.6.16 — 실전 메뉴에서 설문을 바꿨을 수 있어 OPIc 화면에 들어올 때마다 최신 설문을 다시 읽는다 */
  useEffect(() => {
    if (mode === 'opic' && step === 2) setSurvey(loadOpicSurvey());
  }, [mode, step]);
  /** 다이얼로그를 넣을 카테고리 — + 메뉴에서 고른 값 */
  const [addCatId, setAddCatId] = useState('');
  /** 내 항목을 지우기 전 한 번 묻는 항목 id */
  const [delId, setDelId] = useState<string | null>(null);
  /** 제목을 고치는 중인 항목 id 와 그 입력값 (v3.2.0) */
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  /** 해석을 다시 붙이는 중인 항목 id */
  const [retrying, setRetrying] = useState<string | null>(null);
  /** 목록을 다시 읽게 하는 신호 (추가·삭제·다시 해석·제목 수정) */
  const [, bumpSongs] = useReducer((n: number) => n + 1, 0);
  const [songNote, setSongNote] = useState<string | null>(null);
  /* v3.6.1 — 생활영어(life)는 저장 모드 tour + feel 두 곳에 쌓인 내 항목을 합쳐 보여 준다 */
  const storeModes = mode ? customModesFor(mode) : [];
  const mySongs = mode ? storeModes.flatMap((m) => mySongsOf(m)) : [];
  const mySongIds = useMemo(() => (mode ? storeModes.flatMap((m) => customSongIds(m)) : []), [mode, mySongs]);
  const examVariant = useMemo(
    () => (mode === 'opic' && examActive && examSet ? opicExamVariant(examSet) : null),
    [mode, examActive, examSet],
  );
  const current: TutorialVariant | null =
    examVariant || (sets.length ? sets[Math.min(setIdx, sets.length - 1)] : null);

  /* ---------- 개념: 한 대사씩 ---------- */
  const [lineIdx, setLineIdx] = useState(0);
  /** 말풍선별 열림 — 누르면 그 대사 안에 한글 해석 + 배울 점이 펼쳐진다 */
  const [lineOpen, setLineOpen] = useState<Record<number, boolean>>({});
  /** 대화 목록 스크롤 상자 — 현재 대사가 보이도록 따라 내린다 */
  const dialogBox = useRef<HTMLDivElement | null>(null);
  /* ---------- 연습: 문항별 고른 보기 · 지금 문제 (한 문제씩, v3.6.30) ---------- */
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [quizIdx, setQuizIdx] = useState(0);
  /** 마지막 문제 해설 팝업까지 닫으면 마무리 화면으로 넘어간다 */
  const [practiceFinished, setPracticeFinished] = useState(false);
  /* ---------- 개념: 전체 듣기(자동 재생) ---------- */
  const [playing, setPlaying] = useState(false);
  /** 재생 세대 — 정지하거나 화면이 바뀌면 올려서 진행 중인 타이머·콜백을 무효로 만든다 */
  const playRun = useRef(0);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lessonId = lesson ? lesson.id : '';
  useEffect(() => {
    const focus = focusSetId ? sets.findIndex((set) => set.id === focusSetId) : -1;
    /* v3.5.6 — 방금 만든 항목(focusSetId)이 아니면 새 레슨마다 무작위 세트로 시작한다.
       같은 레슨을 다시 열었을 때는 직전 세트를 피해 또 같은 대화가 나오지 않게 한다. */
    const avoid = lastSet.current && lastSet.current.lessonId === lessonId ? lastSet.current.idx : undefined;
    const pick = focus >= 0 ? Math.min(focus, sets.length - 1) : pickSetIndex(sets.length, avoid);
    setSetIdx(pick);
    lastSet.current = { lessonId, idx: pick };
    setLineIdx(0);
    setLineOpen({});
    setPicks({});
    setQuizIdx(0);
    setPracticeFinished(false);
    setDelId(null);
    setEditId(null);
    // 방금 만든 항목(focusSetId)이 있으면 그 세트를 펼친다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, focusSetId, enterSeq]);

  /**
   * 레슨을 새로 연다 (v3.5.6) — 카테고리 카드를 고를 때마다 새 대화 세트로 시작한다.
   * 이미 그 카테고리면 lessonId 가 그대로라 enterSeq 로 위 효과를 한 번 더 돌린다.
   */
  const enterLesson = (nextCatId: string) => {
    if (nextCatId === catId) setEnterSeq((n) => n + 1);
  };

  /**
   * OPIc 시험 세트 시작 (v3.6.15 · v3.6.16) — 설문이 없으면 설문부터.
   * 시작할 때마다 최신 배경 설문을 기준으로 다이얼로그를 다시 출제한다
   * (저장해 둔 지난 세트나 다른 메뉴에서 바꾼 설문 이전 세트를 이어 쓰지 않는다).
   */
  const startExamSet = () => {
    const latest = loadOpicSurvey();
    setSurvey(latest);
    if (!latest) {
      setSurveyOpen(true);
      return;
    }
    stopPlay();
    const items = buildOpicExamSet(latest);
    saveOpicExamSet(latest, items);
    setExamSet(items);
    setExamActive(true);
    /* 학습 완료 기록은 기존 OPIc 레슨 자리에 남긴다 */
    onCat('desc');
    onSit('home');
    setLineIdx(0);
    setLineOpen({});
    setPicks({});
    setQuizIdx(0);
    setPracticeFinished(false);
    onStep(3);
  };

  /** 말풍선 하나가 열려 있는지 — 누를 때마다 뒤집힌다 (한글 + 배울 점) */
  const openOf = (i: number) => Boolean(lineOpen[i]);
  const toggleLine = (i: number) => setLineOpen((prev) => ({ ...prev, [i]: !prev[i] }));

  const clearSafety = useCallback(() => {
    if (safetyRef.current !== null) {
      clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  }, []);

  /** 자동 재생을 멈춘다 (정지 버튼·대사 이동·다른 대화·화면 이동) */
  const stopPlay = useCallback(() => {
    playRun.current += 1;
    clearSafety();
    stopSpeak();
    setPlaying(false);
  }, [clearSafety]);

  /* 화면이 사라지면 읽던 음성도 멈춘다 */
  useEffect(
    () => () => {
      playRun.current += 1;
      clearSafety();
      stopSpeak();
    },
    [clearSafety],
  );

  const dialogLines = current ? current.dialog : [];
  /* v3.2.0 — 내가 넣은 다이얼로그는 첫 화자가 왼쪽, 두 번째 화자가 내 쪽(오른쪽)이다 */
  const mySide = current ? current.mySide || meSide(current.roles) : 'A';

  /** 한 말풍선을 읽고 다음 말풍선까지 쉬는 시간 (v3.3.0 — 약 1초) */
  const LINE_PAUSE_MS = 1000;

  /** idx 번째 대사부터 끝까지 차례로 읽는다 — 한 대사가 끝나면 1초 쉬고 다음 대사로 넘어간다 */
  const playFrom = useCallback(
    (idx: number, run: number) => {
      if (run !== playRun.current) return;
      if (!current || idx >= current.dialog.length) {
        setPlaying(false);
        clearSafety();
        return;
      }
      setLineIdx(idx);
      setLineOpen({});
      const line = current.dialog[idx];
      clearSafety();
      // 끝 이벤트가 오지 않는 기기를 위해 문장 길이만큼 기다렸다가 다음으로 넘긴다.
      safetyRef.current = setTimeout(() => {
        if (run !== playRun.current) return;
        playFrom(idx + 1, run);
      }, speechBudget(line.en) + 900);
      /* 다음 말풍선은 1초 뒤에 — 정지 버튼을 누르면 이 대기 타이머도 함께 취소된다 */
      const nextIn = () => {
        if (run !== playRun.current) return;
        clearSafety();
        safetyRef.current = setTimeout(() => {
          if (run !== playRun.current) return;
          safetyRef.current = null;
          playFrom(idx + 1, run);
        }, LINE_PAUSE_MS);
      };
      onSpeak(line.en, 1, {
        onEnd: nextIn,
        onError: () => {
          if (run === playRun.current) stopPlay();
        },
      });
    },
    [clearSafety, current, onSpeak, stopPlay],
  );

  const startPlay = useCallback(() => {
    if (!current || !current.dialog.length) return;
    playRun.current += 1;
    const run = playRun.current;
    setPlaying(true);
    setLineIdx(0);
    setLineOpen({});
    playFrom(0, run);
  }, [current, playFrom]);

  /* v3.3.0 — 연습은 언제나 5문항 (손으로 쓴 문항 + 대사에서 만든 문항) */
  const quiz = useMemo(() => prepareTutorialQuiz(current ? practiceQuizzes(current) : []), [current]);

  /* v3.6.0 — 4단계 연습을 모두 풀면 그 레슨은 학습 완료 (예전 5단계 실전 제출 자리).
     완료 저장은 App.onLessonComplete 가 맡고, 여기서는 🎉 축하 배너를 2.8초 보여 준다. */
  const answeredCount = quiz.filter((_, i) => picks[i] !== undefined).length;
  /* v3.6.30 — 한 문제씩 풀고 답을 고르면 해설 팝업이 뜬다. 마지막 팝업을 닫아야 마무리다 */
  const practiceDone = step === 4 && quiz.length > 0 && practiceFinished;
  const quizItem = quiz[Math.min(quizIdx, Math.max(quiz.length - 1, 0))];
  const quizPicked = picks[quizIdx];
  const quizPopupOpen = step === 4 && !practiceFinished && Boolean(quizItem) && quizPicked !== undefined;
  const quizCorrect = quizPopupOpen && quizPicked === quizItem.answer;
  const advanceQuiz = useCallback(() => {
    if (quizIdx < quiz.length - 1) setQuizIdx(quizIdx + 1);
    else setPracticeFinished(true);
  }, [quizIdx, quiz.length]);
  /* 해설 팝업이 열리면 배경 스크롤을 잠그고 Esc로 닫는다 (닫으면 다음 문제) */
  useEffect(() => {
    if (!quizPopupOpen) return;
    document.body.classList.add('is-locked');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') advanceQuiz();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [quizPopupOpen, advanceQuiz]);
  const [showCheer, setShowCheer] = useState(false);
  const practiceFired = useRef<string>('');
  useEffect(() => {
    if (!practiceDone || !lesson) return;
    const key = lesson.id + ':' + setIdx + ':' + enterSeq;
    if (practiceFired.current === key) return;
    practiceFired.current = key;
    onLessonComplete();
    setShowCheer(true);
    const timer = window.setTimeout(() => setShowCheer(false), 2800);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [practiceDone, step, lesson?.id, setIdx, enterSeq]);
  const atLastLine = Boolean(current) && lineIdx >= dialogLines.length - 1;
  /* v3.0.0 — 개념 화면 아래 '중요 표현·문법' 카드는 없앴다.
     설명은 말풍선을 눌렀을 때 그 안에서만(한글 해석 + 파란 설명) 보여 준다. */
  /* v3.0.1 — 노래도 다른 모드와 똑같이 1번째 줄부터 한 줄씩 펼친다.
     (가사가 길다고 처음부터 전부 펼치던 예외 분기를 없앴다) */
  const shownCount = lineIdx + 1;

  /* 대화가 길어 상자 안에서 스크롤될 때 — 지금 대사가 보이도록 따라 내린다 */
  useEffect(() => {
    const box = dialogBox.current;
    if (!box) return;
    const fresh = box.querySelector('.is-fresh') as HTMLElement | null;
    if (!fresh) return;
    const top = fresh.offsetTop - box.clientHeight / 2;
    if (top > 0) box.scrollTop = top;
  }, [lineIdx]);

  /** 같은 레슨 안에서 대화 세트 바꾸기 — 지금 세트를 뺀 나머지 중에서 무작위로 고른다 (v3.5.6) */
  const switchSet = () => {
    if (sets.length < 2) return;
    stopPlay();
    const now = Math.min(setIdx, sets.length - 1);
    const next = pickSetIndex(sets.length, now);
    setSetIdx(next);
    /* 다음에 이 레슨을 다시 열 때도 방금 본 세트는 피한다 (v3.5.6) */
    lastSet.current = { lessonId, idx: next };
    setLineIdx(0);
    setLineOpen({});
    setPicks({});
    setQuizIdx(0);
    setPracticeFinished(false);
  };

  /** 지금 레슨을 뺀 다른 다이얼로그(레슨) 후보 */
  const otherDialogs = mode ? lessonsForMode(mode).filter((item) => item.id !== lessonId) : [];

  /**
   * 다이얼로그 변경(🔄): 이 모드의 레슨 풀에서 무작위로 고른다.
   * 지금 보고 있는 레슨은 빼고 고르며, 후보가 그것뿐이면 같은 레슨의 다른 대화 세트로 바꾼다.
   */
  const changeDialog = () => {
    if (!mode) return;
    stopPlay();
    /* OPIc 시험 세트에서는 🔄 가 새 세트 다시 뽑기 */
    if (mode === 'opic' && examActive) {
      startExamSet();
      return;
    }
    const next = pickRandomLesson(mode, 'all', lessonId);
    if (next && next.id !== lessonId) {
      const nextSit = sitIdOfLesson(next);
      onSit(nextSit);
      onCat(next.catId);
      /* 같은 카테고리 안의 다른 레슨(OPIc 같은 유형의 다른 상황 등)이면 입장 효과를 한 번 더 돌린다 */
      if (next.catId === catId) setEnterSeq((n) => n + 1);
      setLineIdx(0);
      setLineOpen({});
      setPicks({});
    setQuizIdx(0);
    setPracticeFinished(false);
      return;
    }
    switchSet();
  };

  const goNextStep = () => {
    stopPlay();
    /* OPIc 카테고리에서 다음 단계 = 시험 세트 시작 */
    if (mode === 'opic' && step === 2 && !examActive) {
      startExamSet();
      return;
    }
    onStep(Math.min(4, step + 1));
  };

  const goStep = (n: number) => {
    stopPlay();
    onStep(n);
  };

  const canNext = step === 1 ? Boolean(mode) : step === 2 ? (mode === 'opic' ? Boolean(survey) : Boolean(lesson)) : true;

  /**
   * 다이얼로그 변경 — 오른쪽 위 아이콘 하나 (aria-label·title 로 뜻을 남긴다).
   * v3.6.1 — 🔄 이모지 대신 선 아이콘(IconRepeat)을 정중앙에 두고,
   * 다른 다이얼로그가 있거나 같은 레슨의 세트가 여러 개일 때 보여 준다.
   * 클래스 이름도 set-btn → dialog-change 로 (설정 팝업의 .set-btn 과 겹쳐 패딩·너비가 어긋나던 문제 수정).
   */
  const setSwitch = (compact: boolean) =>
    otherDialogs.length > 0 || sets.length > 1 ? (
      <div className={'set-switch' + (compact ? ' is-compact' : '')}>
        <button
          className={'q-ico dialog-change' + (compact ? ' is-compact' : '')}
          type="button"
          aria-label="다이얼로그 변경"
          title={otherDialogs.length ? '다이얼로그 변경 — 다른 다이얼로그 무작위로' : '다른 대화로 바꾸기'}
          onClick={changeDialog}
        >
          <IconRepeat className="dialog-change-ico" />
        </button>
      </div>
    ) : null;

  /** 해석 다시 — 번역이 비어 있는 줄만 채운다 (v3.1.0) */
  const retryTranslation = async (id: string) => {
    const song = loadCustomSongs().find((s) => s.id === id);
    if (!song || retrying) return;
    setRetrying(id);
    setSongNote(null);
    try {
      const next = await fillMissingTranslations(song);
      onItemSaved(next);
      setSongNote(
        next.pending > 0
          ? `해석 ${next.pending}줄은 아직 붙지 않았어요. 잠시 뒤 🔁 를 다시 눌러 주세요.`
          : `해석을 모두 붙였어요 — ${next.title}`,
      );
    } catch {
      setSongNote('해석을 다시 붙이지 못했어요. 잠시 뒤 다시 시도해 주세요.');
    }
    setRetrying(null);
    bumpSongs();
  };

  /** 제목만 고치기 — 본문·해석은 그대로 두고 title 만 바꾼다 (v3.2.0) */
  const saveTitle = (id: string) => {
    const itemMode = storeModes[0] || 'song';
    const clean = cleanSongTitle(editTitle, itemMode);
    const next = renameCustomSong(id, clean, itemMode);
    setEditId(null);
    if (!next) return;
    onItemSaved(next);
    setSongNote('제목을 “' + next.title + '”(으)로 바꿨어요.');
    bumpSongs();
  };

  /** 내 항목 지우기 — 한 번 더 묻고 지운다 (되돌릴 수 없다) */
  const deleteSong = (id: string) => {
    removeCustomSong(id);
    onItemDeleted(id);
    setDelId(null);
    setSongNote('내 ' + itemNoun(storeModes[0] || 'song') + '를 지웠어요.');
    bumpSongs();
  };

  const copy = stepTwoCopy(mode);
  /* 연습을 마친 뒤 '다음 수업 →'으로 이어 갈 레슨 */
  const nextUp: NextLessonInfo | null = nextLesson(mode, catId || null, 'all');
  const startLesson = (info: NextLessonInfo) => {
    stopPlay();
    onMode(info.mode);
    onCat(info.lesson.catId);
    onSit(info.sitId);
    onStep(3);
  };
  const catLessonsOf = (id: string) =>
    mode ? lessonsForMode(mode).filter((lessonItem) => lessonItem.catId === id || lessonItem.id === id) : [];
  const builtinCats = categories.filter((c) => !c.mine && !c.shared);
  const ownCats = categories.filter((c) => c.mine || c.shared);
  const addLabel = mode === 'song' ? '내 노래 추가' : '내 다이얼로그 추가';

  /** 카테고리 카드 하나 — 내 항목이면 ✏️·🗑️ 도구와 확인 창을 함께 그린다 */
  const catCard = (c: TutorialCategory) => {
    const mine = Boolean(c.mine) && mySongIds.indexOf(c.id) >= 0;
    const catLessons = catLessonsOf(c.id);
    /* 상황별 다이얼로그 수치 (v3.6.10) — 전체는 기록 메뉴와 같은 기준(레슨 1개 + 다른 대화 세트,
       기본 카테고리에 넣은 내·공유 다이얼로그 포함), 푼 개수는 완료한 레슨의 세트 수 */
    const extraSets = !c.mine && !c.shared && mode ? storeModes.flatMap((m) => customVariantsFor(m, c.id)) : [];
    const catTotal = catLessons.reduce((n, lessonItem) => n + lessonSets(lessonItem).length, 0) + extraSets.length;
    const catDone =
      catLessons
        .filter((lessonItem) => isTutDone(lessonItem.id))
        .reduce((n, lessonItem) => n + lessonSets(lessonItem).length, 0) +
      extraSets.filter((set) => set.id && isTutDone(set.id)).length;
    const catAllDone = catTotal > 0 && catDone === catTotal;
    const allMine = mode ? [...storeModes.flatMap((m) => myCategoriesOf(m)), ...mySongs] : [];
    const mineSong = mine ? allMine.find((s) => s.id === c.id) || null : null;
    /** 내가 만든 빈 카테고리(이름표)인지 — 안의 다이얼로그가 여럿일 수 있다 (v3.3.0) */
    const mineCat = Boolean(mineSong && mineSong.isCategory);
    const inner = (
      <>
        <span className="cat-ico" aria-hidden="true">
          {c.icon}
        </span>
        <b>{c.label}</b>
        {mine ? <span className="cat-mine-badge">{c.badge || '내 항목'}</span> : null}
        {c.shared ? <span className="cat-shared-badge">{c.badge || '공유된 항목'}</span> : null}
        <span className="cat-count" aria-label={`푼 다이얼로그 ${catDone}개 / 전체 ${catTotal}개`}>
          {catDone}/{catTotal}
        </span>
        <span className="cat-mark" aria-hidden="true">
          {catAllDone ? '✅' : ''}
        </span>
      </>
    );
    const button = (
      <button
        key={c.id}
        type="button"
        className={
          'cat-card' +
          (mine ? ' is-mine' : '') +
          (c.shared ? ' is-shared' : '') +
          (catId === c.id ? ' is-on' : '') +
          (catAllDone ? ' is-done' : '')
        }
        onClick={() => {
          setExamActive(false);
          enterLesson(c.id);
          onCat(c.id);
          /* 빈 카테고리(다이얼로그 0개)를 누르면 그 카테고리에 다이얼로그를 넣는 팝업을 연다 */
          const empties = mode ? storeModes.reduce((n, m) => n + customItemCountFor(m, c.id), 0) : 0;
          if (mineCat && empties === 0) {
            setAddCatId(c.id);
            setAddOpen(true);
            return;
          }
          onStep(3);
        }}
      >
        {inner}
      </button>
    );
    if (!mine && !c.shared) return button;
    return (
      <div className="cat-card-wrap" key={c.id}>
        {button}
        {mine ? (
          <div className="cat-tools">
            {mineSong && mineSong.pending > 0 ? (
              <button
                className="cat-tool"
                type="button"
                aria-label="해석 다시 붙이기"
                title="해석 다시 붙이기"
                disabled={retrying === c.id}
                onClick={() => void retryTranslation(c.id)}
              >
                {retrying === c.id ? '⏳' : '🔁'}
              </button>
            ) : null}
            <button
              className="cat-tool cat-tool-edit"
              type="button"
              aria-label="제목 수정"
              title="제목 수정"
              onClick={() => {
                setDelId(null);
                setEditId(editId === c.id ? null : c.id);
                setEditTitle(mineSong ? mineSong.title : c.label);
              }}
            >
              ✏️
            </button>
            <button
              className="cat-tool cat-tool-del"
              type="button"
              aria-label={mineCat ? '카테고리 삭제' : '내 ' + itemNoun(storeModes[0] || 'song') + ' 삭제'}
              title={mineCat ? '카테고리 삭제' : '내 ' + itemNoun(storeModes[0] || 'song') + ' 삭제'}
              onClick={() => {
                setEditId(null);
                setDelId(delId === c.id ? null : c.id);
              }}
            >
              🗑️
            </button>
          </div>
        ) : null}
        {mine && delId === c.id ? (
          <div className="cat-del-ask" role="status">
            <span>{mineCat ? '이 카테고리를 지울까요? 안의 다이얼로그는 그대로 남아요.' : '이 ' + itemNoun(storeModes[0] || 'song') + '를 지울까요?'}</span>
            <button
              className="cat-del-yes"
              type="button"
              onClick={() => {
                if (mineCat) {
                  onDeleteCategory(c.id);
                  setDelId(null);
                  setSongNote('카테고리를 지웠어요.');
                  bumpSongs();
                  return;
                }
                deleteSong(c.id);
              }}
            >
              지우기
            </button>
            <button className="cat-del-no" type="button" onClick={() => setDelId(null)}>
              취소
            </button>
          </div>
        ) : null}
        {mine && editId === c.id ? (
          <div className="cat-edit-ask" role="dialog" aria-label="제목 수정">
            <label className="cat-edit-label" htmlFor={'editTitle-' + c.id}>
              제목
            </label>
            <input
              id={'editTitle-' + c.id}
              className="cat-edit-input"
              type="text"
              maxLength={40}
              value={editTitle}
              onChange={(event) => setEditTitle(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  saveTitle(c.id);
                }
                if (event.key === 'Escape') setEditId(null);
              }}
            />
            <div className="cat-edit-acts">
              <button className="cat-del-yes" type="button" onClick={() => saveTitle(c.id)}>
                저장
              </button>
              <button className="cat-del-no" type="button" onClick={() => setEditId(null)}>
                취소
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  };

  /* ---------- + 메뉴 (v3.3.0) — 새 카테고리 / 이 카테고리에 다이얼로그 ---------- */
  /* 카테고리 고르기 = 기본 카테고리 + 내가 만든 카테고리 (항목 하나짜리 카드는 뺀다) — v3.3.0
     노래 모드는 원곡 카테고리(Queen) 대신 내 카테고리만 고른다. */
  const catOptions = categories
    .filter((c) => (c.mine ? Boolean(c.category) : !c.shared))
    .filter((c) => (mode === 'song' ? Boolean(c.mine) : true))
    .map((c) => ({ id: c.id, label: c.label }));
  const builtinIds = categories.filter((c) => !c.mine && !c.shared).map((c) => c.id);
  const defaultAddCat = catOptions.some((c) => c.id === catId) ? catId : builtinIds[0] || (catOptions[0] ? catOptions[0].id : '');
  const openAddDialog = (target: string) => {
    setAddCatId(target);
    setAddMenu(false);
    setAddOpen(true);
  };
  /** 그 카테고리에 이미 있는 스크립트 전부 — AI 자동생성 중복 방지용 (v3.6.7) */
  const scriptsForCategory = (targetCatId: string): ExistingScript[] => {
    if (!mode) return [];
    const out: ExistingScript[] = [];
    const seen = new Set<string>();
    const push = (title: string, scene: string, lines: string[]) => {
      const key = title + '|' + (lines[0] || '');
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ title, scene, lines });
    };
    lessonsForMode(mode)
      .filter((item) => item.catId === targetCatId || item.id === targetCatId)
      .forEach((item) => lessonSets(item).forEach((set) => push(set.title, set.scene, set.dialog.map((d) => d.en))));
    storeModes
      .flatMap((m) => customVariantsFor(m, targetCatId))
      .forEach((set) => push(set.title, set.scene, set.dialog.map((d) => d.en)));
    mySongs
      .filter((song) => song.catId === targetCatId)
      .forEach((song) => push(song.title, '', song.lines.map((line) => line.en)));
    return out;
  };
  const modeLabel = TUTORIAL_MODES.find((m) => m.id === mode)?.label || '생활영어';
  const fabMenu = (
    <>
      {addMenu ? (
        <div className="fab-menu" role="menu" aria-label="추가">
          {/* OPIc은 새 카테고리·다이얼로그 추가 없이 AI 자동생성만 (v3.6.37) */}
          {mode === 'opic' ? null : (
            <>
              <button
                className="fab-item"
                type="button"
                role="menuitem"
                onClick={() => {
                  setAddMenu(false);
                  setCatOpen(true);
                }}
              >
                🗂 새 카테고리
              </button>
              <button className="fab-item" type="button" role="menuitem" onClick={() => openAddDialog(defaultAddCat)}>
                {mode === 'song' ? '🎵 이 카테고리에 노래' : '💬 이 카테고리에 다이얼로그'}
              </button>
            </>
          )}
          <button
            className="fab-item"
            type="button"
            role="menuitem"
            onClick={() => {
              setAddMenu(false);
              setAiGenOpen(true);
            }}
          >
            ✨ AI 자동생성
          </button>
        </div>
      ) : null}
      <button
        className="fab-add"
        type="button"
        aria-label={addLabel}
        title={addLabel}
        aria-expanded={addMenu}
        onClick={() => setAddMenu((v) => !v)}
      >
        <span aria-hidden="true">+</span>
      </button>
    </>
  );

  return (
    <section id="tab-course">
      {/* ---------- 스텝퍼 ---------- */}
      <ol className="stepper" aria-label="학습 단계">
        {STEP_LABELS.map((rawLabel, i) => {
          /* v3.6.16 — OPIc은 카테고리 선택이 없어 2단계를 '시험 세트'로 부른다 */
          const label = mode === 'opic' && i === 1 ? '시험 세트' : rawLabel;
          const n = i + 1;
          const state = n === step ? ' is-now' : n < step ? ' is-done' : '';
          return (
            <li key={label} className={'step-unit' + state}>
              <button
                type="button"
                className="step-btn"
                aria-current={n === step ? 'step' : undefined}
                disabled={n > step}
                onClick={() => goStep(n)}
              >
                <span className="step-num">{n < step ? '✓' : n}</span>
                <span className="step-lb">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* ---------- 1단계: 모드 ---------- */}
      {step === 1 && (
        <div className="card course-card">
          <h2 className="course-h">어떤 상황으로 연습할까요?</h2>
          {/* v3.6.1 — 모드(상황 선택) 카드를 1열 목록으로: 왼쪽 아이콘 · 가운데 이름/설명 · 오른쪽 진행률/화살표 */}
          <div className="mode-cards" role="list">
            {TUTORIAL_MODES.map((m) => {
              const locked = m.id === 'song' && songLocked;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="listitem"
                  className={
                    'mode-card' +
                    (mode === m.id ? ' is-on' : '') +
                    (locked ? ' is-locked' : '') +
                    (m.builtin ? '' : ' is-user-only')
                  }
                  aria-describedby={locked ? 'modeLockNote' : undefined}
                  onClick={() => {
                    /* 이미 고른 모드를 다시 누르면 바로 다음 단계로 (내 다이얼로그를 만들러 가는 길) */
                    if (mode === m.id) {
                      onStep(2);
                      return;
                    }
                    onMode(m.id);
                  }}
                >
                  <span className="mode-ico" aria-hidden="true">
                    {m.icon}
                  </span>
                  <span className="mode-txt">
                    <b>{m.label}</b>
                  </span>
                  {locked ? (
                    <span className="mode-lock-badge" aria-hidden="true">
                      🔒
                    </span>
                  ) : null}
                  {m.builtin ? null : <span className="mode-soon-badge">내 다이얼로그</span>}
                  <span className="mode-chev" aria-hidden="true">
                    ›
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mode-soon-note" id="modeSoonNote" role="status" aria-live="polite">
            {mode && !modeHasBuiltin(mode) ? `${TUTORIAL_SOON_NOTE} ${TUTORIAL_USER_ONLY_NOTE}` : ''}
          </p>
        </div>
      )}

      {/* ---------- 2단계: 카테고리 ---------- */}
      {step === 2 && mode && mode !== 'opic' && (
        <div className="card course-card">
          <h2 className="course-h">{copy.title}</h2>

          {/* + 로 추가한 뒤의 상태 한 줄 (v3.2.0) */}
          <div className="my-song-bar">
            {songNote ? (
              <span className="my-song-status" role="status">
                {songNote}
              </span>
            ) : null}
            {sharedNote ? (
              <span className="my-song-shared-note" role="status">
                {sharedNote}
              </span>
            ) : null}
          </div>

          {/* 원곡(등록된 계정만)을 아직 못 보는 상태 — 내 항목은 그대로 쓸 수 있다 */}
          {mode === 'song' && songLocked ? (
            <div className="mode-lock mode-lock-inline" id="modeLockNote" role="status" aria-live="polite">
              <b className="mode-lock-h">🔒 등록된 구글 계정만 볼 수 있는 콘텐츠예요.</b>
              <p className="mode-lock-p">
                {signedInEmail
                  ? `${signedInEmail} 계정은 아직 등록 명단에 없어요. ⚙️ 설정에서 등록된 구글 계정으로 로그인하면 원곡 레슨도 볼 수 있어요. 내가 추가한 노래는 지금 바로 학습할 수 있어요.`
                  : '⚙️ 설정에서 구글 로그인하면 원곡 레슨도 볼 수 있어요. 내가 추가한 노래는 지금 바로 학습할 수 있어요.'}
              </p>
              <button type="button" className="mode-lock-btn" onClick={onOpenSettings}>
                ⚙️ 설정에서 구글 로그인
              </button>
            </div>
          ) : null}

          {builtinCats.length ? (
            <div className="cat-grid">{builtinCats.map(catCard)}</div>
          ) : null}

          {ownCats.length ? (
            <>
              <h3 className="cat-group-h">{mode === 'song' ? '내 곡 · 공유된 곡' : '내 다이얼로그 · 공유된 다이얼로그'}</h3>
              <div className="cat-grid">{ownCats.map(catCard)}</div>
            </>
          ) : null}

          {/* 오른쪽 아래 동그란 + — 두 갈래 메뉴 (v3.3.0) */}
          {fabMenu}
        </div>
      )}

      {step === 2 && mode === 'opic' && (
        <div className="card course-card">
          <h2 className="course-h">{copy.title}</h2>

          {/* v3.6.36 — 설문 다시 하기 버튼은 오른쪽 상단, 설문 내용은 항목별로 정렬해 보여 준다 */}
          <div className="opic-survey-bar">
            <div className="opic-survey-bar-head">
              <b>🎯 OPIc 배경 설문</b>
              <button className="btn soft opic-survey-redo" type="button" onClick={() => setSurveyOpen(true)}>
                {survey ? '설문 다시 하기' : '설문 설정하기'}
              </button>
            </div>
            {survey ? (
              <dl className="opic-survey-groups">
                {surveyGroups(survey).map((g) => (
                  <div key={g.label} className="opic-survey-group">
                    <dt>{g.label}</dt>
                    <dd>
                      {g.values.map((v) => (
                        <span key={v} className="opic-survey-chip">{v}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="opic-survey-empty">실제 시험처럼 설문에 답하면 고른 항목에 맞춰 질문이 출제돼요.</p>
            )}
          </div>

          {/* v3.6.15 — 질문 유형·상황 선택을 없애고 설문 기반 시험 세트를 순차 출제한다 */}
          <div className="opic-set-box">
            <p className="opic-set-lead">
              {survey
                ? `난이도 ${(survey.difficulty || ['5'])[0]} · 총 ${Number((survey.difficulty || ['5'])[0]) <= 2 ? 12 : 15}문항 — 자기소개부터 비교·이슈까지 실제 시험 순서대로 나와요. 주제는 설문에서 고른 항목 중에서 무작위로 뽑히고, 난이도에 따라 질문 깊이와 예시 답변 길이도 달라져요. 시작할 때마다 배경 설문을 기준으로 다시 출제돼요.`
                : '먼저 배경 설문을 하면, 고른 항목에 맞춰 실제 시험 순서대로 질문이 출제돼요.'}
            </p>
            <ol className="opic-set-seq" aria-label="출제 순서">
              <li>Q1 자기소개</li>
              <li>Q2~4 설문 주제 콤보 (묘사·루틴·과거 경험)</li>
              <li>Q5~7 설문 주제 콤보</li>
              <li>Q8~10 돌발 주제 콤보</li>
              <li>Q11~13 롤플레이 (질문하기·문제 해결·관련 경험)</li>
              {survey && Number((survey.difficulty || ['5'])[0]) > 2 ? <li>Q14 비교·변화 · Q15 사회 이슈</li> : null}
            </ol>
          </div>

          {/* v3.6.35 — OPIc 시험 세트 화면에도 오른쪽 아래 + 추가 메뉴를 보여 준다.
              새 카테고리·이 카테고리에 다이얼로그·AI 자동생성을 다른 유형과 똑같이 쓸 수 있다 */}
          {fabMenu}
        </div>
      )}

      {/* ---------- 3단계: 개념 ---------- */}
      {step === 3 && current && (
        <>
          <div className="card course-card scene-card is-art-bg">
            <div className="scene-art-bg" aria-hidden="true">
              <SceneArt id={current.art} />
            </div>
            <div className="speak-bar" aria-hidden="true">
              <span
                style={{
                  width:
                    Math.round(
                      ((Math.min(lineIdx, dialogLines.length - 1) + 1) / Math.max(dialogLines.length, 1)) * 100,
                    ) + '%',
                }}
              />
            </div>

            {/* 한 줄 — 왼쪽: 상황 설명·제목 / 오른쪽: ▶⏹ 전체 듣기 · 🔄 다른 대화 */}
            <div className="scene-top">
              <div className="scene-top-txt">
                <p className="scene-title">{current.title}</p>
                <span className="dialog-progress" aria-live="polite">
                  {Math.min(lineIdx, dialogLines.length - 1) + 1} / {dialogLines.length}
                </span>
              </div>
              <div className="dialog-tools">
                <button
                  className={'q-ico dialog-play-btn' + (playing ? ' is-on' : '')}
                  type="button"
                  aria-pressed={playing}
                  aria-label={playing ? '전체 듣기 정지' : '전체 듣기'}
                  title={playing ? '전체 듣기 정지' : '전체 듣기'}
                  onClick={() => (playing ? stopPlay() : startPlay())}
                >
                  {playing ? '⏹' : '▶'}
                </button>
                {setSwitch(true)}
              </div>
            </div>

            <div className="turn-dialog is-scroll" ref={dialogBox}>
              {dialogLines.slice(0, shownCount).map((line, i) => {
                const isMe = line.who === mySide;
                const name = line.speaker || current.roles[line.who === 'B' ? 'b' : 'a'];
                const fresh = i === lineIdx;
                const open = openOf(i);
                const note = lineNote(line);
                const partBefore = line.part && line.part !== (i > 0 ? dialogLines[i - 1].part : undefined);
                return (
                  <Fragment key={i}>
                    {partBefore ? (
                      <p className="lyric-part">
                        <span>{line.part}</span>
                      </p>
                    ) : null}
                    {/* v3.6.1 — 누르면 커지던 확대 상태(is-open)를 없앴다. 해설은 .bubble.is-ko-open 으로만 펼친다 */}
                    <div
                      className={'bubble-row' + (isMe ? ' is-me' : ' is-you') + (fresh ? ' is-fresh' : '')}
                      data-line-open={open ? 'true' : 'false'}
                    >
                      <span className="bubble-who">{name}</span>
                      <div
                        className={'bubble' + (open ? ' is-ko-open' : '')}
                        role="button"
                        tabIndex={0}
                        aria-expanded={open}
                        aria-label={line.en + ' — 해설 ' + (open ? '접기' : '보기')}
                        title={open ? '해설 접기' : '한글 해석과 배울 점 보기'}
                        onClick={() => toggleLine(i)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleLine(i);
                          }
                        }}
                      >
                        <p className="bubble-en">{line.en}</p>
                        {open ? (
                          <>
                            <p className="bubble-ko">{line.ko}</p>
                            <p className="bubble-note">
                              <span className="bubble-note-tag">{note.tag}</span>
                              {note.text}
                            </p>
                          </>
                        ) : null}
                        <span className="bubble-ko-hint" aria-hidden="true">
                          해설
                        </span>
                        <button
                          className="bubble-play"
                          type="button"
                          aria-label="이 대사 듣기"
                          onKeyDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            stopPlay();
                            onSpeak(line.en, 1);
                          }}
                        >
                          🔊
                        </button>
                      </div>
                    </div>
                  </Fragment>
                );
              })}
            </div>

            <div className="turn-nav">
              <button
                className="btn"
                type="button"
                disabled={lineIdx === 0}
                onClick={() => {
                  stopPlay();
                  setLineOpen({});
                  setLineIdx((v) => Math.max(0, v - 1));
                }}
              >
                ‹ Prev
              </button>
              <button
                className="btn primary"
                type="button"
                disabled={atLastLine}
                onClick={() => {
                  stopPlay();
                  setLineOpen({});
                  setLineIdx((v) => Math.min(dialogLines.length - 1, v + 1));
                }}
              >
                Next ›
              </button>
            </div>
          </div>
        </>
      )}

      {/* ---------- 4단계: 연습 — 한 문제씩, 답을 고르면 해설 팝업 (v3.6.30) ---------- */}
      {step === 4 && current && (
        <div className="card course-card">
          <div className="speak-bar" aria-hidden="true">
            <span style={{ width: Math.round((answeredCount / Math.max(quiz.length, 1)) * 100) + '%' }} />
          </div>
          {!practiceFinished && quizItem ? (
            <div className="turn-quiz-wrap">
              <p className="turn-quiz-count" aria-label={`연습 ${quizIdx + 1}번째 문제 / 전체 ${quiz.length}문제`}>
                {quizIdx + 1} / {quiz.length}
              </p>
              <ol className="turn-quiz-list">
                <li key={quizItem.q + '-' + quizIdx} className="turn-quiz">
                  <p className="turn-quiz-q">
                    <span className="note-num">{quizIdx + 1}</span>
                    {quizItem.q}
                  </p>
                  <div className="quiz-options">
                    {quizItem.options.map((opt, oi) => {
                      const answered = quizPicked !== undefined;
                      let cls = 'quiz-opt';
                      if (answered && oi === quizItem.answer) cls += ' is-answer';
                      else if (answered && oi === quizPicked) cls += ' is-wrong';
                      return (
                        <button
                          key={opt + oi}
                          type="button"
                          className={cls}
                          disabled={answered}
                          aria-pressed={answered && oi === quizPicked}
                          onClick={() => setPicks((prev) => ({ ...prev, [quizIdx]: oi }))}
                        >
                          <span className="quiz-opt-num" aria-hidden="true">
                            {oi + 1}
                          </span>
                          <span className="quiz-opt-txt">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </li>
              </ol>
            </div>
          ) : null}
          {practiceDone ? (
            <div className="practice-finish" role="status">
              <p className="practice-done-note">
                {lesson && isTutDone(lesson.id)
                  ? '✓ 이 레슨을 학습 완료로 저장했어요 — 기록의 튜토리얼 학습 진행율에 1개 반영됐어요.'
                  : '연습을 끝까지 마쳤어요.'}
              </p>
              {mode === 'opic' && examActive ? (
                <button className="btn primary full practice-next" type="button" onClick={() => startExamSet()}>
                  새 시험 세트 다시 뽑기 →
                </button>
              ) : nextUp ? (
                <button className="btn primary full practice-next" type="button" onClick={() => startLesson(nextUp)}>
                  다음 수업 →
                </button>
              ) : null}
            </div>
          ) : null}
          {quizPopupOpen ? (
            <div className="dialog-wrap">
              <button className="backdrop" type="button" aria-label="닫고 다음 문제" onClick={advanceQuiz} />
              <div
                className={'dialog quiz-feedback-dialog' + (quizCorrect ? ' is-right' : ' is-wrong')}
                role="dialog"
                aria-modal="true"
                aria-label="해설"
              >
                <div className="invite-head">
                  <h3>해설</h3>
                  <button className="icon-btn" type="button" aria-label="닫고 다음 문제" onClick={advanceQuiz}>
                    <IconClose />
                  </button>
                </div>
                <div className="quiz-feedback-body" role="status">
                  <b className="quiz-verdict">
                    {quizCorrect ? '✓ 정답이에요' : '✗ 아쉬워요 — 정답은 ' + quizItem.options[quizItem.answer]}
                  </b>
                  <p className="quiz-note">{quizItem.why}</p>
                </div>
                <button className="btn primary full quiz-next" type="button" onClick={advanceQuiz} autoFocus>
                  {quizIdx < quiz.length - 1 ? '다음 문제 →' : '이번 판 마무리 →'}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* ---------- 단계 이동 — 한 줄 반반, 화면 아래에 붙어 있다 ---------- */}
      <div className="course-stepbar">
        <button className="btn stepbar-btn course-btn-prev" type="button" onClick={() => goStep(step - 1)} disabled={step <= 1}>
          ← 이전 단계
        </button>
        <button className="btn primary stepbar-btn course-btn-next" type="button" onClick={goNextStep} disabled={step >= 4 || !canNext}>
          다음 단계 →
        </button>
      </div>

      {/* ---------- 🎉 학습 완료! 축하 배너 — 4단계 연습을 끝까지 마치면 (v3.6.0) ---------- */}
      {showCheer ? (
        <div className="done-cheer" role="status" aria-live="polite">
          <div className="done-cheer-confetti" aria-hidden="true">
            {CHEER_CONFETTI.map((p, i) => (
              <i key={i} style={{ left: p.x + '%', background: p.c, animationDelay: p.d + 's' }} />
            ))}
          </div>
          <div className="done-cheer-card">
            <span className="done-cheer-emoji" aria-hidden="true">
              🎉
            </span>
            <b className="done-cheer-title">학습 완료!</b>
            <span className="done-cheer-sub">이 레슨을 모두 마쳤어요</span>
          </div>
        </div>
      ) : null}
      {/* ---------- 내 노래 · 다이얼로그 추가 팝업 (v3.1.0 · 모든 모드 v3.2.0) ---------- */}
      {addOpen && mode ? (
        <AddSongDialog
          mode={storeModes[0] || 'song'}
          categories={catOptions}
          defaultCatId={addCatId || defaultAddCat}
          onClose={() => setAddOpen(false)}
          onSubmit={(draft) => {
            /* 팝업만 닫고, 진행은 위쪽 진행 바가 보여 준다 (v3.2.0) */
            setAddOpen(false);
            onAddItem(draft);
          }}
        />
      ) : null}
      {aiGenOpen && mode ? (
        <AiGenerateDialog
          modeLabel={modeLabel}
          song={mode === 'song'}
          opic={mode === 'opic'}
          categories={catOptions}
          defaultCatId={defaultAddCat}
          scriptsForCategory={scriptsForCategory}
          onClose={() => setAiGenOpen(false)}
          onGenerated={(drafts) => {
            /* 생성된 스크립트들은 기존 추가 흐름으로 하나씩 넣는다 (v3.6.7) */
            setAiGenOpen(false);
            drafts.forEach((draft) => onAddItem(draft));
          }}
          onOpenSettings={onOpenSettings}
        />
      ) : null}
      {surveyOpen ? (
        <OpicSurveyDialog
          onClose={() => setSurveyOpen(false)}
          onSaved={(answers) => {
            setSurvey(answers);
            /* 설문이 바뀌면 이전 세트는 버리고 다음 시작 때 새로 뽑는다 */
            setExamSet(null);
            setExamActive(false);
          }}
        />
      ) : null}
      {catOpen && mode ? (
        <AddCategoryDialog
          mode={storeModes[0] || 'song'}
          onClose={() => setCatOpen(false)}
          onSubmit={(title) => {
            setCatOpen(false);
            onAddCategory(title);
          }}
        />
      ) : null}
    </section>
  );
}

/** v3.6.0 — 🎉 학습 완료! 축하 배너의 색종이 조각 12개 (왼쪽 위치 % · 색 · 시작 지연) */
const CHEER_CONFETTI = [
  { x: 6, d: 0.0, c: '#3182F6' },
  { x: 14, d: 0.18, c: '#F59E0B' },
  { x: 23, d: 0.05, c: '#00B386' },
  { x: 32, d: 0.26, c: '#7C3AED' },
  { x: 41, d: 0.12, c: '#E11D48' },
  { x: 50, d: 0.02, c: '#3182F6' },
  { x: 58, d: 0.22, c: '#F59E0B' },
  { x: 67, d: 0.09, c: '#00B386' },
  { x: 76, d: 0.3, c: '#7C3AED' },
  { x: 84, d: 0.14, c: '#E11D48' },
  { x: 92, d: 0.06, c: '#3182F6' },
  { x: 28, d: 0.34, c: '#FBBF24' },
];
