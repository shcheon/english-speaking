import { createRoot } from 'react-dom/client';
import App from '../src/App';
import { findLesson, lessonSets, TUTORIAL_MODES, TUTORIAL_SOON_MODES, TUTORIAL_SOON_NOTE, type TutorialModeId } from '../src/data/tutorial';
import { FEEL_LESSONS } from '../src/data/tutorial-feel';
import { opicLessons, OPIC_SITUATIONS_NEW, OPIC_TYPES } from '../src/data/tutorial-opic';
import { TOUR_LESSONS } from '../src/data/tutorial-tour';
import { SONG_CATEGORIES, SONG_LESSONS } from '../src/data/tutorial-song';
import { lineNote } from '../src/lib/line-note';
import { prepareTutorialQuiz, questionByQid, solvedQuestions, wordQuestions, patternQuestions } from '../src/lib/quiz';
import { dashboardSummary } from '../src/lib/dashboard';
import * as cloud from '../src/lib/cloud';
import * as storage from '../src/lib/storage';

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
  tourLessons: TOUR_LESSONS,
  feelLessons: FEEL_LESSONS,
  opicLessons,
  songLessons: SONG_LESSONS,
  songCategories: SONG_CATEGORIES,
  lineNote,
  opicTypes: OPIC_TYPES,
  opicSits: OPIC_SITUATIONS_NEW,
  prepareTutorialQuiz,
  questionByQid,
  solvedQuestions,
  wordQuestions,
  patternQuestions,
  dashboardSummary,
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
};
