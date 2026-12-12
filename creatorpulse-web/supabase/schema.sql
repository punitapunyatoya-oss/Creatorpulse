-- CreatorPulse · database setup (Supabase / Postgres)
-- Run once: Supabase dashboard → SQL Editor → New query → paste → Run.
--
-- Phase 1 keeps each creator's whole dashboard state in one row (JSON),
-- so the existing dashboard works unchanged. Row-level security makes sure
-- a signed-in creator can only read and write their own row.

create table if not exists public.workspaces (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data       jsonb       not null,
  updated_at timestamptz not null default now()
);

alter table public.workspaces enable row level security;

-- Signed-in creators may use the table (the policies below limit them to their own row).
-- Signed-out visitors (anon) get no access at all.
revoke all on public.workspaces from anon;
revoke all on public.workspaces from authenticated;
grant select, insert, update, delete on public.workspaces to authenticated;

drop policy if exists "own workspace: read"   on public.workspaces;
drop policy if exists "own workspace: insert" on public.workspaces;
drop policy if exists "own workspace: update" on public.workspaces;
drop policy if exists "own workspace: delete" on public.workspaces;

create policy "own workspace: read"   on public.workspaces for select using (auth.uid() = user_id);
create policy "own workspace: insert" on public.workspaces for insert with check (auth.uid() = user_id);
create policy "own workspace: update" on public.workspaces for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own workspace: delete" on public.workspaces for delete using (auth.uid() = user_id);

-- keep updated_at current
create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end $$;

drop trigger if exists workspaces_touch on public.workspaces;
create trigger workspaces_touch before update on public.workspaces
  for each row execute function public.touch_updated_at();
