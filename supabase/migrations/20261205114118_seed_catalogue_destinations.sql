-- ============================================================================
-- Catalogue de destinations — FICHIER GÉNÉRÉ, NE PAS MODIFIER À LA MAIN.
--
-- Source de vérité : packages/core/src/catalog/destinations.ts
-- Régénérer avec  : pnpm --filter @tripora/core seed:sql
--
-- Mise à jour : 5 destination(s) modifiée(s).
--
-- Cette table existe surtout pour que les propositions, les lieux et les votes
-- puissent y faire référence. La logique de suggestion, elle, lit le catalogue
-- directement depuis le code : aucune requête, aucun quota.
-- ============================================================================

insert into public.destinations
  (id, name, country, country_code, lat, lng, iata, tags, cost_index, poi_richness, best_months, timezone)
values
  ('pamir', 'Douchanbé et les monts Fann', 'Tadjikistan', 'TJ', 38.5598, 68.787, '{DYU}', '{"culture":0.65,"nature":1,"food":0.55,"nightlife":0.2,"relax":0.35,"adventure":0.9,"shopping":0.25,"offbeat":1}'::jsonb, 0.4, 0.55, '{6,7,8,9}', 'Asia/Dushanbe'),
  ('loango', 'Libreville et Pongara', 'Gabon', 'GA', 0.3901, 9.4544, '{LBV}', '{"culture":0.45,"nature":0.95,"food":0.55,"nightlife":0.35,"relax":0.7,"adventure":0.7,"shopping":0.2,"offbeat":1}'::jsonb, 0.95, 0.45, '{6,7,8,9}', 'Africa/Libreville'),
  ('asuncion', 'Asunción et le lac Ypacaraí', 'Paraguay', 'PY', -25.2637, -57.5759, '{ASU}', '{"culture":0.75,"nature":0.6,"food":0.65,"nightlife":0.5,"relax":0.5,"adventure":0.4,"shopping":0.35,"offbeat":0.95}'::jsonb, 0.45, 0.5, '{4,5,6,7,8,9}', 'America/Asuncion'),
  ('encarnacion', 'Encarnación et les missions jésuites', 'Paraguay', 'PY', -27.33, -55.88, '{ASU,PSS}', '{"culture":0.9,"nature":0.55,"food":0.6,"nightlife":0.6,"relax":0.75,"adventure":0.35,"shopping":0.3,"offbeat":0.95}'::jsonb, 0.45, 0.45, '{1,2,4,5,9,10}', 'America/Asuncion'),
  ('lome', 'Lomé et le lac Togo', 'Togo', 'TG', 6.1319, 1.2228, '{LFW}', '{"culture":0.9,"nature":0.6,"food":0.65,"nightlife":0.5,"relax":0.55,"adventure":0.55,"shopping":0.5,"offbeat":0.95}'::jsonb, 0.45, 0.55, '{11,12,1,2}', 'Africa/Lome')
on conflict (id) do update set
  name         = excluded.name,
  country      = excluded.country,
  country_code = excluded.country_code,
  lat          = excluded.lat,
  lng          = excluded.lng,
  iata         = excluded.iata,
  tags         = excluded.tags,
  cost_index   = excluded.cost_index,
  poi_richness = excluded.poi_richness,
  best_months  = excluded.best_months,
  timezone     = excluded.timezone,
  updated_at   = now();
