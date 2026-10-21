-- REVIEW-ONLY DRAFT. Do not apply to production before privacy and RLS review.
create extension if not exists pgcrypto;
create type public.user_role as enum ('athlete','coach','content_reviewer','admin');
create type public.grant_status as enum ('pending','active','revoked','rejected');
create type public.video_status as enum ('pending_upload','uploaded','failed','deleted');
create type public.observation_status as enum ('draft','published');
create type public.review_status as enum ('draft','submitted','withdrawn');

create table public.profiles (id uuid primary key references auth.users(id) on delete cascade, display_name text not null check(char_length(display_name) between 1 and 80), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.user_roles (user_id uuid not null references public.profiles(id) on delete cascade, role public.user_role not null, created_at timestamptz not null default now(), primary key(user_id,role));
create table public.athlete_coach_grants (id uuid primary key default gen_random_uuid(), athlete_id uuid not null references public.profiles(id), coach_id uuid not null references public.profiles(id), status public.grant_status not null default 'pending', granted_at timestamptz, revoked_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(athlete_id,coach_id), check(athlete_id<>coach_id), check(status<>'active' or (granted_at is not null and revoked_at is null)));
create table public.rule_sources (id uuid primary key default gen_random_uuid(), organization text not null, title text not null, version text not null, effective_date date, url text not null, verified_at timestamptz, evidence_level text not null check(evidence_level in ('official_verified','official_pending','design_inference')), created_at timestamptz not null default now(), unique(url,version));
create table public.kata_catalog (id uuid primary key default gen_random_uuid(), wkf_number integer, name text not null, aliases text[] not null default '{}', source_id uuid references public.rule_sources(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.criteria (code text primary key check(code in ('footwork','techniques','transitions','timing','breathing','kime','kihon','strength','speed','balance')), name_zh text not null, name_en text not null, source_id uuid references public.rule_sources(id));
create table public.rule_references (id uuid primary key default gen_random_uuid(), source_id uuid not null references public.rule_sources(id), article text, display_text text not null, status text not null check(status in ('draft','pending_review','published','withdrawn')), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.training_sessions (id uuid primary key default gen_random_uuid(), athlete_id uuid not null references public.profiles(id), kata_id uuid references public.kata_catalog(id), recorded_at timestamptz not null, notes text check(char_length(notes)<=4000), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.training_videos (id uuid primary key default gen_random_uuid(), session_id uuid not null references public.training_sessions(id) on delete cascade, owner_id uuid not null references public.profiles(id), object_key text not null unique, mime text not null, size_bytes bigint not null check(size_bytes>0), duration_ms integer check(duration_ms>0), status public.video_status not null default 'pending_upload', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.video_consents (id uuid primary key default gen_random_uuid(), video_id uuid not null references public.training_videos(id) on delete cascade, subject_user_id uuid not null references public.profiles(id), consent_version text not null, accepted_at timestamptz not null, revoked_at timestamptz, created_at timestamptz not null default now());
create table public.manual_observations (id uuid primary key default gen_random_uuid(), video_id uuid not null references public.training_videos(id) on delete cascade, coach_id uuid not null references public.profiles(id), criterion_code text not null references public.criteria(code), at_ms integer not null check(at_ms>=0), note text not null check(char_length(note) between 1 and 4000), status public.observation_status not null default 'draft', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.review_decisions (id uuid primary key default gen_random_uuid(), video_id uuid not null references public.training_videos(id) on delete cascade, reviewer_id uuid not null references public.profiles(id), status public.review_status not null default 'draft', summary text check(char_length(summary)<=4000), decided_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.audit_events (id uuid primary key default gen_random_uuid(), actor_id uuid references public.profiles(id), action text not null, entity_type text not null, entity_id uuid, created_at timestamptz not null default now(), metadata jsonb not null default '{}');

create index grants_coach_active_idx on public.athlete_coach_grants(coach_id,athlete_id) where status='active' and revoked_at is null;
create index sessions_athlete_recorded_idx on public.training_sessions(athlete_id,recorded_at desc);
create index videos_session_idx on public.training_videos(session_id);
create index observations_video_at_idx on public.manual_observations(video_id,at_ms);

create or replace function public.has_active_coach_grant(target_athlete uuid) returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.athlete_coach_grants g where g.athlete_id=target_athlete and g.coach_id=auth.uid() and g.status='active' and g.revoked_at is null) $$;
create or replace function public.validate_observation_time() returns trigger language plpgsql set search_path='' as $$ declare d integer; begin select duration_ms into d from public.training_videos where id=new.video_id; if d is not null and new.at_ms>d then raise exception 'observation timestamp exceeds video duration' using errcode='23514'; end if; return new; end $$;
create trigger observations_time_guard before insert or update of at_ms,video_id on public.manual_observations for each row execute function public.validate_observation_time();

alter table public.training_sessions enable row level security;
alter table public.training_videos enable row level security;
alter table public.manual_observations enable row level security;
alter table public.video_consents enable row level security;
alter table public.user_roles enable row level security;
alter table public.athlete_coach_grants enable row level security;
create policy roles_self_select on public.user_roles for select using(user_id=auth.uid());
create policy grants_athlete_select on public.athlete_coach_grants for select using(athlete_id=auth.uid());
create policy grants_coach_select on public.athlete_coach_grants for select using(coach_id=auth.uid());
create policy grants_athlete_insert on public.athlete_coach_grants for insert with check(athlete_id=auth.uid() and coach_id<>auth.uid() and status='pending' and granted_at is null and revoked_at is null);
create policy sessions_owner_select on public.training_sessions for select using(athlete_id=auth.uid());
create policy sessions_coach_select on public.training_sessions for select using(public.has_active_coach_grant(athlete_id));
create policy sessions_owner_all on public.training_sessions for all using(athlete_id=auth.uid()) with check(athlete_id=auth.uid());
create policy videos_owner_select on public.training_videos for select using(owner_id=auth.uid());
create policy videos_coach_select on public.training_videos for select using(exists(select 1 from public.training_sessions s where s.id=session_id and public.has_active_coach_grant(s.athlete_id)));
create policy videos_owner_insert on public.training_videos for insert with check(owner_id=auth.uid() and exists(select 1 from public.training_sessions s where s.id=session_id and s.athlete_id=auth.uid()));
create policy observations_owner_read on public.manual_observations for select using(public.manual_observations.status='published' and exists(select 1 from public.training_videos v where v.id=video_id and v.owner_id=auth.uid()));
create policy observations_coach_read on public.manual_observations for select using(coach_id=auth.uid() and exists(select 1 from public.training_videos v join public.training_sessions s on s.id=v.session_id where v.id=video_id and public.has_active_coach_grant(s.athlete_id)));
create policy observations_coach_insert on public.manual_observations for insert with check(coach_id=auth.uid() and exists(select 1 from public.training_videos v join public.training_sessions s on s.id=v.session_id where v.id=video_id and public.has_active_coach_grant(s.athlete_id)));
-- No admin/service-role convenience policy is declared. Elevated maintenance requires a reviewed server workflow.
