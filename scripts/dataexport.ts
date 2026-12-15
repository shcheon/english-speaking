import { PATTERNS, PATTERN_FILTERS } from '../src/data/patterns';
import { FEEL_CATEGORIES, TUTORIAL_MODES, TUTORIAL_SOON_MODES, TUTORIAL_SOON_NOTE, TOUR_CATEGORIES } from '../src/data/tutorial';
import { FEEL_LESSONS } from '../src/data/tutorial-feel';
import { OPIC_SITUATIONS_NEW, OPIC_TYPES, opicLessons } from '../src/data/tutorial-opic';
import { TOUR_LESSONS } from '../src/data/tutorial-tour';
import { WORD_FILTERS, WORDS } from '../src/data/words';

const out = {
  WORDS,
  WORD_FILTERS,
  PATTERNS,
  PATTERN_FILTERS,
  TUTORIAL_MODES,
  TUTORIAL_SOON_MODES,
  TUTORIAL_SOON_NOTE,
  TOUR_CATEGORIES,
  FEEL_CATEGORIES,
  OPIC_TYPES,
  OPIC_SITUATIONS_NEW,
  TUTORIAL_LESSONS: [...TOUR_LESSONS, ...FEEL_LESSONS, ...opicLessons()],
};
process.stdout.write(JSON.stringify(out));
