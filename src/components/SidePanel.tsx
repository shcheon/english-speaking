import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  BrandMark,
  IconBook,
  IconChart,
  IconChat,
  IconChevron,
  IconClose,
  IconGear,
  IconHome,
  IconLayers,
  IconMic,
  IconRepeat,
} from './Icons';
import { APP_VERSION } from '../lib/version';
import type { InfoKind } from '../data/info';
import type { AppView } from '../lib/types';

interface SidePanelProps {
  view: AppView;
  onClose: () => void;
  onSelectView: (view: AppView) => void;
  /** 바닥 `서비스 소개` — 앱 소개·학습 방법·기록과 개인정보·변경이력은 그 팝업 안 탭으로 모여 있다 */
  onOpenInfo: (kind: InfoKind) => void;
}

interface NavItem {
  view: AppView;
  label: string;
  icon: ReactNode;
  tone: string;
}

/**
 * 왼쪽에서 미끄러지는 서랍 — 리치봉봉(couples_budget v1.19.98)과 같은 한 줄 메뉴.
 * 번호·상위 제목·'보는 중' 배지·부제 없이, 색 톤 아이콘 + 한 줄 이름만 이어 붙이고
 * 맨 아래에 ⚙️ 설정을 둔다. 바닥에는 `서비스 소개` 한 줄(버전·변경이력은 팝업 탭).
 */
const NAV_ITEMS: NavItem[] = [
  { view: 'dashboard', label: '대시보드', icon: <IconHome />, tone: 'is-dashboard' },
  { view: 'course', label: '튜토리얼 학습', icon: <IconChat />, tone: 'is-course' },
  { view: 'words', label: '단어', icon: <IconBook />, tone: 'is-words' },
  { view: 'patterns', label: '문장 패턴', icon: <IconLayers />, tone: 'is-patterns' },
  { view: 'exam', label: '실전 모드', icon: <IconMic />, tone: 'is-exam' },
  { view: 'review', label: '표현 복습', icon: <IconRepeat />, tone: 'is-review' },
  { view: 'stats', label: '기록', icon: <IconChart />, tone: 'is-stats' },
];

export default function SidePanel({ view, onClose, onSelectView, onOpenInfo }: SidePanelProps) {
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
          <h2 id="drawerTitle" className="dr-title">
            <span className="dr-brand" aria-hidden="true">
              <BrandMark className="dr-brand-svg" />
            </span>
            영어스피킹
            <span className="dr-ver">{APP_VERSION}</span>
          </h2>
          <button ref={closeRef} className="icon-btn" type="button" aria-label="닫기" onClick={requestClose}>
            <IconClose />
          </button>
        </div>

        <section className="dr-sec dr-sec-plain dr-nav" aria-label="화면 이동">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              className={view === item.view ? 'dr-quick is-on' : 'dr-quick'}
              type="button"
              aria-current={view === item.view ? 'page' : undefined}
              onClick={() => onSelectView(item.view)}
            >
              <span>
                <b className="dr-quick-title">
                  <span className={`tp-sec-ico dr-nav-ico ${item.tone}`} aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </b>
              </span>
              <span className="chev" aria-hidden="true">
                <IconChevron />
              </span>
            </button>
          ))}

          {/* 하단 ⚙️ 설정 — 리치봉봉 서랍처럼 목록 맨 끝에 둔다 */}
          <div className="dr-nav-sep" aria-hidden="true" />
          <button
            className={view === 'settings' ? 'dr-quick is-on' : 'dr-quick'}
            type="button"
            aria-current={view === 'settings' ? 'page' : undefined}
            onClick={() => onSelectView('settings')}
          >
            <span>
              <b className="dr-quick-title">
                <span className="tp-sec-ico dr-nav-ico is-settings" aria-hidden="true">
                  <IconGear />
                </span>
                설정
              </b>
            </span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </section>

        {/* 바닥: 서비스 소개 하나로 — 앱 소개·학습 방법·기록과 개인정보·변경이력은 팝업 안 탭으로 */}
        <div className="dr-stack">
          <button className="dr-stack-btn" type="button" onClick={() => onOpenInfo('about')}>
            <span>서비스 소개</span>
            <span className="chev" aria-hidden="true">
              <IconChevron />
            </span>
          </button>
        </div>
        <p className="dr-foot">영어스피킹</p>
      </aside>
    </div>
  );
}
