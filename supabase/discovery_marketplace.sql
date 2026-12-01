create table if not exists public.rentwise_renter_discovery_profiles (
  id uuid primary key default gen_random_uuid(),
  renter_user_id uuid not null unique references auth.users (id) on delete cascade,
  display_name text not null check (length(btrim(display_name)) between 1 and 80),
  city text not null check (length(btrim(city)) between 1 and 100),
  area text not null check (length(btrim(area)) between 1 and 100),
  desired_move_in date,
  max_monthly_rent numeric(12, 2) not null
    check (max_monthly_rent between 1 and 100000000),
  introduction text not null default '' check (length(introduction) <= 500),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists rentwise_renter_discovery_profiles_published_idx
  on public.rentwise_renter_discovery_profiles (city, max_monthly_rent)
  where is_published;

create table if not exists public.rentwise_accommodation_listings (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (length(btrim(title)) between 1 and 100),
  city text not null check (length(btrim(city)) between 1 and 100),
  area text not null check (length(btrim(area)) between 1 and 100),
  accommodation_type text not null
    check (accommodation_type in ('room', 'shared', 'apartment', 'house', 'other')),
  monthly_rent numeric(12, 2) not null
    check (monthly_rent between 1 and 100000000),
  available_from date not null,
  description text not null default '' check (length(description) <= 1000),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists rentwise_accommodation_listings_published_idx
  on public.rentwise_accommodation_listings (city, monthly_rent, available_from)
  where is_published;
create index if not exists rentwise_accommodation_listings_owner_idx
  on public.rentwise_accommodation_listings (owner_user_id, updated_at desc);

create table if not exists public.rentwise_discovery_inquiries (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users (id) on delete cascade,
  renter_user_id uuid not null references auth.users (id) on delete cascade,
  sender_user_id uuid not null references auth.users (id) on delete cascade,
  inquiry_type text not null check (inquiry_type in ('renter_profile', 'accommodation')),
  listing_id uuid references public.rentwise_accommodation_listings (id) on delete cascade,
  message text not null check (length(btrim(message)) between 1 and 1000),
  response_message text not null default '' check (length(response_message) <= 1000),
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  check (sender_user_id in (owner_user_id, renter_user_id)),
  check (
    (inquiry_type = 'renter_profile' and listing_id is null and sender_user_id = owner_user_id)
    or (inquiry_type = 'accommodation' and listing_id is not null and sender_user_id = renter_user_id)
  )
);

create table if not exists public.rentwise_discovery_search_limits (
  user_id uuid not null references auth.users (id) on delete cascade,
  search_type text not null check (search_type in ('renter_profiles', 'accommodation')),
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0 check (request_count >= 0),
  primary key (user_id, search_type)
);

create index if not exists rentwise_discovery_inquiries_owner_idx
  on public.rentwise_discovery_inquiries (owner_user_id, created_at desc);
create index if not exists rentwise_discovery_inquiries_renter_idx
  on public.rentwise_discovery_inquiries (renter_user_id, created_at desc);
create unique index if not exists rentwise_discovery_profile_inquiry_active_idx
  on public.rentwise_discovery_inquiries (owner_user_id, renter_user_id)
  where inquiry_type = 'renter_profile' and status in ('pending', 'accepted');
create unique index if not exists rentwise_discovery_listing_inquiry_active_idx
  on public.rentwise_discovery_inquiries (listing_id, renter_user_id)
  where inquiry_type = 'accommodation' and status in ('pending', 'accepted');

alter table public.rentwise_renter_discovery_profiles enable row level security;
alter table public.rentwise_accommodation_listings enable row level security;
alter table public.rentwise_discovery_inquiries enable row level security;
alter table public.rentwise_discovery_search_limits enable row level security;

revoke all on public.rentwise_renter_discovery_profiles from public, anon, authenticated;
revoke all on public.rentwise_accommodation_listings from public, anon, authenticated;
revoke all on public.rentwise_discovery_inquiries from public, anon, authenticated;
revoke all on public.rentwise_discovery_search_limits from public, anon, authenticated;

create or replace function public.consume_rentwise_discovery_search(
  p_search_type text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if coalesce(p_search_type, '') not in ('renter_profiles', 'accommodation') then
    raise exception 'Unsupported discovery search';
  end if;

  insert into public.rentwise_discovery_search_limits as current_limit (
    user_id,
    search_type,
    window_started_at,
    request_count
  )
  values (auth.uid(), p_search_type, now(), 1)
  on conflict (user_id, search_type) do update
  set window_started_at = case
        when current_limit.window_started_at <= now() - interval '1 hour' then now()
        else current_limit.window_started_at
      end,
      request_count = case
        when current_limit.window_started_at <= now() - interval '1 hour' then 1
        else current_limit.request_count + 1
      end
  returning request_count into current_count;

  return current_count <= 20;
end;
$$;

revoke all on function public.consume_rentwise_discovery_search(text)
  from public, anon, authenticated;

create or replace function public.unpublish_rentwise_discovery_after_membership_delete()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.rentwise_tenant_memberships membership
    where membership.renter_user_id = old.renter_user_id
  ) then
    update public.rentwise_renter_discovery_profiles profile
    set is_published = false,
        updated_at = now()
    where profile.renter_user_id = old.renter_user_id;
  end if;
  return old;
end;
$$;

revoke all on function public.unpublish_rentwise_discovery_after_membership_delete()
  from public, anon, authenticated;
drop trigger if exists rentwise_unpublish_discovery_on_membership_delete
  on public.rentwise_tenant_memberships;
create trigger rentwise_unpublish_discovery_on_membership_delete
  after delete on public.rentwise_tenant_memberships
  for each row execute function public.unpublish_rentwise_discovery_after_membership_delete();

create or replace function public.unpublish_rentwise_listings_after_tenant_delete()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.rentwise_tenants tenant
    where tenant.owner_id = old.owner_id
  ) then
    update public.rentwise_accommodation_listings listing
    set is_published = false,
        updated_at = now()
    where listing.owner_user_id = old.owner_id;
  end if;
  return old;
end;
$$;

revoke all on function public.unpublish_rentwise_listings_after_tenant_delete()
  from public, anon, authenticated;
drop trigger if exists rentwise_unpublish_listings_on_tenant_delete
  on public.rentwise_tenants;
create trigger rentwise_unpublish_listings_on_tenant_delete
  after delete on public.rentwise_tenants
  for each row execute function public.unpublish_rentwise_listings_after_tenant_delete();

create or replace function public.save_rentwise_renter_discovery_profile(
  p_display_name text,
  p_city text,
  p_area text,
  p_desired_move_in date,
  p_max_monthly_rent numeric,
  p_introduction text default '',
  p_is_published boolean default false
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
  if not exists (
    select 1
    from public.rentwise_tenant_memberships membership
    where membership.renter_user_id = auth.uid()
  ) then
    raise exception 'Renter access is required to create a discovery profile';
  end if;
  if p_display_name is null or length(btrim(p_display_name)) not between 1 and 80
    or p_city is null or length(btrim(p_city)) not between 1 and 100
    or p_area is null or length(btrim(p_area)) not between 1 and 100 then
    raise exception 'Enter a display name, city, and general area';
  end if;
  if p_max_monthly_rent is null or p_max_monthly_rent not between 1 and 100000000 then
    raise exception 'Enter a valid maximum monthly rent';
  end if;
  if length(coalesce(p_introduction, '')) > 500 then
    raise exception 'Introduction must be 500 characters or fewer';
  end if;

  insert into public.rentwise_renter_discovery_profiles (
    renter_user_id,
    display_name,
    city,
    area,
    desired_move_in,
    max_monthly_rent,
    introduction,
    is_published,
    updated_at
  )
  values (
    auth.uid(),
    btrim(p_display_name),
    btrim(p_city),
    btrim(p_area),
    p_desired_move_in,
    p_max_monthly_rent,
    btrim(coalesce(p_introduction, '')),
    coalesce(p_is_published, false),
    now()
  )
  on conflict (renter_user_id) do update
  set display_name = excluded.display_name,
      city = excluded.city,
      area = excluded.area,
      desired_move_in = excluded.desired_move_in,
      max_monthly_rent = excluded.max_monthly_rent,
      introduction = excluded.introduction,
      is_published = excluded.is_published,
      updated_at = now();
end;
$$;

create or replace function public.get_rentwise_renter_discovery_profile()
returns table (
  display_name text,
  city text,
  area text,
  desired_move_in date,
  max_monthly_rent numeric,
  introduction text,
  is_published boolean
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    profile.display_name,
    profile.city,
    profile.area,
    profile.desired_move_in,
    profile.max_monthly_rent,
    profile.introduction,
    profile.is_published
  from public.rentwise_renter_discovery_profiles profile
  where profile.renter_user_id = auth.uid();
$$;

create or replace function public.delete_rentwise_renter_discovery_profile()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;

  delete from public.rentwise_discovery_inquiries inquiry
  where inquiry.inquiry_type = 'renter_profile'
    and inquiry.renter_user_id = auth.uid();
  delete from public.rentwise_renter_discovery_profiles profile
  where profile.renter_user_id = auth.uid();
end;
$$;

create or replace function public.search_rentwise_renter_discovery_profiles(
  p_query text default '',
  p_city text default ''
)
returns table (
  profile_id uuid,
  display_name text,
  city text,
  area text,
  desired_move_in date,
  max_monthly_rent numeric,
  introduction text,
  rate_limited boolean
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if not exists (
    select 1 from public.rentwise_tenants tenant
    where tenant.owner_id = auth.uid()
  ) then
    raise exception 'Owner access is required to search renter profiles';
  end if;
  if length(coalesce(p_query, '')) > 100 or length(coalesce(p_city, '')) > 100 then
    raise exception 'Search filters must be 100 characters or fewer';
  end if;
  if not public.consume_rentwise_discovery_search('renter_profiles') then
    return query
    select null::uuid, null::text, null::text, null::text, null::date,
      null::numeric, null::text, true;
    return;
  end if;

  return query
  select
    profile.id,
    profile.display_name,
    profile.city,
    profile.area,
    profile.desired_move_in,
    profile.max_monthly_rent,
    profile.introduction,
    false
  from public.rentwise_renter_discovery_profiles profile
  where profile.is_published
    and exists (
      select 1 from public.rentwise_tenant_memberships membership
      where membership.renter_user_id = profile.renter_user_id
    )
    and (
      nullif(btrim(coalesce(p_query, '')), '') is null
      or position(lower(btrim(p_query)) in lower(concat_ws(
        ' ', profile.display_name, profile.city, profile.area, profile.introduction
      ))) > 0
    )
    and (
      nullif(btrim(coalesce(p_city, '')), '') is null
      or position(lower(btrim(p_city)) in lower(profile.city)) > 0
      or position(lower(btrim(p_city)) in lower(profile.area)) > 0
    )
  order by profile.updated_at desc
  limit 50;
end;
$$;

create or replace function public.save_rentwise_accommodation_listing(
  p_listing_id uuid,
  p_title text,
  p_city text,
  p_area text,
  p_accommodation_type text,
  p_monthly_rent numeric,
  p_available_from date,
  p_description text default '',
  p_is_published boolean default false
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  saved_listing_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if not exists (
    select 1 from public.rentwise_tenants tenant
    where tenant.owner_id = auth.uid()
  ) then
    raise exception 'Owner access is required to publish accommodation';
  end if;
  if p_title is null or length(btrim(p_title)) not between 1 and 100
    or p_city is null or length(btrim(p_city)) not between 1 and 100
    or p_area is null or length(btrim(p_area)) not between 1 and 100 then
    raise exception 'Enter a title, city, and general area';
  end if;
  if coalesce(p_accommodation_type, '') not in ('room', 'shared', 'apartment', 'house', 'other') then
    raise exception 'Choose a supported accommodation type';
  end if;
  if p_monthly_rent is null or p_monthly_rent not between 1 and 100000000 then
    raise exception 'Enter a valid monthly rent';
  end if;
  if p_available_from is null then
    raise exception 'Enter an availability date';
  end if;
  if length(coalesce(p_description, '')) > 1000 then
    raise exception 'Description must be 1000 characters or fewer';
  end if;

  if p_listing_id is null then
    insert into public.rentwise_accommodation_listings (
      owner_user_id,
      title,
      city,
      area,
      accommodation_type,
      monthly_rent,
      available_from,
      description,
      is_published
    )
    values (
      auth.uid(),
      btrim(p_title),
      btrim(p_city),
      btrim(p_area),
      p_accommodation_type,
      p_monthly_rent,
      p_available_from,
      btrim(coalesce(p_description, '')),
      coalesce(p_is_published, false)
    )
    returning id into saved_listing_id;
  else
    update public.rentwise_accommodation_listings listing
    set title = btrim(p_title),
        city = btrim(p_city),
        area = btrim(p_area),
        accommodation_type = p_accommodation_type,
        monthly_rent = p_monthly_rent,
        available_from = p_available_from,
        description = btrim(coalesce(p_description, '')),
        is_published = coalesce(p_is_published, false),
        updated_at = now()
    where listing.id = p_listing_id
      and listing.owner_user_id = auth.uid()
    returning id into saved_listing_id;

    if saved_listing_id is null then
      raise exception 'The accommodation listing was not found in your account';
    end if;
  end if;

  return saved_listing_id;
end;
$$;

create or replace function public.list_rentwise_owner_accommodation()
returns table (
  id uuid,
  title text,
  city text,
  area text,
  accommodation_type text,
  monthly_rent numeric,
  available_from date,
  description text,
  is_published boolean
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if not exists (
    select 1 from public.rentwise_tenants tenant
    where tenant.owner_id = auth.uid()
  ) then
    raise exception 'Owner access is required';
  end if;

  return query
  select
    listing.id,
    listing.title,
    listing.city,
    listing.area,
    listing.accommodation_type,
    listing.monthly_rent,
    listing.available_from,
    listing.description,
    listing.is_published
  from public.rentwise_accommodation_listings listing
  where listing.owner_user_id = auth.uid()
  order by listing.updated_at desc;
end;
$$;

create or replace function public.delete_rentwise_accommodation_listing(
  p_listing_id uuid
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  deleted_listing_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;

  delete from public.rentwise_accommodation_listings listing
  where listing.id = p_listing_id
    and listing.owner_user_id = auth.uid()
  returning listing.id into deleted_listing_id;

  if deleted_listing_id is null then
    raise exception 'The accommodation listing was not found in your account';
  end if;
end;
$$;

create or replace function public.search_rentwise_accommodation(
  p_city text default '',
  p_max_monthly_rent numeric default null
)
returns table (
  id uuid,
  title text,
  city text,
  area text,
  accommodation_type text,
  monthly_rent numeric,
  available_from date,
  description text,
  rate_limited boolean
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if not exists (
    select 1 from public.rentwise_tenant_memberships membership
    where membership.renter_user_id = auth.uid()
  ) then
    raise exception 'Renter access is required to search accommodation';
  end if;
  if length(coalesce(p_city, '')) > 100 then
    raise exception 'City filter must be 100 characters or fewer';
  end if;
  if p_max_monthly_rent is not null
    and p_max_monthly_rent not between 1 and 100000000 then
    raise exception 'Enter a valid maximum monthly rent';
  end if;
  if not public.consume_rentwise_discovery_search('accommodation') then
    return query
    select null::uuid, null::text, null::text, null::text, null::text,
      null::numeric, null::date, null::text, true;
    return;
  end if;

  return query
  select
    listing.id,
    listing.title,
    listing.city,
    listing.area,
    listing.accommodation_type,
    listing.monthly_rent,
    listing.available_from,
    listing.description,
    false
  from public.rentwise_accommodation_listings listing
  where listing.is_published
    and exists (
      select 1 from public.rentwise_tenants tenant
      where tenant.owner_id = listing.owner_user_id
    )
    and (
      nullif(btrim(coalesce(p_city, '')), '') is null
      or position(lower(btrim(p_city)) in lower(listing.city)) > 0
      or position(lower(btrim(p_city)) in lower(listing.area)) > 0
    )
    and (
      p_max_monthly_rent is null
      or listing.monthly_rent <= p_max_monthly_rent
    )
  order by listing.available_from, listing.monthly_rent
  limit 50;
end;
$$;

create or replace function public.create_rentwise_discovery_inquiry(
  p_inquiry_type text,
  p_target_profile_id uuid default null,
  p_listing_id uuid default null,
  p_message text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  inquiry_owner_id uuid;
  inquiry_renter_id uuid;
  new_inquiry_id uuid := gen_random_uuid();
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if length(btrim(coalesce(p_message, ''))) not between 1 and 1000 then
    raise exception 'Inquiry message must be between 1 and 1000 characters';
  end if;

  if p_inquiry_type = 'renter_profile' then
    if p_target_profile_id is null or p_listing_id is not null then
      raise exception 'Choose one renter profile';
    end if;
    if not exists (
      select 1 from public.rentwise_tenants tenant
      where tenant.owner_id = auth.uid()
    ) then
      raise exception 'Owner access is required to contact a renter';
    end if;
    select profile.renter_user_id into inquiry_renter_id
    from public.rentwise_renter_discovery_profiles profile
    where profile.id = p_target_profile_id
      and profile.is_published;
    if inquiry_renter_id is null then
      raise exception 'This renter profile is no longer available';
    end if;
    inquiry_owner_id := auth.uid();
  elsif p_inquiry_type = 'accommodation' then
    if p_listing_id is null or p_target_profile_id is not null then
      raise exception 'Choose one accommodation listing';
    end if;
    if not exists (
      select 1 from public.rentwise_tenant_memberships membership
      where membership.renter_user_id = auth.uid()
    ) then
      raise exception 'Renter access is required to contact an owner';
    end if;
    select listing.owner_user_id into inquiry_owner_id
    from public.rentwise_accommodation_listings listing
    where listing.id = p_listing_id
      and listing.is_published
      and exists (
        select 1 from public.rentwise_tenants tenant
        where tenant.owner_id = listing.owner_user_id
      );
    if inquiry_owner_id is null then
      raise exception 'This accommodation is no longer available';
    end if;
    inquiry_renter_id := auth.uid();
  else
    raise exception 'Choose a supported inquiry type';
  end if;

  if inquiry_owner_id = inquiry_renter_id then
    raise exception 'You cannot send an inquiry to your own account';
  end if;

  if exists (
    select 1
    from public.rentwise_discovery_inquiries inquiry
    where inquiry.owner_user_id = inquiry_owner_id
      and inquiry.renter_user_id = inquiry_renter_id
      and (
        (p_inquiry_type = 'renter_profile' and inquiry.inquiry_type = 'renter_profile')
        or (
          p_inquiry_type = 'accommodation'
          and inquiry.inquiry_type = 'accommodation'
          and inquiry.listing_id = p_listing_id
        )
      )
      and inquiry.status in ('pending', 'accepted')
  ) then
    raise exception 'An active inquiry already exists';
  end if;

  insert into public.rentwise_discovery_inquiries (
    id,
    owner_user_id,
    renter_user_id,
    sender_user_id,
    inquiry_type,
    listing_id,
    message
  )
  values (
    new_inquiry_id,
    inquiry_owner_id,
    inquiry_renter_id,
    auth.uid(),
    p_inquiry_type,
    p_listing_id,
    btrim(p_message)
  );
  return new_inquiry_id;
end;
$$;

create or replace function public.list_rentwise_discovery_inquiries()
returns table (
  id uuid,
  inquiry_type text,
  listing_id uuid,
  is_recipient boolean,
  message text,
  response_message text,
  status text,
  created_at timestamptz,
  display_title text,
  city text,
  area text,
  monthly_rent numeric
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;

  return query
  select
    inquiry.id,
    inquiry.inquiry_type,
    inquiry.listing_id,
    inquiry.sender_user_id <> auth.uid(),
    inquiry.message,
    inquiry.response_message,
    inquiry.status,
    inquiry.created_at,
    case
      when inquiry.inquiry_type = 'renter_profile'
        then coalesce(profile.display_name, 'Renter profile withdrawn')
      else coalesce(listing.title, 'Accommodation listing withdrawn')
    end,
    case
      when inquiry.inquiry_type = 'renter_profile' then profile.city
      else listing.city
    end,
    case
      when inquiry.inquiry_type = 'renter_profile' then profile.area
      else listing.area
    end,
    case
      when inquiry.inquiry_type = 'renter_profile' then profile.max_monthly_rent
      else listing.monthly_rent
    end
  from public.rentwise_discovery_inquiries inquiry
  left join public.rentwise_renter_discovery_profiles profile
    on inquiry.inquiry_type = 'renter_profile'
    and profile.renter_user_id = inquiry.renter_user_id
  left join public.rentwise_accommodation_listings listing
    on inquiry.inquiry_type = 'accommodation'
    and listing.id = inquiry.listing_id
  where inquiry.owner_user_id = auth.uid()
    or inquiry.renter_user_id = auth.uid()
  order by inquiry.created_at desc
  limit 100;
end;
$$;

create or replace function public.respond_rentwise_discovery_inquiry(
  p_inquiry_id uuid,
  p_status text,
  p_response_message text default ''
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  updated_inquiry_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if coalesce(p_status, '') not in ('accepted', 'declined') then
    raise exception 'Choose accept or decline';
  end if;
  if length(coalesce(p_response_message, '')) > 1000 then
    raise exception 'Response must be 1000 characters or fewer';
  end if;

  update public.rentwise_discovery_inquiries inquiry
  set status = p_status,
      response_message = btrim(coalesce(p_response_message, '')),
      responded_at = now()
  where inquiry.id = p_inquiry_id
    and inquiry.status = 'pending'
    and inquiry.sender_user_id <> auth.uid()
    and (
      (
        inquiry.inquiry_type = 'renter_profile'
        and inquiry.renter_user_id = auth.uid()
        and exists (
          select 1 from public.rentwise_tenant_memberships membership
          where membership.renter_user_id = auth.uid()
        )
      )
      or (
        inquiry.inquiry_type = 'accommodation'
        and inquiry.owner_user_id = auth.uid()
        and exists (
          select 1 from public.rentwise_tenants tenant
          where tenant.owner_id = auth.uid()
        )
      )
    )
  returning inquiry.id into updated_inquiry_id;

  if updated_inquiry_id is null then
    raise exception 'This inquiry is unavailable or has already been answered';
  end if;
end;
$$;

revoke all on function public.save_rentwise_renter_discovery_profile(text, text, text, date, numeric, text, boolean)
  from public, anon, authenticated;
revoke all on function public.get_rentwise_renter_discovery_profile()
  from public, anon, authenticated;
revoke all on function public.delete_rentwise_renter_discovery_profile()
  from public, anon, authenticated;
revoke all on function public.search_rentwise_renter_discovery_profiles(text, text)
  from public, anon, authenticated;
revoke all on function public.save_rentwise_accommodation_listing(uuid, text, text, text, text, numeric, date, text, boolean)
  from public, anon, authenticated;
revoke all on function public.list_rentwise_owner_accommodation()
  from public, anon, authenticated;
revoke all on function public.delete_rentwise_accommodation_listing(uuid)
  from public, anon, authenticated;
revoke all on function public.search_rentwise_accommodation(text, numeric)
  from public, anon, authenticated;
revoke all on function public.create_rentwise_discovery_inquiry(text, uuid, uuid, text)
  from public, anon, authenticated;
revoke all on function public.list_rentwise_discovery_inquiries()
  from public, anon, authenticated;
revoke all on function public.respond_rentwise_discovery_inquiry(uuid, text, text)
  from public, anon, authenticated;

grant execute on function public.save_rentwise_renter_discovery_profile(text, text, text, date, numeric, text, boolean)
  to authenticated;
grant execute on function public.get_rentwise_renter_discovery_profile()
  to authenticated;
grant execute on function public.delete_rentwise_renter_discovery_profile()
  to authenticated;
grant execute on function public.search_rentwise_renter_discovery_profiles(text, text)
  to authenticated;
grant execute on function public.save_rentwise_accommodation_listing(uuid, text, text, text, text, numeric, date, text, boolean)
  to authenticated;
grant execute on function public.list_rentwise_owner_accommodation()
  to authenticated;
grant execute on function public.delete_rentwise_accommodation_listing(uuid)
  to authenticated;
grant execute on function public.search_rentwise_accommodation(text, numeric)
  to authenticated;
grant execute on function public.create_rentwise_discovery_inquiry(text, uuid, uuid, text)
  to authenticated;
grant execute on function public.list_rentwise_discovery_inquiries()
  to authenticated;
grant execute on function public.respond_rentwise_discovery_inquiry(uuid, text, text)
  to authenticated;
