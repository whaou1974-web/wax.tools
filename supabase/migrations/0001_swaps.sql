-- Historique des swaps. Aucune clé privée n'est stockée : la signature reste dans le wallet.
create table if not exists public.swaps (
  tx_id       text primary key check (tx_id ~ '^[0-9a-f]{64}$'),
  account     text not null check (account ~ '^[a-z1-5.]{1,12}$'),
  dex         text not null check (dex in ('alcor', 'defibox', 'taco')),
  token_in    text not null check (length(token_in) <= 64),
  amount_in   text not null check (length(amount_in) <= 64),
  min_out     text not null check (length(min_out) <= 64),
  created_at  timestamptz not null default now()
);

create index if not exists swaps_account_created_idx on public.swaps (account, created_at desc);

-- RLS activée et aucune policy : le rôle anon ne peut rien lire ni écrire en direct.
-- Seule l'Edge Function "swaps" (clé service_role, côté serveur) accède à la table.
alter table public.swaps enable row level security;
revoke all on public.swaps from anon, authenticated;
