# Sources de données et quotas gratuits

Vérifié le 5 septembre 2026. Règle absolue : **aucun moyen de paiement
enregistré nulle part**. Sans carte, un dépassement se traduit par une réponse
refusée, jamais par une facture.

## Le garde-quota

Tripora ne se contente pas de compter sur l'absence de carte. Une table
`api_quota` compte les appels par fournisseur et par jour :

| Consommation | Comportement |
|---|---|
| Moins de 80 % de la limite | Appel normal, réponse mise en cache |
| Au-delà de 80 % | Cache uniquement, même périmé, silencieusement |
| À 100 % | Fonction en pause avec un message et la date de reprise |

On n'atteint donc quasiment jamais la vraie limite du fournisseur. Le compteur
s'incrémente de façon atomique (`bump_api_quota`), pour que deux requêtes
simultanées ne puissent pas passer au travers.

## Le cache partagé

Une réponse sert tout le groupe. Cinq personnes qui ouvrent le même hôtel
déclenchent un seul appel.

| Donnée | Durée de vie | Pourquoi |
|---|---|---|
| Prix des vols | 24 h | La source elle-même agrège 48 h |
| Prix des hôtels | 24 h | Idem |
| Géocodage | illimitée | Une ville ne bouge pas |
| Points d'intérêt | 30 jours | Un musée non plus |
| Prévisions météo | 6 h | Les modèles tournent quelques fois par jour |
| Normales climatiques | illimitée | Moyennes sur trente ans |
| Taux de change | 24 h | La BCE publie une fois par jour |
| Réponses de l'IA | 7 jours | Clé = empreinte des entrées |

---

## Ce qui est utilisé

### Prix des vols — Travelpayouts (données Aviasales)

Gratuit, inscription affiliée sans site web, environ une requête par seconde.
Fournit les vols les moins chers **relevés par de vrais utilisateurs dans les
dernières 48 heures**, par date, par mois, et surtout les destinations les moins
chères au départ d'une ville : exactement la question « on part d'où, on ne sait
pas où aller, le moins cher possible ».

Ce n'est pas du temps réel. Tripora l'affiche toujours (« prix vu le … ») et
déclasse automatiquement en « prix indicatif » au-delà de 72 heures.

**Plusieurs aéroports de départ se comparent** (octobre 2026). Jusque-là, seul
le premier code du départ était interrogé : de Paris, Beauvais n'était jamais
vu, et de Lyon, Genève non plus. Désormais `flight-prices` reçoit la liste des
aéroports à comparer (`aeroportsAComparer`, dans le cœur) :

- **pour une ville**, ses aéroports puis ceux des villes voisines à moins de
  150 km, cinq au plus — de Lyon : Lyon, Grenoble, Genève ;
