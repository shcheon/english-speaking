/**
 * 구글 로그인 · 개인별 기록 동기화 · 다른 사람 기록 보기.
 *
 * 화면(App·SidePanel·StatsTab)은 이 파일의 함수만 부른다. 실제 서버와 이야기하는
 * 부분은 CloudBackend 하나로 모아 두어서, 시험(scripts/dom-run.cjs)에서는 같은
 * 약속을 지키는 가짜 백엔드를 끼워 로그인·동기화·다른 사람 기록을 눌러 볼 수 있다.
 *
 * 저장 규칙
 *  · 로그인 전 — 이 브라우저의 localStorage (예전과 같다)
 *  · 로그인 후 — localStorage 를 사용자별 칸(u_<uuid>_…)으로 나눠 쓰고,
 *                바뀔 때마다 es_user_progress 한 줄에 progress·stats 를 통째로 upsert
 *  · 처음 로그인했을 때 서버에 내 줄이 없으면, 이 기기에 쌓인 기록을 그 계정으로 옮긴다
 */

import type { Session } from '@supabase/supabase-js';
import { PATTERNS } from '../data/patterns';
import { WORDS } from '../data/words';
import { ALL_ITEMS } from './items';
import * as store from './storage';
import { tutorialProgress } from './tutorialProgress';
import type { ProgressStats } from './storage';
import { redirectUrl, supabase, TABLE } from './supabase';

/** 등록 계정끼리 내 다이얼로그를 함께 보는 표 (supabase/shared_songs.sql 이 만든다) */
export const SHARED_TABLE = 'es_shared_songs';

export interface CloudUser {
  id: string;
  email: string;
  name: string;
  avatar: string;
}

/** es_user_progress 한 줄 */
export interface RemoteRow {
  user_id: string;
  email: string | null;
  display_name: string;
  avatar_url: string | null;
  stats: Partial<ProgressStats> | null;
  progress: unknown;
  share_enabled: boolean;
  updated_at: string;
}

/** 서버와 이야기하는 한 가지 약속 — 진짜 구현은 supabaseBackend, 시험은 가짜 */
export interface CloudBackend {
  currentUser(): Promise<CloudUser | null>;
  signIn(): Promise<void>;
  signOut(): Promise<void>;
  loadRow(userId: string): Promise<RemoteRow | null>;
  saveRow(user: CloudUser, progress: unknown, stats: ProgressStats, share: boolean): Promise<void>;
  listRows(): Promise<RemoteRow[]>;
  setShare(userId: string, on: boolean): Promise<void>;
  subscribe(cb: (user: CloudUser | null) => void): () => void;
  /**
   * 등록 계정끼리 함께 보는 내 다이얼로그 (v3.2.0).
   * 시험의 가짜 백엔드가 끼지 않을 수 있어 비워 둘 수 있다 — 없으면 공유는 조용히 건너뛴다.
   */
  listSharedSongs?(): Promise<SharedSongRow[]>;
  saveSharedSong?(row: SharedSongRow): Promise<void>;
  removeSharedSong?(id: string): Promise<void>;
}

/** es_shared_songs 한 줄 — 내가 추가한 다이얼로그 하나 */
export interface SharedSongRow {
  id: string;
  owner_id: string;
  owner_email: string | null;
  owner_name: string | null;
  title: string;
  /** 어느 모드에 넣은 항목인지 (v3.2.0) — tour · feel · opic · song · movie · anime · fairytale */
  mode: string | null;
  /** CustomSong 한 벌 (줄마다 en · ko · part · speaker) */
  song: unknown;
  created_at?: string;
  updated_at?: string;
}

function messageOf(error: unknown, fallback: string): string {
  const text = error instanceof Error ? error.message : String(error ?? '');
  return text.trim() || fallback;
}

/** 표가 아직 없을 때(SQL 미실행)는 그 사실을 그대로 알려 준다. */
function rowError(error: { message?: string; code?: string } | null): string {
  const text = `${error?.message ?? ''} ${error?.code ?? ''}`.toLowerCase();
  if (text.includes('could not find the table') || text.includes('pgrst205') || text.includes('relation') || text.includes('42p01')) {
    return '아직 계정 저장 표가 없어요. Supabase SQL Editor 에서 supabase/english_speaking.sql 을 실행해 주세요.';
  }
  if (text.includes('row-level security') || text.includes('42501') || text.includes('permission denied')) {
    return '이 계정에는 이 표를 읽을 권한이 없어요. SQL 의 RLS 정책을 확인해 주세요.';
  }
  if (text.includes('failed to fetch') || text.includes('networkerror') || text.includes('load failed')) {
    return '서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.';
  }
  return (error?.message ?? '').trim() || '기록을 주고받지 못했어요.';
}

