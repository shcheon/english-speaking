import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import ChangelogDialog from './components/ChangelogDialog';
import ContentNotice from './components/ContentNotice';
import DashboardTab from './components/DashboardTab';
import ExamTab from './components/ExamTab';
import Header from './components/Header';
import InfoDialog from './components/InfoDialog';
import LoadingScreen from './components/LoadingScreen';
import PatternsTab from './components/PatternsTab';
import ReviewTab from './components/ReviewTab';
import SettingsTab from './components/SettingsTab';
import SidePanel from './components/SidePanel';
import StatsTab from './components/StatsTab';
import type { StatsSegment } from './components/StatsTab';
import Toast from './components/Toast';
import TutorialTab from './components/TutorialTab';
import WordsTab from './components/WordsTab';
import {
  categoriesForMode,
  FEEL_CATEGORIES,
  findLesson,
  lessonSets,
  lessonsForMode,
  OPIC_SITUATIONS_NEW,
  OPIC_TYPE_CATEGORIES,
  TOUR_CATEGORIES,
  TUTORIAL_MODES,
  type TutorialLesson,
  type TutorialModeId,
  type TutorialQuestion,
} from './data/tutorial';
import { examQuestionsFor, type ExamQ } from './data/exam-bank';
import type { InfoKind } from './data/info';
import { ALL_ITEMS } from './lib/items';
import * as content from './lib/contentStore';
import type { ContentState } from './lib/contentStore';
import * as cloud from './lib/cloud';
import type { CloudUser } from './lib/cloud';
import { createCustomCategory, createCustomSong, dropCustomCategory, itemNoun, setSharedSongs } from './lib/customSongs';
import * as sharedSongs from './lib/sharedSongs';
import type { CustomItemMode } from './lib/types';
import { gradeAnswer, questionTypeOf, WEAK_TARGET, weaknessSummary } from './lib/exam';
import * as store from './lib/storage';
import * as ai from './lib/aiReview';
import * as theme from './lib/theme';
import type { AiState } from './components/PracticeStage';
import { speakText, type SpeakOptions } from './lib/tts';
import type {
  AiReview,
  AppView,
  ExamFeedback,
  ExamRecord,
  LessonItem,
  TutorialRecord,
  WeakTagId,
} from './lib/types';

interface AppState {
  /** 지금 보고 있는 화면 — 사이드 서랍에서 고른다 */
  view: AppView;
  /** 튜토리얼 학습 5단계 — 모드·카테고리·OPIC 상황·단계 */
  tutorialMode: TutorialModeId | null;
  tutorialCat: string;
  tutorialSit: string;
  tutorialStep: number;
  /** 방금 만든 내 항목 — 튜토리얼 개념 화면이 그 대화 세트를 펼친다 (v3.3.0) */
  tutorialFocus: string | null;
  /** 실전 모드 — 모드 · 단계 · 고른 카테고리/상황 · 질문 번호 (v3.3.0 은 카테고리 질문 은행의 번호) */
  examMode: TutorialModeId;
  examStep: number;
  examCatId: string;
  examSitId: string;
  examSetIdx: number;
  /** 상황 목록 대신 따로 띄운 문제 — 복습장에서 가져온 문장. 다음 질문으로 넘어가면 지운다. */
  examItem: LessonItem | null;
}

const VIEWS: AppView[] = ['dashboard', 'course', 'words', 'patterns', 'exam', 'review', 'stats', 'settings'];

function initialState(): AppState {
  const savedView = store.getSessionTab();
  return {
    // 앱을 열면 대시보드가 첫 화면 — 이번 판에서 다른 화면을 보고 있었으면 그 화면
    view: VIEWS.some((v) => v === savedView) ? (savedView as AppView) : 'dashboard',
    tutorialMode: null,
    tutorialCat: 'airport',
    tutorialSit: 'home',
    tutorialStep: 1,
    tutorialFocus: null,
    examMode: 'tour',
    examStep: 1,
    examCatId: 'airport',
    examSitId: 'home',
    examSetIdx: 0,
    examItem: null,
  };
}

/**
 * 모드를 고르면 그 모드의 첫 카테고리·레슨으로 맞춘다 (모든 모드가 2단계 카테고리부터).
 * 기본 콘텐츠가 없거나 아직 안 받은 모드는 내가 추가한 첫 항목으로, 그것도 없으면 빈 목록으로 둔다.
 */
function defaultsForMode(mode: TutorialModeId): Pick<AppState, 'tutorialCat' | 'tutorialSit' | 'tutorialStep'> {
  const list = lessonsForMode(mode);
  if (list.length) return { tutorialCat: list[0].catId, tutorialSit: 'home', tutorialStep: 2 };
  if (mode === 'tour') return { tutorialCat: 'airport', tutorialSit: 'home', tutorialStep: 2 };
  if (mode === 'opic') return { tutorialCat: 'desc', tutorialSit: 'home', tutorialStep: 2 };
  if (mode === 'feel') return { tutorialCat: 'feel-good', tutorialSit: 'home', tutorialStep: 2 };
  if (mode === 'song') return { tutorialCat: 'queen-bohemian', tutorialSit: 'home', tutorialStep: 2 };
  return { tutorialCat: '', tutorialSit: 'home', tutorialStep: 2 };
}

