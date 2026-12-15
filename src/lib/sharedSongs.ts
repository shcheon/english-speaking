/**
 * 등록된 구글 계정끼리 내가 추가한 다이얼로그(노래 포함)를 함께 보는 곳 (v3.2.0).
 *
 *   · es_shared_songs 표 한 줄 = 항목 하나 (id · owner_id · owner_email · owner_name · title · mode · song jsonb)
 *   · RLS — public.es_is_allowed() 가 true 인 계정만 읽고, 쓰기는 auth.uid() = owner_id 인 줄만
 *   · 앱은 로그인 + 등록 계정일 때만 이 표를 본다. 미등록·비로그인은 RLS 가 아무 줄도 주지 않으므로
 *     남의 항목이 절대 보이지 않고, 이 기기에서 만든 내 항목만 남는다.
 *   · 표가 아직 없으면(shared_songs.sql 미실행) 404/PGRST205/42P01 이 온다 — 앱은 깨지지 않고
 *     안내 한 줄만 남긴 채 기존 로컬 동작을 그대로 이어 간다.
 *
 * 서버와 이야기하는 부분은 lib/cloud 의 CloudBackend 를 지난다. 그래서 시험(scripts/dom-run.cjs)은
 * 가짜 백엔드만 끼워 공유·차단·폴백을 그대로 눌러 볼 수 있다.
 */

import type { CloudUser } from './cloud';
import { listShared, removeShared, saveShared, type SharedSongRow } from './cloud';
import { loadCustomSongs, type CustomSong } from './storage';
import { asCustomItemMode, type CustomItemMode } from './types';
import type { SharedEntry } from './customSongs';

/** 아직 표가 없을 때 보여 주는 안내 */
export const SHARED_MISSING_NOTE =
  '공유 표가 아직 없어요 — Supabase SQL Editor 에서 supabase/shared_songs.sql 을 실행하면 등록된 계정끼리 내 다이얼로그를 함께 볼 수 있어요.';

let note: string | null = null;

/** 마지막 동기화에서 남은 안내 (없으면 null) */
export function sharedNote(): string | null {
  return note;
}

function isMissingTable(message: string): boolean {
  const text = message.toLowerCase();
  return (
    text.indexOf('42p01') >= 0 ||
    text.indexOf('pgrst205') >= 0 ||
    text.indexOf('could not find the table') >= 0 ||
    text.indexOf('relation') >= 0 ||
    text.indexOf('does not exist') >= 0 ||
    text.indexOf('schema cache') >= 0
  );
}

function messageOf(thrown: unknown): string {
  return thrown instanceof Error ? thrown.message : String(thrown ?? '');
}

/** 저장된 행 → CustomSong (모양이 깨진 줄은 버린다) */
function songOf(row: SharedSongRow): CustomSong | null {
  const raw = row.song;
  if (!raw || typeof raw !== 'object') return null;
  const song = raw as CustomSong;
  if (!Array.isArray(song.lines) || !song.lines.length) return null;
  const id = typeof song.id === 'string' && song.id ? song.id : row.id;
  const title = typeof song.title === 'string' && song.title.trim() ? song.title.trim() : '(제목 없음)';
  return {
    ...song,
    id,
    title,
    mode: asCustomItemMode(row.mode || song.mode),
    lines: song.lines,
    lyrics: typeof song.lyrics === 'string' ? song.lyrics : '',
    createdAt: typeof song.createdAt === 'number' ? song.createdAt : Date.now(),
    updatedAt: typeof song.updatedAt === 'number' ? song.updatedAt : Date.now(),
    pending: song.lines.filter((l) => l && !l.ko).length,
  };
}

/** 서버 행 목록 → 내 것(내 화면은 로컬 값을 쓴다)을 뺀 공유 항목 */
function entriesOf(rows: SharedSongRow[], me: CloudUser | null): SharedEntry[] {
  const out: SharedEntry[] = [];
  rows.forEach((row) => {
    if (me && row.owner_id === me.id) return;
    const song = songOf(row);
    if (!song) return;
    out.push({
      song,
      ownerId: row.owner_id,
      ownerName: (row.owner_name || (row.owner_email ? String(row.owner_email).split('@')[0] : '') || '등록 계정').trim(),
    });
  });
  return out;
}

/** 내 항목 하나 → 서버에 올릴 행 */
function rowOf(song: CustomSong, user: CloudUser): SharedSongRow {
  return {
    id: song.id,
    owner_id: user.id,
    owner_email: user.email || null,
    owner_name: user.name || null,
    title: song.title,
    mode: asCustomItemMode(song.mode),
    song,
    updated_at: new Date().toISOString(),
  };
}

/**
 * 공유 항목을 새로 받아 온다 (로그인 · 등록 계정일 때만 App 이 부른다).
 * 내가 이 기기에서 만든 항목도 함께 올려 다른 계정이 바로 볼 수 있게 한다.
 */
export async function syncShared(user: CloudUser | null, mine: CustomSong[] = loadCustomSongs()): Promise<SharedEntry[]> {
  note = null;
  if (!user) return [];
  try {
    for (let i = 0; i < mine.length; i += 1) {
      try {
        await saveShared(rowOf(mine[i], user));
      } catch (thrown) {
        const message = messageOf(thrown);
        note = isMissingTable(message) ? SHARED_MISSING_NOTE : null;
        /* 올리지 못한 항목이 있어도 아래 읽기는 그대로 시도한다 */
      }
    }
    const rows = await listShared();
    return entriesOf(rows, user);
  } catch (thrown) {
    const message = messageOf(thrown);
    note = isMissingTable(message) ? SHARED_MISSING_NOTE : null;
    return [];
  }
}

/** 내 항목 하나를 서버에도 올린다 (만들기 · 다시 해석 · 제목 수정) */
export async function pushShared(song: CustomSong, user: CloudUser | null): Promise<void> {
  if (!user) return;
  try {
    await saveShared(rowOf(song, user));
    note = null;
  } catch (thrown) {
    const message = messageOf(thrown);
    note = isMissingTable(message) ? SHARED_MISSING_NOTE : null;
  }
}

/** 내 항목 하나를 서버에서도 지운다 (🗑️) */
export async function dropShared(id: string, user: CloudUser | null): Promise<void> {
  if (!user) return;
  try {
    await removeShared(id);
  } catch (thrown) {
    const message = messageOf(thrown);
    note = isMissingTable(message) ? SHARED_MISSING_NOTE : null;
  }
}

/** 모드별로 묶어 보기 좋게 — 화면이 필요할 때 쓴다 */
export function entriesOfMode(list: SharedEntry[], mode: CustomItemMode): SharedEntry[] {
  return list.filter((entry) => asCustomItemMode(entry.song.mode) === mode);
}
