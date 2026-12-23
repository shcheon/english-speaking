/**
 * 레슨 보관함 — 콘텐츠는 Supabase `es_content_items`(kind='lesson') 에 있고,
 * lib/contentStore 가 불러온 레슨을 모드별로 여기에 채운다 (v3.0.0).
 *
 * 앱 코드는 늘 이 보관함을 거쳐 레슨을 읽으므로, 화면은 콘텐츠가 늦게 도착해도
 * 다시 그리기만 하면 된다. 노래(mode='song')는 저작권 콘텐츠라 DB 에서
 * 등록된 계정에만 내려오고, 오지 않으면 빈 배열 그대로 둔다.
 */
import type { TutorialLesson } from './tutorial';
import type { CustomItemMode } from '../lib/types';

export const LESSON_BUCKETS: Record<CustomItemMode, TutorialLesson[]> = {
  tour: [],
  feel: [],
  opic: [],
  song: [],
  movie: [],
  anime: [],
  fairytale: [],
};

/** 한 모드의 레슨 목록 (없으면 빈 배열) */
export function lessonsOf(mode: CustomItemMode): TutorialLesson[] {
  return LESSON_BUCKETS[mode] || [];
}

/** contentStore 가 DB(또는 캐시)에서 받은 레슨을 그 모드 자리에 채운다 */
export function setLessons(mode: CustomItemMode, list: TutorialLesson[]): void {
  const bucket = LESSON_BUCKETS[mode];
  if (!bucket) return;
  bucket.length = 0;
  bucket.push(...list);
}
