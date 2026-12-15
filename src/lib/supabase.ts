/**
 * Supabase 연결 한 곳 — 리치봉봉과 같은 프로젝트(commonDB)를 그대로 쓴다.
 *
 * 접속 정보는 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY 환경변수를 먼저 보고,
 * 비어 있으면 commonDB 기본값을 쓴다. 그래서 .env 없이 빌드해도 바로 동작한다.
 * (anon/publishable 키는 브라우저에 공개되는 클라이언트용 키이고, 실제 데이터는
 *  es_user_progress 의 RLS 가 본인·공유 켠 사람만 보게 막는다.)
 *
 * 계정은 구글 로그인 하나. 로그인 세션은 이 브라우저(es_auth_v1)에 남는다.
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const FALLBACK_URL = 'https://kerajdixknoosmqlbmgi.supabase.co';
const FALLBACK_KEY = 'sb_publishable_4AKCex__7A44oZdNKWtpKg_2vTqu0YX';

const env = ((import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {}) as Record<
  string,
  string | undefined
>;
const envUrl = (env.VITE_SUPABASE_URL ?? '').trim();
const envKey = (env.VITE_SUPABASE_ANON_KEY ?? '').trim();

export const SUPABASE_URL = envUrl || FALLBACK_URL;
export const SUPABASE_KEY = envKey || FALLBACK_KEY;
/** true 면 .env 값, false 면 commonDB 기본값을 쓰는 중. */
export const USING_ENV_CONFIG = Boolean(envUrl && envKey);

/** 개인별 학습 기록 표 (supabase/english_speaking.sql 이 만든다) */
export const TABLE = 'es_user_progress';

/**
 * 구글 로그인을 마치고 돌아올 주소.
 * 지금 열려 있는 페이지(로컬 미리보기·GitHub Pages 어느 쪽이든)로 돌아온다.
 * Supabase Authentication → URL Configuration → Redirect URLs 에 이 주소가 있어야 한다.
 */
export function redirectUrl(): string {
  if (typeof window === 'undefined') return 'https://shcheon.github.io/english-speaking/';
  return window.location.origin + window.location.pathname;
}

export const supabase: SupabaseClient = (() => {
  // Node(jsdom) 시험 환경에는 WebSocket 이 없어 supabase 가 client 를 만들다 던진다.
  // 이 앱은 실시간(realtime) 구독을 쓰지 않고 로그인·표 읽기/쓰기만 쓰므로, 없을 때만 빈 구현을 끼운다.
  const g = globalThis as unknown as { WebSocket?: unknown };
  if (!g.WebSocket) {
    g.WebSocket = class {
      close(): void {}
      send(): void {}
      addEventListener(): void {}
      removeEventListener(): void {}
    };
  }
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: 'es_auth_v1',
      flowType: 'implicit',
    },
  });
})();
