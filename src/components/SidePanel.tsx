import { useCallback, useEffect, useRef, useState } from 'react';
import { BrandMark, IconChevron, IconClose } from './Icons';
import { APP_VERSION } from '../lib/version';
import type { InfoKind } from '../data/info';
import type { AppView } from '../lib/types';

interface SidePanelProps {
  view: AppView;
  streak: number;
  done: number;
  total: number;
  starCount: number;
  todoCount: number;
  /** 실전 기록에 쌓인 제출 건수 */
  examCount: number;
  onClose: () => void;
  onSelectView: (view: AppView) => void;
  /** 복습장을 특정 필터로 열기 */
  onReviewFilter: (filter: string) => void;
  /** 새 문제를 하나 만들어 기습 질문 화면으로 */
  onGenerate: () => void;
  onOpenChangelog: () => void;
  onOpenInfo: (kind: InfoKind) => void;
}

/**
 * 왼쪽에서 미끄러지는 서랍 — 리치봉봉과 같은 칸 구조.
 * ① 학습: 기습 질문 화면 · 새 문제 만들기
 * ② 실전: 실전 모드(질문 → 답변 제출 → 3단 피드백) · 실전 기록
 * ③ 복습: 표현·복습장 · 복습 필요만
 * ④ 내 기록: 연속 학습일·마스터 지표 화면
 * 바닥: 앱 안내 세 가지 + 변경이력
 */
export default function SidePanel({
  view,
  streak,
  done,
  total,
  starCount,
  todoCount,
  examCount,
  onClose,
  onSelectView,
  onReviewFilter,
  onGenerate,
  onOpenChangelog,
  onOpenInfo,
}: SidePanelProps) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);
  const doneRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const requestClose = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setOpen(false);
    window.setTimeout(() => onCloseRef.current(), 240);
  }, []);

  useEffect(() => {
    document.body.classList.add('is-locked');
    // 한 프레임 뒤에 열어야 닫힌 위치에서 시작해 미끄러지는 모습이 보인다.
    const frame = window.requestAnimationFrame(() => setOpen(true));
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 160);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      window.cancelAnimationFrame(frame);
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [requestClose]);

  return (
    <div className={`drawer-wrap${open ? ' is-open' : ''}`}>
      <button className="drawer-backdrop" type="button" aria-label="닫기" onClick={requestClose} />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawerTitle"
        onTouchStart={(event) => {
          const touch = event.touches[0];
          if (touch) swipeRef.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          const start = swipeRef.current;
          swipeRef.current = null;
          if (!start) return;
          const touch = event.changedTouches[0];
          if (!touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          // 열린 패널을 왼쪽으로 쓸면 닫는다.
          if (dx <= -52 && Math.abs(dx) > Math.abs(dy) * 1.3) requestClose();
        }}
      >
        <div className="drawer-head">
          <h2 id="drawerTitle">
            <span className="dr-brand" aria-hidden="true">
              <BrandMark className="dr-brand-svg" />
            </span>
            영어스피킹
          </h2>
          <button ref={closeRef} className="icon-btn" type="button" aria-label="닫기" onClick={requestClose}>
            <IconClose />
          </button>
        </div>

        {/* ① 학습 */}
        <section className={`dr-sec${view === 'lesson' ? ' is-now' : ''}`} aria-label="학습">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              1
            </span>{' '}
            학습
            {view === 'lesson' ? <span className="dr-here">보는 중</span> : null}
          </h3>

          <button
            className={view === 'course' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'course' ? 'page' : undefined}
            onClick={() => onSelectView('course')}
          >
            <span>
              <b className="dr-quick-title">4단계 학습</b>
              <i className="dr-quick-sub">상황·문법 → 대화 → 연습 → 실전</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button
            className={view === 'lesson' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'lesson' ? 'page' : undefined}
            onClick={() => onSelectView('lesson')}
          >
            <span>
              <b className="dr-quick-title">기습 질문</b>
              <i className="dr-quick-sub">6개 상황 300문장 · 듣고 답하기</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button
            className="dr-quick"
            type="button"
            onClick={() => {
              onGenerate();
            }}
          >
            <span>
              <b className="dr-quick-title">새 문제 만들기</b>
              <i className="dr-quick-sub">6,041가지 조합 · 즉석 생성</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* ② 실전 */}
        <section className={`dr-sec${view === 'exam' || view === 'examlog' ? ' is-now' : ''}`} aria-label="실전">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              2
            </span>{' '}
            실전
            {view === 'exam' ? <span className="dr-here">보는 중</span> : null}
          </h3>

          <button
            className={view === 'exam' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'exam' ? 'page' : undefined}
            onClick={() => onSelectView('exam')}
          >
            <span>
              <b className="dr-quick-title">실전 모드</b>
              <i className="dr-quick-sub">상황 고르기 · 답변 제출 · 3단 피드백</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button
            className={view === 'examlog' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'examlog' ? 'page' : undefined}
            onClick={() => onSelectView('examlog')}
          >
            <span>
              <b className="dr-quick-title">실전 기록</b>
              <i className="dr-quick-sub">제출한 답변 {examCount}건 · 피드백 다시 보기</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* ③ 복습 */}
        <section className={`dr-sec${view === 'review' ? ' is-now' : ''}`} aria-label="복습">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              3
            </span>{' '}
            복습
            {view === 'review' ? <span className="dr-here">보는 중</span> : null}
          </h3>

          <button
            className={view === 'review' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'review' ? 'page' : undefined}
            onClick={() => onSelectView('review')}
          >
            <span>
              <b className="dr-quick-title">표현·복습장</b>
              <i className="dr-quick-sub">
                별표 {starCount} · 마스터 {done}/{total}
              </i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button className="dr-quick" type="button" onClick={() => onReviewFilter('todo')}>
            <span>
              <b className="dr-quick-title">복습 필요만</b>
              <i className="dr-quick-sub">아직 마스터하지 않은 {todoCount}문장</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* ④ 내 기록 */}
        <section className={`dr-sec${view === 'stats' ? ' is-now' : ''}`} aria-label="내 기록">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              4
            </span>{' '}
            내 기록
            {view === 'stats' ? <span className="dr-here">보는 중</span> : null}
          </h3>

          <button className="dr-me dr-me-btn" type="button" onClick={() => onSelectView('stats')}>
            <span className="dr-me-av" aria-hidden="true">
              🔥
            </span>
            <span className="dr-m-txt">
              <span className="dr-m-name">연속 {streak}일째</span>
              <span className="dr-m-mail">
                마스터 {done}/{total} · 목표 {total}문장
              </span>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* 바닥: 안내·정책·변경이력 (세로로) */}
        <div className="dr-stack">
          <button className="dr-stack-btn" type="button" onClick={() => onOpenInfo('about')}>
            <span>앱 소개</span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button className="dr-stack-btn" type="button" onClick={() => onOpenInfo('guide')}>
            <span>학습 방법</span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button className="dr-stack-btn" type="button" onClick={() => onOpenInfo('privacy')}>
            <span>기록과 개인정보</span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button className="dr-stack-btn" type="button" onClick={onOpenChangelog}>
            <span>변경이력</span>
            <span className="dr-ver">{APP_VERSION}</span>
          </button>
        </div>
        <p className="dr-foot">영어스피킹</p>
      </aside>
    </div>
  );
}
