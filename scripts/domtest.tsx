import { createRoot } from 'react-dom/client';
import App from '../src/App';
import { buildContentRows } from '../content/rows';
import { findLesson, lessonSets, lessonsForMode, pickSetIndex, SONG_CATEGORIES, TUTORIAL_MODES, TUTORIAL_SOON_MODES, TUTORIAL_SOON_NOTE, MOVIE_CATEGORIES, ANIME_CATEGORIES, FAIRYTALE_CATEGORIES, type TutorialModeId } from '../src/data/tutorial';
import { OPIC_SITUATIONS_NEW, OPIC_TYPES } from '../src/data/opic-meta';
import { lineNote } from '../src/lib/line-note';
import { difficultyOf, loadDifficultyFilter, pickRandomLesson } from '../src/lib/difficulty';
import { customModesFor, displayModeOf } from '../src/lib/types';
import { prepareTutorialQuiz, questionByQid, solvedQuestions, wordQuestions, patternQuestions } from '../src/lib/quiz';
import { practiceQuizzes } from '../src/lib/practice';
import { examQuestionsFor, TOUR_EXAM, FEEL_EXAM } from '../src/data/exam-bank';
import { createCustomCategory, createCustomSong } from '../src/lib/customSongs';
import { dashboardSummary } from '../src/lib/dashboard';
import { tutorialProgress } from '../src/lib/tutorialProgress';
import { lessonLevel } from '../src/lib/lessonLevel';
import * as cloud from '../src/lib/cloud';
import * as storage from '../src/lib/storage';
import * as content from '../src/lib/contentStore';
import * as customSongs from '../src/lib/customSongs';
import * as shared from '../src/lib/sharedSongs';

/**
 * v3.0.0 — 콘텐츠가 DB 로 옮겨져서, 시험은 진짜 Supabase 대신
 * content/rows.ts 가 만든 같은 행들을 contentStore 에 끼워 넣는다(목업 fetch).
 * 이 주입이 require 시점에 끝나므로, 아래 api 의 레슨 목록도 바로 채워져 있다.
 */
const TEST_ROWS = buildContentRows();
content.useContentRows(TEST_ROWS);

/** 통합 시험용 마운트 (CSS import 없이 App 만 올린다) */
export function mount(container: HTMLElement) {
  const root = createRoot(container);
  root.render(<App />);
  return root;
}

/** 시험에서 정답을 알아내고 데이터를 대조할 때 쓰는 통로 */
export const api = {
  findLesson: (mode: TutorialModeId | null, catId: string, sitId: string) => findLesson(mode, catId, sitId),
  tutorialModes: TUTORIAL_MODES,
  tutorialSoonModes: TUTORIAL_SOON_MODES,
  tutorialSoonNote: TUTORIAL_SOON_NOTE,
  lessonSets,
  pickSetIndex,
  tourLessons: lessonsForMode('tour'),
  feelLessons: lessonsForMode('feel'),
  /** v3.6.1 — 생활영어(life) = 관광(tour) + 느낌·경험(feel) 합친 목록 (동적으로 읽는다) */
  get lifeLessons() {
    return lessonsForMode('life');
  },
  difficultyOf,
  loadDifficultyFilter,
  pickRandomLesson,
  customModesFor,
  displayModeOf,
  opicLessons: () => lessonsForMode('opic'),
  movieLessons: () => lessonsForMode('movie'),
  animeLessons: () => lessonsForMode('anime'),
  fairytaleLessons: () => lessonsForMode('fairytale'),
  /** 노래는 콘텐츠가 늦게 도착하고 내가 추가한 곡도 붙으므로 그때그때 읽는다 */
  get songLessons() {
    return lessonsForMode('song');
  },
  songCategories: SONG_CATEGORIES,
  movieCategories: MOVIE_CATEGORIES,
  animeCategories: ANIME_CATEGORIES,
  fairytaleCategories: FAIRYTALE_CATEGORIES,
  lineNote,
  opicTypes: OPIC_TYPES,
  opicSits: OPIC_SITUATIONS_NEW,
  prepareTutorialQuiz,
  practiceQuizzes,
  examQuestionsFor,
  tourExam: TOUR_EXAM,
  feelExam: FEEL_EXAM,
  createCustomCategory,
  createCustomSong,
  questionByQid,
  solvedQuestions,
  wordQuestions,
  patternQuestions,
  dashboardSummary,
  tutorialProgress,
  lessonLevel,
};

/** 시험이 가짜 계정 서버를 끼우고, 저장 공간이 사람별로 나뉘는지 들여다보는 통로 */
export const cloudApi = {
  setBackend: cloud.setBackend,
  activeUser: cloud.activeUser,
  flush: cloud.flush,
  currentStats: cloud.currentStats,
  listOthers: cloud.listOthers,
};

export const storageApi = {
  setUserScope: storage.setUserScope,
  getUserScope: storage.getUserScope,
  exportProgress: storage.exportProgress,
  hasProgress: storage.hasProgress,
  copyGuestProgress: storage.copyGuestProgress,
  progressStats: storage.progressStats,
  loadCustomSongs: storage.loadCustomSongs,
  isTutDone: storage.isTutDone,
  markTutDone: storage.markTutDone,
  tutDoneIds: storage.tutDoneIds,
};

/** 등록 계정끼리 함께 보는 내 다이얼로그(es_shared_songs) 통로 — v3.2.0 */
export const sharedApi = {
  /** 지금 로그인한 사람으로 공유 표를 다시 읽어 온다 (가짜 백엔드가 끼워져 있다) */
  sync: async () => {
    const list = await shared.syncShared(cloud.activeUser());
    customSongs.setSharedSongs(list);
    return list;
  },
  entries: () => customSongs.getSharedSongs(),
  set: (list: Parameters<typeof customSongs.setSharedSongs>[0]) => customSongs.setSharedSongs(list),
  note: () => shared.sharedNote(),
  lessonsOf: (mode: Parameters<typeof customSongs.customSongLessons>[0]) => customSongs.customSongLessons(mode),
};

/** 콘텐츠 저장소 통로 — 목업 행 주입·상태 확인·다시 불러오기 */
export const contentApi = {
  rows: TEST_ROWS,
  /** 노래(비공개) 행을 뺀 공개 콘텐츠만 — 로그인 안 한 상태를 흉내 낼 때 */
  publicRows: TEST_ROWS.filter((r) => !r.is_private),
  useRows: content.useContentRows,
  state: content.getContentState,
  load: content.loadContent,
  clearCache: content.clearContentCache,
};
