-- ============================================================================
--  영어스피킹 v3.2.0 — 등록된 계정끼리 내 노래 · 내 다이얼로그 함께 보기 (es_shared_songs)
--
--  Supabase Dashboard → SQL Editor → New query → 이 파일 내용 전체를 붙여 넣고 RUN
--  (여러 번 실행해도 안전합니다 — if not exists / drop policy if exists)
--
--  실행 순서
--    ① content_schema.sql   ← es_allowed_users · es_is_allowed() · es_content_items
--    ② 이 파일(shared_songs.sql)
--
--  무엇을 하나
--    사용자가 앱의 `+` 로 추가한 노래·다이얼로그(제목 · 줄마다 영어/한글 해석 · 구간 · 화자 · 모드)를
--    이 표에 한 줄씩 담습니다. 등록된 구글 계정(es_allowed_users)끼리만 서로 볼 수 있고,
--    등록되지 않은 계정이나 비로그인 상태에서는 RLS 가 아무 줄도 내려 주지 않습니다.
--
--    · SELECT  — 등록된 계정이면 모두 (공유 받은 항목을 목록에 함께 보여 줍니다)
--    · INSERT/UPDATE/DELETE — 내 줄(owner_id = auth.uid())만
-- ============================================================================

-- 1) 표 -------------------------------------------------------------------
create table if not exists public.es_shared_songs (
  -- 앱이 만드는 항목 id ('custom-song-…') — 내 저장 공간의 id 와 같습니다
  id          text        primary key,
  owner_id    uuid        not null references auth.users(id) on delete cascade,
  owner_email text,
  owner_name  text,
  title       text        not null,
  -- 어느 모드에 넣은 항목인지 (v3.2.0: tour · feel · opic · song · movie · anime · fairytale)
  mode        text        not null default 'song',
  -- CustomSong 한 벌 — lines[{ en, ko, part?, speaker? }] · lyrics · createdAt … (jsonb)
  song        jsonb       not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.es_shared_songs is '영어스피킹 — 등록된 계정끼리 함께 보는 내 노래·다이얼로그';

-- 이미 v3.2.0 이전 모양으로 만들어 둔 경우에도 mode 칸이 생기게 (idempotent)
alter table public.es_shared_songs
  add column if not exists mode text not null default 'song';

create index if not exists es_shared_songs_updated_idx
  on public.es_shared_songs (updated_at desc);
create index if not exists es_shared_songs_owner_idx
  on public.es_shared_songs (owner_id);

-- 2) 권한 · RLS -------------------------------------------------------------
alter table public.es_shared_songs enable row level security;

-- 로그인한 계정(authenticated)에만 표 권한을 준다 — anon 에는 주지 않는다
grant select, insert, update, delete on public.es_shared_songs to authenticated;
revoke all on public.es_shared_songs from anon;

-- ① 읽기 — 등록된 구글 계정(es_allowed_users)이면 등록 계정들이 올린 줄을 모두 본다
drop policy if exists "es_shared_songs allowed read" on public.es_shared_songs;
create policy "es_shared_songs allowed read"
  on public.es_shared_songs for select
  to authenticated
  using (public.es_is_allowed());

-- ② 추가 — 등록된 계정이면서 내 이름으로만
drop policy if exists "es_shared_songs own insert" on public.es_shared_songs;
create policy "es_shared_songs own insert"
  on public.es_shared_songs for insert
  to authenticated
  with check (public.es_is_allowed() and auth.uid() = owner_id);

-- ③ 고치기(제목 수정 · 해석 다시) — 내 줄만
drop policy if exists "es_shared_songs own update" on public.es_shared_songs;
create policy "es_shared_songs own update"
  on public.es_shared_songs for update
  to authenticated
  using (public.es_is_allowed() and auth.uid() = owner_id)
  with check (public.es_is_allowed() and auth.uid() = owner_id);

-- ④ 지우기 — 내 줄만
drop policy if exists "es_shared_songs own delete" on public.es_shared_songs;
create policy "es_shared_songs own delete"
  on public.es_shared_songs for delete
  to authenticated
  using (public.es_is_allowed() and auth.uid() = owner_id);

-- 3) 확인 -------------------------------------------------------------------
select (select count(*) from public.es_allowed_users) as allowed_users,
       (select count(*) from public.es_shared_songs)  as shared_items;