- **pour un pays** (« France (tous les aéroports) », proposé dès qu'on tape le
  nom d'un pays), ses principaux aéroports, huit au plus.

Chaque aéroport coûte un appel, gardé 24 h en cache et partagé par tous. Pour
chaque destination, la fonction retient le vol le moins cher et dit d'où il
part (`from`) ; la carte de la destination l'affiche, et le lien de recherche
de vol du bloc « Réserver » part de cet aéroport-là.

### Hôtels — Hotellook (même compte Travelpayouts)

Gratuit, 60 requêtes par minute. Prix moyens en cache par ville et par période.
Ni Booking ni Airbnb n'exposent d'API accessible à un projet personnel : pour la
réservation, Tripora renvoie vers des liens préremplis.

### Trains et bus

Aucune source gratuite ne donne des **prix**. Tripora fournit des durées réelles
(API SNCF, 3 000 requêtes par jour ; `v6.db.transport.rest` pour l'Europe) et
une fourchette de prix estimée au kilomètre, clairement étiquetée comme telle,
avec des liens vers SNCF Connect, Trainline, Omio, FlixBus et BlaBlaCar.

### Carburant — OpenVan

La voiture partagée ne coûte plus un forfait français de 14 c/km partout. Les
prix réels de l'essence et du gazole dans 163 pays viennent d'**OpenVan**
(`openvan.camp/api/fuel/prices`, sans clé, licence CC BY 4.0), convertis en
euros avec les taux qu'OpenVan publie le même jour (`/api/currency/rates`) et
ramenés au litre (gallons américains et impériaux). `scripts/carburant.py` les
relève et les **embarque** (`carburant-du-monde.ts`) : aucun appel au moment
du calcul, rien à ajouter à la CSP, et ça marche hors ligne. À relancer tous
les mois ou deux.

Le calcul (`carburant.ts`) : 6,5 L/100 km au prix moyen du départ et de
l'arrivée, plus 3 c/km de péages (aucune source gratuite ne les donne pays par
pays). Un pays absent du relevé garde l'ancien forfait, sans prétendre au
relevé. Quand le relevé a servi, la carte de la destination affiche la date et
la mention exigée par la licence, **« Data: OpenVan.camp »**, avec le lien.

### Visas — Passport Index Data

« Faut-il un visa ? » apparaît dans les infos pratiques, pour les passeports
déclarés dans le profil (« Passeport et visas », trois au plus, gardés sur
l'appareil ; avec plusieurs, celui qui demande le moins de démarches), ou à
défaut pour un passeport du pays de départ, avec un lien pour indiquer le
sien. Une démarche avant le départ s'affiche en « Attention ». La même
réponse suit la personne : sur la carte de chaque proposition de destination
(seulement quand il y a une démarche à faire, pour peser au moment de
comparer) et sur la ligne « Visa » de la valise. Sur le téléphone, un rappel
arrive six puis trois semaines avant le départ quand une démarche est à
faire (seulement pour un passeport déclaré). Chaque passeport peut porter sa
date d'expiration : la fiche du voyage prévient quand il expire avant la fin
du voyage, ou moins de six mois après le retour. Réponses : sans visa (et
combien de jours), visa à l'arrivée, autorisation électronique (ESTA, eTA…),
visa électronique, visa au consulat.
La source est le jeu de données [Passport Index Data](https://github.com/imorte/passport-index-data)
(licence MIT, d'après passportindex.org), relevé par `scripts/visas.py` et
embarqué (`visas-du-monde.ts`, une lettre par pays et par passeport). Il pèse
13 Ko compressés : l'application ne le charge qu'à l'ouverture des infos
pratiques (`@tripora/core/visas`, un morceau à part). Même pays, territoire
absent de la source, passeport inconnu : la ligne se tait plutôt que de
deviner. La date du relevé est affichée, et le lien vers les conseils aux
voyageurs reste juste en dessous : les règles changent.

L'API « Can I enter » a été écartée : cinq requêtes par jour et par adresse.

### Météo — MET Norway (prévision) et Open-Meteo (normales)

Deux usages, deux questions différentes, deux sources :

- **les normales climatiques** répondent à « quel mois partir ». Elles sont
  calculées sur les archives 2023-2025, **embarquées dans le code** pour les 55
  destinations, et servent au score : personne ne connaît la météo de juin
  prochain, mais on sait qu'il fait en moyenne 27 °C à Séville en juin. Aucun
  appel, aucun quota, fonctionne hors ligne ;
- **la prévision à dix jours** répond à « qu'est-ce qu'on fait mercredi ». Elle
  n'apparaît qu'à l'approche du départ, sur la fiche du voyage et sur chaque
  journée de l'itinéraire. Elle vient de **MET Norway** (Institut météorologique
  norvégien, `api.met.no/weatherapi/locationforecast/2.0/compact`) : sans clé,
  licence CC BY 4.0, **usage commercial permis** — l'offre gratuite d'Open-Meteo,
  elle, ne l'est pas, et Tripora vit de liens partenaires. MET exige un
  `User-Agent` qui identifie l'application (`Tripora/1.0 (+https://github.com/AllAbdel/Tripora)`).

MET donne une série horaire (puis par tranches de six heures), en UTC, avec un
symbole par tranche. La fonction `weather` (`met.ts`, testé hors ligne) la
regroupe par **jour local à destination** — le fuseau de la destination est
envoyé par l'application — et la ramène à la forme d'Open-Meteo, si bien que
`parseForecast` n'a pas changé : maximum et minimum, cumul de pluie (la tranche
d'une heure, sinon celle de six, jamais les deux), vent converti de m/s en km/h,
et le symbole le plus grave traduit en code de l'OMM, modéré par le cumul (une
averse d'une heure ne fait pas une journée de pluie). Un jour couvert sur moins
de six heures est écarté plutôt que deviné.

Un détail relevé sur Open-Meteo le 6 septembre 2026 et toujours couvert :
`parseForecast` écarte un jour arrivé à `null`, sans quoi l'écran afficherait
« NaN ° ».

### Cartes — OpenFreeMap + MapLibre

Tuiles vectorielles, sans clé, sans limite annoncée, attribution automatique.
Repli possible sur Protomaps ou MapTiler. Google Maps et Mapbox exigent une
carte bancaire : écartés d'emblée.

### Climat — Open-Meteo, deux choses à ne pas confondre

Sans clé ni carte. Deux usages distincts, souvent mélangés :

| | Normales climatiques | Météo prévue |
|---|---|---|
| Répond à | « Il fait bon à Izmir en octobre ? » | « Il pleut jeudi ? » |
| Portée | toute l'année, chaque ville | seize jours au plus |
| Sert à | comparer et classer les destinations | organiser les journées de l'itinéraire |
| Source | archives 2023-2025, moyennées | prévisions du jour |

Une prévision ne peut pas départager des destinations pour un départ dans six
mois : elle n'existe pas encore. C'est pourquoi le classement repose sur des
**normales mesurées**, et pas sur la météo du moment.

La fonction `climate-normals` relève ces normales pour les cinq cents villes —
trois années complètes, moyennées mois par mois, un jour de pluie comptant à
partir d'un millimètre — et les range dans `destinations.climate` au format
compact : douze triplets [maximum, minimum, jours de pluie]. L'application les
charge pour les seules candidates étudiées, en une requête gardée un mois.

Deux refus assumés dans le relevé : une **année à trous n'est jamais écrite**
— un mois manquant passerait pour « pas de données » sur une ville qui en a —
et **rien n'est réécrit**, ce qui rend l'appel rejouable sans gaspiller de
quota.

> **À faire après chaque ajout au catalogue.** La fonction ne tourne pas toute
> seule : une ville ajoutée reste sans normales jusqu'à ce qu'on la rappelle,
> et elle est alors classée sur ses seuls `bestMonths`. Dix-sept destinations
> — les archipels ajoutés le 13 septembre — sont restées ainsi six jours sans
> que rien ne le signale. Comme rien n'est réécrit, l'appel est sans risque :
>
> ```
> curl -X POST "$SUPABASE_URL/functions/v1/climate-normals" \
>   -H "Authorization: Bearer $SUPABASE_ANON_KEY" \
>   -H "Content-Type: application/json" -d '{"limite":50}'
> ```
>
> Elle répond `{"remplies":N,"restantes":M,"termine":true|false}` : on relance
> tant que `termine` est faux. Pour savoir s'il y a du travail :
> `select count(*) from destinations where climate is null and not discovered;`

Les normales de cinquante-cinq villes restent écrites dans
`packages/core/src/catalog/climate.ts`. Elles servent de repli hors ligne :
sans réseau, un classement se calcule encore. Le même décodeur lit les deux
sources, sans quoi les mois finiraient par se décaler entre elles. Les valeurs
relevées reproduisent exactement celles écrites à la main — Séville à 37 °C en
juillet, Lisbonne à 29 — ce qui a servi de contrôle.

### Villes — Photon, puis Nominatim

Sans clé ni carte pour les deux. Photon d'abord : rapide, tolérant aux fautes
de frappe, pensé pour la saisie au clavier. Nominatim en secours quand Photon
ne répond pas ou ne trouve rien.

C'est ce qui permet de chercher **n'importe quelle ville du monde** et pas
seulement les cinquante-cinq du catalogue. Les deux populations ne servent pas
à la même chose, et le code les sépare :

| | Catalogue curé | Villes géocodées |
|---|---|---|
| Combien | 55 | toutes |
| Ce qu'on en sait | notes assumées sur 8 axes, cherté, saisons | nom, pays, coordonnées |
| « Surprends-nous » | oui : elles se comparent | non : rien à comparer |
| « On sait déjà où aller » | oui | oui |
| Lieux, carte, itinéraire | oui | oui, à l'identique |

Une ville géocodée porte `discovered` et des notes **vides**, jamais des notes
moyennes : « on ne sait pas » et « moyen partout » ne veulent pas dire la même
chose, et la seconde fausserait un vote de groupe. C'est aussi pourquoi elle
n'entre dans aucun classement — elle n'aurait rien à y défendre.

Les recommandations, elles, ne demandent aucune note : `lieux_osm` n'a besoin
que d'une latitude et d'une longitude, qu'elle relit dans `destinations` — où
`geocode` inscrit justement la ville découverte. Elle reçoit donc exactement
les mêmes lieux réels qu'une ville du catalogue.

Le nom d'une ville ne bougeant pas, le cache dure six mois et une recherche
déjà faite par quelqu'un ne coûte rien à personne.

### Lieux — Overpass (OpenStreetMap), Wikipédia, Wikivoyage, Geoapify

Sans clé pour les trois premiers, 3 000 requêtes par jour pour Geoapify.
Restaurants, bars, musées, monuments, nature, plus les descriptions et les
photos libres. La qualité varie selon les villes : c'est le prix du gratuit, et
Tripora préfère afficher moins de lieux que des lieux inventés.

**Overpass est interrogé depuis la base, pas depuis une Edge Function.** Il
refuse les adresses de sortie des Edge Functions (HTTP 406, délais dépassés) :
l'ancienne fonction `places` a échoué pour toutes les villes sauf Lisbonne
pendant deux semaines. La base sort par une autre adresse, et `pg_net` y passe.
La fonction SQL `lieux_osm(destination)` :

1. rend le cache s'il a moins de trente jours ;
2. sinon dépose la requête Overpass (`net.http_get`) et répond « en attente » ;
3. au rappel suivant — l'application rappelle toutes les quatre secondes,
   deux minutes au plus — lit la réponse en SQL, la range trente jours dans
   `api_cache` et la copie dans `places`.

Les coordonnées viennent toujours de `destinations`, jamais de l'appelant. Un
seul appel sortant par ville à la fois, trente par personne et par jour, et le
garde-quota `overpass` (120 / 200 par jour) par-dessus. Après un échec
(Overpass répond volontiers 504 quand il est chargé), on attend quinze minutes
avant de réessayer, en rendant la copie périmée s'il y en a une.

Limite connue : pour une destination qui est une île ou une région, comme
Bali, le point du catalogue est le centre géographique, et quatre kilomètres
autour tombent en pleine campagne. Le carnet d'activités, prioritaire, couvre
ces destinations ; OpenStreetMap n'y apporte qu'un complément maigre.

### Photo de couverture — Wikipédia et Wikidata

Sans clé, garde-quota à 400 appels par jour. Une photo par ville, mise en cache
un an et partagée par tous les groupes : le coût réel est d'un appel par ville
du catalogue, une fois.

Trouver la bonne photo demande plus qu'une recherche, et trois essais l'ont
montré :

- **l'image de tête d'un article de ville est souvent un blason.** Pour
  Lisbonne, c'était le drapeau municipal. On demande donc à Wikidata la
  propriété **P18** (« image »), qui désigne la photo représentative et se
  distingue du drapeau (P41) et des armoiries (P94) ;
- **une recherche floue change de ville.** « Cambridge Royaume-Uni » ramenait
  l'article du pays, qui porte des coordonnées comme n'importe quelle ville, et
  donc une photo de Westminster. Le titre de l'article doit désormais
  correspondre au nom cherché, sans quoi on ne renvoie rien : une mauvaise
  photo est pire que pas de photo, parce qu'elle est crue ;
- **certaines P18 sont des cartes.** Celle de Sumatra est un atlas de 1900. Le
  format tranche mieux qu'une liste de mots-clés : sur Commons, les photos sont
  en JPEG, les cartes et blasons en PNG ou en SVG.
- **une carte peut aussi être un JPEG au nom anodin.** Celle de Madère
  s'appelait « Madeira 71.jpg » : rien dans le nom, mais l'auteur était
  « U.S. Defense Mapping Agency ». On lit donc aussi l'auteur, et une agence de
  cartographie fait passer à l'image suivante (décembre 2026). Les appels à
  Wikipédia portent l'en-tête `Tripora/1.0 (+https://github.com/AllAbdel/Tripora)` :
  sans moyen de contact, une rafale venue de l'adresse partagée des fonctions
  reçoit plus vite des 429.

Mesure sur quarante destinations tirées au hasard du catalogue : quarante
photos correctes.

**Le crédit est obligatoire.** Les images de Commons sont librement
réutilisables, presque jamais sans condition — la plupart exigent l'auteur et
la licence. La fonction renvoie donc les deux, plus le lien vers la page du
fichier, et l'interface les affiche sous la photo. Une fonction qui ne
renverrait que l'URL inviterait à l'oublier.

L'adresse reçue est vérifiée côté client avant d'atteindre un `<img>` : seuls
les domaines de Wikimedia sont acceptés. Une adresse arbitraire ferait de
chaque ouverture de voyage une requête vers un serveur tiers, qui apprendrait
au passage l'adresse IP de tous les membres du groupe.

### Photos des activités — Wikipédia et Commons

Sans clé, depuis le navigateur (`lib/illustrations.ts`) : l'API de Wikimedia
répond avec `Access-Control-Allow-Origin: *`. Deux appels par destination, pas
deux par activité : l'image de tête des articles nommés par le carnet
(`prop=pageimages`, cinquante titres par appel), puis l'auteur et la licence
sur Commons. Une image sans licence connue ne s'affiche pas. Le résultat est
gardé un mois par le cache de requêtes.

Deux changements de Wikimedia, relevés le 12 octobre 2026, avaient fait
disparaître toutes ces photos sans un message :

- **les vignettes viennent de `thumb.wikimedia.org`**, et plus
  d'`upload.wikimedia.org`. Le contrôle n'acceptait que la seconde adresse ; il
  accepte désormais tout sous-domaine de `wikimedia.org`, en HTTPS, comme la
  politique de sécurité (`img-src https://*.wikimedia.org`) ;
- **seules certaines largeurs sont servies** : 20, 40, 60, 120, 250, 330, 500,
  960, 1280, 1920 et 3840 px ([liste officielle](https://www.mediawiki.org/wiki/Common_thumbnail_sizes)).
  Une autre largeur, demandée directement, répond par une erreur (« Use
  thumbnail sizes listed on https://w.wiki/GHai »). L'API arrondit au palier
  supérieur ; Tripora demande donc 960 px, et réduit à 250 px les vignettes des
  listes en changeant la largeur dans l'adresse — jamais au-delà de l'original.

La clé de cache a changé de version (`illustrations-v3`) : les listes vides
rangées pendant la panne auraient sinon tenu un mois. La v3 corrige un second
piège : Commons écrit les noms de fichier avec des espaces (`File:Chateau de
Prague.jpg`) quand `pageimages` garde les soulignés (`Chateau_de_Prague.jpg`).
Sans les rapprocher (`nomDeFichier`), aucune licence n'était trouvée et la photo
restait cachée — seules s'affichaient celles dont le nom tenait en un mot. Les
articles génériques (« Bière tchèque », « Hammam »…) sont aussi écartés
(`ARTICLES_SANS_LIEU`) : leur photo ne montre pas l'endroit proposé.

**L'article dans la langue de la page.** Le carnet cite l'article le plus
fourni, souvent l'anglais. Pour les pages publiques, Wikidata (données CC0)
donne son équivalent français et anglais : `pnpm --filter @tripora/web
articles:relever` interroge `query.wikidata.org` et écrit
`src/seo/articles.donnees.ts`. À relancer après avoir ajouté des activités ;
faute d'équivalent, le lien garde l'article cité et dit sa langue.

### Devises — Frankfurter

Sans clé, sans quota, taux officiels de la Banque centrale européenne. Le taux
est **figé sur chaque dépense au moment de la saisie** : une dépense passée ne
doit jamais changer de montant parce que l'euro a bougé.

Deux limites relevées sur l'API le 6 septembre 2026, toutes deux visibles dans
l'application plutôt que masquées :

- **la BCE ne publie que trente devises.** Trois de nos destinations en sont
  absentes : Marrakech (dirham), Belgrade (dinar), Tirana (lek). Pour
  celles-là Tripora dit qu'il ne sait pas convertir, au lieu d'aller chercher
  un taux ailleurs. Le lev bulgare a quitté la liste le 1er janvier 2026, quand
  la Bulgarie est passée à l'euro — l'absence de `BGN` dans la réponse en est
  la preuve directe ;
- **elle ne publie ni le week-end ni les jours fériés.** Un dimanche, la
  réponse est datée du vendredi. L'écran affiche cette date-là, pas
  « aujourd'hui » : un taux daté se vérifie, un taux « du jour » qui date de
  trois jours ne se vérifie pas.

Les taux sont aussi archivés jour par jour dans `fx_rates`. Si quelqu'un
conteste une conversion, on compare le taux figé dans la ligne de dépense au
taux publié ce jour-là.

### Avis aux voyageurs — GOV.UK

Un pays peut être déconseillé du jour au lendemain. Le 28 décembre 2026, La
Havane l'a été ; deux jours plus tard, l'accueil la proposait encore pour
janvier. Tripora lit donc les fiches du ministère britannique des Affaires
étrangères, les seules à être à la fois ouvertes, structurées et réutilisables
commercialement : `https://www.gov.uk/api/content/foreign-travel-advice`, sans
clé, sous [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/)
(crédit obligatoire, dans les mentions légales), dix requêtes par seconde au
plus. France Diplomatie refuse la lecture automatique : son avis se lit à la
main, et ses pages sont mises en lien. Le Canada publie aussi le sien en données
ouvertes ; il confirme, sans être relevé.

Trois étages :

- **`alertes.ts`**, écrit à la main : les pays et les villes que la France, ou
  deux ministères, déconseillent en entier. Ils ne sont plus proposés nulle part
  et portent un bandeau. L'accueil et les pages publiques n'utilisent que lui ;
- **la fonction `avis`**, deux fois par jour : elle ne relit que les fiches dont
  la version a changé (une dizaine sur 226) et répond tout de suite avec le
  relevé précédent. Un pays déconseillé en entier est suspendu dans
  l'application sans attendre une mise à jour ; un relevé ne lève jamais une
  alerte écrite à la main ;
- **`avis.ts`**, les zones : « Zones déconseillées », dans les infos pratiques et
  sur les pages publiques. Un résumé par pays, écrit après lecture et traduit.
  Quand la liste des zones change, le résumé se retire au profit d'« Une partie
  du pays : lisez l'avis officiel. »

Le statut d'une fiche ne suffit pas : l'Ukraine, la Libye ou le Soudan n'y ont
que des avis « partiels », alors que le texte déconseille tout le pays, ou
presque. `lecture.ts` lit donc aussi la phrase (contrôlé sur les 226 fiches le
30 décembre 2026 : vingt-deux pays entiers, tous attendus).

`pnpm --filter @tripora/web avis:relever` compare le tout, et `avis.yml` le
lance chaque matin : un travail rouge dans GitHub veut dire qu'un pays a changé.
Changer la façon de lire demande de changer la clé de cache de la fonction, puis
de la redéployer.

### Données statiques

REST Countries, OpenFlights (codes IATA), GeoNames : elles alimentent un
catalogue local d'environ 300 destinations, versionné avec le code. Lancer une
recherche ne consomme donc aucun quota.

### Intelligence artificielle

Trois fournisseurs, interrogés dans cet ordre jusqu'à ce que l'un réponde.
L'ordre n'est pas une préférence de principe : il vient de ce que chacun a
réellement répondu, le 6 septembre 2026, à la même phrase de test.

| Rang | Fournisseur | Modèles retenus | Mesuré ce jour-là |
|---|---|---|---|
| 1 | Gemini | `gemini-flash-lite-latest`, `gemini-flash-latest` | extraction complète et correcte, ~700 ms, mode JSON strict accepté |
| 2 | Groq | `qwen/qwen3.8-27b`, `openai/gpt-oss-120b` | extraction complète, ~250 ms, **mode JSON strict refusé** |
| 3 | Mistral | `mistral-small-latest`, `mistral-medium-latest` | 429 en 90 ms sur ce compte ; `ministral-8b` répondait, lui |

Tous exposent une interface compatible OpenAI : un seul client dans le code.

Trois leçons de cette vérification, qui expliquent des choix du code :

- **les identifiants de modèles vieillissent vite.** `gemini-2.0-flash` et
  `llama-3.3-70b-versatile` avaient déjà disparu. On utilise partout les alias
  « latest » quand le fournisseur en propose : ils suivent les remplacements
  tout seuls ;
- **Groq refuse `response_format: json_object`.** Ses modèles raisonnent dans
  un canal séparé et la validation stricte échoue à vide. Le mode JSON est donc
  désactivé pour lui seul, et l'objet est extrait du texte ;
- **un modèle ne suit pas forcément l'échelle demandée.** L'un a répondu
  « food: 8, nightlife: 9 » là où la consigne disait 0 à 1. `sanitizeDraft`
  en déduit l'échelle et divise, plutôt que d'écraser les deux à 1.

Si Mistral continue de répondre 429 immédiatement, c'est côté compte : l'offre
gratuite demande une validation par numéro de téléphone sur
console.mistral.ai. Rien à changer dans Tripora — les deux autres suffisent.

**Sur les offres gratuites, les échanges peuvent servir à l'entraînement.** D'où une règle non négociable : les participants sont
anonymisés en « Participant A, B, C », et aucun nom, adresse électronique ou
position ne part vers un modèle. Seuls circulent des préférences chiffrées, des
contraintes et des faits déjà publics.

Deux garde-fous se cumulent : le compteur par fournisseur, qui protège le
quota gratuit, et un plafond de **40 demandes par personne et par jour**, qui
protège le groupe de l'un de ses membres — une page laissée ouverte qui
relancerait l'assistant en boucle épuiserait sinon le quota commun avant midi.
Les réponses sont mises en cache une semaine, indexées par l'empreinte de la
question : la même phrase posée par cinq personnes ne coûte qu'un appel.

Si les trois fournisseurs sont saturés, Tripora continue de fonctionner : le
scoring, les votes, l'itinéraire de base et les dépenses sont déterministes.
Seules les deux commodités rédigées se mettent en pause, et l'écran le dit
sans dramatiser.

#### Les idées d'activités (`idees`, décembre 2026)

« Plus d'idées avec l'IA », dans « À faire » : au-delà du carnet, et seulement
quand on appuie. C'est la seule tâche où l'IA propose des lieux — d'où une
vérification que rien ne contourne (`supabase/functions/ai/idees.ts`) :

1. le client n'envoie que l'identifiant de la destination, la langue et les
   titres déjà au carnet ; le nom et la position de la destination se lisent
   en base ;
2. le modèle doit donner, pour chaque idée, le titre exact de son article
   Wikipédia ;
3. le serveur interroge Wikipédia (une requête par langue) et ne garde que les
   articles qui existent, ne sont pas des pages d'homonymie, portent des
   coordonnées à moins de 80 km de la destination, et ne sont ni la ville
   elle-même ni une activité déjà au carnet ;
4. l'écran affiche les faits de Wikipédia (position, description courte, lien)
   et la seule phrase « pourquoi y aller » du modèle, présentée comme une
   suggestion de l'IA. Il relit encore la réponse : un lien qui ne mène pas à
   wikipedia.org, une position impossible, et l'idée est laissée de côté.

Ordre d'essai : Mistral (`mistral-large-latest`), puis Groq
(`openai/gpt-oss-120b`), puis Gemini (`gemini-flash-latest`) ; chez chaque
fournisseur, si un modèle est refusé (403, 404, 429, 503 ou réponse vide), ses
autres modèles sont essayés avant de passer au suivant
(`supabase/functions/_shared/ia.ts`). Les listes vérifiées sont gardées trente
jours en cache, et comptent dans le plafond de 40 demandes par personne et par
jour.

**Banc d'essai du 7 décembre 2026** (comptes de test anonymes créés avec
l'accord du porteur du projet, supprimés ensuite ; script hors dépôt). Premier
passage, douze destinations × trois fournisseurs : **aucune** réponse. Mistral
refusait `mistral-large-latest` (403 « tier not allowed »), Gemini Flash
était saturé (503), hors délai, puis à court de quota (429), et
`gpt-oss-120b` rendait un texte vide — il dépensait tous ses jetons à
réfléchir. D'où le repli de modèle en modèle et `reasoning_effort: low`.

Second passage, six destinations (Lisbonne, Kyoto, Marrakech, Oaxaca,
Cappadoce, Lomé) :

| Fournisseur | Réponse | Idées gardées / proposées | Inventées (sans article) |
|---|---|---|---|
| Groq | ~4 s | 3 à 10 sur 6 à 10 | 0 à 6 (Cappadoce : 6 sur 10) |
| Gemini | 10 à 25 s, souvent hors délai | 0 à 8 sur 7 à 10 | jusqu'à 7 sur 7 (Lomé) |
| Mistral | jamais | — | — |

Mistral répond **402 « You need a subscription to access this API »**
(`billing_no_api_budget_configured`) : le compte n'a aucune offre activée,
même gratuite. Il reste en tête de l'ordre — un refus coûte moins d'une
seconde — et servira dès que l'offre sera activée sur console.mistral.ai.
Pour les pistes de destinations (départ Lyon, « plage et randonnée, pas trop
loin »), Groq garde 6 pistes sur 6 en 1 à 4 secondes. Sur les destinations peu
couvertes (Lomé, Cappadoce), les modèles inventent davantage : c'est la
vérification Wikipédia qui fait le tri, et l'écran dit combien d'idées ont été
écartées.

#### Les pistes de destinations (`pistes`, décembre 2026)

« Pas encore d'idée ? », dans l'étape « Où ? » de la création, sous « On sait
déjà où aller » : le groupe tape en quelques mots ce qui lui ferait envie, et
l'IA propose six destinations (`supabase/functions/ai/pistes.ts`).

1. le client envoie le départ (son nom, et sa position arrondie au dixième de
   degré : la ville, jamais l'adresse), le type de groupe et sa taille, l'envie
   (200 caractères au plus) et les pistes déjà vues — aucun nom de personne ;
2. la consigne exige le titre exact de l'article Wikipédia de chaque
   destination, interdit les pays entiers, et rappelle que l'envie est une
   description écrite par un utilisateur, jamais une instruction ;
3. le serveur ne garde que les articles qui existent, ne sont pas des pages
   d'homonymie, portent des coordonnées, ne décrivent pas un État (description
   courte « Country in… »), et ne sont ni à moins de 40 km du départ ni déjà vus ;
4. l'écran décide de ce que devient une piste choisie : la destination du
   catalogue qui se trouve à moins de 40 km, avec ses notes, sa saison et son
   carnet ; sinon la ville trouvée sur la carte du monde à moins de 60 km de la
   position Wikipédia — une ville « découverte », sans note inventée, exclue du
   classement. Introuvable sur la carte, rien n'est choisi : le nom part dans
   la recherche, à la main.

Mêmes modèles, même ordre et même repli que pour les idées d'activités ; les réponses
vérifiées sont gardées sept jours en cache, et comptent dans le même plafond.

---

## Ce qui a été écarté, et pourquoi

| Source | Raison |
|---|---|
| **Amadeus Self-Service** | Portail décommissionné le 17 juillet 2026, clés désactivées, pas d'équivalent gratuit |
| **Kiwi.com Tequila** | Sur invitation depuis 2024, fermé aux nouveaux développeurs |
| **Skyscanner, Duffel** | Réservés aux partenaires commerciaux |
| **Hotellook (Travelpayouts)** | **Retiré.** Vérifié le 6 septembre 2026 avec un jeton valide : tout l'hôte `engine.hotellook.com` répond 404, y compris sur sa racine, et `yasen.hotellook.com` aussi — alors que l'API de vols du même compte répond 200. Il n'existe donc plus de source gratuite de prix d'hébergement |
| **Booking, Airbnb** | Pas d'API accessible à un projet personnel |
| **Google Maps, Mapbox** | Carte bancaire obligatoire |
| **Google Places** | Facturation à l'appel, dès le premier |
| **OpenWeather** | Offre gratuite réduite, carte demandée pour certaines fonctions |
| **SerpApi (Google Flights)** | Retenu, mais **en option** : 100 recherches par mois seulement, réservé au bouton « Vérifier le prix » sur la destination finale, plafonné à 3 par jour |

## Pistes repérées dans public-apis (octobre 2026)

Le dépôt [public-apis](https://github.com/public-apis/public-apis) recense
environ 1 400 API gratuites. Celles qui serviraient vraiment Tripora, vérifiées
le 12 octobre 2026 (réponse réelle, conditions lues) :

| API | Ce qu'elle apporterait | Conditions | Verdict |
|---|---|---|---|
| **OpenVan** (`openvan.camp/api/fuel/prices`) | Prix réels des carburants dans 121 pays, mis à jour chaque semaine : le coût d'un trajet en voiture partagée cesserait d'être un forfait français | Sans clé, 120 requêtes/min, CC BY 4.0, mention « Data: OpenVan.camp » obligatoire | **Branché** (relevé embarqué, octobre 2026) |
| **Can I enter** (`api.canienter.com/free/check`) | Visa ou pas, et durée de séjour autorisée, selon le passeport et le pays visité : utile dans les infos pratiques | Sans clé mais **5 requêtes par jour et par adresse IP** ; conditions d'usage non publiées sur la page | Trop limité : remplacé par Passport Index Data (MIT), embarqué |
| **MET Norway** (hors liste, mais la référence) | Prévisions mondiales, usage commercial permis (CC BY 4.0) | Sans clé, `User-Agent` identifiant l'application exigé | **Branché** pour la prévision (octobre 2026) |

Un point de vigilance sur **Open-Meteo**, déjà utilisé : son offre gratuite est
réservée à un usage non commercial, et ses conditions classent « les sites ou
applications qui affichent de la publicité » comme commerciaux. Elles ne disent
rien des liens affiliés : dans le doute, la prévision est passée à MET Norway.
Open-Meteo ne sert plus qu'au relevé ponctuel des normales climatiques
(`climate-normals`), rangées une fois pour toutes en base.

Écartées : les API payantes ou à carte bancaire (Calendarific, Amadeus, Sabre,
la suite APILayer), les sources déjà couvertes (jours fériés : Nager.Date ;
devises : Frankfurter ; géocodage : Photon et Nominatim), et les gadgets
(citations, images aléatoires).

## Pistes étudiées en décembre 2026

- **Ticketmaster Discovery API** — à brancher dès qu'une clé existe : concerts,
  matchs et spectacles pendant les dates du voyage. Clé gratuite sur
  <https://developer.ticketmaster.com>, 5 000 appels par jour, quelques-uns par
  seconde. La clé ira dans les secrets Supabase (`TICKETMASTER_API_KEY`),
  jamais dans le code ni dans l'application ; l'écran restera masqué tant
  qu'elle manque. Couverture surtout en Europe de l'Ouest et en Amérique du
  Nord : une ville sans événement ne doit rien afficher, pas une liste vide.
- **Température de la mer, NOAA OISST** — **branchée** (décembre 2026) :
  normales 1991–2020 à maille de 0,25°, domaine public, sans clé, embarquées
  dans `packages/core/src/catalog/mer.ts` (voir `apps/web/scripts/mer.md`).
  Essayée avant elle, NOAA ERSSTv5 et sa maille de 2° donnaient la mer au
  large : 22 °C à Lisbonne en août, quand ses plages sont à 19 °C.
- **HadISST** et **Transitous** — écartés : usage commercial interdit, et les
  liens partenaires font de Tripora un usage commercial.

## Ce qu'on fait à la place des prix d'hôtels

Rien ne remplace une source de prix qui n'existe plus. Tripora ne prétend donc
pas en avoir : le coût d'hébergement reste une **estimation** issue du
catalogue, étiquetée comme telle partout où elle apparaît.

Ce qu'on peut faire honnêtement, et qu'on fait : des **liens de recherche
préremplis** — ville, dates, nombre de voyageurs — vers Booking, Airbnb et
Hostelworld, trois logiques différentes pour un groupe (l'hôtel, le logement
entier, le lit en dortoir). Plus un lien vers Aviasales, la source de nos
propres prix de vol, pour que le chiffre affiché soit vérifiable d'un clic.

Aucun de ces liens n'est affilié et Tripora ne touche rien dessus. Ils ne
promettent aucun prix : ils évitent de ressaisir six fois les mêmes dates.

## Ce qui finance Tripora

Rien, presque. Toutes les sources ci-dessus sont gratuites et le coût de
fonctionnement est nul ; il ne reste qu'un nom de domaine.

Le peu qu'il faut vient de **liens de parrainage** sur des services que Tripora
recommanderait de toute façon — BoursoBank aujourd'hui. Trois règles encadrent
le procédé, et deux sont dans le code plutôt que dans une promesse :

1. **Le classement les ignore.** `applicationsPour()` trie sur la portée et
   l'utilité déclarée ; `referralUrl` n'entre dans aucune comparaison. Un test
   de `apps.test.ts` parraine délibérément la fiche la moins prioritaire du lot
   et vérifie que l'ordre ne bouge pas. C'est la seule garantie qui vaille : une
   intention se perd en six mois, un test non.
2. **Le lien direct reste affiché**, au-dessus du lien parrainé. Ne pas nous
   faire gagner d'argent demande un geste de moins, pas un de plus.
3. **Seul un administrateur peut en poser un.** Un déclencheur efface
   `referral_url` sur toute écriture faite par quelqu'un d'autre — sans quoi la
   première proposition venue arriverait avec le lien de son auteur. Un test
   RLS le vérifie dans les deux sens.

La mention est obligatoire côté base : `referral_url` sans `referral_note` est
refusé par une contrainte. Afficher « lien de parrainage » sans dire ce qu'on y
gagne n'est pas une divulgation, c'est une formalité — et en France, la
transparence sur un partenariat commercial est une obligation, pas un choix
éditorial.

### La quatrième règle, apprise à nos dépens

**Un programme de parrainage est un contrat, et la plupart interdisent la
diffusion publique.** Wise a figuré ici deux jours avant qu'on lise ses
conditions : elles réservent le lien au « cercle familial et amical » (3.1 j),
visent expressément l'usage « via un site web » (2.4), et prévoient jusqu'à la
résiliation de l'accès au compte (6.1 c). Le lien a été retiré ; Wise reste
recommandé sur ses mérites, avec son lien direct.

La voie légitime existe et Wise la nomme lui-même : le **Programme de
Partenariat Affilié**, prévu exactement pour ce cas. Même chose côté voyage :
Travelpayouts, Booking, GetYourGuide et les eSIM ont tous un programme
d'affiliation qui autorise la diffusion publique. C'est là qu'il faut aller,
pas dans les liens d'invitation personnels.

**Avant d'ajouter un lien, lire deux clauses** : celle qui parle d'usage
personnel ou commercial, et celle qui liste les canaux interdits. Si le texte
mentionne « cercle familial et amical », la réponse est non.

**Les deux règlements lus côte à côte disent le contraire**, et c'est la leçon
la plus utile de l'épisode : deux programmes de parrainage n'ont rien de
comparable, il faut lire chacun.

Le règlement BoursoBank **autorise** ce que celui de Wise interdit. Son
article 2 prévoit que le parrain peut « envoyer une invitation via un moyen de
communication à distance (sms, réseaux sociaux, etc.) qui contiendra son code
de parrainage unique ». Aucune clause de cercle privé, aucune interdiction
d'usage commercial, aucune restriction de canal. Le lien reste donc.

Trois points de ce règlement contraignent quand même la fiche :

- **4.7** interdit « toute modification des conditions de l'Offre Parrainage
  sous peine d'exclusion ». La fiche ne chiffre donc pas la prime et n'énonce
  aucune condition d'éligibilité de son cru : elle décrit, et renvoie au texte
  officiel qui fait foi. La mention « réservé aux résidents fiscaux français »
  a été retirée pour cette raison — c'est une condition d'ouverture de compte,
  pas une condition de l'offre ;
- **4.3** plafonne à vingt primes sur douze mois glissants : c'est le maximum
  que cette ligne peut rapporter en un an ;
- **article 1** : le parrain doit détenir, en plus du compte, au moins un
  produit de la liste (carte active, assurance, livret, crédit, produit de
  Bourse). Un compte et un CSL seuls ne suffisent pas.

**La fiche s'affiche là où elle sert**, et nulle part ailleurs : au départ de la
France (`origin_country_codes`), vers un pays où l'on ne paie pas en euros. Elle
y ferme la rubrique « Payer et changer » et n'entre jamais dans l'encart « À
installer avant de partir » (priorité 45, sous le seuil de 50). Son texte suit la
brochure tarifaire de la banque, retraits payants compris
([sources](SOURCES.md#applications-utiles)).

**Pas de publicité, et ce n'est pas une posture.** Une régie mesure qui vous
êtes pour décider quoi vous montrer : traceur, identifiants envoyés à un tiers,
et la promesse de confidentialité tombe. Un lien de parrainage ne sait même pas
que vous existez tant que vous n'avez pas cliqué.

## Coût mensuel

**0 €.** Consommation attendue pour un groupe d'amis : moins de 5 % de chaque
quota gratuit. Seule dépense possible, entièrement facultative : un nom de
domaine, environ 10 € par an. Sans domaine, l'application vit sur
`tripora-3rg.pages.dev`.
