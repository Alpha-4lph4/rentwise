create table if not exists public.rentwise_payment_confirmations (
  owner_id uuid not null references auth.users (id) on delete cascade,
  tenant_id text not null,
  payment_id text not null check (length(payment_id) between 1 and 100),
  renter_user_id uuid not null references auth.users (id) on delete cascade,
  amount numeric(12, 2) not null check (amount > 0),
  payment_date date,
  confirmed_at timestamptz not null default now(),
  primary key (owner_id, tenant_id, payment_id, renter_user_id),
  foreign key (owner_id, tenant_id)
    references public.rentwise_tenants (owner_id, id) on delete cascade
);

alter table public.rentwise_payment_confirmations enable row level security;

drop policy if exists "Owners can read payment confirmations"
  on public.rentwise_payment_confirmations;
create policy "Owners can read payment confirmations"
  on public.rentwise_payment_confirmations for select to authenticated
  using ((select auth.uid()) = owner_id);

revoke all on public.rentwise_payment_confirmations from public, anon, authenticated;
grant select on public.rentwise_payment_confirmations to authenticated;

create or replace function public.get_rentwise_renter_payment_records()
returns table (
  owner_id uuid,
  tenant_id text,
  invoice_id text,
  payment_id text,
  payment_date date,
  amount numeric,
  note text,
  submission_id text,
  renter_confirmed boolean,
  confirmed_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    tenant.owner_id,
    tenant.id,
    invoice.value ->> 'id',
    payment.value ->> 'id',
    nullif(payment.value ->> 'date', '')::date,
    (payment.value ->> 'amount')::numeric,
    coalesce(payment.value ->> 'note', ''),
    payment.value ->> 'submissionId',
    exists (
      select 1
      from public.rentwise_payment_confirmations confirmation
      where confirmation.owner_id = tenant.owner_id
        and confirmation.tenant_id = tenant.id
        and confirmation.payment_id = payment.value ->> 'id'
        and confirmation.renter_user_id = membership.renter_user_id
        and confirmation.amount = (payment.value ->> 'amount')::numeric
        and confirmation.payment_date
          is not distinct from nullif(payment.value ->> 'date', '')::date
    ),
    (
      select confirmation.confirmed_at
      from public.rentwise_payment_confirmations confirmation
      where confirmation.owner_id = tenant.owner_id
        and confirmation.tenant_id = tenant.id
        and confirmation.payment_id = payment.value ->> 'id'
        and confirmation.renter_user_id = membership.renter_user_id
        and confirmation.amount = (payment.value ->> 'amount')::numeric
        and confirmation.payment_date
          is not distinct from nullif(payment.value ->> 'date', '')::date
    )
  from public.rentwise_tenant_memberships membership
  join public.rentwise_tenants tenant
    on tenant.owner_id = membership.owner_id and tenant.id = membership.tenant_id
  cross join lateral jsonb_array_elements(
    coalesce(tenant.payload -> 'invoices', '[]'::jsonb)
  ) invoice(value)
  cross join lateral jsonb_array_elements(
    coalesce(invoice.value -> 'payments', '[]'::jsonb)
  ) payment(value)
  where membership.renter_user_id = auth.uid()
    and nullif(payment.value ->> 'id', '') is not null
  order by nullif(payment.value ->> 'date', '')::date desc nulls last;
$$;

create or replace function public.confirm_rentwise_payment(
  p_owner_id uuid,
  p_tenant_id text,
  p_payment_id text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  tenant_payload jsonb;
  payment_record jsonb;
  payment_amount numeric;
  payment_date date;
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;
  if p_payment_id is null or length(p_payment_id) not between 1 and 100 then
    raise exception 'Invalid payment record';
  end if;
  if not exists (
    select 1
    from public.rentwise_tenant_memberships membership
    where membership.owner_id = p_owner_id
      and membership.tenant_id = p_tenant_id
      and membership.renter_user_id = auth.uid()
  ) then
    raise exception 'You do not have access to this tenancy';
  end if;

  select tenant.payload into tenant_payload
  from public.rentwise_tenants tenant
  where tenant.owner_id = p_owner_id and tenant.id = p_tenant_id
  for update;
  if not found then raise exception 'This tenancy is no longer available'; end if;

  select payment.value into payment_record
  from jsonb_array_elements(
    coalesce(tenant_payload -> 'invoices', '[]'::jsonb)
  ) invoice(value)
  cross join lateral jsonb_array_elements(
    coalesce(invoice.value -> 'payments', '[]'::jsonb)
  ) payment(value)
  where payment.value ->> 'id' = p_payment_id
  limit 1;
  if not found then raise exception 'This payment is no longer recorded by the owner'; end if;

  payment_amount := (payment_record ->> 'amount')::numeric;
  payment_date := nullif(payment_record ->> 'date', '')::date;
  if payment_amount is null or payment_amount <= 0 then
    raise exception 'The recorded payment amount is invalid';
  end if;

  insert into public.rentwise_payment_confirmations (
    owner_id, tenant_id, payment_id, renter_user_id, amount, payment_date
  )
  values (
    p_owner_id, p_tenant_id, p_payment_id, auth.uid(), payment_amount, payment_date
  )
  on conflict (owner_id, tenant_id, payment_id, renter_user_id)
  do update set
    amount = excluded.amount,
    payment_date = excluded.payment_date,
    confirmed_at = now();
end;
$$;

revoke all on function public.get_rentwise_renter_payment_records() from public, anon;
revoke all on function public.confirm_rentwise_payment(uuid, text, text) from public, anon;
grant execute on function public.get_rentwise_renter_payment_records() to authenticated;
grant execute on function public.confirm_rentwise_payment(uuid, text, text) to authenticated;
