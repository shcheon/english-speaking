/**
 * 학습 콘텐츠 전체를 `es_content_items` 행 목록으로 만든다 — seed SQL 생성기와
 * 통합 시험(jsdom)이 함께 쓴다. 이 파일은 앱 번들에 들어가지 않는다(content/ 는 src/ 밖).
 *
 * 행 구성 (총 54행)
 *  · words           1행  — 단어 72개 + 필터
 *  · patterns        1행  — 문장 패턴 45개 + 필터
 *  · situations      1행  — 300문장 6상황
 *  · opic_situations 1행  — OPIc 7묶음 × 3문항
 *  · lesson         50행  — 관광 10 + 느낌 3 + OPIc 36 + 노래 1(비공개)
 */
import type { ContentRow } from '../src/data/content-types';
import type { TutorialLesson } from '../src/data/tutorial';
import { PATTERN_FILTERS } from '../src/data/patterns';
import { PATTERNS as PATTERNS_BASE } from './patterns';
import { PATTERNS_EXTRA } from './patterns-extra';
import { OPIC_SITUATIONS } from './opic-situations';
import { SITUATIONS } from './situations';
import { FEEL_LESSONS } from './tutorial-feel';
import { opicLessons } from './tutorial-opic';
import { SONG_LESSONS } from './private/tutorial-song';
import { TOUR_LESSONS } from './tutorial-tour';
import { WORD_FILTERS } from '../src/data/words';
import { WORDS as WORDS_BASE } from './words';
import { WORDS_EXTRA, WORDS_EXTRA_2 } from './words-extra';

/** 단어 전체 — 기본 72 + v3.3.0 추가분 */
export const WORDS = [...WORDS_BASE, ...WORDS_EXTRA, ...WORDS_EXTRA_2];

/** 문장 패턴 전체 — 기본 45 + v3.3.0 추가분 */
export const PATTERNS = [...PATTERNS_BASE, ...PATTERNS_EXTRA];

/** 모든 레슨 — 모드별 순서(관광·느낌·OPIc·노래)를 그대로 유지한다 */
export function allLessons(): TutorialLesson[] {
  return [...TOUR_LESSONS, ...FEEL_LESSONS, ...opicLessons(), ...SONG_LESSONS];
}

export function buildContentRows(): ContentRow[] {
  const rows: ContentRow[] = [
    {
      id: 'words',
      kind: 'words',
      mode: null,
      category: null,
      title: '단어 ' + WORDS.length,
      payload: { filters: WORD_FILTERS, items: WORDS },
      is_private: false,
      sort_order: 10,
    },
    {
      id: 'patterns',
      kind: 'patterns',
      mode: null,
      category: null,
      title: '문장 패턴 ' + PATTERNS.length,
      payload: { filters: PATTERN_FILTERS, items: PATTERNS },
      is_private: false,
      sort_order: 20,
    },
    {
      id: 'situations',
      kind: 'situations',
      mode: null,
      category: null,
      title: '300문장 · 6상황',
      payload: { items: SITUATIONS },
      is_private: false,
      sort_order: 30,
    },
    {
      id: 'opic_situations',
      kind: 'opic_situations',
      mode: null,
      category: null,
      title: 'OPIc 기습질문 21',
      payload: { items: OPIC_SITUATIONS },
      is_private: false,
      sort_order: 40,
    },
  ];

  allLessons().forEach((lesson, index) => {
    rows.push({
      id: lesson.id,
      kind: 'lesson',
      mode: lesson.mode,
      category: lesson.catId,
      title: lesson.title,
      payload: lesson,
      /* 노래 가사는 저작권 콘텐츠 — 등록된 구글 계정에만 내려간다 */
      is_private: lesson.mode === 'song',
      sort_order: 100 + index,
    });
  });

  return rows;
}
