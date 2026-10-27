-- Apply only after 0001 in a dedicated development project, after reviewing it.
-- Existing database schemas must be compared before running either migration.
begin;
alter table public.training_sessions add column title text not null default '訓練紀錄' check (char_length(btrim(title)) between 1 and 100);

-- Close every table left open by the review-only draft. No grants for inactive features.
alter table public.profiles enable row level security;
alter table public.rule_sources enable row level security;
alter table public.kata_catalog enable row level security;
alter table public.criteria enable row level security;
alter table public.rule_references enable row level security;
alter table public.review_decisions enable row level security;
alter table public.audit_events enable row level security;
revoke all on table public.profiles, public.user_roles, public.athlete_coach_grants,
 public.rule_sources, public.kata_catalog, public.criteria, public.rule_references,
 public.training_sessions, public.training_videos, public.video_consents,
 public.manual_observations, public.review_decisions, public.audit_events from anon, authenticated;
grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant select, insert on public.training_sessions to authenticated;
create policy profiles_owner_select on public.profiles for select to authenticated using (id = (select auth.uid()));
-- This increment is owner-only. Coach access requires a separate reviewed workflow.
drop policy sessions_coach_select on public.training_sessions;
drop policy sessions_owner_all on public.training_sessions;
create policy sessions_owner_insert on public.training_sessions for insert to authenticated with check (athlete_id = (select auth.uid()));

-- Do not use client-provided roles/metadata to create privileges.
create function public.create_auth_profile() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name) values (new.id, '練習者') on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function public.create_auth_profile() from public, anon, authenticated;
create trigger auth_user_profile after insert on auth.users for each row execute function public.create_auth_profile();
insert into public.profiles (id, display_name) select id, '練習者' from auth.users on conflict (id) do nothing;
commit;
