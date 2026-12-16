import type { RefObject } from 'react';
import { BrandMark, IconMenu } from './Icons';
import type { AppView } from '../lib/types';

interface HeaderProps {
  /** 지금 보고 있는 화면 — 제목·소개 문구가 함께 바뀐다. */
  view: AppView;
  streak: number;
  /** 튜토리얼 레슨 완료 수 — 앱 전체 진도는 레슨 기준 (v3.5.3) */
  lessonDone: number;
  lessonTotal: number;
  onOpenMenu: () => void;
  /** 서랍이 열려 있는지 — ☰ 의 aria-expanded */
  menuOpen: boolean;
  /** 서랍을 닫을 때 초점을 돌려놓을 ☰ 단추 */
  menuBtnRef: RefObject<HTMLButtonElement>;
}

const VIEW_TEXT: Record<AppView, { title: string; sub: string }> = {
  dashboard: { title: '대시보드', sub: '오늘 현황 · 복습 알림 · 빠른 시작 · 전체 진도' },
  course: { title: '튜토리얼 학습', sub: '모드 → 카테고리 → 다이얼로그 → 연습 → 실전' },
  words: { title: '단어', sub: 'OPIc 빈출·일상 필수 어휘 4지선다 — 맞힌 문제는 다시 나오지 않아요' },
  patterns: { title: '문장 패턴', sub: '뜻→패턴 · 패턴→뜻 · 예문 빈칸 4지선다' },
  exam: { title: '실전 모드', sub: '상황을 고르면 질문이 나와요 · 제출하면 세 가지로 채점' },
  review: { title: '표현 복습', sub: '맞힌 문제를 마지막 학습일이 오래된 순서로 다시 풀기' },
  stats: { title: '기록', sub: '요약 · 실전 기록 · 튜토리얼 답변' },
  settings: { title: '설정', sub: '구글 로그인 · 내 기록 공유 · 앱 정보' },
};

/**
 * 리치봉봉과 같은 머리 — 화면에 고정된 ☰ · 앱 그림 · 앱 이름 · 상태 한 줄.
 *
 * v2.10.0 — 화면 이름 h1(대시보드·튜토리얼 학습 …)은 사이드 메뉴와 겹쳐 모바일 공간만
 * 잡아먹어 화면에서 지우고, 화면 이름은 스크린리더용(sr-only) h1 으로만 남긴다.
 */
export default function Header({
  view,
  streak,
  lessonDone,
  lessonTotal,
  onOpenMenu,
  menuOpen,
  menuBtnRef,
}: HeaderProps) {
  const text = VIEW_TEXT[view];

  return (
    <header className="top">
      <div className="brand">
        <button
          ref={menuBtnRef}
          className="menu-btn"
          type="button"
          aria-label="영어스피킹 메뉴 열기"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={onOpenMenu}
        >
          <IconMenu />
        </button>
        <span className="brand-icon" aria-hidden="true">
          <BrandMark className="brand-bag" />
        </span>
        <div className="brand-txt">
          <p className="brand-kicker">영어스피킹</p>
          <h1 className="sr-only">{text.title}</h1>
          <div className="sub-row">
            <p title={`${streak}일 연속 · 튜토리얼 레슨 ${lessonDone}/${lessonTotal} 완료`}>
              🔥 {streak}일 연속 · 🏆 레슨 {lessonDone}/{lessonTotal}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
