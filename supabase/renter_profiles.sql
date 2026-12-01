create extension if not exists pg_cron with schema pg_catalog;

create table if not exists public.rentwise_tenant_renter_profiles (
  owner_id uuid not null,
  tenant_id text not null,
  renter_user_id uuid not null,
  date_of_birth date not null,
  adult_attested_at timestamptz not null default now(),
  move_in_photo bytea not null check (
    octet_length(move_in_photo) between 4 and 524288
  ),
  photo_consent_at timestamptz not null,
  age_checked_at timestamptz,
  age_checked_by uuid references auth.users (id) on delete set null,
  moved_out_at timestamptz,
  delete_after timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (owner_id, tenant_id, renter_user_id),
  foreign key (owner_id, tenant_id, renter_user_id)
    references public.rentwise_tenant_memberships (owner_id, tenant_id, renter_user_id)
    on delete cascade,
  check ((moved_out_at is null) = (delete_after is null))
);

create index if not exists rentwise_tenant_renter_profiles_expiry_idx
  on public.rentwise_tenant_renter_profiles (delete_after)
  where delete_after is not null;

create table if not exists public.rentwise_renter_profile_requests (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null,
  tenant_id text not null,
  renter_user_id uuid not null,
  request_type text not null check (request_type in ('correction', 'deletion')),
  message text not null default '' check (length(message) <= 500),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'declined')),
  owner_response text not null default '' check (length(owner_response) <= 500),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  foreign key (owner_id, tenant_id, renter_user_id)
    references public.rentwise_tenant_renter_profiles (owner_id, tenant_id, renter_user_id)
    on delete cascade
);

create index if not exists rentwise_renter_profile_requests_owner_idx
  on public.rentwise_renter_profile_requests (owner_id, tenant_id, created_at desc);
create index if not exists rentwise_renter_profile_requests_renter_idx
  on public.rentwise_renter_profile_requests (renter_user_id, created_at desc);
create unique index if not exists rentwise_renter_profile_request_pending_idx
  on public.rentwise_renter_profile_requests
    (owner_id, tenant_id, renter_user_id, request_type)
  where status = 'pending';

alter table public.rentwise_tenant_renter_profiles enable row level security;
alter table public.rentwise_renter_profile_requests enable row level security;
revoke all on public.rentwise_tenant_renter_profiles from public, anon, authenticated;
revoke all on public.rentwise_renter_profile_requests from public, anon, authenticated;

