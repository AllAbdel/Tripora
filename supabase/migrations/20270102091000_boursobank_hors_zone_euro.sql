-- ============================================================================
-- BoursoBank : au départ de la France, vers un pays d'une autre monnaie.
--
-- La fiche s'affichait pour les voyages vers la France, où elle ne sert à rien.
-- Elle demande maintenant de partir de France, et le classement
-- (`packages/core/src/apps.ts`) attend que la monnaie change. Sa priorité reste
-- à 45 : dernière de sa rubrique, jamais dans l'encart « À installer ». Un lien
-- de parrainage ne fait pas monter une fiche.
--
-- Le texte promettait aussi trop : « les paiements et les retraits à l'étranger
-- ne coûtent rien ». D'après la brochure tarifaire lue le 2 janvier 2027
-- (https://www.boursobank.com/brochure-tarifaire/moyens-paiement-operations) :
--
--  - les paiements par carte en devise sont gratuits ;
--  - hors zone euro, un retrait par mois est gratuit avec la carte Welcome,
--    trois avec la carte Ultim, puis 1,69 % du montant ;
--  - la carte Ultim coûte 9 € par mois sans opération de paiement.
--
-- L'article 4.7 du règlement du parrainage interdit de modifier les conditions
-- de l'offre : la prime n'est donc toujours pas chiffrée.
-- ============================================================================

with fiches as (
  select *
    from jsonb_to_recordset($fiches$[
{"id": "boursobank", "pays": [], "depart": ["FR"], "accroche": "Payer en devise sans frais, depuis un compte français.", "pourquoi": "Les paiements par carte en devise ne coûtent rien. Hors zone euro, les cartes gratuites donnent droit à un ou trois retraits sans frais par mois ; les suivants coûtent 1,69 % du montant.", "reserve": "La carte Ultim coûte 9 € pour chaque mois sans paiement. La prime est réservée aux personnes majeures qui n’ont jamais été clientes de BoursoBank ; montant et conditions exactes sont sur la page officielle, qui fait foi."}
]$fiches$::jsonb) as f(id text, pays text[], depart text[], accroche text, pourquoi text, reserve text)
)
update public.travel_apps a
   set tagline = f.accroche,
       why = f.pourquoi,
       caveat = f.reserve,
       country_codes = f.pays,
       origin_country_codes = f.depart
  from fiches f
 where a.id = f.id;
