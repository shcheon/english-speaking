-- ============================================================================
--  영어스피킹 v3.0.0 — 학습 콘텐츠 DB (es_content_items) + 등록 계정 (es_allowed_users)
--
--  Supabase Dashboard → SQL Editor → New query → 이 파일 내용 전체를 붙여 넣고 RUN
--  (다시 실행해도 안전합니다 — if not exists / drop policy if exists)
--
--  실행 순서
--    ① 이 파일(content_schema.sql)        ← 표·권한·RLS·등록 계정
--    ② seed_content.sql                   ← 단어 72 · 패턴 45 · 300문장 · OPIc 21 · 레슨 49
--    ③ seed_content_private.sql           ← 노래 1곡(저작권 콘텐츠 · 등록된 계정만 열림)
--
--  왜 나누나: v3.0.0 부터 학습 콘텐츠는 앱 번들이 아니라 이 표에서 내려옵니다.
--  공개 콘텐츠(is_private = false)는 로그인 없이도 읽히고, 노래 가사처럼 저작권이
--  있는 콘텐츠(is_private = true)는 es_allowed_users 에 등록된 구글 계정으로
--  로그인했을 때만 RLS 가 내려 줍니다.
-- ============================================================================

-- 1) 등록된 계정 -------------------------------------------------------------
--   여기 적힌 구글 계정만 비공개 콘텐츠(노래)를 볼 수 있다.
create table if not exists public.es_allowed_users (
  email        text        primary key,
  display_name text,
  created_at   timestamptz not null default now()
);

comment on table public.es_allowed_users is '영어스피킹 — 비공개(저작권) 콘텐츠를 볼 수 있는 구글 계정 명단';

alter table public.es_allowed_users enable row level security;
grant usage on schema public to anon, authenticated;
grant select on public.es_allowed_users to authenticated;

--  본인 이메일 줄만 읽을 수 있다 (다른 사람 명단은 보이지 않음)
drop policy if exists "es_allowed_users self select" on public.es_allowed_users;
create policy "es_allowed_users self select"
  on public.es_allowed_users for select
  to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

--  앱에서 "내가 등록된 계정인가"를 안전하게 물어보는 함수
--  (security definer 라서 RLS 를 우회해 명단을 확인하되, 돌려주는 값은 true/false 뿐)
create or replace function public.es_is_allowed()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
      from public.es_allowed_users u
     where lower(u.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

revoke all on function public.es_is_allowed() from public;
grant execute on function public.es_is_allowed() to anon, authenticated;

-- 2) 학습 콘텐츠 -------------------------------------------------------------
create table if not exists public.es_content_items (
  -- 'words' · 'patterns' · 'situations' · 'opic_situations' 또는 레슨 id(song-bohemian 등)
  id          text        primary key,
  -- 'words' | 'patterns' | 'situations' | 'opic_situations' | 'lesson'
  kind        text        not null,
  -- 레슨이면 'tour' | 'feel' | 'opic' | 'song'
  mode        text,
  -- 레슨이면 카테고리 id
  category    text,
  title       text,
  -- 화면이 그대로 쓰는 내용 (단어 목록 · 레슨 한 벌 …)
  payload     jsonb       not null,
  -- true = 저작권 콘텐츠(노래) — 등록된 계정만 읽을 수 있다
  is_private  boolean     not null default false,
  sort_order  integer     not null default 0,
  updated_at  timestamptz not null default now()
);

comment on table public.es_content_items is '영어스피킹 — 학습 콘텐츠(단어·패턴·300문장·OPIc·튜토리얼 레슨)';

create index if not exists es_content_items_order_idx
  on public.es_content_items (kind, sort_order);

alter table public.es_content_items enable row level security;
grant select on public.es_content_items to anon, authenticated;

-- ① 공개 콘텐츠는 로그인 없이도 읽는다 (단어·패턴·300문장·OPIc·일상 튜토리얼)
drop policy if exists "es_content public read" on public.es_content_items;
create policy "es_content public read"
  on public.es_content_items for select
  to anon, authenticated
  using (is_private = false);

-- ② 비공개 콘텐츠(노래 가사)는 등록된 구글 계정으로 로그인했을 때만
drop policy if exists "es_content private read" on public.es_content_items;
create policy "es_content private read"
  on public.es_content_items for select
  to authenticated
  using (is_private = true and public.es_is_allowed());

-- 3) 등록 계정 시드 ----------------------------------------------------------
insert into public.es_allowed_users (email, display_name) values
  ('thrkfl00@gmail.com', '천승현')
on conflict (email) do update set display_name = excluded.display_name;

--  세린 님(아내) 계정을 함께 등록하려면 아래 두 줄의 주석을 풀고
--  이메일만 실제 구글 계정으로 바꿔 RUN 하세요.
-- insert into public.es_allowed_users (email, display_name) values
--   ('jungselin8@gmail.com', '정세린')
-- on conflict (email) do nothing;

-- 4) 확인 -------------------------------------------------------------------
select (select count(*) from public.es_allowed_users) as allowed_users,
       (select count(*) from public.es_content_items) as content_rows;
