/**
 * 학습 콘텐츠 전체를 `es_content_items` 행 목록으로 만든다 — seed SQL 생성기와
 * 통합 시험(jsdom)이 함께 쓴다. 이 파일은 앱 번들에 들어가지 않는다(content/ 는 src/ 밖).
 *
 * 행 구성 (v3.5.0 — 총 73행)
 *  · words           1행  — 단어 262개 + 필터
 *  · patterns        1행  — 문장 패턴 164개 + 필터
 *  · situations      1행  — 300문장 6상황
 *  · opic_situations 1행  — OPIc 7묶음 × 3문항
 *  · lesson_variants 3행  — 관광 · 느낌 · OPIc 의 보강 '다른 대화' 세트
 *  · lesson         66행  — 관광 10 + 느낌 3 + OPIc 36 + 노래 1(비공개) + 영화 5 + 애니 5 + 동화 6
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
import { FAIRYTALE_LESSONS } from './tutorial-fairytale';
import { MOVIE_LESSONS } from './tutorial-movie';
import { ANIME_LESSONS } from './tutorial-anime';
import { FEEL_EXTRA_V350, TOUR_EXTRA_V350 } from './tutorial-tour-v350';
import { opicExtraItems } from './tutorial-opic-v350';
import { WORD_FILTERS } from '../src/data/words';
import { WORDS as WORDS_BASE } from './words';
import { WORDS_EXTRA, WORDS_EXTRA_2 } from './words-extra';

/** 단어 전체 — 기본 72 + v3.3.0 추가분 */
export const WORDS = [...WORDS_BASE, ...WORDS_EXTRA, ...WORDS_EXTRA_2];

/** 문장 패턴 전체 — 기본 45 + v3.3.0 추가분 */
export const PATTERNS = [...PATTERNS_BASE, ...PATTERNS_EXTRA];

/** 모든 레슨 — 모드별 순서(관광·느낌·OPIc·노래·영화·애니메이션·동화)를 그대로 유지한다 */
export function allLessons(): TutorialLesson[] {
  return [
    ...TOUR_LESSONS,
    ...FEEL_LESSONS,
    ...opicLessons(),
    ...SONG_LESSONS,
    ...MOVIE_LESSONS,
    ...ANIME_LESSONS,
    ...FAIRYTALE_LESSONS,
  ];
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

  /* v3.5.0 — 이미 있는 레슨에 '다른 대화' 세트만 더하는 행 (레슨 payload 는 그대로) */
  const extraRows: ContentRow[] = [
    {
      id: 'variants-tour',
      kind: 'lesson_variants',
      mode: 'tour',
      category: null,
      title: '관광여행 보강 대화 20세트',
      payload: {
        /* 키는 레슨 id — 카테고리 id(airport 등)와 다르므로 레슨에서 찾아 붙인다 */
        items: Object.keys(TOUR_EXTRA_V350).map((lessonId) => ({
          catId: TOUR_LESSONS.find((l) => l.id === lessonId)?.catId || lessonId,
          lessonId,
          variants: TOUR_EXTRA_V350[lessonId],
        })),
      },
      is_private: false,
      sort_order: 90,
    },
    {
      id: 'variants-feel',
      kind: 'lesson_variants',
      mode: 'feel',
      category: null,
      title: '느낌·경험 보강 대화 6세트',
      payload: {
        items: Object.keys(FEEL_EXTRA_V350).map((catId) => ({ catId, variants: FEEL_EXTRA_V350[catId] })),
      },
      is_private: false,
      sort_order: 91,
    },
    {
      id: 'variants-opic',
      kind: 'lesson_variants',
      mode: 'opic',
      category: null,
      title: 'OPIc 보강 대화 36세트',
      /* OPIc 은 카테고리(질문 유형) 하나에 레슨이 6개 — lessonId 로 하나씩 붙인다 */
      payload: { items: opicExtraItems() },
      is_private: false,
      sort_order: 92,
    },
  ];
  rows.push(...extraRows);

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
