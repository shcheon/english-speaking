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

/** 머리 오른쪽의 🎲 — 랜덤 기습 질문 */
export function IconDice({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="4" />
      <circle cx="9.1" cy="9.1" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="14.9" cy="14.9" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="14.9" cy="9.1" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="9.1" cy="14.9" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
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