create or replace function public.save_rentwise_tenant_renter_profile(
  p_owner_id uuid,
  p_tenant_id text,
  p_date_of_birth date,
  p_adult_confirmed boolean,
  p_move_in_photo_base64 text default null,
  p_photo_consent boolean default false
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  photo_bytes bytea;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if not exists (
    select 1
    from public.rentwise_tenant_memberships membership
    join public.rentwise_tenants tenant
      on tenant.owner_id = membership.owner_id and tenant.id = membership.tenant_id
    where membership.owner_id = p_owner_id
      and membership.tenant_id = p_tenant_id
      and membership.renter_user_id = auth.uid()
      and tenant.payload #>> '{moveOutFeedback,owner,movedOutOn}' is null
      and not exists (
        select 1
        from public.rentwise_tenant_renter_profiles existing_profile
        where existing_profile.owner_id = p_owner_id
          and existing_profile.tenant_id = p_tenant_id
          and existing_profile.renter_user_id = auth.uid()
          and existing_profile.moved_out_at is not null
      )
  ) then
    raise exception 'This active tenancy is not linked to your account';
  end if;
  if p_date_of_birth is null
    or p_date_of_birth > (current_date - interval '18 years')::date
    or p_date_of_birth < (current_date - interval '120 years')::date then
    raise exception 'The renter must be at least 18 years old and enter a valid date of birth';
  end if;
  if p_adult_confirmed is not true then
    raise exception 'Confirm that the date of birth is accurate and the renter is at least 18';
  end if;
  if length(coalesce(p_move_in_photo_base64, '')) > 699052 then
    raise exception 'The move-in photo must be 512 KB or smaller';
  end if;

  if p_move_in_photo_base64 is not null then
    if p_photo_consent is not true then
      raise exception 'The renter must explicitly consent to storing the move-in photo';
    end if;
    photo_bytes := decode(p_move_in_photo_base64, 'base64');
    if octet_length(photo_bytes) not between 4 and 524288
      or substring(photo_bytes from 1 for 3) <> decode('ffd8ff', 'hex') then
      raise exception 'Capture a valid JPEG photo of 512 KB or smaller';
    end if;
  else
    select profile.move_in_photo
    into photo_bytes
    from public.rentwise_tenant_renter_profiles profile
    where profile.owner_id = p_owner_id
      and profile.tenant_id = p_tenant_id
      and profile.renter_user_id = auth.uid()
    for update;
    if not found then
      raise exception 'A consented move-in photo is required to complete this profile';
    end if;
  end if;

  insert into public.rentwise_tenant_renter_profiles (
    owner_id,
    tenant_id,
    renter_user_id,
    date_of_birth,
    adult_attested_at,
    move_in_photo,
    photo_consent_at,
    updated_at
  )
  values (
    p_owner_id,
    p_tenant_id,
    auth.uid(),
    p_date_of_birth,
    now(),
    photo_bytes,
    now(),
    now()
  )
  on conflict (owner_id, tenant_id, renter_user_id) do update
  set date_of_birth = excluded.date_of_birth,
      adult_attested_at = excluded.adult_attested_at,
      move_in_photo = coalesce(photo_bytes, public.rentwise_tenant_renter_profiles.move_in_photo),
      photo_consent_at = case
        when p_move_in_photo_base64 is null then public.rentwise_tenant_renter_profiles.photo_consent_at
        else now()
      end,
      age_checked_at = case
        when excluded.date_of_birth <> public.rentwise_tenant_renter_profiles.date_of_birth then null
        else public.rentwise_tenant_renter_profiles.age_checked_at
      end,
      age_checked_by = case
        when excluded.date_of_birth <> public.rentwise_tenant_renter_profiles.date_of_birth then null
        else public.rentwise_tenant_renter_profiles.age_checked_by
      end,
      updated_at = now();
end;
$$;

create or replace function public.get_rentwise_renter_profile_statuses()
returns table (
  owner_id uuid,
  tenant_id text,
  date_of_birth date,
  photo_saved boolean,
  age_checked_at timestamptz,
  moved_out_at timestamptz,
  delete_after timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    membership.owner_id,
    membership.tenant_id,
    case
      when profile.delete_after is not null and profile.delete_after <= now() then null
      else profile.date_of_birth
    end,
    coalesce(
      profile.move_in_photo is not null
        and (profile.delete_after is null or profile.delete_after > now()),
      false
    ),
    case
      when profile.delete_after is not null and profile.delete_after <= now() then null
      else profile.age_checked_at
    end,
    profile.moved_out_at,
    profile.delete_after
  from public.rentwise_tenant_memberships membership
  left join public.rentwise_tenant_renter_profiles profile
    on profile.owner_id = membership.owner_id
    and profile.tenant_id = membership.tenant_id
    and profile.renter_user_id = membership.renter_user_id
  where membership.renter_user_id = auth.uid();
$$;

create or replace function public.get_rentwise_renter_profile(
  p_owner_id uuid,
  p_tenant_id text
)
returns table (
  date_of_birth date,
  photo_base64 text,
  photo_consent_at timestamptz,
  age_checked_at timestamptz,
  moved_out_at timestamptz,
  delete_after timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not exists (
    select 1 from public.rentwise_tenant_memberships membership
    where membership.owner_id = p_owner_id
      and membership.tenant_id = p_tenant_id
      and membership.renter_user_id = auth.uid()
  ) then
    raise exception 'You do not have access to this tenancy profile';
  end if;

  return query
  select
    profile.date_of_birth,
    encode(profile.move_in_photo, 'base64'),
    profile.photo_consent_at,
    profile.age_checked_at,
    profile.moved_out_at,
    profile.delete_after
  from public.rentwise_tenant_renter_profiles profile
  where profile.owner_id = p_owner_id
    and profile.tenant_id = p_tenant_id
    and profile.renter_user_id = auth.uid()
    and (profile.delete_after is null or profile.delete_after > now());
end;
$$;

create or replace function public.list_rentwise_owner_renter_profiles(
  p_tenant_id text
)
returns table (
  renter_user_id uuid,
  renter_email text,
  date_of_birth date,
  photo_base64 text,
  age_checked_at timestamptz,
  identity_proof_status text,
  moved_out_at timestamptz,
  delete_after timestamptz,
  profile_updated_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not exists (
    select 1 from public.rentwise_tenants tenant
    where tenant.owner_id = auth.uid() and tenant.id = p_tenant_id
  ) then
    raise exception 'This tenancy is not in your account';
  end if;

  return query
  select
    membership.renter_user_id,
    account.email::text,
    profile.date_of_birth,
    case when profile.move_in_photo is null then null
      else encode(profile.move_in_photo, 'base64') end,
    profile.age_checked_at,
    proof.status,
    profile.moved_out_at,
    profile.delete_after,
    profile.updated_at
  from public.rentwise_tenant_memberships membership
  join auth.users account on account.id = membership.renter_user_id
  left join public.rentwise_tenant_renter_profiles profile
    on profile.owner_id = membership.owner_id
    and profile.tenant_id = membership.tenant_id
    and profile.renter_user_id = membership.renter_user_id
  left join public.rentwise_identity_proofs proof
    on proof.owner_id = membership.owner_id
    and proof.tenant_id = membership.tenant_id
  where membership.owner_id = auth.uid()
    and membership.tenant_id = p_tenant_id
    and (profile.delete_after is null or profile.delete_after > now());
end;
$$;

create or replace function public.mark_rentwise_renter_profile_age_checked(
  p_tenant_id text,
  p_renter_user_id uuid
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not exists (
    select 1
    from public.rentwise_tenant_memberships membership
    join public.rentwise_identity_proofs proof
      on proof.owner_id = membership.owner_id
      and proof.tenant_id = membership.tenant_id
    where membership.owner_id = auth.uid()
      and membership.tenant_id = p_tenant_id
      and membership.renter_user_id = p_renter_user_id
      and (
        select count(*)
        from public.rentwise_tenant_memberships linked_renter
        where linked_renter.owner_id = membership.owner_id
          and linked_renter.tenant_id = membership.tenant_id
      ) = 1
      and proof.consent_confirmed
      and proof.status in ('pending', 'reviewed')
  ) then
    raise exception 'A consented identity document is required for an owner cross-check';
  end if;

  update public.rentwise_tenant_renter_profiles profile
  set age_checked_at = now(),
      age_checked_by = auth.uid(),
      updated_at = now()
  where profile.owner_id = auth.uid()
    and profile.tenant_id = p_tenant_id
    and profile.renter_user_id = p_renter_user_id
    and profile.moved_out_at is null;

  if not found then
    raise exception 'This active renter profile is not available';
  end if;
end;
$$;

create or replace function public.create_rentwise_renter_profile_request(
  p_owner_id uuid,
  p_tenant_id text,
  p_request_type text,
  p_message text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  request_id uuid := gen_random_uuid();
begin
  if auth.uid() is null or not exists (
    select 1
    from public.rentwise_tenant_memberships membership
    join public.rentwise_tenant_renter_profiles profile
      on profile.owner_id = membership.owner_id
      and profile.tenant_id = membership.tenant_id
      and profile.renter_user_id = membership.renter_user_id
    where membership.owner_id = p_owner_id
      and membership.tenant_id = p_tenant_id
      and membership.renter_user_id = auth.uid()
      and (profile.delete_after is null or profile.delete_after > now())
  ) then
    raise exception 'You do not have access to this profile';
  end if;
  if coalesce(p_request_type, '') not in ('correction', 'deletion') then
    raise exception 'Choose a correction or deletion request';
  end if;
  if length(coalesce(p_message, '')) > 500 then
    raise exception 'Your message must be 500 characters or fewer';
  end if;

  insert into public.rentwise_renter_profile_requests (
    id, owner_id, tenant_id, renter_user_id, request_type, message
  )
  values (
    request_id, p_owner_id, p_tenant_id, auth.uid(), p_request_type,
    btrim(coalesce(p_message, ''))
  );
  return request_id;
end;
$$;

create or replace function public.list_rentwise_renter_profile_requests(
  p_owner_id uuid,
  p_tenant_id text
)
returns table (
  id uuid,
  renter_user_id uuid,
  request_type text,
  message text,
  status text,
  owner_response text,
  created_at timestamptz,
  responded_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not (
    exists (
      select 1 from public.rentwise_tenants tenant
      where tenant.owner_id = auth.uid() and tenant.id = p_tenant_id
        and p_owner_id = auth.uid()
    )
    or exists (
      select 1 from public.rentwise_tenant_memberships membership
      where membership.owner_id = p_owner_id
        and membership.tenant_id = p_tenant_id
        and membership.renter_user_id = auth.uid()
    )
  ) then
    raise exception 'You do not have access to these profile requests';
  end if;

  return query
  select request.id, request.renter_user_id, request.request_type, request.message,
    request.status, request.owner_response, request.created_at, request.responded_at
  from public.rentwise_renter_profile_requests request
  where request.owner_id = p_owner_id
    and request.tenant_id = p_tenant_id
    and (request.renter_user_id = auth.uid() or p_owner_id = auth.uid())
    and exists (
      select 1
      from public.rentwise_tenant_renter_profiles profile
      where profile.owner_id = request.owner_id
        and profile.tenant_id = request.tenant_id
        and profile.renter_user_id = request.renter_user_id
        and (profile.delete_after is null or profile.delete_after > now())
    )
  order by request.created_at desc
  limit 50;
end;
$$;

create or replace function public.resolve_rentwise_renter_profile_request(
  p_request_id uuid,
  p_status text,
  p_owner_response text default ''
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  request_row public.rentwise_renter_profile_requests%rowtype;
begin
  if auth.uid() is null or coalesce(p_status, '') not in ('approved', 'declined') then
    raise exception 'Choose approve or decline';
  end if;
  if length(coalesce(p_owner_response, '')) > 500 then
    raise exception 'The response must be 500 characters or fewer';
  end if;

  select request.* into request_row
  from public.rentwise_renter_profile_requests request
  join public.rentwise_tenant_renter_profiles profile
    on profile.owner_id = request.owner_id
    and profile.tenant_id = request.tenant_id
    and profile.renter_user_id = request.renter_user_id
  where request.id = p_request_id
    and request.owner_id = auth.uid()
    and request.status = 'pending'
    and (profile.delete_after is null or profile.delete_after > now())
  for update;
  if not found then
    raise exception 'This profile request is unavailable or already resolved';
  end if;

  if request_row.request_type = 'deletion' and p_status = 'approved' then
    delete from public.rentwise_tenant_renter_profiles profile
    where profile.owner_id = request_row.owner_id
      and profile.tenant_id = request_row.tenant_id
      and profile.renter_user_id = request_row.renter_user_id;
    return;
  end if;

  update public.rentwise_renter_profile_requests request
  set status = p_status,
      owner_response = btrim(coalesce(p_owner_response, '')),
      responded_at = now()
  where request.id = request_row.id;
end;
$$;

create or replace function public.delete_rentwise_tenant_renter_profile(
  p_tenant_id text,
  p_renter_user_id uuid
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  delete from public.rentwise_tenant_renter_profiles profile
  where profile.owner_id = auth.uid()
    and profile.tenant_id = p_tenant_id
    and profile.renter_user_id = p_renter_user_id;
  if not found then
    raise exception 'This renter profile is not in your account';
  end if;
end;
$$;

create or replace function public.mark_rentwise_tenant_moved_out(
  p_tenant_id text,
  p_moved_out_on date
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or p_moved_out_on is null or p_moved_out_on > current_date then
    raise exception 'Enter a valid move-out date';
  end if;
  if not exists (
    select 1 from public.rentwise_tenants tenant
    where tenant.owner_id = auth.uid() and tenant.id = p_tenant_id
  ) then
    raise exception 'This tenancy is not in your account';
  end if;

  update public.rentwise_tenant_renter_profiles profile
  set moved_out_at = p_moved_out_on::timestamp at time zone 'UTC',
      delete_after = (p_moved_out_on + 45)::timestamp at time zone 'UTC',
      updated_at = now()
  where profile.owner_id = auth.uid()
    and profile.tenant_id = p_tenant_id;
end;
$$;

create or replace function public.purge_expired_rentwise_tenant_renter_profiles()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  deleted_count integer;
begin
  delete from public.rentwise_tenant_renter_profiles profile
  where profile.delete_after is not null
    and profile.delete_after <= now();
  get diagnostics deleted_count = row_count;
  return deleted_count;
end;
$$;

revoke all on function public.purge_expired_rentwise_tenant_renter_profiles()
  from public, anon, authenticated;

select cron.unschedule(jobid)
from cron.job
where jobname = 'rentwise-renter-profile-expiry';

select cron.schedule(
  'rentwise-renter-profile-expiry',
  '0 3 * * *',
  'select public.purge_expired_rentwise_tenant_renter_profiles()'
);

revoke all on function public.save_rentwise_tenant_renter_profile(uuid, text, date, boolean, text, boolean)
  from public, anon, authenticated;
revoke all on function public.get_rentwise_renter_profile_statuses()
  from public, anon, authenticated;
revoke all on function public.get_rentwise_renter_profile(uuid, text)
  from public, anon, authenticated;
revoke all on function public.list_rentwise_owner_renter_profiles(text)
  from public, anon, authenticated;
revoke all on function public.mark_rentwise_renter_profile_age_checked(text, uuid)
  from public, anon, authenticated;
revoke all on function public.create_rentwise_renter_profile_request(uuid, text, text, text)
  from public, anon, authenticated;
revoke all on function public.list_rentwise_renter_profile_requests(uuid, text)
  from public, anon, authenticated;
revoke all on function public.resolve_rentwise_renter_profile_request(uuid, text, text)
  from public, anon, authenticated;
revoke all on function public.delete_rentwise_tenant_renter_profile(text, uuid)
  from public, anon, authenticated;
revoke all on function public.mark_rentwise_tenant_moved_out(text, date)
  from public, anon, authenticated;

grant execute on function public.save_rentwise_tenant_renter_profile(uuid, text, date, boolean, text, boolean)
  to authenticated;
grant execute on function public.get_rentwise_renter_profile_statuses()
  to authenticated;
grant execute on function public.get_rentwise_renter_profile(uuid, text)
  to authenticated;
grant execute on function public.list_rentwise_owner_renter_profiles(text)
  to authenticated;
grant execute on function public.mark_rentwise_renter_profile_age_checked(text, uuid)
  to authenticated;
grant execute on function public.create_rentwise_renter_profile_request(uuid, text, text, text)
  to authenticated;
grant execute on function public.list_rentwise_renter_profile_requests(uuid, text)
  to authenticated;
grant execute on function public.resolve_rentwise_renter_profile_request(uuid, text, text)
  to authenticated;
grant execute on function public.delete_rentwise_tenant_renter_profile(text, uuid)
  to authenticated;
grant execute on function public.mark_rentwise_tenant_moved_out(text, date)
  to authenticated;
