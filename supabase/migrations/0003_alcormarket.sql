alter table public.swaps drop constraint swaps_dex_check;
alter table public.swaps add constraint swaps_dex_check check (dex in ('alcor','defibox','taco','alcormarket'));
