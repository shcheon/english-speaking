-- ============================================================================
--  영어스피킹 — 구글 로그인 · 개인별 학습 기록 (es_user_progress)
--  리치봉봉과 같은 Supabase 프로젝트(commonDB)에서 한 번만 실행하면 됩니다.
--
--  Supabase Dashboard → SQL Editor → New query → 이 파일 내용 전체를 붙여 넣고 RUN
--  (다시 실행해도 안전합니다 — if not exists / drop policy if exists)
-- ============================================================================

-- 1) 표 ---------------------------------------------------------------------
create table if not exists public.es_user_progress (
  user_id       uuid        primary key references auth.users (id) on delete cascade,
  email         text,
  display_name  text        not null default '나',
  avatar_url    text,
  -- 기록 화면·다른 사람 기록 카드가 읽는 요약 (단어·패턴·튜토리얼·실전·연속일수·레벨)
  stats         jsonb       not null default '{}'::jsonb,
  -- 학습 진도 한 벌 (eng_done, eng_stars, eng_words_mastered, eng_patterns_mastered,
  --                eng_tutorial_log, eng_exam_log, eng_streak, eng_last_date, eng_best_combo)
  progress      jsonb       not null default '{}'::jsonb,
  -- 내 기록을 다른 사람에게 보여 줄지 (기록 → 요약의 '내 기록 공유' 스위치)
  share_enabled boolean     not null default true,
  updated_at    timestamptz not null default now()
);

comment on table public.es_user_progress is '영어스피킹 — 구글 로그인 사용자별 학습 진도';

-- 이미 예전에 만들어 둔 표가 있어도 아래 모양으로 맞춘다
alter table public.es_user_progress add column if not exists email         text;
alter table public.es_user_progress add column if not exists display_name  text not null default '나';
alter table public.es_user_progress add column if not exists avatar_url    text;
alter table public.es_user_progress add column if not exists stats         jsonb not null default '{}'::jsonb;
alter table public.es_user_progress add column if not exists progress      jsonb not null default '{}'::jsonb;
alter table public.es_user_progress add column if not exists share_enabled boolean not null default true;
alter table public.es_user_progress add column if not exists updated_at    timestamptz not null default now();

-- 다른 사람 기록 목록은 최근 학습 순으로 읽는다
create index if not exists es_user_progress_shared_idx
  on public.es_user_progress (updated_at desc)
  where share_enabled;

-- 2) 권한 -------------------------------------------------------------------
alter table public.es_user_progress enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.es_user_progress to authenticated;

-- 3) RLS 정책 ---------------------------------------------------------------
-- ① 내 줄은 읽기·쓰기·지우기 모두 내 것만
drop policy if exists "es_user_progress own select" on public.es_user_progress;
create policy "es_user_progress own select"
  on public.es_user_progress for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "es_user_progress own insert" on public.es_user_progress;
create policy "es_user_progress own insert"
  on public.es_user_progress for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "es_user_progress own update" on public.es_user_progress;
create policy "es_user_progress own update"
  on public.es_user_progress for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "es_user_progress own delete" on public.es_user_progress;
create policy "es_user_progress own delete"
  on public.es_user_progress for delete
  to authenticated
  using (auth.uid() = user_id);

-- ② 공유를 켠 사람의 줄은 로그인한 사람이면 읽을 수 있다 (다른 사람 기록)
drop policy if exists "es_user_progress shared select" on public.es_user_progress;
create policy "es_user_progress shared select"
  on public.es_user_progress for select
  to authenticated
  using (share_enabled = true);

-- 4) updated_at 자동 갱신 ---------------------------------------------------
create or replace function public.es_user_progress_touch()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists es_user_progress_touch on public.es_user_progress;
create trigger es_user_progress_touch
  before update on public.es_user_progress
  for each row execute function public.es_user_progress_touch();
