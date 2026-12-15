/**
 * OPIC 시험 모드의 질문 유형 6개 · 상황 6개 — 카테고리 목록에 쓰는 작은 이름표라
 * 앱에 그대로 두고, 대화·연습 같은 무거운 콘텐츠만 DB 에서 불러온다 (v3.0.0).
 */
import type { TutorialCategory } from './tutorial';

export interface OpicType {
  id: string;
  label: string;
  icon: string;
  sub: string;
}

export const OPIC_TYPES: OpicType[] = [
  { id: 'desc', label: '묘사', icon: '🖼️', sub: '사진·공간·사물을 있는 그대로 옮기기' },
  { id: 'routine', label: '루틴·습관', icon: '🔁', sub: '빈도와 순서로 하루를 말하기' },
  { id: 'past', label: '과거 경험', icon: '🕰️', sub: '시간 표지와 감정으로 이야기하기' },
  { id: 'compare', label: '비교·변화', icon: '↔️', sub: '예전과 지금을 대비하기' },
  { id: 'roleplay', label: '롤플레이', icon: '📞', sub: '문제 상황에서 정중히 요청하기' },
  { id: 'issue', label: '돌발 이슈', icon: '⚡', sub: '예상 밖 상황에 대처 말하기' },
];

export const OPIC_SITUATIONS_NEW: TutorialCategory[] = [
  { id: 'home', label: '주거·동네', icon: '🏠', sub: '집 구조 · 동네 묘사 · 이웃' },
  { id: 'cafe', label: '카페·식당', icon: '☕', sub: '단골집 · 주문 습관 · 변화' },
  { id: 'leisure', label: '여가·취미', icon: '🎧', sub: '주말 루틴 · 시작한 계기' },
  { id: 'travel', label: '국내·해외여행', icon: '🧳', sub: '기억에 남는 여행 · 계획' },
  { id: 'tech', label: '테크·가전', icon: '💻', sub: '매일 쓰는 기기 · 달라진 생활' },
  { id: 'health', label: '건강·운동', icon: '🏃', sub: '운동 루틴 · 컨디션 관리' },
];
