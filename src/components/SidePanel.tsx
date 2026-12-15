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
  /** 실전 모드에서 제출한 건수 — 기록 요약에 보인다 */
  examCount: number;
  /** 튜토리얼 5단계 실전 답변 건수 */
  tutorialCount: number;
  onClose: () => void;
  onSelectView: (view: AppView) => void;
  onOpenChangelog: () => void;
  onOpenInfo: (kind: InfoKind) => void;
}

/**
 * 왼쪽에서 미끄러지는 서랍 — 리치봉봉과 같은 칸 구조.
 * ① 대시보드: 오늘 현황 · 복습 알림 · 빠른 시작 · 전체 진도
 * ② 학습: 튜토리얼 학습(5단계) · 단어(퀴즈) · 문장 패턴(퀴즈)
 * ③ 실전: 실전 모드(질문 → 답변 제출 → 3단 피드백)
 * ④ 복습: 표현 복습 — 맞힌 문제를 오래된 순서로 다시
 * ⑤ 기록: 요약 · 실전 기록 · 튜토리얼 답변 · 다른 사람 기록
 * ⑥ 설정: 구글 로그인 · 내 기록 공유 · 앱 정보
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
  tutorialCount,
  onClose,
  onSelectView,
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

  const learningNow = view === 'course' || view === 'words' || view === 'patterns';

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

        {/* ① 대시보드 — 앱을 열면 처음 보는 화면 */}
        <section className={`dr-sec${view === 'dashboard' ? ' is-now' : ''}`} aria-label="대시보드">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              1
            </span>{' '}
            대시보드
            {view === 'dashboard' ? <span className="dr-here">보는 중</span> : null}
          </h3>

          <button
            className={view === 'dashboard' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'dashboard' ? 'page' : undefined}
            onClick={() => onSelectView('dashboard')}
          >
            <span>
              <b className="dr-quick-title">🏠 대시보드</b>
              <i className="dr-quick-sub">오늘 현황 · 복습 알림 · 빠른 시작 · 전체 진도</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* ② 학습 */}
        <section className={`dr-sec${learningNow ? ' is-now' : ''}`} aria-label="학습">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              2
            </span>{' '}
            학습
            {learningNow ? <span className="dr-here">보는 중</span> : null}
          </h3>

          <button
            className={view === 'course' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'course' ? 'page' : undefined}
            onClick={() => onSelectView('course')}
          >
            <span>
              <b className="dr-quick-title">튜토리얼 학습</b>
              <i className="dr-quick-sub">모드 → 카테고리 → 개념 → 연습 → 실전</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button
            className={view === 'words' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'words' ? 'page' : undefined}
            onClick={() => onSelectView('words')}
          >
            <span>
              <b className="dr-quick-title">단어</b>
              <i className="dr-quick-sub">OPIc 빈출 · 일상 필수 어휘 4지선다</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
          <button
            className={view === 'patterns' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'patterns' ? 'page' : undefined}
            onClick={() => onSelectView('patterns')}
          >
            <span>
              <b className="dr-quick-title">문장 패턴</b>
              <i className="dr-quick-sub">뜻·패턴·빈칸 3유형 4지선다</i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* ③ 실전 */}
        <section className={`dr-sec${view === 'exam' ? ' is-now' : ''}`} aria-label="실전">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              3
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
        </section>

        {/* ④ 복습 */}
        <section className={`dr-sec${view === 'review' ? ' is-now' : ''}`} aria-label="복습">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              4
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
              <b className="dr-quick-title">표현 복습</b>
              <i className="dr-quick-sub">
                오래된 순서로 다시 풀기 · 별표 {starCount} · 마스터 {done}/{total}
              </i>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* ⑤ 기록 */}
        <section className={`dr-sec${view === 'stats' ? ' is-now' : ''}`} aria-label="기록">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              5
            </span>{' '}
            기록
            {view === 'stats' ? <span className="dr-here">보는 중</span> : null}
          </h3>

          <button className="dr-me dr-me-btn" type="button" onClick={() => onSelectView('stats')}>
            <span className="dr-me-av" aria-hidden="true">
              🔥
            </span>
            <span className="dr-m-txt">
              <span className="dr-m-name">연속 {streak}일째</span>
              <span className="dr-m-mail">
                실전 {examCount}건 · 튜토리얼 답변 {tutorialCount}건 · 남은 문장 {todoCount}
              </span>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* ⑥ 설정 — 구글 로그인 · 내 기록 공유 */}
        <section className={`dr-sec${view === 'settings' ? ' is-now' : ''}`} aria-label="설정">
          <h3 className="dr-label">
            <span className="dr-num" aria-hidden="true">
              6
            </span>{' '}
            설정
            {view === 'settings' ? <span className="dr-here">보는 중</span> : null}
          </h3>

          <button
            className={view === 'settings' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'settings' ? 'page' : undefined}
            onClick={() => onSelectView('settings')}
          >
            <span>
              <b className="dr-quick-title">⚙️ 설정</b>
              <i className="dr-quick-sub">구글 로그인 · 내 기록 공유 · 앱 정보</i>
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