/** 질문 은행에서 쓸 번호 — 지금 번호는 피해서 고른다 (v3.3.0) */
function randomIndex(len: number, avoid?: number): number {
  if (len <= 1) return 0;
  let pick = Math.floor(Math.random() * len);
  if (typeof avoid === 'number' && pick === avoid) pick = (pick + 1) % len;
  return pick;
}

export default function App() {
  const [st, setSt] = useState<AppState>(initialState);
  /** localStorage 를 직접 읽어 그리는 값(별표·마스터·연속일수)을 다시 계산시키는 신호 */
  const [, force] = useReducer((n: number) => n + 1, 0);
  const [toast, setToast] = useState<{ text: string; id: number } | null>(null);
  const toastSeq = useRef(0);

  /**
   * 백그라운드로 다이얼로그 · 해석을 만드는 중 (v3.2.0) — 위쪽 진행 바로 보여 준다.
   * 팝업은 추가를 누른 순간 닫히고, 사용자는 다른 화면에서 학습을 이어 갈 수 있다.
   */
  const [job, setJob] = useState<{ title: string; done: number; total: number } | null>(null);
  /** 방금 만든 항목 — 잠깐 '열기' 안내를 띄운다 */
  const [made, setMade] = useState<{
    id: string;
    title: string;
    mode: CustomItemMode;
    pending: number;
    /** 새 항목이 들어간 카테고리 — '열기'가 그 카테고리로 들어간다 (v3.3.0) */
    catId?: string;
  } | null>(null);
  const jobSeq = useRef(0);
  /** 공유 표(es_shared_songs)를 못 쓸 때의 한 줄 안내 */
  const [sharedNote, setSharedNote] = useState<string | null>(null);

  /** 튜토리얼 5단계 실전 — 입력 · 제출 여부 · 쌓인 답변 */
  const [tutAnswer, setTutAnswer] = useState('');
  const [tutSubmitted, setTutSubmitted] = useState(false);
  const [tutorialLog, setTutorialLog] = useState<TutorialRecord[]>(() => store.loadTutorialLog());

  /** 실전 모드 — 입력 · 제출 결과 · 쌓인 기록 */
  const [examAnswer, setExamAnswer] = useState('');
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examFeedback, setExamFeedback] = useState<ExamFeedback | null>(null);
  const [examLog, setExamLog] = useState<ExamRecord[]>(() => store.loadExamLog());
  const weakness = useMemo(() => weaknessSummary(examLog), [examLog]);

  /** ✨ AI에게 검토 받기 (v3.4.0) — 제출한 답 한 건의 문맥과 그 기록 id */
  const [tutAi, setTutAi] = useState<AiState>({ status: 'idle' });
  const [examAi, setExamAi] = useState<AiState>({ status: 'idle' });
  const [tutAiCtx, setTutAiCtx] = useState<(ai.AiReviewInput & { recordId: string }) | null>(null);
  const [examAiCtx, setExamAiCtx] = useState<(ai.AiReviewInput & { recordId: string }) | null>(null);
  const tutPromptText = useMemo(() => (tutAiCtx ? ai.buildPrompt(tutAiCtx) : ''), [tutAiCtx]);
  const examPromptText = useMemo(() => (examAiCtx ? ai.buildPrompt(examAiCtx) : ''), [examAiCtx]);

  /** 서랍·팝업 — 리치봉봉과 같은 배치 */
  const [sideOpen, setSideOpen] = useState(false);
  const [changelogOpen, setChangelogOpen] = useState(false);
  const [infoKind, setInfoKind] = useState<InfoKind | null>(null);
  /** 기록 화면이 처음 열릴 세그먼트 — 대시보드의 상대방 현황이 ‘다른 사람 기록’으로 바로 보낸다 */
  const [statsSeg, setStatsSeg] = useState<StatsSegment>('summary');
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  /** 첫 그림이 빈 카드로 깜빡이지 않게 글꼴 준비를 잠깐 기다린다. */
  const [showBoot, setShowBoot] = useState(true);
  const [bootLeaving, setBootLeaving] = useState(false);

  const patch = useCallback((p: Partial<AppState>) => setSt((s) => ({ ...s, ...p })), []);

  /* v3.4.0 — 저장된 화면 테마(☀️ 화이트 / 🌙 다크)를 앱을 열 때 한 번 적용한다 */
  useEffect(() => {
    theme.bootTheme();
  }, []);

  /* ---------- 학습 콘텐츠 (v3.0.0 — DB 에서 받아 온다) ---------- */

  const [contentState, setContentState] = useState<ContentState>(() => content.getContentState());

  useEffect(() => {
    const off = content.subscribeContent(setContentState);
    void content.loadContent();
    return off;
  }, []);

  /** 서버에서 다시 받아 온다 (실패 안내의 '다시 불러오기'·로그인 뒤) */
  const reloadContent = useCallback(() => {
    void content.loadContent({ force: true }).then(setContentState);
  }, []);

  /** 노래처럼 등록된 계정만 보는 콘텐츠를 지금 볼 수 있는지 */
  const songLocked = !contentState.privateAllowed;

  /* 노래 콘텐츠가 사라졌는데(로그아웃 등) 그 모드의 곡을 보던 중이면 카테고리로 되돌린다.
     2단계는 그대로 둔다 — 그 화면에서 ‘+ 내 노래 추가’로 내 곡을 만들 수 있기 때문. */
  useEffect(() => {
    if (st.tutorialMode && st.tutorialStep > 2 && lessonsForMode(st.tutorialMode).length === 0) {
      patch({ tutorialStep: 2 });
    }
  }, [contentState.privateAllowed, contentState.lessonCount, patch, st.tutorialMode, st.tutorialStep]);

  const notify = useCallback((text: string) => {
    toastSeq.current += 1;
    setToast({ text, id: toastSeq.current });
  }, []);

  /* ---------- 구글 로그인 · 개인별 기록 (cloud.ts) ---------- */

  const [cloudUser, setCloudUser] = useState<CloudUser | null>(null);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [shareOn, setShareOn] = useState(true);
  const [cloudNote, setCloudNote] = useState<string | null>(null);
  /** 이미 화면에 올린 사용자 id — 같은 로그인 알림이 두 번 와도 한 번만 처리한다 */
  const appliedUser = useRef<string | null>(null);

  /** 로그인·로그아웃 뒤 저장 공간이 바뀌었으니 이 기기 기록을 다시 읽어 화면을 그린다 */
  const reloadLocal = useCallback(() => {
    setTutorialLog(store.loadTutorialLog());
    setExamLog(store.loadExamLog());
    force();
  }, []);

  const applyUser = useCallback(
    async (next: CloudUser | null) => {
      if ((next ? next.id : null) === appliedUser.current) return;
      appliedUser.current = next ? next.id : null;

      store.setUserScope(next ? next.id : null);
      cloud.setActiveUser(next, true);
      setCloudUser(next);
      /* 로그인 상태가 바뀌면 볼 수 있는 콘텐츠 범위도 바뀐다 (노래 = 등록된 계정만) */
      void content.loadContent({ force: true }).then(setContentState);
      if (!next) {
        setShareOn(true);
        setCloudLoading(false);
        reloadLocal();
        return;
      }

      setCloudLoading(true);
      try {
        const row = await cloud.loadRow(next.id);
        if (row) {
          // 계정이 기준 — 서버에 저장된 진도로 이 기기의 칸을 맞춘다
          store.applyProgress(row.progress);
          const open = row.share_enabled !== false;
          setShareOn(open);
          cloud.setActiveUser(next, open);
        } else {
          // 이 계정으로는 처음 — 이 기기에 쌓인 기록을 그대로 이어받는다
          const moved = store.hasProgress() ? false : store.copyGuestProgress();
          setShareOn(true);
          cloud.setActiveUser(next, true);
          await cloud.flush();
          if (moved) notify('이 기기의 학습 기록을 내 계정으로 옮겼어요.');
        }
        setCloudNote(null);
      } catch (entered) {
        setCloudNote(entered instanceof Error ? entered.message : '계정 기록을 불러오지 못했어요.');
      } finally {
        setCloudLoading(false);
        reloadLocal();
      }
    },
    [notify, reloadLocal],
  );

  useEffect(() => {
    let alive = true;
    void cloud
      .boot()
      .then((user) => (alive && user ? applyUser(user) : undefined))
      .catch(() => undefined);
    const off = cloud.subscribe((user) => {
      if (alive) void applyUser(user);
    });
    return () => {
      alive = false;
      off();
    };
  }, [applyUser]);

  /** 기록이 바뀔 때마다 계정으로 저장을 예약한다 (로그인 상태에서만) */
  useEffect(() => {
    store.setProgressListener(() => cloud.queueSync());
    return () => store.setProgressListener(null);
  }, []);

  useEffect(() => cloud.installExitFlush(), []);

  const loginWithGoogle = useCallback(async () => {
    try {
      await cloud.signIn();
    } catch (erred) {
      notify(erred instanceof Error ? erred.message : 'Google 로그인을 시작하지 못했어요.');
    }
  }, [notify]);

  const logoutNow = useCallback(async () => {
    try {
      await cloud.signOut();
    } catch (erred) {
      notify(erred instanceof Error ? erred.message : '로그아웃하지 못했어요.');
      return;
    }
    await applyUser(null);
    notify('로그아웃했어요. 이 기기의 기록으로 돌아왔어요.');
  }, [applyUser, notify]);

  const toggleShare = useCallback(async () => {
    if (!cloudUser) {
      notify('구글 로그인 후에 기록 공유를 바꿀 수 있어요.');
      return;
    }
    const next = !shareOn;
    setShareOn(next);
    cloud.setActiveUser(cloudUser, next);
    try {
      await cloud.setShare(next);
      notify(next ? '내 기록 공유를 켰어요. 다른 사람이 내 요약을 볼 수 있어요.' : '내 기록 공유를 껐어요. 이제 나만 볼 수 있어요.');
    } catch (erred) {
      setShareOn(!next);
      cloud.setActiveUser(cloudUser, !next);
      notify(erred instanceof Error ? erred.message : '공유 설정을 저장하지 못했어요.');
    }
  }, [cloudUser, notify, shareOn]);

  /* ---------- 등록된 계정끼리 내 다이얼로그 공유 (v3.2.0) ---------- */

  /* 로그인 + 등록 계정일 때만 es_shared_songs 를 본다. 미등록·비로그인은 RLS 가 막으므로 비운다.
     cloudLoading 이 끝난 뒤에 한 번 더 도는 이유: 로그인 직후에는 계정의 progress(내 노래)를 막 받은
     참이라, 그 곡까지 공유 표에 올리려면 진행 기록을 다 읽은 뒤여야 한다 (v3.2.0). */
  useEffect(() => {
    let alive = true;
    if (!cloudUser || !contentState.privateAllowed) {
      setSharedSongs([]);
      setSharedNote(null);
      return () => {
        alive = false;
      };
    }
    if (cloudLoading) {
      return () => {
        alive = false;
      };
    }
    void sharedSongs
      .syncShared(cloudUser)
      .then((entries) => {
        if (!alive) return;
        setSharedSongs(entries);
        setSharedNote(sharedSongs.sharedNote());
        force();
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [cloudUser, contentState.privateAllowed, cloudLoading]);

  /** 내 항목을 공유 표에도 올린다 (만들기 · 다시 해석 · 제목 수정) */
  const pushToShared = useCallback(
    (song: Parameters<typeof sharedSongs.pushShared>[0]) => {
      if (!cloudUser || !contentState.privateAllowed) return;
      void sharedSongs
        .pushShared(song, cloudUser)
        .then(() => setSharedNote(sharedSongs.sharedNote()))
        .catch(() => undefined);
    },
    [cloudUser, contentState.privateAllowed],
  );

  /** 내 항목을 공유 표에서도 지운다 (🗑️) */
  const dropFromShared = useCallback(
    (id: string) => {
      if (!cloudUser || !contentState.privateAllowed) return;
      void sharedSongs
        .dropShared(id, cloudUser)
        .then(() => setSharedNote(sharedSongs.sharedNote()))
        .catch(() => undefined);
    },
    [cloudUser, contentState.privateAllowed],
  );

  /** 내가 추가한 항목으로 바로 들어간다 (만든 뒤 '열기' · 그 항목이 든 카테고리의 개념 화면) */
  const openCustomItem = useCallback(
    (mode: CustomItemMode, catId: string, itemId?: string) => {
      patch({
        view: 'course',
        tutorialMode: mode,
        tutorialCat: catId,
        tutorialSit: 'home',
        tutorialStep: 3,
        tutorialFocus: itemId || null,
      });
      store.setSessionTab('course');
      setMade(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [patch],
  );

  /**
   * 카테고리 화면의 + 로 들어온 추가 요청 — 팝업은 이미 닫혔고,
   * 여기서 줄마다 해석을 붙이는 일을 백그라운드로 이어 간다.
   */
  const startCustomItem = useCallback(
    (draft: { title: string; lyrics: string; catId?: string }) => {
      const mode = st.tutorialMode;
      if (!mode) return;
      const title = (draft.title || '').trim() || '내 ' + itemNoun(mode);
      jobSeq.current += 1;
      const run = jobSeq.current;
      setMade(null);
      setJob({ title, done: 0, total: 0 });
      void (async () => {
        try {
          const song = await createCustomSong({
            title: draft.title,
            lyrics: draft.lyrics,
            mode,
            ...(draft.catId ? { catId: draft.catId } : {}),
            onProgress: (done, total) => {
              if (run !== jobSeq.current) return;
              setJob({ title, done, total });
            },
          });
          if (run !== jobSeq.current) return;
          setJob(null);
          setMade({ id: song.id, title: song.title, mode, pending: song.pending, ...(song.catId ? { catId: song.catId } : {}) });
          pushToShared(song);
          force();
          notify(
            song.pending > 0
              ? `“${song.title}” 를 만들었어요. 해석 ${song.pending}줄은 🔁 로 채울 수 있어요.`
              : `“${song.title}” 다이얼로그와 해석을 만들었어요.`,
          );
          window.setTimeout(() => setMade((cur) => (cur && cur.id === song.id ? null : cur)), 7000);
        } catch (thrown) {
          if (run !== jobSeq.current) return;
          setJob(null);
          notify(thrown instanceof Error ? thrown.message : '다이얼로그를 만들지 못했어요.');
        }
      })();
    },
    [notify, pushToShared, st.tutorialMode],
  );

  /** 카테고리 화면 + → '새 카테고리' (v3.3.0) — 이름만 넣으면 카드가 하나 생긴다 */
  const startCustomCategory = useCallback(
    (title: string) => {
      const mode = st.tutorialMode;
      if (!mode) return;
      const cat = createCustomCategory(title, mode);
      pushToShared(cat);
      force();
      notify('“' + cat.title + '” 카테고리를 만들었어요. 그 카테고리에 다이얼로그를 넣어 보세요.');
    },
    [notify, pushToShared, st.tutorialMode],
  );

  /** 내 카테고리 지우기 — 안의 다이얼로그는 각자 한 칸으로 남는다 */
  const removeCustomCategory = useCallback(
    (id: string) => {
      dropCustomCategory(id);
      dropFromShared(id);
      force();
      notify('카테고리를 지웠어요. 안에 있던 다이얼로그는 그대로 남아 있어요.');
    },
    [dropFromShared, notify],
  );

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
    (text: string, rate: number, opts?: SpeakOptions) =>
      speakText(
        text,
        rate,
        () => {
          notify('음성을 재생하지 못했어요.');
          if (opts && opts.onError) opts.onError();
        },
        opts ? opts.onEnd : undefined,
      ),
    [notify],
  );

  /* ---------- 튜토리얼 학습의 지금 레슨 ---------- */

  const tutorialLesson = useMemo(
    () => findLesson(st.tutorialMode, st.tutorialCat, st.tutorialSit),
    [st.tutorialMode, st.tutorialCat, st.tutorialSit],
  );

  /* 레슨을 바꾸면 5단계 답변은 새로 시작한다 */
  useEffect(() => {
    setTutAnswer('');
    setTutSubmitted(false);
    setTutAi({ status: 'idle' });
  }, [tutorialLesson?.id]);

  const setTutorialMode = (mode: TutorialModeId) => {
    if (st.tutorialMode === mode) return;
    patch({ tutorialMode: mode, tutorialFocus: null, ...defaultsForMode(mode) });
  };

  const setTutorialCat = (catId: string) => {
    patch({ tutorialCat: catId, tutorialFocus: null });
  };

  const setTutorialSit = (sitId: string) => {
    patch({ tutorialSit: sitId });
  };

  const setTutorialStep = (step: number) => {
    patch({ tutorialStep: step });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const submitTutorial = (real: TutorialQuestion, title: string) => {
    const text = tutAnswer.trim();
    if (!text) {
      notify('영어로 답을 적은 뒤 제출해 주세요.');
      return;
    }
    if (!tutorialLesson) return;
    const mode = TUTORIAL_MODES.find((m) => m.id === tutorialLesson.mode);
    const record: TutorialRecord = {
      id: 'tut_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      mode: tutorialLesson.mode,
      modeLabel: mode ? mode.label : tutorialLesson.mode,
      catLabel: tutorialLesson.catLabel,
      lessonTitle: title || tutorialLesson.title,
      qEn: real.qEn,
      qKo: real.qKo,
      answer: text,
      at: Date.now(),
    };
    store.saveTutorialRecord(record);
    setTutorialLog(store.loadTutorialLog());
    setTutSubmitted(true);
    /* 이 답 한 건의 문맥을 쟁어 둔다 — ✨ AI에게 검토 받기가 이걸로 부른다 */
    setTutAiCtx({ recordId: record.id, question: real.qEn, modelAnswer: '', userAnswer: text });
    setTutAi({ status: 'idle' });
    force();
    notify('답변을 기록에 저장했어요. ✨ AI에게 검토 받기를 누르면 잘한 점 · 못한 점 · 보완점이 나와요.');
  };

  const removeTutorialRecord = (id: string) => {
    store.removeTutorialRecord(id);
    setTutorialLog(store.loadTutorialLog());
    notify('튜토리얼 답변 한 건을 지웠어요.');
  };

  /* ---------- 실전 모드의 지금 질문 ---------- */

  /** 지금 실전 모드가 가리키는 레슨 — 모드별 카테고리에서 찾는다 */
  const examLesson = useMemo<TutorialLesson | null>(() => {
    if (st.examItem) return null;
    if (st.examMode === 'tour') {
      const tour = lessonsForMode('tour');
      return tour.find((l) => l.catId === st.examCatId) ?? tour[0] ?? null;
    }
    if (st.examMode === 'feel') {
      const feel = lessonsForMode('feel');
      return feel.find((l) => l.id === st.examCatId) ?? feel[0] ?? null;
    }
    const list = lessonsForMode('opic');
    return list.find((l) => l.id === 'opic-' + st.examCatId + '-' + st.examSitId) ?? list[0] ?? null;
  }, [st.examMode, st.examCatId, st.examSitId, st.examItem]);

  /** 실전 질문 은행 — 지금 고른 카테고리의 질문만 (v3.3.0) */
  const examBank = useMemo<ExamQ[]>(
    () => examQuestionsFor(st.examMode, st.examCatId),
    // 콘텐츠(레슨)가 늦게 도착하면 OPIc 은행도 채워진다
    [st.examMode, st.examCatId, contentState.lessonCount],
  );
  const examSets = useMemo(() => (examLesson ? lessonSets(examLesson) : []), [examLesson]);
  const examSetIdx = examBank.length
    ? Math.min(st.examSetIdx, examBank.length - 1)
    : examSets.length
      ? Math.min(st.examSetIdx, examSets.length - 1)
      : 0;
  const examSet = examBank.length ? null : examSets[examSetIdx] ?? null;
  const examCatLabel = useMemo(() => {
    const found = categoriesForMode(st.examMode).find((c) => c.id === st.examCatId);
    if (found) return found.label;
    return examLesson ? examLesson.catLabel : '';
  }, [st.examMode, st.examCatId, examLesson]);

  const examItem = useMemo<LessonItem>(() => {
    if (st.examItem) return st.examItem;
    const lesson = examLesson;
    const fromBank = examBank.length ? examBank[examSetIdx] : null;
    const q = fromBank ? { qEn: fromBank.q, qKo: fromBank.k } : examSet ? examSet.real : { qEn: '', qKo: '' };
    return {
      id: 'exam-' + st.examMode + '-' + (examLesson ? examLesson.catId : 'none') + '-' + examSetIdx,
      catId: lesson ? lesson.catId : 'airport',
      catLabel: examCatLabel,
      qEn: q.qEn,
      qKo: q.qKo,
      en: '',
      ko: '',
      vocab: '',
      tip: '',
      type: questionTypeOf(q.qEn),
    };
  }, [st.examItem, examLesson, examSet, examSetIdx, examBank, examCatLabel, st.examMode]);

  /* 그 문항에 마지막으로 낸 실전 답변을 다시 채워 둔다 */
  useEffect(() => {
    setExamAnswer(store.getExamAnswer(examItem.id));
    setExamSubmitted(false);
    setExamFeedback(null);
    setExamAi({ status: 'idle' });
  }, [examItem.id]);

  /* ---------- 실전 모드 ---------- */

  /** 실전 모드 — 모드 · 카테고리 · 다른 문제로 바꾸기 */
  const firstCatFor = (mode: TutorialModeId): { catId: string; sitId: string } => {
    if (mode === 'feel') return { catId: FEEL_CATEGORIES[0].id, sitId: 'home' };
    if (mode === 'song') return { catId: 'queen-bohemian', sitId: 'home' };
    if (mode === 'opic') return { catId: OPIC_TYPE_CATEGORIES[0].id, sitId: OPIC_SITUATIONS_NEW[0].id };
    return { catId: TOUR_CATEGORIES[0].id, sitId: 'home' };
  };

  const setExamMode = (mode: TutorialModeId) => {
    const first = firstCatFor(mode);
    const same = st.examMode === mode;
    const catId = same ? st.examCatId : first.catId;
    const bank = examQuestionsFor(mode, catId);
    patch({
      examMode: mode,
      examStep: 2,
      examCatId: catId,
      examSitId: same ? st.examSitId : first.sitId,
      examSetIdx: same ? st.examSetIdx : randomIndex(bank.length),
      examItem: null,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const selectExamCat = (catId: string) => {
    /* 카테고리를 바꾸면 그 카테고리 질문 중 하나를 새로 고른다 (v3.3.0) */
    patch({ examCatId: catId, examSetIdx: randomIndex(examQuestionsFor(st.examMode, catId).length), examItem: null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const setExamStep = (step: number) => {
    patch({ examStep: step });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  /** '질문 바꾸기' — 같은 카테고리 안에서 다른 질문 하나 (다른 화면 상태는 그대로) */
  const nextExamQuestion = () => {
    if (examBank.length) {
      patch({ examSetIdx: randomIndex(examBank.length, examSetIdx), examItem: null });
      setExamAnswer('');
      setExamSubmitted(false);
      setExamFeedback(null);
      setExamAi({ status: 'idle' });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    patch({ examSetIdx: examSets.length ? (examSetIdx + 1) % examSets.length : 0, examItem: null });
  };

  const submitExam = () => {
    const text = examAnswer.trim();
    if (!text) {
      notify('영어로 답을 적은 뒤 제출해 주세요.');
      return;
    }
    const feedback = gradeAnswer(text, examItem);
    const examModeMeta = TUTORIAL_MODES.find((m) => m.id === st.examMode);
    const record: ExamRecord = {
      id: 'ex_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      itemId: examItem.id,
      catId: examItem.catId,
      catLabel: examItem.catLabel,
      mode: st.examMode,
      modeLabel: examModeMeta ? examModeMeta.label : st.examMode,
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
    /* 이 답 한 건의 문맥 — ✨ AI에게 검토 받기가 이걸로 부른다 */
    setExamAiCtx({ recordId: record.id, question: examItem.qEn, modelAnswer: examItem.en, userAnswer: text });
    setExamAi({ status: 'idle' });
    if (!store.isDone(examItem.id)) {
      store.setDone(examItem.id, true);
      store.bumpStreak();
    }
    force();
    notify('제출했어요. ✨ AI에게 검토 받기를 누르면 잘한 점 · 못한 점 · 보완점이 나와요.');
  };

  /**
   * ✨ AI에게 검토 받기 (v3.4.0) — 웹은 이 브라우저에서 제미나이를 직접 부른다.
   * 키가 없으면 호출하지 않고 설정 안내만 띄운다. 받은 결과는 그 기록에도 남긴다.
   */
  const runAiReview = async (kind: 'tut' | 'exam') => {
    const ctx = kind === 'tut' ? tutAiCtx : examAiCtx;
    const setAi = kind === 'tut' ? setTutAi : setExamAi;
    if (!ctx) return;
    const apiKey = ai.getApiKey();
    if (!apiKey) {
      setAi({ status: 'nokey' });
      return;
    }
    setAi({ status: 'loading' });
    try {
      const review: AiReview = await ai.requestAiReview({
        apiKey,
        model: ai.getModel(),
        question: ctx.question,
        modelAnswer: ctx.modelAnswer,
        userAnswer: ctx.userAnswer,
      });
      if (kind === 'tut') {
        store.saveTutorialAiReview(ctx.recordId, review);
        setTutorialLog(store.loadTutorialLog());
      } else {
        store.saveExamAiReview(ctx.recordId, review);
        setExamLog(store.loadExamLog());
      }
      setAi({ status: 'done', review });
      notify('✨ AI 검토를 받았어요 — 기록에도 함께 남겼어요.');
    } catch (err) {
      setAi({ status: 'error', message: (err as Error).message || 'AI 검토에 실패했어요. 잠시 뒤에 다시 눌러 주세요.' });
    }
  };

  /** 약점 태그를 누르면 그 약점을 바로 연습할 곳으로 — 튜토리얼 레슨·문장 패턴·실전 모드 */
  const practiceWeak = (id: WeakTagId) => {
    const target = WEAK_TARGET[id];
    if (target.view === 'exam') {
      const mode: TutorialModeId = target.track === 'opic' ? 'opic' : 'tour';
      const first = firstCatFor(mode);
      patch({
        view: 'exam',
        examMode: mode,
        examStep: 2,
        examCatId: target.catId && target.track !== 'opic' ? target.catId : first.catId,
        examSitId: first.sitId,
        examSetIdx: randomIndex(examQuestionsFor(mode, target.catId && target.track !== 'opic' ? target.catId : first.catId).length),
        examItem: null,
      });
      store.setSessionTab('exam');
    } else if (target.view === 'patterns') {
      patch({ view: 'patterns' });
      store.setSessionTab('patterns');
    } else {
      patch({
        view: 'course',
        tutorialMode: target.mode,
        tutorialCat: target.catId ?? 'airport',
        tutorialSit: target.sitId ?? 'home',
        tutorialStep: target.step ?? 3,
      });
      store.setSessionTab('course');
    }
    setSideOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const removeExamRecord = (id: string) => {
    store.removeExamRecord(id);
    setExamLog(store.loadExamLog());
    notify('실전 기록 한 건을 지웠어요.');
  };

  /* ---------- 별표 문장에서 연습하기 ---------- */

  /** 복습장의 문장을 실전 모드에 띄워 그대로 답하게 한다 */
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
    setTutorialLog([]);
    notify('학습 기록을 초기화했어요.');
    force();
  };

  /* ---------- 화면 전환 · 사이드 서랍 ---------- */

  const selectView = useCallback(
    (view: AppView) => {
      // 콘텐츠를 아직 못 받았으면 설정(안내) 말고는 갈 곳이 없다
      if ((contentState.status === 'error' || contentState.status === 'empty') && view !== 'settings') {
        notify('학습 콘텐츠를 먼저 불러와야 해요. ⚙️ 설정의 콘텐츠 안내를 확인해 주세요.');
        return;
      }
      // 실전 모드로 들어올 때는 그 카테고리 질문 중 하나를 새로 고른다.
      if (view === 'exam' && st.view !== 'exam') {
        patch({ view, examItem: null, examSetIdx: randomIndex(examQuestionsFor(st.examMode, st.examCatId).length) });
      } else {
        patch({ view });
      }
      // 기록은 늘 요약부터 — 다른 사람 기록으로 열린 상태가 남지 않게
      if (view === 'stats') setStatsSeg('summary');
      store.setSessionTab(view);
      setSideOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [patch, st.view],
  );

  /** 대시보드의 상대방 현상을 누르면 기록 → 👥 다른 사람 기록을 바로 연다 */
  const openOthers = useCallback(() => {
    setStatsSeg('others');
    patch({ view: 'stats' });
    store.setSessionTab('stats');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [patch]);

  const closeSide = useCallback(() => {
    setSideOpen(false);
    menuBtnRef.current?.focus({ preventScroll: true });
  }, []);

  /* ---------- 머리에 보이는 지표 ---------- */

  const streak = store.getStreak();
  const doneCount = ALL_ITEMS.filter((it) => store.isDone(it.id)).length;
  const todoCount = ALL_ITEMS.length - doneCount;

  if (showBoot || contentState.status === 'idle' || contentState.status === 'loading') {
    return <LoadingScreen leaving={bootLeaving} />;
  }

  /* 콘텐츠가 없을 때는 안내 화면 — 단, ⚙️ 설정으로 들어온 경우는 그 화면을 보여 준다
     (설정의 콘텐츠 칸에서 무엇을 실행해야 하는지 보고 '다시 불러오기'를 누를 수 있게) */
  const contentBlocked = contentState.status === 'error' || contentState.status === 'empty';
  if (contentBlocked && st.view !== 'settings') {
    return (
      <ContentNotice
        note={contentState.note}
        onRetry={reloadContent}
        onOpenSettings={() => {
          patch({ view: 'settings' });
          store.setSessionTab('settings');
        }}
      />
    );
  }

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

        {/* ---------- 백그라운드 생성 진행 바 (v3.2.0) — 모든 화면 · 단계에서 보인다 ---------- */}
        {job ? (
          <div className="job-bar" role="status" aria-live="polite">
            <div className="job-bar-row">
              <span className="job-bar-txt">
                ✨ “{job.title}” 해석 붙이는 중...
                {job.total ? ` (${job.done}/${job.total})` : ''}
              </span>
              <span className="job-bar-pct">{job.total ? Math.round((job.done / job.total) * 100) : 0}%</span>
            </div>
            <div className="job-bar-track">
              <span
                className="job-bar-fill"
                style={{ width: (job.total ? Math.round((job.done / job.total) * 100) : 6) + '%' }}
              />
            </div>
          </div>
        ) : null}
        {made ? (
          <div className="job-bar is-done" role="status" aria-live="polite">
            <div className="job-bar-row">
              <span className="job-bar-txt">
                ✅ “{made.title}” {itemNoun(made.mode)}를 만들었어요
                {made.pending ? ` — 해석 ${made.pending}줄은 🔁 로 채울 수 있어요` : ''}
              </span>
              <button className="job-bar-open" type="button" onClick={() => openCustomItem(made.mode, made.catId || made.id, made.id)}>
                열기
              </button>
              <button className="job-bar-x" type="button" aria-label="완료 안내 닫기" onClick={() => setMade(null)}>
                ✕
              </button>
            </div>
          </div>
        ) : null}

        <div className="view-fade" key={st.view}>
          {st.view === 'dashboard' && (
            <DashboardTab
              user={cloudUser}
              onQuickStart={selectView}
              onStartReview={() => selectView('review')}
              onOpenOthers={openOthers}
              onOpenSettings={() => selectView('settings')}
              onLogin={loginWithGoogle}
            />
          )}

          {st.view === 'course' && (
            <TutorialTab
              mode={st.tutorialMode}
              catId={st.tutorialCat}
              sitId={st.tutorialSit}
              step={st.tutorialStep}
              answer={tutAnswer}
              submitted={tutSubmitted}
              onMode={setTutorialMode}
              onCat={setTutorialCat}
              onSit={setTutorialSit}
              onStep={setTutorialStep}
              onAnswerChange={setTutAnswer}
              onResetAnswer={() => {
                setTutAnswer('');
                setTutSubmitted(false);
                setTutAi({ status: 'idle' });
              }}
              onSubmit={submitTutorial}
              onSpeak={say}
              examBank={tutorialLesson ? examQuestionsFor(tutorialLesson.mode, tutorialLesson.catId) : []}
              focusSetId={st.tutorialFocus}
              songLocked={songLocked}
              signedInEmail={cloudUser ? cloudUser.email : null}
              onOpenSettings={() => selectView('settings')}
              onAddItem={startCustomItem}
              onAddCategory={startCustomCategory}
              onDeleteCategory={removeCustomCategory}
              onItemSaved={pushToShared}
              onItemDeleted={dropFromShared}
              sharedNote={sharedNote}
              ai={tutAi}
              onAiReview={() => {
                void runAiReview('tut');
              }}
              promptText={tutPromptText}
            />
          )}

          {st.view === 'words' && <WordsTab onSpeak={say} />}

          {st.view === 'patterns' && <PatternsTab onSpeak={say} />}

          {st.view === 'exam' && (
            <ExamTab
              mode={st.examMode}
              onMode={setExamMode}
              step={st.examStep}
              onStep={setExamStep}
              catId={st.examCatId}
              onCat={selectExamCat}
              question={examSet ? examSet.real : { qEn: examItem.qEn, qKo: examItem.qKo }}
              answer={examAnswer}
              submitted={examSubmitted}
              feedback={examFeedback}
              onAnswerChange={(value) => {
                setExamAnswer(value);
                store.saveExamAnswer(examItem, value);
              }}
              onSubmit={submitExam}
              onRetry={() => {
                setExamSubmitted(false);
                setExamAi({ status: 'idle' });
              }}
              onNext={nextExamQuestion}
              onChangeQuestion={nextExamQuestion}
              questionCount={examBank.length}
              onSpeak={say}
              ai={examAi}
              onAiReview={() => {
                void runAiReview('exam');
              }}
              onOpenSettings={() => selectView('settings')}
              promptText={examPromptText}
            />
          )}

          {st.view === 'review' && (
            <ReviewTab
              onSpeak={say}
              onJumpTo={practice}
              onGoWords={() => selectView('words')}
              onGoPatterns={() => selectView('patterns')}
            />
          )}

          {st.view === 'settings' && (
            <SettingsTab
              user={cloudUser}
              shareOn={shareOn}
              cloudNote={cloudNote}
              cloudLoading={cloudLoading}
              onLogin={loginWithGoogle}
              onLogout={logoutNow}
              onToggleShare={toggleShare}
              content={contentState}
              onReloadContent={reloadContent}
            />
          )}

          {st.view === 'stats' && (
            <StatsTab
              key={'stats-' + statsSeg}
              initialSegment={statsSeg}
              onReset={resetAll}
              examRecords={examLog}
              onSpeak={say}
              onRemoveExam={removeExamRecord}
              onStartExam={() => selectView('exam')}
              weak={weakness}
              onPracticeWeak={practiceWeak}
              tutorialRecords={tutorialLog}
              onRemoveTutorial={removeTutorialRecord}
              user={cloudUser}
              shareOn={shareOn}
              onToggleShare={toggleShare}
              onLogin={loginWithGoogle}
              cloudNote={cloudNote}
              cloudLoading={cloudLoading}
            />
          )}
        </div>
      </div>

      {sideOpen ? (
        <SidePanel
          view={st.view}
          streak={streak}
          todoCount={todoCount}
          examCount={examLog.length}
          tutorialCount={tutorialLog.length}
          onClose={closeSide}
          onSelectView={selectView}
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
