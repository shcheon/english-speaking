/* ==================== 화면 테마 (v3.4.0, v3.6.0 리치봉봉 토큰) ====================
   ⚙️ 설정의 화면 모드(라이트 / 다크). 고른 값은 이 기기 localStorage(eng_theme)에만 남고,
   <html data-theme="light|dark"> 로 즉시 반영된다. 고른 값이 없으면 기기 설정을 따른다
   (CSS 의 prefers-color-scheme 은 :root:not([data-theme]) 일 때만 쓰인다).
   위쪽 상태바 색(theme-color)도 리치봉봉처럼 테마에 맞춰 바꾼다. */

export type ThemeId = 'light' | 'dark';

const K_THEME = 'eng_theme';

/** 위쪽 상태바·주소창 색 — index.html 의 theme-color 와 같은 값 */
const THEME_COLOR: Record<ThemeId, string> = {
  light: '#EDF2FE',
  dark: '#17171C',
};

/** 저장된 테마 — 없으면 화면은 기기 설정을 따른다 */
export function getTheme(): ThemeId | null {
  try {
    const value = localStorage.getItem(K_THEME);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

/** 기기 설정이 어두운지 (저장된 테마가 없을 때만 쓴다) */
function deviceDark(): boolean {
  try {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  } catch {
    return false;
  }
}

/** 지금 화면에 적용된 테마 — 사용자가 고른 값, 없으면 기기 설정 */
export function currentTheme(): ThemeId {
  const saved = getTheme();
  if (saved) return saved;
  return deviceDark() ? 'dark' : 'light';
}

/** <html data-theme> 과 theme-color 를 그대로 붙인다 */
export function applyTheme(theme: ThemeId | null): void {
  try {
    const root = document.documentElement;
    if (theme) root.setAttribute('data-theme', theme);
    else root.removeAttribute('data-theme');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLOR[theme ?? (deviceDark() ? 'dark' : 'light')]);
  } catch {
    /* 무시 */
  }
}

export function setTheme(theme: ThemeId): void {
  try {
    localStorage.setItem(K_THEME, theme);
  } catch {
    /* 무시 */
  }
  applyTheme(theme);
}

/** 앱을 열 때 한 번 — 저장된 값이 있으면 그 테마로 */
export function bootTheme(): void {
  const saved = getTheme();
  applyTheme(saved);
}
