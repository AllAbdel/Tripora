-- ============================================================================
-- Les applications utiles : chaque fiche là où elle parle du pays où l'on va.
--
-- Vérifiées la veille, les fiches étaient exactes mais pas toujours à leur
-- place. Bangkok recevait les trains chinois de Trip.com et un traducteur
-- coréen, Istanbul la carte du Caucase, New York les autocars d'Amérique
-- latine ; Londres, Rome et Berlin un conseil pour dormir en van.
--
--  - **les pays** suivent ce que dit le texte. L'application existe parfois
--    ailleurs (DiDi en Australie, 2GIS à Dubaï), mais sa fiche n'y apprend rien.
--    inDrive gagne la Bolivie ;
--  - **BiTaksi** devient une fiche de ville : elle décrit le taxi d'Istanbul ;
--  - **les priorités** : l'application des trains du pays passe avant celles qui
--    couvrent l'Europe entière, les billets de musée avant la randonnée, et la
--    livraison de repas redescend au rang de confort. Sous 50, une fiche ne sert
--    qu'à une façon précise de voyager (van, randonnée, covoiturage) : elle
--    ferme sa rubrique, et l'encart de l'aperçu la laisse de côté
--    (`packages/core/src/apps.ts`).
--
-- BoursoBank passe sous ce seuil elle aussi : elle ne concerne que les personnes
-- qui peuvent ouvrir un compte français, et ne sert pas dans la zone euro.
-- ============================================================================

with portee (id, pays) as (values
  ('trip-com', array['CN', 'HK', 'MO']),
  ('papago', array['KR', 'JP']),
  ('pleco', array['CN', 'TW', 'HK', 'MO']),
  ('yandex-maps', array['GE', 'AM', 'AZ', 'KZ', 'UZ', 'KG']),
  ('2gis', array['KZ', 'UZ', 'KG', 'AZ', 'GE']),
  ('12go', array['TH', 'VN', 'KH', 'LA', 'MY', 'SG', 'ID', 'PH', 'IN', 'LK']),
  ('busbud', array['MX', 'BR', 'AR', 'CO', 'PE', 'CL', 'EC', 'UY', 'BO', 'GT', 'CR', 'PA', 'NI', 'HN', 'SV', 'PY']),
  ('ferryhopper', array['GR', 'IT', 'ES', 'TR', 'HR', 'AL', 'ME', 'CY', 'MT']),
  ('didi', array['CN', 'MX', 'AR', 'CL', 'CO', 'PE']),
  ('yango', array['SN', 'CI', 'GH', 'ZM', 'ET', 'MZ', 'MA', 'CM', 'AO', 'CG', 'CD', 'NA']),
  ('indrive', array['KZ', 'KG', 'UZ', 'GE', 'AZ', 'AM', 'MX', 'CO', 'PE', 'BR', 'AR', 'CL', 'EC', 'BO', 'GT', 'EG', 'MA', 'DZ', 'ZA', 'KE', 'TZ', 'IN', 'PK', 'ID', 'TH', 'VN', 'PH'])
)
update public.travel_apps a
   set country_codes = p.pays
  from portee p
 where a.id = p.id;

update public.travel_apps set destination_ids = array['istanbul'] where id = 'bitaksi';

with utilite (id, priorite) as (values
  ('suica', 90), ('careem', 90), ('yango', 82), ('yassir', 80), ('renfe', 75),
  ('trenitalia', 75), ('sbb', 75), ('oebb', 75), ('ns', 75), ('db-navigator', 70),
  ('ferryhopper', 65), ('eurostar', 60), ('redbus', 60), ('agoda', 60), ('tiqets', 60),
  ('yemeksepeti', 60), ('too-good-to-go', 55), ('glovo', 55), ('wolt', 55), ('rappi', 55),
  ('talabat', 55), ('trendyol-go', 55), ('ifood', 55), ('getir', 50), ('thefork', 50),
  ('blablacar', 45), ('rail-planner', 45), ('park4night', 45), ('komoot', 45), ('nina', 45),
  ('alertswiss', 45), ('boursobank', 45)
)
update public.travel_apps a
   set priority = u.priorite
  from utilite u
 where a.id = u.id;
