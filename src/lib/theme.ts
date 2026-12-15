/* ==================== 화면 테마 (v3.4.0) ====================
   ⚙️ 설정의 ☀️ 화이트 / 🌙 다크. 고른 값은 이 기기 localStorage(eng_theme)에만 남고,
   <html data-theme="light|dark"> 로 즉시 반영된다. 고른 값이 없으면 기기 설정을 따른다
   (CSS 의 prefers-color-scheme 은 :root:not([data-theme]) 일 때만 쓰인다). */

export type ThemeId = 'light' | 'dark';

const K_THEME = 'eng_theme';

/** 저장된 테마 — 없으면 화면은 기기 설정을 따른다 */
export function getTheme(): ThemeId | null {
  try {
    const value = localStorage.getItem(K_THEME);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

/** 지금 화면에 적용된 테마 — 사용자가 고른 값, 없으면 기기 설정 */
export function currentTheme(): ThemeId {
  const saved = getTheme();
  if (saved) return saved;
  try {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/** <html data-theme> 에 그대로 붙인다 */
export function applyTheme(theme: ThemeId | null): void {
  try {
    const root = document.documentElement;
    if (theme) root.setAttribute('data-theme', theme);
    else root.removeAttribute('data-theme');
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
