import type { ReactNode } from 'react';

/**
 * 토스 모던 톤의 라인 아이콘 모음 — 리치봉봉(Icons.tsx)과 같은 규칙.
 * 24×24 격자, 획은 currentColor 를 따라가므로 놓인 자리의 색만 바꾸면 함께 물든다.
 */

export interface IconProps {
  className?: string;
}

function Svg({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** 화면 왼쪽 위의 ☰ — 사이드 서랍을 연다 */
export function IconMenu({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
    >
      <path d="M3 5.5h14M3 10h14M3 14.5h14" />
    </svg>
  );
}

export function IconClose({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6" />
    </Svg>
  );
}

export function IconChevron({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m9.6 5.8 6.2 6.2-6.2 6.2" />
    </Svg>
  );
}

/** 서랍·머리에 쓰는 앱 그림 — 말풍선과 소리 파형 (영어로 말하기) */
export function BrandMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        d="M8.4 5.2h15.2a4 4 0 0 1 4 4v9.2a4 4 0 0 1-4 4h-7.1l-4.7 3.9a1.1 1.1 0 0 1-1.8-.85V22.4H8.4a4 4 0 0 1-4-4V9.2a4 4 0 0 1 4-4Z"
        fill="#3182F6"
      />
      <path
        d="M10.6 11.4v4.8M14.2 9.6v8.4M17.8 11v5.6M21.4 12.4v2.8"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* ---------- 리치봉봉 v1.19.98 선 아이콘 — 사이드 메뉴 · 설정 팝업 ---------- */

export function IconCheck({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="m5.2 12.6 4.3 4.3L19 7.4" />
    </Svg>
  );
}

export function IconEye({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M2.6 12S6 6.4 12 6.4 21.4 12 21.4 12 18 17.6 12 17.6 2.6 12 2.6 12Z" />
      <circle cx="12" cy="12" r="2.7" />
    </Svg>
  );
}

export function IconEyeOff({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M2.6 12S6 6.4 12 6.4 21.4 12 21.4 12 18 17.6 12 17.6 2.6 12 2.6 12Z" />
      <circle cx="12" cy="12" r="2.7" />
      <path d="M4.4 4.4l15.2 15.2" />
    </Svg>
  );
}

export function IconHome({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4.2 10.4 12 4.2l7.8 6.2V19a1 1 0 0 1-1 1H5.2a1 1 0 0 1-1-1v-8.6Z" fill="currentColor" fillOpacity=".12" />
      <path d="M4.2 10.4 12 4.2l7.8 6.2V19a1 1 0 0 1-1 1H5.2a1 1 0 0 1-1-1v-8.6Z" />
      <path d="M9.6 20v-5.2h4.8V20" />
    </Svg>
  );
}

/** 튜토리얼 학습 — 말하기 거품(대화) */
export function IconChat({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 5.2h14a2.4 2.4 0 0 1 2.4 2.4v7.4a2.4 2.4 0 0 1-2.4 2.4h-6.2l-3.8 3v-3H5a2.4 2.4 0 0 1-2.4-2.4V7.6A2.4 2.4 0 0 1 5 5.2Z" fill="currentColor" fillOpacity=".12" />
      <path d="M5 5.2h14a2.4 2.4 0 0 1 2.4 2.4v7.4a2.4 2.4 0 0 1-2.4 2.4h-6.2l-3.8 3v-3H5a2.4 2.4 0 0 1-2.4-2.4V7.6A2.4 2.4 0 0 1 5 5.2Z" />
      <path d="M7.6 10h8.8M7.6 13.2h5.6" />
    </Svg>
  );
}

/** 단어 — 펼친 책 */
export function IconBook({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 6.4c-1.5-1.3-3.8-1.9-6.6-1.9v13c2.8 0 5.1.6 6.6 1.9 1.5-1.3 3.8-1.9 6.6-1.9v-13c-2.8 0-5.1.6-6.6 1.9Z" fill="currentColor" fillOpacity=".12" />
      <path d="M12 6.4c-1.5-1.3-3.8-1.9-6.6-1.9v13c2.8 0 5.1.6 6.6 1.9 1.5-1.3 3.8-1.9 6.6-1.9v-13c-2.8 0-5.1.6-6.6 1.9Z" />
      <path d="M12 6.4v13" />
    </Svg>
  );
}

/** 문장 패턴 — 겹친 카드 */
export function IconLayers({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 3.8 3.4 8.2 12 12.6l8.6-4.4L12 3.8Z" fill="currentColor" fillOpacity=".14" />
      <path d="M12 3.8 3.4 8.2 12 12.6l8.6-4.4L12 3.8Z" />
      <path d="M4 12.2 12 16.2l8-4" />
      <path d="M4 16 12 20l8-4" />
    </Svg>
  );
}

/** 실전 모드 — 마이크 */
export function IconMic({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="9" y="3.2" width="6" height="10.4" rx="3" fill="currentColor" fillOpacity=".14" />
      <rect x="9" y="3.2" width="6" height="10.4" rx="3" />
      <path d="M5.6 11.2a6.4 6.4 0 0 0 12.8 0" />
      <path d="M12 17.6v3M9 20.6h6" />
    </Svg>
  );
}

/** 표현 복습 — 순환 화살표 */
export function IconRepeat({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M17.5 6.2A7 7 0 0 0 5.6 8.4M6.5 17.8a7 7 0 0 0 11.9-2.2" />
      <path d="M18 3v3.6h-3.6M6 21v-3.6h3.6" />
    </Svg>
  );
}

/** 기록 — 막대 그래프 */
export function IconChart({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4.6 19.4V13M9.8 19.4V9M15 19.4v-4.6M20.2 19.4V5.4" strokeWidth={2.4} />
    </Svg>
  );
}

/** 설정 — 톱니 */
export function IconGear({ className }: IconProps) {
  return (
    <Svg className={className}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <rect key={deg} x="10.7" y="2.9" width="2.6" height="4.4" rx="1" transform={`rotate(${deg} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="5.6" fill="currentColor" fillOpacity=".12" />
      <circle cx="12" cy="12" r="5.6" />
      <circle cx="12" cy="12" r="2.4" />
    </Svg>
  );
}
