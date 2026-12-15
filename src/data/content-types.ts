/**
 * 학습 콘텐츠 한 줄 — Supabase `es_content_items` 표의 행 모양 (v3.0.0).
 *
 * 예전에는 단어·패턴·300문장·튜토리얼 490세트가 모두 `src/data/` 의 코드라서
 * 앱 번들이 1MB 를 넘었다. 이제 그 내용은 DB 에 있고, 앱은 이 행들을 받아
 * 화면을 그린다. `is_private` 가 true 인 행(노래 가사 등)은 RLS 가 막아
 * `es_allowed_users` 에 등록된 구글 계정으로 로그인했을 때만 내려온다.
 */

export type ContentKind =
  | 'words'
  | 'patterns'
  | 'situations'
  | 'opic_situations'
  | 'lesson'
  /** v3.5.0 — 이미 있는 레슨에 '다른 대화' 세트만 더하는 행 (레슨 본문은 건드리지 않는다) */
  | 'lesson_variants';

export interface ContentRow {
  /** 행 id — 'words' · 'patterns' · 'situations' · 'opic_situations' 또는 레슨 id */
  id: string;
  kind: ContentKind;
  /** 레슨이면 'tour' | 'feel' | 'opic' | 'song' | 'movie' | 'anime' | 'fairytale' */
  mode: string | null;
  /** 레슨이면 카테고리 id */
  category: string | null;
  title: string | null;
  payload: unknown;
  is_private: boolean;
  sort_order: number;
}

/** `es_content_items` 에서 골라 오는 열 — payload 는 행마다 모양이 다르다 */
export const CONTENT_COLUMNS = 'id,kind,mode,category,title,payload,is_private,sort_order';
