-- Appliquée via Supabase : table price_ticks + tâches pg_cron (collecte toutes les 5 min, purge à 30 jours).
-- La clé du Authorization est la clé anon publique ; l'Edge Function "ticks" limite elle-même la fréquence.
create table if not exists public.price_ticks (
  token text not null check (token ~ '^[a-z]{1,7}-[a-z1-5.]{1,12}$'),
  ts timestamptz not null default now(),
  price_wax double precision not null check (price_wax > 0),
  wax_usd double precision check (wax_usd > 0),
  primary key (token, ts)
);
create index if not exists price_ticks_ts_idx on public.price_ticks (ts desc);
alter table public.price_ticks enable row level security;
revoke all on public.price_ticks from anon, authenticated;

-- Séries longues (4 h à 30 j) : moyennes par tranche, appelées uniquement par l'Edge Function "ticks" (service_role)
create or replace function public.price_series(p_token text, p_hours int, p_bucket_minutes int)
returns table(ts timestamptz, price_wax double precision, wax_usd double precision)
language sql stable security invoker set search_path = public as $$
  select date_bin(make_interval(mins => p_bucket_minutes), t.ts, timestamptz 'epoch') as ts,
         avg(t.price_wax), avg(t.wax_usd)
  from public.price_ticks t
  where t.token = p_token and t.ts >= now() - make_interval(hours => p_hours)
  group by 1 order by 1
$$;
revoke execute on function public.price_series(text, int, int) from public, anon, authenticated;
grant execute on function public.price_series(text, int, int) to service_role;
