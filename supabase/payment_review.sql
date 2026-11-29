create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.rentwise_tenant_invites (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  tenant_id text not null,
  email text not null check (email = lower(btrim(email))),
  token_hash text not null unique check (length(token_hash) = 64),
  expires_at timestamptz not null default (now() + interval '7 days'),
  accepted_by uuid references auth.users (id) on delete set null,
  accepted_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (owner_id, tenant_id)
    references public.rentwise_tenants (owner_id, id) on delete cascade
);

create table if not exists public.rentwise_tenant_memberships (
  owner_id uuid not null references auth.users (id) on delete cascade,
  tenant_id text not null,
  renter_user_id uuid not null references auth.users (id) on delete cascade,
  invite_id uuid not null unique references public.rentwise_tenant_invites (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (owner_id, tenant_id, renter_user_id),
  foreign key (owner_id, tenant_id)
    references public.rentwise_tenants (owner_id, id) on delete cascade
);

create table if not exists public.rentwise_payment_submissions (
  id uuid primary key,
  owner_id uuid not null references auth.users (id) on delete cascade,
  tenant_id text not null,
  renter_user_id uuid not null references auth.users (id) on delete cascade,
  invoice_id text not null,
  amount numeric(12, 2) not null check (amount > 0),
  payment_date date not null,
  note text not null default '' check (length(note) <= 160),
  proof_path text,
  status text not null default 'uploading'
    check (status in ('uploading', 'pending', 'approved', 'rejected')),
  review_note text not null default '' check (length(review_note) <= 500),
  payment_id text,
  submitted_at timestamptz,
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  foreign key (owner_id, tenant_id)
    references public.rentwise_tenants (owner_id, id) on delete cascade,
  check (status <> 'pending' or proof_path is not null)
);

create index if not exists rentwise_invites_owner_tenant_idx
  on public.rentwise_tenant_invites (owner_id, tenant_id);
create index if not exists rentwise_memberships_renter_idx
  on public.rentwise_tenant_memberships (renter_user_id);
create index if not exists rentwise_submissions_owner_tenant_idx
  on public.rentwise_payment_submissions (owner_id, tenant_id, created_at desc);
create index if not exists rentwise_submissions_renter_idx
  on public.rentwise_payment_submissions (renter_user_id, created_at desc);

alter table public.rentwise_tenant_invites enable row level security;
alter table public.rentwise_tenant_memberships enable row level security;
alter table public.rentwise_payment_submissions enable row level security;

drop policy if exists "Owners can read their renter invitations"
  on public.rentwise_tenant_invites;
create policy "Owners can read their renter invitations"
  on public.rentwise_tenant_invites for select to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "Owners and renters can read their payment submissions"
  on public.rentwise_payment_submissions;
create policy "Owners and renters can read their payment submissions"
  on public.rentwise_payment_submissions for select to authenticated
  using (
    (select auth.uid()) = owner_id
    or (select auth.uid()) = renter_user_id
  );

grant select on public.rentwise_tenant_invites to authenticated;
grant select on public.rentwise_payment_submissions to authenticated;
revoke all on public.rentwise_tenant_invites from public, anon;
revoke all on public.rentwise_tenant_memberships from public, anon, authenticated;
revoke all on public.rentwise_payment_submissions from public, anon;

create or replace function public.create_rentwise_tenant_invite(
  p_tenant_id text,
  p_email text,
  p_token text
)
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  invite_expiry timestamptz := now() + interval '7 days';
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;
  if p_token is null or length(p_token) not between 32 and 256 then
    raise exception 'Invalid invitation token';
  end if;
  if p_email is null or length(btrim(p_email)) > 320 or position('@' in p_email) < 2 then
    raise exception 'Enter a valid renter email address';
  end if;
  if not exists (
    select 1 from public.rentwise_tenants
    where owner_id = auth.uid() and id = p_tenant_id
  ) then
    raise exception 'This tenancy is not in your account';
  end if;
  if exists (
    select 1
    from public.rentwise_tenant_memberships membership
    join auth.users renter on renter.id = membership.renter_user_id
    where membership.owner_id = auth.uid()
      and membership.tenant_id = p_tenant_id
      and lower(renter.email) = lower(btrim(p_email))
  ) then
    raise exception 'This renter already has access to the tenancy';
  end if;

  update public.rentwise_tenant_invites
  set revoked_at = now()
  where owner_id = auth.uid()
    and tenant_id = p_tenant_id
    and email = lower(btrim(p_email))
    and accepted_at is null
    and revoked_at is null;

  insert into public.rentwise_tenant_invites (
    owner_id, tenant_id, email, token_hash, expires_at
  )
  values (
    auth.uid(),
    p_tenant_id,
    lower(btrim(p_email)),
    encode(extensions.digest(p_token, 'sha256'), 'hex'),
    invite_expiry
  );
  return invite_expiry;
end;
$$;

create or replace function public.claim_rentwise_tenant_invite(p_token text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_email text;
  renter_user uuid := auth.uid();
  invitation public.rentwise_tenant_invites%rowtype;
begin
  if renter_user is null then
    raise exception 'Sign in with the invited email address to continue';
  end if;
  select lower(email) into current_email
  from auth.users
  where id = renter_user and email_confirmed_at is not null;
  if current_email is null then
    raise exception 'Confirm your email address before accepting this invitation';
  end if;

  select * into invitation
  from public.rentwise_tenant_invites
  where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex')
  for update;
  if not found or invitation.revoked_at is not null or invitation.expires_at <= now() then
    raise exception 'This invitation is invalid or expired. Ask the owner for a new link';
  end if;
  if invitation.email <> current_email then
    raise exception 'Sign in using the email address this invitation was sent to';
  end if;
  if invitation.accepted_at is not null then
    if invitation.accepted_by = renter_user then
      return;
    end if;
    raise exception 'This invitation has already been used';
  end if;

  insert into public.rentwise_tenant_memberships (
    owner_id, tenant_id, renter_user_id, invite_id
  )
  values (
    invitation.owner_id, invitation.tenant_id, renter_user, invitation.id
  );

  update public.rentwise_tenant_invites
  set accepted_by = renter_user, accepted_at = now()
  where id = invitation.id;
end;
$$;

create or replace function public.get_rentwise_renter_context()
returns table (
  tenant_id text,
  tenant_name text,
  property text,
  rent numeric,
  invoice_id text,
  period text,
  due_date date,
  invoice_amount numeric,
  paid_amount numeric,
  pending_amount numeric
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    tenant.id,
    tenant.payload ->> 'name',
    tenant.payload ->> 'property',
    (tenant.payload ->> 'rent')::numeric,
    invoice.value ->> 'id',
    coalesce(invoice.value ->> 'period', left(invoice.value ->> 'dueDate', 7)),
    (invoice.value ->> 'dueDate')::date,
    (invoice.value ->> 'amount')::numeric,
    coalesce((
      select sum((payment.value ->> 'amount')::numeric)
      from jsonb_array_elements(coalesce(invoice.value -> 'payments', '[]'::jsonb)) payment(value)
    ), 0),
    coalesce((
      select sum(submission.amount)
      from public.rentwise_payment_submissions submission
      where submission.owner_id = membership.owner_id
        and submission.tenant_id = membership.tenant_id
        and submission.invoice_id = invoice.value ->> 'id'
        and submission.status = 'pending'
    ), 0)
  from public.rentwise_tenant_memberships membership
  join public.rentwise_tenants tenant
    on tenant.owner_id = membership.owner_id and tenant.id = membership.tenant_id
  cross join lateral (
    select value
    from jsonb_array_elements(coalesce(tenant.payload -> 'invoices', '[]'::jsonb))
      with ordinality as records(value, ordinal)
    order by ordinal desc
    limit 1
  ) invoice
  where membership.renter_user_id = auth.uid();
$$;

create or replace function public.start_rentwise_payment_submission(
  p_tenant_id text,
  p_invoice_id text,
  p_amount numeric,
  p_payment_date date,
  p_note text,
  p_file_extension text
)
returns table (submission_id uuid, proof_path text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  membership public.rentwise_tenant_memberships%rowtype;
  tenant_payload jsonb;
  invoice_record jsonb;
  invoice_total numeric;
  paid_total numeric;
  reserved_total numeric;
  new_id uuid := gen_random_uuid();
  file_path text;
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  if p_amount is null or p_amount <= 0 or p_amount > 100000000 then
    raise exception 'Enter a valid payment amount';
  end if;
  if p_amount <> round(p_amount, 2) then
    raise exception 'Payment amounts can have no more than two decimal places';
  end if;
  if p_payment_date is null or p_payment_date > current_date then
    raise exception 'Enter a valid payment date';
  end if;
  if length(coalesce(p_note, '')) > 160 then raise exception 'Payment note is too long'; end if;
  if lower(coalesce(p_file_extension, '')) not in ('jpg', 'jpeg', 'png', 'webp', 'pdf') then
    raise exception 'Upload a JPG, PNG, WebP, or PDF receipt';
  end if;

  select * into membership
  from public.rentwise_tenant_memberships
  where renter_user_id = auth.uid() and tenant_id = p_tenant_id
  limit 1;
  if not found then raise exception 'You do not have access to this tenancy'; end if;

  select payload into tenant_payload
  from public.rentwise_tenants
  where owner_id = membership.owner_id and id = membership.tenant_id
  for update;
  select value into invoice_record
  from jsonb_array_elements(coalesce(tenant_payload -> 'invoices', '[]'::jsonb))
    with ordinality as records(value, ordinal)
  order by ordinal desc
  limit 1;
  if invoice_record is null or invoice_record ->> 'id' <> p_invoice_id then
    raise exception 'This rent period is no longer current. Reload and try again';
  end if;

  invoice_total := (invoice_record ->> 'amount')::numeric;
  select coalesce(sum((payment.value ->> 'amount')::numeric), 0)
  into paid_total
  from jsonb_array_elements(coalesce(invoice_record -> 'payments', '[]'::jsonb)) payment(value);

  select coalesce(sum(amount), 0) into reserved_total
  from public.rentwise_payment_submissions
  where owner_id = membership.owner_id
    and tenant_id = membership.tenant_id
    and invoice_id = p_invoice_id
    and (
      status = 'pending'
      or (status = 'uploading' and created_at > now() - interval '1 hour')
    );

  if p_amount + reserved_total > invoice_total - paid_total then
    raise exception 'This amount is higher than the remaining rent balance';
  end if;

  file_path := auth.uid()::text || '/' || p_tenant_id || '/' || new_id::text || '.' || lower(p_file_extension);
  insert into public.rentwise_payment_submissions (
    id, owner_id, tenant_id, renter_user_id, invoice_id, amount, payment_date,
    note, proof_path, status
  )
  values (
    new_id, membership.owner_id, membership.tenant_id, auth.uid(), p_invoice_id,
    p_amount, p_payment_date, coalesce(p_note, ''), file_path, 'uploading'
  );
  return query select new_id, file_path;
end;
$$;

create or replace function public.finalize_rentwise_payment_submission(p_submission_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  submission public.rentwise_payment_submissions%rowtype;
begin
  select * into submission
  from public.rentwise_payment_submissions
  where id = p_submission_id and renter_user_id = auth.uid()
  for update;
  if not found
    or submission.status <> 'uploading'
    or submission.created_at <= now() - interval '1 hour' then
    raise exception 'This payment submission is no longer available';
  end if;
  if not exists (
    select 1 from storage.objects
    where bucket_id = 'rentwise-payment-proofs' and name = submission.proof_path
  ) then
    raise exception 'The receipt upload could not be verified';
  end if;
  update public.rentwise_payment_submissions
  set status = 'pending', submitted_at = now()
  where id = p_submission_id;
end;
$$;

create or replace function public.cancel_rentwise_payment_submission(p_submission_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.rentwise_payment_submissions
  where id = p_submission_id
    and renter_user_id = auth.uid()
    and status = 'uploading';
end;
$$;

create or replace function public.rentwise_next_due_date(p_date date, p_due_day integer)
returns date
language plpgsql
immutable
set search_path = ''
as $$
declare
  next_month date := (date_trunc('month', p_date)::date + interval '1 month')::date;
  last_day integer;
begin
  last_day := extract(day from (next_month + interval '1 month - 1 day'))::integer;
  return next_month + (least(greatest(p_due_day, 1), last_day) - 1);
end;
$$;

create or replace function public.review_rentwise_payment_submission(
  p_submission_id uuid,
  p_decision text,
  p_review_note text default ''
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  submission public.rentwise_payment_submissions%rowtype;
  tenant_record public.rentwise_tenants%rowtype;
  invoice_record jsonb;
  invoice_index integer;
  invoice_total numeric;
  paid_total numeric;
  latest_invoice jsonb;
  latest_paid numeric;
  latest_index integer;
  payment_record jsonb;
  next_invoice jsonb;
  next_date date;
  due_day integer;
  updated_payload jsonb;
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  if p_decision is null or p_decision not in ('approve', 'reject') then
    raise exception 'Choose approve or reject';
  end if;
  if length(coalesce(p_review_note, '')) > 500 then raise exception 'Review note is too long'; end if;

  select * into submission
  from public.rentwise_payment_submissions
  where id = p_submission_id and owner_id = auth.uid()
  for update;
  if not found or submission.status <> 'pending' then
    raise exception 'This payment is no longer pending review';
  end if;

  if p_decision = 'reject' then
    update public.rentwise_payment_submissions
    set status = 'rejected',
        review_note = coalesce(p_review_note, ''),
        reviewed_at = now(),
        reviewed_by = auth.uid()
    where id = p_submission_id;
    return;
  end if;

  select * into tenant_record
  from public.rentwise_tenants
  where owner_id = submission.owner_id and id = submission.tenant_id
  for update;
  select (records.ordinal - 1)::integer, records.value
  into invoice_index, invoice_record
  from jsonb_array_elements(coalesce(tenant_record.payload -> 'invoices', '[]'::jsonb))
    with ordinality as records(value, ordinal)
  where records.value ->> 'id' = submission.invoice_id;
  if invoice_record is null then raise exception 'The rent period no longer exists'; end if;

  invoice_total := (invoice_record ->> 'amount')::numeric;
  select coalesce(sum((payment.value ->> 'amount')::numeric), 0)
  into paid_total
  from jsonb_array_elements(coalesce(invoice_record -> 'payments', '[]'::jsonb)) payment(value);
  if submission.amount > invoice_total - paid_total then
    raise exception 'The remaining balance changed. Correct the payment before approving';
  end if;

  payment_record := jsonb_build_object(
    'id', gen_random_uuid()::text,
    'date', submission.payment_date::text,
    'amount', submission.amount,
    'note', submission.note,
    'submissionId', submission.id::text
  );
  updated_payload := jsonb_set(
    tenant_record.payload,
    array['invoices', invoice_index::text, 'payments'],
    coalesce(invoice_record -> 'payments', '[]'::jsonb) || jsonb_build_array(payment_record),
    true
  );

  if paid_total + submission.amount >= invoice_total then
    if coalesce((tenant_record.payload ->> 'autoRenew')::boolean, true)
      and invoice_index = jsonb_array_length(tenant_record.payload -> 'invoices') - 1 then
      due_day := coalesce(
        nullif(tenant_record.payload ->> 'dueDay', '')::integer,
        extract(day from (invoice_record ->> 'dueDate')::date)::integer
      );
      next_date := public.rentwise_next_due_date((invoice_record ->> 'dueDate')::date, due_day);
      next_invoice := jsonb_build_object(
        'id', gen_random_uuid()::text,
        'period', to_char(next_date, 'YYYY-MM'),
        'dueDate', next_date::text,
        'amount', (tenant_record.payload ->> 'rent')::numeric,
        'payments', '[]'::jsonb
      );
      updated_payload := jsonb_set(
        updated_payload,
        '{invoices}',
        (updated_payload -> 'invoices') || jsonb_build_array(next_invoice),
        true
      );
      updated_payload := jsonb_set(updated_payload, '{dueDate}', to_jsonb(next_date::text), true);
    end if;
  end if;

  latest_index := jsonb_array_length(updated_payload -> 'invoices') - 1;
  latest_invoice := updated_payload -> 'invoices' -> latest_index;
  select coalesce(sum((payment.value ->> 'amount')::numeric), 0)
  into latest_paid
  from jsonb_array_elements(coalesce(latest_invoice -> 'payments', '[]'::jsonb)) payment(value);
  updated_payload := jsonb_set(
    updated_payload,
    '{status}',
    to_jsonb(case when latest_paid >= (latest_invoice ->> 'amount')::numeric then 'paid' else 'due' end),
    true
  );

  update public.rentwise_tenants
  set payload = updated_payload, updated_at = now()
  where owner_id = tenant_record.owner_id and id = tenant_record.id;
  update public.rentwise_payment_submissions
  set status = 'approved',
      payment_id = payment_record ->> 'id',
      review_note = coalesce(p_review_note, ''),
      reviewed_at = now(),
      reviewed_by = auth.uid()
  where id = p_submission_id;
end;
$$;

create or replace function public.clear_rentwise_payment_proof(p_submission_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.rentwise_payment_submissions
  set proof_path = null
  where id = p_submission_id
    and owner_id = auth.uid()
    and status in ('approved', 'rejected')
    and proof_path is not null;
  if not found then raise exception 'The receipt cannot be removed yet or is already deleted'; end if;
end;
$$;

revoke all on function public.create_rentwise_tenant_invite(text, text, text) from public, anon;
revoke all on function public.claim_rentwise_tenant_invite(text) from public, anon;
revoke all on function public.get_rentwise_renter_context() from public, anon;
revoke all on function public.start_rentwise_payment_submission(text, text, numeric, date, text, text) from public, anon;
revoke all on function public.finalize_rentwise_payment_submission(uuid) from public, anon;
revoke all on function public.cancel_rentwise_payment_submission(uuid) from public, anon;
revoke all on function public.review_rentwise_payment_submission(uuid, text, text) from public, anon;
revoke all on function public.clear_rentwise_payment_proof(uuid) from public, anon;
grant execute on function public.create_rentwise_tenant_invite(text, text, text) to authenticated;
grant execute on function public.claim_rentwise_tenant_invite(text) to authenticated;
grant execute on function public.get_rentwise_renter_context() to authenticated;
grant execute on function public.start_rentwise_payment_submission(text, text, numeric, date, text, text) to authenticated;
grant execute on function public.finalize_rentwise_payment_submission(uuid) to authenticated;
grant execute on function public.cancel_rentwise_payment_submission(uuid) to authenticated;
grant execute on function public.review_rentwise_payment_submission(uuid, text, text) to authenticated;
grant execute on function public.clear_rentwise_payment_proof(uuid) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'rentwise-payment-proofs',
  'rentwise-payment-proofs',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Renters can upload their pending payment receipt"
  on storage.objects;
create policy "Renters can upload their pending payment receipt"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'rentwise-payment-proofs'
    and exists (
      select 1
      from public.rentwise_payment_submissions submission
      where submission.proof_path = name
        and submission.renter_user_id = (select auth.uid())
        and submission.status = 'uploading'
    )
  );

drop policy if exists "Owners and renters can view submitted payment receipts"
  on storage.objects;
create policy "Owners and renters can view submitted payment receipts"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'rentwise-payment-proofs'
    and exists (
      select 1
      from public.rentwise_payment_submissions submission
      where submission.proof_path = name
        and (
          submission.owner_id = (select auth.uid())
          or submission.renter_user_id = (select auth.uid())
        )
    )
  );

drop policy if exists "Owners can delete reviewed payment receipts"
  on storage.objects;
create policy "Owners can delete reviewed payment receipts"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'rentwise-payment-proofs'
    and exists (
      select 1
      from public.rentwise_payment_submissions submission
      where submission.proof_path = name
        and submission.owner_id = (select auth.uid())
        and submission.status in ('approved', 'rejected')
    )
  );

drop policy if exists "Renters can remove incomplete payment receipts"
  on storage.objects;
create policy "Renters can remove incomplete payment receipts"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'rentwise-payment-proofs'
    and exists (
      select 1
      from public.rentwise_payment_submissions submission
      where submission.proof_path = name
        and submission.renter_user_id = (select auth.uid())
        and submission.status = 'uploading'
    )
  );
