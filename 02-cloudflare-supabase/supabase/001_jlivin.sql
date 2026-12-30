-- Apply once in the Supabase project before deploying; no personal data is seeded.

create table if not exists public.site_content (
 id text primary key check (id='main'),
 payload jsonb not null,
 updated_at timestamptz not null default now()
);
create table if not exists public.member_codes (
 email text primary key check (email=lower(trim(email))),
 user_id uuid unique references auth.users(id) on delete set null,
 code text not null unique check(code ~ '^JLV-[0-9A-F]{16}$'),
 created_at timestamptz not null default now(),
 active boolean not null default true
);
alter table public.site_content enable row level security;
alter table public.member_codes enable row level security;
-- Access only from verified server routes; never from browsers via direct table calls.
revoke all on public.site_content,public.member_codes from public,anon,authenticated,service_role;
grant select, insert, update on public.site_content,public.member_codes to service_role;

-- Server-only helper; not exposed as an RPC in the Data API.
create schema if not exists jlivin_private;
revoke all on schema jlivin_private from public,anon,authenticated;
grant usage on schema jlivin_private to service_role;
create or replace function jlivin_private.verified_member(p_user_id uuid,p_email text)
returns boolean
language sql stable security definer set search_path=''
as $$
 select (auth.uid() is null or auth.uid()=p_user_id)
 and exists(select 1 from auth.users where id=p_user_id and lower(email)=p_email and email_confirmed_at is not null)
$$;
revoke all on function jlivin_private.verified_member(uuid,text) from public,anon,authenticated;
grant execute on function jlivin_private.verified_member(uuid,text) to service_role;

create or replace function public.issue_member_code(p_email text,p_code text,p_user_id uuid default null)
returns public.member_codes
language plpgsql security invoker set search_path = ''
as $$
declare normalized text:=lower(trim(p_email)); result public.member_codes;
begin
 -- Serialize admin pre-issue and member sign-in for the same verified email.
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(normalized, 0));
 if p_user_id is not null then
   if not jlivin_private.verified_member(p_user_id,normalized) then
      raise exception 'Unverified account';
   end if;
   select * into result from public.member_codes where user_id=p_user_id;
   if found then return result; end if;
 end if;
 select * into result from public.member_codes where email=normalized;
 if found then
   if p_user_id is not null then
      if result.user_id is not null and result.user_id<>p_user_id then raise exception 'Email already linked'; end if;
      update public.member_codes set user_id=p_user_id where email=normalized returning * into result;
   end if;
   return result;
 end if;
 insert into public.member_codes(email,user_id,code) values(normalized,p_user_id,p_code) returning * into result;
 return result;
end;
$$;
revoke all on function public.issue_member_code(text,text,uuid) from public,anon,authenticated;
grant execute on function public.issue_member_code(text,text,uuid) to service_role;
-- Photos intentionally public; no browser upload or mutation policies.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('jlivin-media','jlivin-media',true,8388608,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict(id) do nothing;

-- Run only with a service-role credential. Refuse importing over existing data.
create or replace function public.import_jlivin_legacy(p_content jsonb,p_members jsonb)
returns integer
language plpgsql security invoker set search_path=''
as $$
declare rows_added integer;
begin
 perform pg_catalog.pg_advisory_xact_lock(8700522);
 if exists(select 1 from public.site_content) or exists(select 1 from public.member_codes) then
   raise exception 'Import only into an empty project; resolve existing records first';
 end if;
 insert into public.site_content(id,payload) values('main',p_content);
 insert into public.member_codes(email,code,created_at,active)
 select lower(trim(x.email)), x.code, x.created_at, x.active
 from jsonb_to_recordset(p_members) as x(email text,code text,created_at timestamptz,active boolean);
 get diagnostics rows_added = row_count;
 return rows_added;
end;
$$;
revoke all on function public.import_jlivin_legacy(jsonb,jsonb) from public,anon,authenticated;
grant execute on function public.import_jlivin_legacy(jsonb,jsonb) to service_role;
