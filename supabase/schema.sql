create table if not exists public.rentwise_tenants (
  owner_id uuid not null references auth.users (id) on delete cascade,
  id text not null check (length(id) between 1 and 100),
  payload jsonb not null check (
    jsonb_typeof(payload) = 'object'
    and payload ->> 'id' is not null
    and payload ->> 'id' = id
  ),
  updated_at timestamptz not null default now(),
  primary key (owner_id, id)
);

alter table public.rentwise_tenants enable row level security;

drop policy if exists "Owners can read their own tenant records"
  on public.rentwise_tenants;
create policy "Owners can read their own tenant records"
  on public.rentwise_tenants for select to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "Owners can insert their own tenant records"
  on public.rentwise_tenants;
create policy "Owners can insert their own tenant records"
  on public.rentwise_tenants for insert to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can update their own tenant records"
  on public.rentwise_tenants;
create policy "Owners can update their own tenant records"
  on public.rentwise_tenants for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Owners can delete their own tenant records"
  on public.rentwise_tenants;
create policy "Owners can delete their own tenant records"
  on public.rentwise_tenants for delete to authenticated
  using ((select auth.uid()) = owner_id);

grant select, insert, update, delete
  on public.rentwise_tenants to authenticated;
revoke all on public.rentwise_tenants from public, anon;

create or replace function public.sync_rentwise_tenants(
  p_tenants jsonb,
  p_deleted_ids text[] default array[]::text[]
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  tenant_record jsonb;
  tenant_id text;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required';
  end if;

  if jsonb_typeof(p_tenants) is distinct from 'array' then
    raise exception 'Tenant records must be a JSON array';
  end if;

  for tenant_record in
    select value from jsonb_array_elements(p_tenants) as records(value)
  loop
    tenant_id := tenant_record ->> 'id';
    if jsonb_typeof(tenant_record) is distinct from 'object'
      or tenant_id is null
      or length(tenant_id) not between 1 and 100 then
      raise exception 'Invalid tenant record';
    end if;

    insert into public.rentwise_tenants (owner_id, id, payload, updated_at)
    values (auth.uid(), tenant_id, tenant_record, now())
    on conflict (owner_id, id) do update
      set payload = excluded.payload,
          updated_at = excluded.updated_at;
  end loop;

  delete from public.rentwise_tenants
  where owner_id = auth.uid()
    and id = any(coalesce(p_deleted_ids, array[]::text[]));
end;
$$;

revoke all on function public.sync_rentwise_tenants(jsonb, text[])
  from public, anon;
grant execute on function public.sync_rentwise_tenants(jsonb, text[])
  to authenticated;
