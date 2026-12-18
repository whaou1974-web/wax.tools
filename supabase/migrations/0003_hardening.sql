-- Durcissement du backend : limitation de débit partagée entre les isolats des Edge Functions.
-- Les compteurs restent 24 h maximum (nettoyage quotidien), aucune IP n'est stockée en clair :
-- les fonctions envoient une empreinte à sens unique.

create table if not exists public.rate_limits (
  key          text primary key check (length(key) between 1 and 200),
  window_start timestamptz not null default now(),
  hits         integer not null default 0 check (hits >= 0)
);
alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from public, anon, authenticated;

-- Incrément atomique : une seule fonction, appelée avec la clé service_role par les Edge Functions.
create or replace function public.rate_limit_check(p_key text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql security definer set search_path = public
as $fn$
declare v_hits integer;
begin
  if p_key is null or length(p_key) > 200
     or p_limit is null or p_limit < 1 or p_limit > 10000
     or p_window_seconds is null or p_window_seconds < 1 or p_window_seconds > 86400 then
    return false;
  end if;
  insert into public.rate_limits as r (key, window_start, hits)
  values (p_key, now(), 1)
  on conflict (key) do update
    set hits = case when now() - r.window_start >= make_interval(secs => p_window_seconds)
                    then 1 else r.hits + 1 end,
        window_start = case when now() - r.window_start >= make_interval(secs => p_window_seconds)
                            then now() else r.window_start end
  returning r.hits into v_hits;
  return v_hits <= p_limit;
end $fn$;

revoke all on function public.rate_limit_check(text, integer, integer) from public, anon, authenticated;
grant execute on function public.rate_limit_check(text, integer, integer) to service_role;

-- Nettoyage des fenêtres expirées (remplace la job si elle existe déjà).
do $do$
begin
  if exists (select 1 from cron.job where jobname = 'wax_tools_rate_limits_cleanup') then
    perform cron.unschedule('wax_tools_rate_limits_cleanup');
  end if;
  perform cron.schedule('wax_tools_rate_limits_cleanup', '23 4 * * *',
    $q$delete from public.rate_limits where window_start < now() - interval '1 day'$q$);
end $do$;

-- Défense en profondeur : aucun droit implicite via PUBLIC sur les tables métier.
revoke all on public.swaps from public;
revoke all on public.price_ticks from public;

-- Les bornes sont aussi vérifiées côté SQL, même si l'Edge Function les applique déjà.
create or replace function public.price_series(p_token text, p_hours int, p_bucket_minutes int)
returns table(ts timestamptz, price_wax double precision, wax_usd double precision)
language sql stable security invoker set search_path = public as $sql$
  select date_bin(make_interval(mins => p_bucket_minutes), t.ts, timestamptz 'epoch') as ts,
         avg(t.price_wax), avg(t.wax_usd)
  from public.price_ticks t
  where t.token = p_token
    and p_hours between 1 and 720
    and p_bucket_minutes between 1 and 1440
    and t.ts >= now() - make_interval(hours => p_hours)
  group by 1 order by 1
$sql$;
revoke all on function public.price_series(text, int, int) from public, anon, authenticated;
grant execute on function public.price_series(text, int, int) to service_role;

-- Le relevé de prix ne doit jamais écrire une valeur non finie (PostgreSQL range NaN au-dessus de Infinity).
do $do$
begin
  alter table public.price_ticks
    add constraint price_ticks_price_wax_finite_check check (price_wax < 'Infinity'::double precision);
  alter table public.price_ticks
    add constraint price_ticks_wax_usd_finite_check check (wax_usd is null or wax_usd < 'Infinity'::double precision);
exception when duplicate_object then null;
end $do$;
