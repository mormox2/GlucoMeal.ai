-- Limites de taille : tout visiteur peut obtenir un compte anonyme, donc écrire dans la base.
-- Sans plafond, un seul compte pourrait la remplir. Les seuils sont très au-dessus de l'usage réel
-- (un repas pèse quelques Ko ; 10 000 repas représentent plus de 5 ans à 5 repas par jour).
-- Les refus portent le code 23514 (check_violation), que l'application traite comme définitif.

alter table public.profiles
  add constraint profiles_data_size check (octet_length(data::text) <= 65536);

alter table public.meals
  add constraint meals_data_size check (octet_length(data::text) <= 65536);

alter table public.sync_codes
  add constraint sync_codes_profile_size check (octet_length(user_profile::text) <= 65536),
  add constraint sync_codes_meals_size check (octet_length(meals::text) <= 16777216),
  add constraint sync_codes_portions_size check (octet_length(learned_portions::text) <= 1048576);

-- Nombre de lignes par compte. Déclencheurs « statement » : un envoi groupé n'est compté qu'une fois.
create function private.enforce_meals_quota()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if exists (
    select 1
    from (select distinct user_id from inserted) i
    where (select count(*) from public.meals m where m.user_id = i.user_id) > 10000
  ) then
    raise exception 'Limite de 10000 repas par compte atteinte' using errcode = '23514';
  end if;
  return null;
end;
$$;

create trigger meals_quota after insert on public.meals
  referencing new table as inserted
  for each statement execute function private.enforce_meals_quota();

create function private.enforce_sync_codes_quota()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if exists (
    select 1
    from (select distinct creator_id from inserted) i
    where (select count(*) from public.sync_codes s where s.creator_id = i.creator_id) > 10
  ) then
    raise exception 'Limite de 10 codes de partage par compte atteinte' using errcode = '23514';
  end if;
  return null;
end;
$$;

create trigger sync_codes_quota after insert on public.sync_codes
  referencing new table as inserted
  for each statement execute function private.enforce_sync_codes_quota();
