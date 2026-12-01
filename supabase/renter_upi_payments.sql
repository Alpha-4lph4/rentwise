create or replace function public.get_rentwise_renter_payment_details()
returns table (
  tenant_id text,
  upi_id text
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    membership.tenant_id,
    nullif(tenant.payload ->> 'upiId', '')
  from public.rentwise_tenant_memberships membership
  join public.rentwise_tenants tenant
    on tenant.owner_id = membership.owner_id
    and tenant.id = membership.tenant_id
  where membership.renter_user_id = auth.uid();
$$;

revoke all on function public.get_rentwise_renter_payment_details()
  from public, anon;
grant execute on function public.get_rentwise_renter_payment_details()
  to authenticated;
