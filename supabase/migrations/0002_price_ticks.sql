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
