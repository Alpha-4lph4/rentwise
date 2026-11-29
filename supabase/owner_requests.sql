create table if not exists public.rentwise_owner_requests (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  tenant_id text not null,
  request_type text not null
    check (request_type in ('general', 'identity_document')),
  title text not null check (length(btrim(title)) between 1 and 120),
  details text not null default '' check (length(details) <= 1000),
  status text not null default 'pending'
    check (status in ('pending', 'completed', 'declined', 'closed')),
  response text not null default '' check (length(response) <= 500),
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  resolved_by uuid references auth.users (id) on delete set null,
  foreign key (owner_id, tenant_id)
    references public.rentwise_tenants (owner_id, id) on delete cascade
);

create index if not exists rentwise_owner_requests_owner_tenant_idx
  on public.rentwise_owner_requests (owner_id, tenant_id, created_at desc);
create index if not exists rentwise_owner_requests_tenant_idx
  on public.rentwise_owner_requests (tenant_id, created_at desc);
create unique index if not exists rentwise_owner_requests_one_pending_identity_idx
  on public.rentwise_owner_requests (owner_id, tenant_id)
  where request_type = 'identity_document' and status = 'pending';

alter table public.rentwise_owner_requests enable row level security;

drop policy if exists "Owners and renters can read their requests"
  on public.rentwise_owner_requests;
create policy "Owners and renters can read their requests"
  on public.rentwise_owner_requests for select to authenticated
  using (
    (select auth.uid()) = owner_id
    or public.is_rentwise_tenant_member(owner_id, tenant_id)
  );

revoke all on public.rentwise_owner_requests from public, anon, authenticated;
grant select on public.rentwise_owner_requests to authenticated;

create or replace function public.create_rentwise_owner_request(
  p_tenant_id text,
  p_request_type text,
  p_title text,
  p_details text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_request_id uuid := gen_random_uuid();
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  if coalesce(p_request_type, '') not in ('general', 'identity_document') then
    raise exception 'Choose a supported request type';
  end if;
  if p_title is null or length(btrim(p_title)) not between 1 and 120 then
    raise exception 'Enter a request title of 1 to 120 characters';
  end if;
  if length(coalesce(p_details, '')) > 1000 then
    raise exception 'Request details must be 1000 characters or fewer';
  end if;
  if not exists (
    select 1 from public.rentwise_tenants
    where owner_id = auth.uid() and id = p_tenant_id
  ) then
    raise exception 'This tenancy is not in your account';
  end if;
  if not exists (
    select 1
    from public.rentwise_tenant_memberships
    where owner_id = auth.uid() and tenant_id = p_tenant_id
  ) then
    raise exception 'Invite a renter before sending a request';
  end if;
  if p_request_type = 'identity_document' then
    if exists (
      select 1
      from public.rentwise_identity_proofs
      where owner_id = auth.uid() and tenant_id = p_tenant_id
    ) then
      raise exception 'An identity document is already stored for this tenancy';
    end if;
    if exists (
      select 1
      from public.rentwise_owner_requests
      where owner_id = auth.uid()
        and tenant_id = p_tenant_id
        and request_type = 'identity_document'
        and status = 'pending'
    ) then
      raise exception 'An identity-document request is already pending';
    end if;
  end if;

  insert into public.rentwise_owner_requests (
    id, owner_id, tenant_id, request_type, title, details
  )
  values (
    new_request_id,
    auth.uid(),
    p_tenant_id,
    p_request_type,
    btrim(p_title),
    btrim(coalesce(p_details, ''))
  );
  return new_request_id;
end;
$$;

create or replace function public.resolve_rentwise_owner_request(
  p_request_id uuid,
  p_action text,
  p_response text default ''
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner_request public.rentwise_owner_requests%rowtype;
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  if coalesce(p_action, '') not in ('complete', 'decline') then
    raise exception 'Choose complete or decline';
  end if;
  if length(coalesce(p_response, '')) > 500 then
    raise exception 'Your response must be 500 characters or fewer';
  end if;

  select * into owner_request
  from public.rentwise_owner_requests
  where id = p_request_id and status = 'pending'
  for update;
  if not found then raise exception 'This request is no longer pending'; end if;
  if not public.is_rentwise_tenant_member(owner_request.owner_id, owner_request.tenant_id) then
    raise exception 'You do not have access to this tenancy';
  end if;
  if p_action = 'complete'
    and owner_request.request_type = 'identity_document'
    and not exists (
      select 1
      from public.rentwise_identity_proofs proof
      where proof.owner_id = owner_request.owner_id
        and proof.tenant_id = owner_request.tenant_id
        and proof.uploaded_by = auth.uid()
        and proof.status in ('pending', 'reviewed')
    ) then
    raise exception 'Upload the identity document with your consent before completing this request';
  end if;

  update public.rentwise_owner_requests
  set status = case when p_action = 'complete' then 'completed' else 'declined' end,
      response = btrim(coalesce(p_response, '')),
      resolved_at = now(),
      resolved_by = auth.uid()
  where id = owner_request.id;
end;
$$;

create or replace function public.close_rentwise_owner_request(p_request_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  update public.rentwise_owner_requests
  set status = 'closed', resolved_at = now(), resolved_by = auth.uid()
  where id = p_request_id
    and owner_id = auth.uid()
    and status = 'pending';
  if not found then raise exception 'This request is no longer pending'; end if;
end;
$$;

revoke all on function public.create_rentwise_owner_request(text, text, text, text) from public, anon;
revoke all on function public.resolve_rentwise_owner_request(uuid, text, text) from public, anon;
revoke all on function public.close_rentwise_owner_request(uuid) from public, anon;
grant execute on function public.create_rentwise_owner_request(text, text, text, text) to authenticated;
grant execute on function public.resolve_rentwise_owner_request(uuid, text, text) to authenticated;
grant execute on function public.close_rentwise_owner_request(uuid) to authenticated;
