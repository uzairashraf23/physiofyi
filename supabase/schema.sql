-- PhysioFyi database schema
-- Run this in the Supabase SQL editor (or via the CLI) once, after creating
-- your project. Row-level security ensures every user can only read and write
-- their own data.

-- ---------------------------------------------------------------------------
-- profiles: one row per user, holding their injury profile + current plan.
-- The id matches auth.users.id so we never store a separate user table.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id                  uuid primary key references auth.users (id) on delete cascade,
  name                text not null,
  area                text not null,
  condition           text not null,
  started_at          timestamptz not null default now(),
  xp                  integer not null default 0,
  plan_exercise_ids   text[] not null default '{}',
  plan_cadence        integer[] not null default '{}',
  plan_reminder_note  text,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- session_logs: one row per completed session per day, per user.
-- ---------------------------------------------------------------------------
create table if not exists public.session_logs (
  id                     uuid primary key default gen_random_uuid(),
  user_id                uuid not null references auth.users (id) on delete cascade,
  date                   date not null,
  completed_exercise_ids text[] not null default '{}',
  pain                   integer,
  xp_earned              integer not null default 0,
  finished_at            timestamptz not null default now(),
  unique (user_id, date)
);

create index if not exists session_logs_user_idx on public.session_logs (user_id);

-- ---------------------------------------------------------------------------
-- Row-level security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.session_logs enable row level security;

drop policy if exists "Profiles are private to their owner" on public.profiles;
create policy "Profiles are private to their owner"
  on public.profiles
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Session logs are private to their owner" on public.session_logs;
create policy "Session logs are private to their owner"
  on public.session_logs
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