function toUser(session: Session | null): CloudUser | null {
  const user = session?.user;
  if (!user) return null;
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const email = (user.email ?? '').trim();
  const name =
    String(meta.full_name ?? meta.name ?? meta.display_name ?? '')
      .trim()
      .slice(0, 40) || (email ? email.split('@')[0] : '나');
  const avatar = String(meta.avatar_url ?? meta.picture ?? '').trim();
  return { id: user.id, email, name, avatar };
}

/** 진짜 백엔드 — Supabase(commonDB)의 es_user_progress 표 + 구글 로그인 */
export const supabaseBackend: CloudBackend = {
  async currentUser() {
    try {
      const { data } = await supabase.auth.getSession();
      return toUser(data.session);
    } catch {
      return null;
    }
  },

  async signIn() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl(),
        queryParams: { prompt: 'select_account' },
      },
    });
    if (error) throw new Error(messageOf(error, 'Google 로그인을 시작하지 못했어요.'));
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(messageOf(error, '로그아웃하지 못했어요.'));
  },

  async loadRow(userId) {
    const { data, error } = await supabase.from(TABLE).select('*').eq('user_id', userId).maybeSingle();
    if (error) throw new Error(rowError(error));
    return (data as RemoteRow | null) ?? null;
  },

  async saveRow(user, progress, stats, share) {
    const { error } = await supabase.from(TABLE).upsert(
      {
        user_id: user.id,
        email: user.email || null,
        display_name: user.name,
        avatar_url: user.avatar || null,
        stats,
        progress,
        share_enabled: share,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' },
    );
    if (error) throw new Error(rowError(error));
  },

  async listRows() {
    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('share_enabled', true)
      .order('updated_at', { ascending: false })
      .limit(50);
    if (error) throw new Error(rowError(error));
    return (Array.isArray(data) ? data : []) as RemoteRow[];
  },

  async setShare(userId, on) {
    const { error } = await supabase
      .from(TABLE)
      .update({ share_enabled: on, updated_at: new Date().toISOString() })
      .eq('user_id', userId);
    if (error) throw new Error(rowError(error));
  },

  subscribe(cb) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      // 콜백 안에서 다른 supabase 호출을 하면 잠기는 경우가 있어 다음 틱으로 미룬다.
      const user = toUser(session);
      setTimeout(() => cb(user), 0);
    });
    return () => data.subscription.unsubscribe();
  },

  /* ---------- es_shared_songs (v3.2.0) — 등록된 구글 계정끼리 내 다이얼로그 ---------- */

  async listSharedSongs() {
    const { data, error } = await supabase
      .from(SHARED_TABLE)
      .select('*')
      .order('updated_at', { ascending: false })
      .limit(200);
    if (error) throw new Error(rowError(error));
    return (Array.isArray(data) ? data : []) as SharedSongRow[];
  },

  async saveSharedSong(row) {
    const { error } = await supabase.from(SHARED_TABLE).upsert(
      {
        id: row.id,
        owner_id: row.owner_id,
        owner_email: row.owner_email,
        owner_name: row.owner_name,
        title: row.title,
        mode: row.mode,
        song: row.song,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );
    if (error) throw new Error(rowError(error));
  },

  async removeSharedSong(id) {
    const { error } = await supabase.from(SHARED_TABLE).delete().eq('id', id);
    if (error) throw new Error(rowError(error));
  },
};

let backend: CloudBackend = supabaseBackend;

/** 시험에서 가짜 백엔드를 끼울 때만 쓴다 (null 이면 진짜 Supabase 로 돌아온다) */
export function setBackend(next: CloudBackend | null): void {
  backend = next ?? supabaseBackend;
}

export const isRealBackend = (): boolean => backend === supabaseBackend;

/* --------------------------------------------------------------- 상태 */

let active: CloudUser | null = null;
let shareFlag = true;
let syncTimer: ReturnType<typeof setTimeout> | null = null;
let syncing = false;
let syncAgain = false;

/** 로그인한 사람을 알려 준다 — 동기화·다른 사람 목록이 이 값을 쓴다 */
export function setActiveUser(user: CloudUser | null, share = true): void {
  active = user;
  shareFlag = share;
  if (!user && syncTimer) {
    clearTimeout(syncTimer);
    syncTimer = null;
  }
}

