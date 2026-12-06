-- ============================================================================
-- Catalogue de destinations — FICHIER GÉNÉRÉ, NE PAS MODIFIER À LA MAIN.
--
-- Source de vérité : packages/core/src/catalog/destinations.ts
-- Régénérer avec  : pnpm --filter @tripora/core seed:sql
--
-- Mise à jour : 14 destination(s) modifiée(s).
--
-- Cette table existe surtout pour que les propositions, les lieux et les votes
-- puissent y faire référence. La logique de suggestion, elle, lit le catalogue
-- directement depuis le code : aucune requête, aucun quota.
-- ============================================================================

insert into public.destinations
  (id, name, country, country_code, lat, lng, iata, tags, cost_index, poi_richness, best_months, timezone)
values
  ('sarlat', 'Sarlat et le Périgord noir', 'France', 'FR', 44.889, 1.2166, '{BVE,EGC,BOD}', '{"culture":0.9,"nature":0.75,"food":1,"nightlife":0.3,"relax":0.8,"adventure":0.55,"shopping":0.45,"offbeat":0.45}'::jsonb, 0.85, 0.75, '{5,6,7,8,9,10}', 'Europe/Paris'),
  ('auvergne', 'Clermont-Ferrand et les volcans d’Auvergne', 'France', 'FR', 45.7772, 3.087, '{CFE}', '{"culture":0.6,"nature":0.95,"food":0.85,"nightlife":0.45,"relax":0.65,"adventure":0.8,"shopping":0.35,"offbeat":0.65}'::jsonb, 0.75, 0.6, '{5,6,7,8,9}', 'Europe/Paris'),
  ('sigiriya', 'Sigiriya et le Triangle culturel', 'Sri Lanka', 'LK', 7.957, 80.7603, '{CMB}', '{"culture":1,"nature":0.85,"food":0.6,"nightlife":0.1,"relax":0.55,"adventure":0.65,"shopping":0.25,"offbeat":0.6}'::jsonb, 0.45, 0.65, '{2,3,6,7,8,9}', 'Asia/Colombo'),
  ('ella', 'Ella et les plantations de thé', 'Sri Lanka', 'LK', 6.8667, 81.0466, '{CMB}', '{"culture":0.45,"nature":1,"food":0.6,"nightlife":0.35,"relax":0.8,"adventure":0.8,"shopping":0.2,"offbeat":0.7}'::jsonb, 0.4, 0.5, '{2,3,6,7,8,9}', 'Asia/Colombo'),
  ('galle', 'Galle et la côte sud', 'Sri Lanka', 'LK', 6.0535, 80.221, '{CMB}', '{"culture":0.75,"nature":0.75,"food":0.7,"nightlife":0.5,"relax":0.95,"adventure":0.55,"shopping":0.45,"offbeat":0.5}'::jsonb, 0.5, 0.6, '{12,1,2,3,4}', 'Asia/Colombo'),
  ('ngorongoro', 'Ngorongoro et le Serengeti', 'Tanzanie', 'TZ', -3.3409, 35.672, '{JRO,ARK}', '{"culture":0.45,"nature":1,"food":0.35,"nightlife":0.1,"relax":0.45,"adventure":0.95,"shopping":0.2,"offbeat":0.75}'::jsonb, 0.9, 0.5, '{1,2,6,7,8,9,10}', 'Africa/Dar_es_Salaam'),
  ('sossusvlei', 'Sossusvlei et les dunes du Namib', 'Namibie', 'NA', -24.4867, 15.8008, '{WDH}', '{"culture":0.15,"nature":1,"food":0.25,"nightlife":0.05,"relax":0.55,"adventure":0.9,"shopping":0.1,"offbeat":1}'::jsonb, 0.8, 0.35, '{4,5,6,7,8,9,10}', 'Africa/Windhoek'),
  ('yosemite', 'Yosemite', 'États-Unis', 'US', 37.7456, -119.5936, '{FAT,SFO}', '{"culture":0.2,"nature":1,"food":0.3,"nightlife":0.1,"relax":0.55,"adventure":1,"shopping":0.15,"offbeat":0.45}'::jsonb, 1.3, 0.6, '{5,6,7,8,9,10}', 'America/Los_Angeles'),
  ('titicaca', 'Puno et le lac Titicaca', 'Pérou', 'PE', -15.8402, -70.0219, '{JUL}', '{"culture":0.9,"nature":0.9,"food":0.5,"nightlife":0.35,"relax":0.5,"adventure":0.65,"shopping":0.55,"offbeat":0.9}'::jsonb, 0.4, 0.5, '{5,6,7,8,9,10}', 'America/Lima'),
  ('trinidad-cuba', 'Trinidad et la vallée de los Ingenios', 'Cuba', 'CU', 21.8042, -79.9831, '{SNU,VRA}', '{"culture":0.95,"nature":0.7,"food":0.55,"nightlife":0.8,"relax":0.7,"adventure":0.5,"shopping":0.35,"offbeat":0.7}'::jsonb, 0.55, 0.55, '{11,12,1,2,3,4}', 'America/Havana'),
  ('fiordland', 'Te Anau et Milford Sound', 'Nouvelle-Zélande', 'NZ', -45.4144, 167.7181, '{ZQN}', '{"culture":0.25,"nature":1,"food":0.4,"nightlife":0.15,"relax":0.65,"adventure":0.95,"shopping":0.15,"offbeat":0.65}'::jsonb, 1.25, 0.45, '{1,2,3,11,12}', 'Pacific/Auckland'),
  ('wellington', 'Wellington', 'Nouvelle-Zélande', 'NZ', -41.2866, 174.7756, '{WLG}', '{"culture":0.85,"nature":0.65,"food":0.85,"nightlife":0.75,"relax":0.5,"adventure":0.45,"shopping":0.55,"offbeat":0.65}'::jsonb, 1.2, 0.65, '{1,2,3,11,12}', 'Pacific/Auckland'),
  ('christchurch', 'Christchurch et Akaroa', 'Nouvelle-Zélande', 'NZ', -43.5321, 172.6362, '{CHC}', '{"culture":0.6,"nature":0.85,"food":0.6,"nightlife":0.45,"relax":0.65,"adventure":0.6,"shopping":0.45,"offbeat":0.6}'::jsonb, 1.15, 0.55, '{1,2,3,11,12}', 'Pacific/Auckland'),
  ('ile-de-paques', 'Île de Pâques', 'Chili', 'CL', -27.15, -109.4333, '{IPC}', '{"culture":0.95,"nature":0.85,"food":0.45,"nightlife":0.25,"relax":0.7,"adventure":0.6,"shopping":0.2,"offbeat":1}'::jsonb, 1.2, 0.5, '{1,2,3,4,10,11,12}', 'Pacific/Easter')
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
