import { createRoot } from 'react-dom/client';
import App from '../src/App';
import { findLesson, lessonSets, type TutorialModeId } from '../src/data/tutorial';
import { FEEL_LESSONS } from '../src/data/tutorial-feel';
import { opicLessons, OPIC_SITUATIONS_NEW, OPIC_TYPES } from '../src/data/tutorial-opic';
import { TOUR_LESSONS } from '../src/data/tutorial-tour';
import { prepareTutorialQuiz, questionByQid, solvedQuestions, wordQuestions, patternQuestions } from '../src/lib/quiz';

/** 통합 시험용 마운트 (CSS import 없이 App 만 올린다) */
export function mount(container: HTMLElement) {
  const root = createRoot(container);
  root.render(<App />);
  return root;
}

/** 시험에서 정답을 알아내고 데이터를 대조할 때 쓰는 통로 */
export const api = {
  findLesson: (mode: TutorialModeId | null, catId: string, sitId: string) => findLesson(mode, catId, sitId),
  lessonSets,
  tourLessons: TOUR_LESSONS,
  feelLessons: FEEL_LESSONS,
  opicLessons,
  opicTypes: OPIC_TYPES,
  opicSits: OPIC_SITUATIONS_NEW,
  prepareTutorialQuiz,
  questionByQid,
  solvedQuestions,
  wordQuestions,
  patternQuestions,
};
