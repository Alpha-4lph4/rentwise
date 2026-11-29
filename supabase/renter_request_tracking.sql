alter table public.rentwise_owner_requests
  add column if not exists owner_response text not null default '';
alter table public.rentwise_owner_requests
  add column if not exists owner_responded_at timestamptz;
alter table public.rentwise_owner_requests
  add column if not exists renter_response_at timestamptz;
alter table public.rentwise_owner_requests
  add column if not exists owner_seen_at timestamptz;
alter table public.rentwise_owner_requests
  add column if not exists renter_seen_at timestamptz;

alter table public.rentwise_owner_requests
  drop constraint if exists rentwise_owner_requests_request_type_check;
alter table public.rentwise_owner_requests
  add constraint rentwise_owner_requests_request_type_check
  check (request_type in ('general', 'identity_document', 'renter_message'));
alter table public.rentwise_owner_requests
  drop constraint if exists rentwise_owner_requests_owner_response_check;
alter table public.rentwise_owner_requests
  add constraint rentwise_owner_requests_owner_response_check
  check (length(owner_response) <= 500);

create or replace function public.create_rentwise_renter_request(
  p_tenant_id text,
  p_title text,
  p_details text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_owner_id uuid;
  new_request_id uuid := gen_random_uuid();
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  if p_title is null or length(btrim(p_title)) not between 1 and 120 then
    raise exception 'Enter a request title of 1 to 120 characters';
  end if;
  if length(coalesce(p_details, '')) > 1000 then
    raise exception 'Request details must be 1000 characters or fewer';
  end if;

  select membership.owner_id into target_owner_id
  from public.rentwise_tenant_memberships membership
  where membership.renter_user_id = auth.uid()
    and membership.tenant_id = p_tenant_id
  limit 1;
  if not found then raise exception 'You do not have access to this tenancy'; end if;

  insert into public.rentwise_owner_requests (
    id, owner_id, tenant_id, request_type, title, details, renter_seen_at
  )
  values (
    new_request_id,
    target_owner_id,
    p_tenant_id,
    'renter_message',
    btrim(p_title),
    btrim(coalesce(p_details, '')),
    now()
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
  if owner_request.request_type = 'renter_message' then
    raise exception 'Renter messages can only be resolved by the owner';
  end if;

  update public.rentwise_owner_requests
  set status = case when p_action = 'complete' then 'completed' else 'declined' end,
      response = btrim(coalesce(p_response, '')),
      resolved_at = now(),
      resolved_by = auth.uid(),
      renter_response_at = now(),
      owner_seen_at = null
  where id = owner_request.id;
end;
$$;

create or replace function public.reply_rentwise_renter_request(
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
  renter_request public.rentwise_owner_requests%rowtype;
  reply_text text := btrim(coalesce(p_response, ''));
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  if coalesce(p_action, '') not in ('reply', 'resolve') then
    raise exception 'Choose reply or resolve';
  end if;
  if length(reply_text) > 500 then
    raise exception 'Your response must be 500 characters or fewer';
  end if;
  if p_action = 'reply' and reply_text = '' then
    raise exception 'Enter a reply before sending';
  end if;

  select * into renter_request
  from public.rentwise_owner_requests
  where id = p_request_id
    and owner_id = auth.uid()
    and request_type = 'renter_message'
    and status = 'pending'
  for update;
  if not found then raise exception 'This renter request is no longer pending'; end if;

  update public.rentwise_owner_requests
  set owner_response = case when reply_text = '' then owner_response else reply_text end,
      owner_responded_at = case when reply_text = '' then owner_responded_at else now() end,
      renter_seen_at = case when p_action = 'resolve' or reply_text <> '' then null else renter_seen_at end,
      status = case when p_action = 'resolve' then 'completed' else 'pending' end,
      resolved_at = case when p_action = 'resolve' then now() else null end,
      resolved_by = case when p_action = 'resolve' then auth.uid() else null end
  where id = renter_request.id;
end;
$$;

create or replace function public.mark_rentwise_renter_request_seen(p_request_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  update public.rentwise_owner_requests
  set renter_seen_at = now()
  where id = p_request_id
    and request_type = 'renter_message'
    and (owner_response <> '' or status = 'completed')
    and renter_seen_at is null
    and public.is_rentwise_tenant_member(owner_id, tenant_id);
  if not found then raise exception 'This owner reply is no longer available'; end if;
end;
$$;

create or replace function public.mark_rentwise_owner_request_seen(p_request_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  update public.rentwise_owner_requests
  set owner_seen_at = now()
  where id = p_request_id
    and owner_id = auth.uid()
    and renter_response_at is not null
    and owner_seen_at is null;
  if not found then raise exception 'This renter response is no longer available'; end if;
end;
$$;

revoke all on function public.create_rentwise_renter_request(text, text, text) from public, anon;
revoke all on function public.resolve_rentwise_owner_request(uuid, text, text) from public, anon;
revoke all on function public.reply_rentwise_renter_request(uuid, text, text) from public, anon;
revoke all on function public.mark_rentwise_renter_request_seen(uuid) from public, anon;
revoke all on function public.mark_rentwise_owner_request_seen(uuid) from public, anon;
grant execute on function public.create_rentwise_renter_request(text, text, text) to authenticated;
grant execute on function public.resolve_rentwise_owner_request(uuid, text, text) to authenticated;
grant execute on function public.reply_rentwise_renter_request(uuid, text, text) to authenticated;
grant execute on function public.mark_rentwise_renter_request_seen(uuid) to authenticated;
grant execute on function public.mark_rentwise_owner_request_seen(uuid) to authenticated;
