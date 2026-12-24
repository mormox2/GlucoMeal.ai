-- Tests des limites de taille par compte : « npm run test:db » (Supabase local, Docker requis)
begin;
create extension if not exists pgtap with schema extensions;

select plan(10);

insert into auth.users (id, email) values
  ('44444444-4444-4444-4444-444444444444', 'carol@test.local'),
  ('55555555-5555-5555-5555-555555555555', 'dan@test.local');

create function pg_temp.act_as(uid uuid) returns void language plpgsql as $$
begin
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated')::text, true);
end;
$$;

select pg_temp.act_as('44444444-4444-4444-4444-444444444444');

-- ===== Taille d'une ligne =====
select throws_ok(
  $$ insert into public.profiles (user_id, data) values ('44444444-4444-4444-4444-444444444444',
     jsonb_build_object('name', 'Carol', 'glucoseUnit', 'g/L', 'targetGlucose', 1, 'isf', 0.4, 'notes', repeat('a', 70000))) $$,
  '23514', null, 'profil trop volumineux refusé'
);
select throws_ok(
  $$ insert into public.meals (user_id, id, data) values ('44444444-4444-4444-4444-444444444444', 'gros',
     jsonb_build_object('meal_name', 'Repas', 'total_carbs', 40, 'created_at', '2026-12-24T12:00:00Z', 'notes', repeat('a', 70000))) $$,
  '23514', null, 'repas trop volumineux refusé, même très compressible'
);
select lives_ok(
  $$ insert into public.meals (user_id, id, data) values ('44444444-4444-4444-4444-444444444444', 'normal',
     jsonb_build_object('meal_name', 'Repas', 'total_carbs', 40, 'created_at', '2026-12-24T12:00:00Z', 'notes', repeat('a', 20000))) $$,
  'repas détaillé accepté'
);
select throws_ok(
  $$ insert into public.sync_codes (code, creator_id, learned_portions, expires_at) values ('GLUCO-AAAA-AAAA-AAAA-AAAA',
     '44444444-4444-4444-4444-444444444444', jsonb_build_array(repeat('a', 1100000)), now() + interval '1 day') $$,
  '23514', null, 'code de partage trop volumineux refusé'
);

-- ===== Nombre de repas =====
select lives_ok(
  $$ insert into public.meals (user_id, id, data)
     select '44444444-4444-4444-4444-444444444444', 'm' || n,
       '{"meal_name":"Repas","total_carbs":40,"created_at":"2026-12-24T12:00:00Z"}' from generate_series(1, 9999) n $$,
  '10 000 repas acceptés'
);
select throws_ok(
  $$ insert into public.meals (user_id, id, data) values ('44444444-4444-4444-4444-444444444444', 'de-trop',
     '{"meal_name":"Repas","total_carbs":40,"created_at":"2026-12-24T12:00:00Z"}') $$,
  '23514', null, 'un repas de plus est refusé'
);
select lives_ok(
  $$ insert into public.meals (user_id, id, data) values ('44444444-4444-4444-4444-444444444444', 'normal',
     '{"meal_name":"Corrigé","total_carbs":45,"created_at":"2026-12-24T12:00:00Z"}')
     on conflict (user_id, id) do update set data = excluded.data $$,
  'un repas existant reste modifiable à la limite'
);

-- ===== Nombre de codes de partage =====
select lives_ok(
  $$ insert into public.sync_codes (code, creator_id, expires_at)
     select 'GLUCO-AAAA-AAAA-AAAA-AAA' || substr('ABCDEFGHJK', n, 1), '44444444-4444-4444-4444-444444444444', now() + interval '1 day'
     from generate_series(1, 10) n $$,
  '10 codes acceptés'
);
select throws_ok(
  $$ insert into public.sync_codes (code, creator_id, expires_at) values ('GLUCO-AAAA-AAAA-AAAA-AAAZ',
     '44444444-4444-4444-4444-444444444444', now() + interval '1 day') $$,
  '23514', null, 'un code de plus est refusé'
);

-- Les limites d'un compte ne touchent pas les autres
select pg_temp.act_as('55555555-5555-5555-5555-555555555555');
select lives_ok(
  $$ insert into public.meals (user_id, id, data) values ('55555555-5555-5555-5555-555555555555', 'm1',
     '{"meal_name":"Repas","total_carbs":40,"created_at":"2026-12-24T12:00:00Z"}') $$,
  'un autre compte peut toujours enregistrer'
);

select * from finish();
rollback;
