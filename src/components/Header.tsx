import type { RefObject } from 'react';
import { BrandMark, IconDice, IconMenu } from './Icons';
import type { AppView } from '../lib/types';

interface HeaderProps {
  /** 지금 보고 있는 화면 — 제목·소개 문구가 함께 바뀐다. */
  view: AppView;
  streak: number;
  done: number;
  total: number;
  onOpenMenu: () => void;
  /** 서랍이 열려 있는지 — ☰ 의 aria-expanded */
  menuOpen: boolean;
  onRandom: () => void;
  /** 서랍을 닫을 때 초점을 돌려놓을 ☰ 단추 */
  menuBtnRef: RefObject<HTMLButtonElement>;
}

const VIEW_TEXT: Record<AppView, { title: string; sub: string }> = {
  course: { title: '학습 모드', sub: '상황·문법 고르기 → 대화·개념 → 연습 → 실전' },
  lesson: { title: '기습 질문', sub: '6개 상황 · 300문장 · 랜덤 기습 질문' },
  exam: { title: '실전 모드', sub: '상황을 고르면 질문이 나와요 · 제출하면 세 가지로 채점' },
  examlog: { title: '실전 기록', sub: '제출한 답변과 피드백 다시 보기' },
  review: { title: '표현·복습장', sub: '별표 · 복습 필요 · 마스터한 표현' },
  stats: { title: '내 기록', sub: '연속 학습일과 상황별 마스터 지표' },
};

/**
 * 리치봉봉과 같은 머리 — 화면에 고정된 ☰ · 앱 그림 · 앱 이름(작게) · 화면 제목 · 상태 한 줄,
 * 오른쪽에 그 화면에서 바로 쓸 수 있는 동작(기습 질문 화면의 랜덤 질문).
 */
export default function Header({
  view,
  streak,
  done,
  total,
  onOpenMenu,
  menuOpen,
  onRandom,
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
          <div className="title-row">
            <h1 title={`${text.title} — ${text.sub}`}>{text.title}</h1>
          </div>
          <div className="sub-row">
            <p title={`${streak}일 연속 · ${done}/${total} 마스터`}>
              🔥 {streak}일 연속 · 🏆 {done}/{total} 마스터
            </p>
            {view === 'lesson' ? (
              <div className="head-actions">
                <button
                  className="head-icon"
                  type="button"
                  aria-label="랜덤 기습 질문"
                  title="랜덤 기습 질문"
                  onClick={onRandom}
                >
                  <IconDice />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
