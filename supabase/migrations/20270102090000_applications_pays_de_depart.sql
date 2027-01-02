-- ============================================================================
-- Les applications utiles : le pays d'où il faut partir.
--
-- `country_codes` dit où une application sert. Certaines dépendent aussi de
-- l'endroit d'où l'on vient : une banque n'ouvre de compte qu'aux gens de chez
-- elle. Sans cette colonne, la fiche BoursoBank n'avait que « France » à dire,
-- et s'affichait donc pour les voyages *vers* la France, où payer en devise ne
-- sert à rien.
--
-- À appliquer avant de mettre en ligne le code qui lit cette colonne. La fiche
-- elle-même change dans la migration suivante, une fois ce code en ligne :
-- l'ancien l'afficherait pour tous les voyages.
-- ============================================================================

alter table public.travel_apps
  add column if not exists origin_country_codes text[] not null default '{}';

comment on column public.travel_apps.origin_country_codes is
  'Pays d''où il faut partir pour que la fiche serve (codes ISO à deux lettres). Vide = d''où que l''on parte. Une application d''argent attend en plus que la monnaie change : voir porteeDeApplication() dans @tripora/core.';
