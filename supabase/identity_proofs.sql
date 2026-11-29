create table if not exists public.rentwise_identity_proofs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete restrict,
  tenant_id text not null,
  uploaded_by uuid not null,
  proof_path text not null unique,
  status text not null default 'uploading'
    check (status in ('uploading', 'pending', 'reviewed')),
  consent_confirmed boolean not null default false check (consent_confirmed),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users (id) on delete set null,
  unique (owner_id, tenant_id),
  foreign key (owner_id, tenant_id)
    references public.rentwise_tenants (owner_id, id)
);

create index if not exists rentwise_identity_proofs_owner_tenant_idx
  on public.rentwise_identity_proofs (owner_id, tenant_id);

alter table public.rentwise_identity_proofs enable row level security;

create or replace function public.is_rentwise_tenant_member(
  p_owner_id uuid,
  p_tenant_id text
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.rentwise_tenant_memberships membership
    where membership.owner_id = p_owner_id
      and membership.tenant_id = p_tenant_id
      and membership.renter_user_id = auth.uid()
  );
$$;

revoke all on function public.is_rentwise_tenant_member(uuid, text) from public, anon;
grant execute on function public.is_rentwise_tenant_member(uuid, text) to authenticated;

drop policy if exists "Owners and renters can read private identity proof records"
  on public.rentwise_identity_proofs;
create policy "Owners and renters can read private identity proof records"
  on public.rentwise_identity_proofs for select to authenticated
  using (
    (select auth.uid()) = owner_id
    or public.is_rentwise_tenant_member(owner_id, tenant_id)
  );

grant select on public.rentwise_identity_proofs to authenticated;
revoke all on public.rentwise_identity_proofs from public, anon;

