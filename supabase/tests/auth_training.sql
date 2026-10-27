-- Run with psql as the local development database owner after both migrations.
-- Synthetic users only; the transaction rolls back all fixtures.
begin;
insert into auth.users (id) values ('10000000-0000-4000-8000-000000000001'), ('20000000-0000-4000-8000-000000000002');
set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);
insert into public.training_sessions (id, athlete_id, title, recorded_at) values ('30000000-0000-4000-8000-000000000003', auth.uid(), 'RLS fixture', now());
do $$ begin
  if (select count(*) from public.profiles) <> 1 then raise exception 'Profile isolation failed'; end if;
  if (select count(*) from public.training_sessions) <> 1 then raise exception 'Owner read failed'; end if;
  begin
    insert into public.training_sessions (athlete_id, title, recorded_at) values ('20000000-0000-4000-8000-000000000002', 'forged owner', now());
    raise exception 'Forged owner insert succeeded';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.user_roles (user_id, role) values (auth.uid(), 'admin');
    raise exception 'Role escalation succeeded';
  exception when insufficient_privilege then null;
  end;
end $$;
select set_config('request.jwt.claim.sub', '20000000-0000-4000-8000-000000000002', true);
do $$ begin
  if (select count(*) from public.training_sessions) <> 0 then raise exception 'Other user read succeeded'; end if;
end $$;
set local role anon;
do $$ begin
  begin
    perform id from public.training_sessions;
    raise exception 'Anonymous read succeeded';
  exception when insufficient_privilege then null;
  end;
end $$;
rollback;
