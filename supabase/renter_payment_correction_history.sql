alter table public.rentwise_payment_submissions
  add column if not exists renter_seen_at timestamptz;

create index if not exists rentwise_payment_submissions_unseen_corrections_idx
  on public.rentwise_payment_submissions (renter_user_id, created_at desc)
  where status = 'rejected' and renter_seen_at is null;

create or replace function public.mark_rentwise_payment_correction_seen(
  p_submission_id uuid
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Authentication is required'; end if;

  update public.rentwise_payment_submissions
  set renter_seen_at = coalesce(renter_seen_at, now())
  where id = p_submission_id
    and renter_user_id = auth.uid()
    and status = 'rejected';

  if not found then
    raise exception 'This payment correction is no longer available';
  end if;
end;
$$;

revoke all on function public.mark_rentwise_payment_correction_seen(uuid)
  from public, anon;
grant execute on function public.mark_rentwise_payment_correction_seen(uuid)
  to authenticated;