create or replace function public.start_rentwise_identity_upload(
  p_tenant_id text,
  p_file_extension text,
  p_consent_confirmed boolean
)
returns table (proof_id uuid, proof_path text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_owner_id uuid;
  new_id uuid := gen_random_uuid();
  file_path text;
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  if p_consent_confirmed is not true then
    raise exception 'Confirm that the renter agreed to store and share this document';
  end if;
  if lower(coalesce(p_file_extension, '')) not in ('jpg', 'jpeg', 'png', 'webp', 'pdf') then
    raise exception 'Upload a JPG, PNG, WebP, or PDF document';
  end if;

  select tenant.owner_id into target_owner_id
  from public.rentwise_tenants tenant
  where tenant.owner_id = auth.uid() and tenant.id = p_tenant_id;
  if not found then
    select membership.owner_id into target_owner_id
    from public.rentwise_tenant_memberships membership
    where membership.renter_user_id = auth.uid()
      and membership.tenant_id = p_tenant_id
    limit 1;
  end if;
  if target_owner_id is null then
    raise exception 'You do not have access to this tenancy';
  end if;
  if exists (
    select 1
    from public.rentwise_identity_proofs proof
    where proof.owner_id = target_owner_id and proof.tenant_id = p_tenant_id
  ) then
    raise exception 'An identity document is already stored. Ask the owner to delete it before uploading another';
  end if;

  file_path := target_owner_id::text || '/' || new_id::text || '.' || lower(p_file_extension);
  insert into public.rentwise_identity_proofs (
    id, owner_id, tenant_id, uploaded_by, proof_path, status, consent_confirmed
  )
  values (
    new_id, target_owner_id, p_tenant_id, auth.uid(), file_path, 'uploading', true
  );
  return query select new_id, file_path;
end;
$$;

create or replace function public.finalize_rentwise_identity_upload(p_proof_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  proof public.rentwise_identity_proofs%rowtype;
begin
  select * into proof
  from public.rentwise_identity_proofs
  where id = p_proof_id and uploaded_by = auth.uid()
  for update;
  if not found
    or proof.status <> 'uploading'
    or proof.created_at <= now() - interval '1 hour' then
    raise exception 'This identity upload is no longer available';
  end if;
  if not exists (
    select 1 from storage.objects
    where bucket_id = 'rentwise-identity-proofs' and name = proof.proof_path
  ) then
    raise exception 'The identity document upload could not be verified';
  end if;
  update public.rentwise_identity_proofs
  set status = 'pending'
  where id = p_proof_id;
end;
$$;

create or replace function public.cancel_rentwise_identity_upload(p_proof_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  proof public.rentwise_identity_proofs%rowtype;
begin
  select * into proof
  from public.rentwise_identity_proofs
  where id = p_proof_id
    and uploaded_by = auth.uid()
    and status = 'uploading'
  for update;
  if not found then return; end if;
  if exists (
    select 1 from storage.objects
    where bucket_id = 'rentwise-identity-proofs' and name = proof.proof_path
  ) then
    raise exception 'Remove the incomplete identity file before cancelling its record';
  end if;
  delete from public.rentwise_identity_proofs
  where id = p_proof_id
    and uploaded_by = auth.uid()
    and status = 'uploading';
end;
$$;

create or replace function public.review_rentwise_identity_proof(p_proof_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.rentwise_identity_proofs
  set status = 'reviewed', reviewed_at = now(), reviewed_by = auth.uid()
  where id = p_proof_id
    and owner_id = auth.uid()
    and status = 'pending';
  if not found then raise exception 'This identity document is no longer awaiting review'; end if;
end;
$$;

create or replace function public.delete_rentwise_identity_proof(p_proof_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  proof public.rentwise_identity_proofs%rowtype;
begin
  select * into proof
  from public.rentwise_identity_proofs
  where id = p_proof_id and owner_id = auth.uid()
  for update;
  if not found then raise exception 'This identity document is not in your account'; end if;
  if exists (
    select 1 from storage.objects
    where bucket_id = 'rentwise-identity-proofs' and name = proof.proof_path
  ) then
    raise exception 'Delete the private file before removing its record';
  end if;
  delete from public.rentwise_identity_proofs where id = p_proof_id;
end;
$$;

revoke all on function public.start_rentwise_identity_upload(text, text, boolean) from public, anon;
revoke all on function public.finalize_rentwise_identity_upload(uuid) from public, anon;
revoke all on function public.cancel_rentwise_identity_upload(uuid) from public, anon;
revoke all on function public.review_rentwise_identity_proof(uuid) from public, anon;
revoke all on function public.delete_rentwise_identity_proof(uuid) from public, anon;
grant execute on function public.start_rentwise_identity_upload(text, text, boolean) to authenticated;
grant execute on function public.finalize_rentwise_identity_upload(uuid) to authenticated;
grant execute on function public.cancel_rentwise_identity_upload(uuid) to authenticated;
grant execute on function public.review_rentwise_identity_proof(uuid) to authenticated;
grant execute on function public.delete_rentwise_identity_proof(uuid) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'rentwise-identity-proofs',
  'rentwise-identity-proofs',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Users can upload their incomplete private identity document"
  on storage.objects;
create policy "Users can upload their incomplete private identity document"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'rentwise-identity-proofs'
    and exists (
      select 1
      from public.rentwise_identity_proofs proof
      where proof.proof_path = name
        and proof.uploaded_by = (select auth.uid())
        and proof.status = 'uploading'
    )
  );

drop policy if exists "Owners and renters can view private identity documents"
  on storage.objects;
create policy "Owners and renters can view private identity documents"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'rentwise-identity-proofs'
    and exists (
      select 1
      from public.rentwise_identity_proofs proof
      where proof.proof_path = name
        and (
          proof.owner_id = (select auth.uid())
          or public.is_rentwise_tenant_member(proof.owner_id, proof.tenant_id)
        )
    )
  );

drop policy if exists "Owners can delete private identity documents"
  on storage.objects;
drop policy if exists "Owners and uploaders can delete private identity documents"
  on storage.objects;
create policy "Owners and uploaders can delete private identity documents"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'rentwise-identity-proofs'
    and exists (
      select 1
      from public.rentwise_identity_proofs proof
      where proof.proof_path = name
        and (
          proof.owner_id = (select auth.uid())
          or (
            proof.uploaded_by = (select auth.uid())
            and proof.status = 'uploading'
          )
        )
    )
  );