export const activeUser = (): CloudUser | null => active;

/** 지금 기록의 요약 — DB stats 칸과 다른 사람 기록 카드가 같은 값을 본다 */
export function currentStats(): ProgressStats {
  /* v3.5.3 — 레벨은 튜토리얼 레슨 완료 비율로 매긴다 (lib/lessonLevel, storage.progressStats 안에서) */
  const tut = tutorialProgress();
  return store.progressStats({
    total: ALL_ITEMS.length,
    wordsTotal: WORDS.length,
    patternsTotal: PATTERNS.length,
    lessons: { done: tut.done, total: tut.total },
  });
}

/* --------------------------------------------------------------- 로그인 */

export const boot = (): Promise<CloudUser | null> => backend.currentUser();
export const subscribe = (cb: (user: CloudUser | null) => void): (() => void) => backend.subscribe(cb);
export const signIn = (): Promise<void> => backend.signIn();
export const signOut = (): Promise<void> => backend.signOut();

export async function loadRow(userId: string): Promise<RemoteRow | null> {
  return backend.loadRow(userId);
}

/** 다른 사람이 공유한 기록 — 나는 뺀다 */
export async function listOthers(): Promise<RemoteRow[]> {
  const rows = await backend.listRows();
  return rows.filter((row) => row.share_enabled !== false && (!active || row.user_id !== active.id));
}

export async function setShare(on: boolean): Promise<void> {
  if (!active) throw new Error('구글 로그인 후에 공유를 바꿀 수 있어요.');
  await backend.setShare(active.id, on);
  shareFlag = on;
}

/* ------------------------------------------------- 등록 계정끼리 내 다이얼로그 (v3.2.0) */

const NO_SHARED_BACKEND = '이 앱에서는 공유 표를 쓰지 않아요.';

/** 등록된 계정들이 올린 내 다이얼로그 — RLS 가 미등록 계정에는 아무 줄도 주지 않는다 */
export async function listShared(): Promise<SharedSongRow[]> {
  if (!backend.listSharedSongs) return [];
  return backend.listSharedSongs();
}

export async function saveShared(row: SharedSongRow): Promise<void> {
  if (!backend.saveSharedSong) throw new Error(NO_SHARED_BACKEND);
  await backend.saveSharedSong(row);
}

export async function removeShared(id: string): Promise<void> {
  if (!backend.removeSharedSong) throw new Error(NO_SHARED_BACKEND);
  await backend.removeSharedSong(id);
}

/* --------------------------------------------------------------- 동기화 */

/** 기록이 바뀌면 0.7초 모았다가 한 번에 올린다 (연타·연속 정답에 서버를 두들기지 않게) */
let onlineRetryArmed = false;

export function queueSync(): void {
  if (!active) return;
  /* 오프라인에서 바뀐 기록(설문 등)은 연결이 돌아오면 그때 올린다 */
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    if (!onlineRetryArmed && typeof window !== 'undefined') {
      onlineRetryArmed = true;
      window.addEventListener(
        'online',
        () => {
          onlineRetryArmed = false;
          queueSync();
        },
        { once: true },
      );
    }
    return;
  }
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    syncTimer = null;
    void flush().catch(() => {
      /* 실패는 화면이 따로 알려 준다 */
    });
  }, 700);
}

/** 지금 바로 올린다 (로그인 직후·페이지를 떠날 때) */
export async function flush(): Promise<void> {
  if (!active) return;
  if (syncing) {
    syncAgain = true;
    return;
  }
  syncing = true;
  try {
    await backend.saveRow(active, store.exportProgress(), currentStats(), shareFlag);
  } finally {
    syncing = false;
    if (syncAgain) {
      syncAgain = false;
      queueSync();
    }
  }
}

/** 페이지를 닫거나 가릴 때 남은 변경을 흘려보낸다 */
export function installExitFlush(): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const send = () => {
    if (syncTimer) {
      clearTimeout(syncTimer);
      syncTimer = null;
    }
    void flush().catch(() => undefined);
  };
  const onHidden = () => {
    if (document.visibilityState === 'hidden') send();
  };
  window.addEventListener('pagehide', send);
  document.addEventListener('visibilitychange', onHidden);
  return () => {
    window.removeEventListener('pagehide', send);
    document.removeEventListener('visibilitychange', onHidden);
  };
}
