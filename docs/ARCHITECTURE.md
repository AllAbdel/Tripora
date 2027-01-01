# Architecture et décisions

Ce document explique **pourquoi** Tripora est construit ainsi. Les décisions y
sont formulées comme des choix assumés, avec ce qui a été écarté et pour quelle
raison. Les quotas et les sources de données ont leur propre page :
[APIS.md](APIS.md).

## Sommaire

1. [Le problème](#le-problème)
2. [Le principe fondateur](#le-principe-fondateur)
3. [PWA plutôt qu'APK](#pwa-plutôt-quapk)
4. [Front](#front)
5. [Backend](#backend)
6. [Authentification](#authentification)
7. [Modèle de données](#modèle-de-données)
8. [Le moteur de scoring](#le-moteur-de-scoring)
9. [Le programme du séjour](#le-programme-du-séjour)
10. [Le rôle de l'IA](#le-rôle-de-lia)
11. [Circulation des données](#circulation-des-données)
12. [Hors ligne et synchronisation](#hors-ligne-et-synchronisation)
13. [Sécurité et confidentialité](#sécurité-et-confidentialité)
14. [Interface](#interface)
15. [Difficulté par chantier](#difficulté-par-chantier)

---

## Le problème

Organiser un voyage à plusieurs échoue toujours au même endroit : chacun a un
budget, des envies, des disponibilités et des idées différentes, personne ne
tranche, et le coût réel n'est jamais comparé — on regarde le prix du billet
d'avion, pas celui du voyage.

Tripora transforme ce chaos en une décision commune argumentée.

## Le principe fondateur

```
Les APIs fournissent les faits.
Le code calcule.
L'IA interprète et explique.
L'utilisateur décide.
```

Cette séparation est visible dans l'arborescence :

| Couche | Où | Peut-elle inventer un prix ? |
|---|---|---|
| Faits | `supabase/functions/*` (appels externes, cache, quotas) | Non, elle relève |
| Calcul | `packages/core` (pur, testé, déterministe) | Non, elle additionne |
| Interprétation | Client IA dans les Edge Functions | **Elle n'y a pas accès** |
| Décision | Votes dans l'application | — |

`packages/core` n'a **aucune dépendance réseau**. Il est importé par
l'application web et par les fonctions serveur, ce qui garantit que le montant
affiché à l'écran est exactement celui qui est enregistré en base.

## PWA plutôt qu'APK

| Critère | APK Android natif | PWA |
|---|---|---|
| iPhone des amis | Impossible sans compte Apple à 99 $/an | Safari → « Sur l'écran d'accueil » |
| Android | Installation manuelle du fichier | Chrome → « Installer » |
| Mac, Windows, Linux | Non | Oui |
| Mises à jour | Renvoyer un fichier à chacun | Instantanées, une URL |
| Hors ligne | Oui | Oui (Service Worker + IndexedDB) |
| Notifications | Oui | Oui, y compris iOS ≥ 16.4 une fois installée |
| Coût | 0 €, ou 25 $ pour le Play Store | 0 € |

**Décision : PWA.** La seule raison d'un APK serait un accès matériel poussé,
dont Tripora n'a pas besoin. Capacitor pourra emballer le même code en APK plus
tard, sans réécriture, si l'envie d'une icône dans le tiroir se fait sentir.

**Écartés :** Kotlin/Compose (exclut les iPhone et tout usage sur ordinateur) ;
Flutter et React Native (leur sortie web est un objectif secondaire, et iOS
reste payant à distribuer).

## Front

| Choix | Pourquoi | Écarté |
|---|---|---|
| **React 19 + TypeScript + Vite** | Écosystème le plus riche pour cartes, interface et PWA ; typage partagé avec le reste du dépôt | Next.js : le rendu serveur n'apporte rien ici et contraint l'hébergement |
| **Tailwind CSS 4** | Design cohérent sans feuille de style qui dérive ; jetons de couleur centralisés | Material UI, Ant : allure de logiciel administratif |
| **React Router 7** | Navigation par écrans, standard | — |
| **TanStack Query** | Cache, réessais, états de chargement ; évite de relancer une requête au moindre retour sur l'onglet, donc de consommer du quota | — |
| **Zustand** | État du formulaire de création et du thème, sans cérémonie | Redux : disproportionné |
| **Zod** | Un schéma sert à la fois au formulaire, au serveur et à la validation des sorties de l'IA | — |
| **MapLibre GL + OpenFreeMap** | Vectoriel, gratuit, sans clé | Google Maps, Mapbox : carte bancaire |
| **Dexie + Workbox** | Lecture hors ligne et file d'attente d'écritures | — |

## Backend

**Supabase**, et un seul service pour tout : Postgres, autorisations par ligne,
temps réel, comptes, fonctions serveur, tâches planifiées. Gratuit, sans carte.

Le temps réel n'est pas un luxe ici : quand Thomas vote pendant qu'Abdel modifie
une activité, tout le monde doit voir la même chose. Une base relationnelle non
plus : votes, parts de dépenses et remboursements sont des jointures, pas des
documents.

**Écartés :**

- **Firebase (offre Spark)** : les fonctions serveur exigent le plan Blaze, donc
  une carte bancaire. Sans elles, impossible d'appeler une API avec une clé
  secrète. Et modéliser des votes et des dettes en NoSQL est pénible.
- **PocketBase auto-hébergé** : demande un serveur à maintenir et à surveiller.
- **Backend sur mesure** : plus de code à écrire et à sécuriser, pour aucun gain
  à cette échelle.
- **Cloudflare Workers** : gardé en réserve (100 000 requêtes par jour, sans
  carte) si les fonctions Supabase venaient à saturer.

Les limites du plan gratuit, et ce qu'on fait pour chacune :

| Limite | Parade |
|---|---|
| Mise en pause après 7 jours sans requête | Réveil automatique par GitHub Actions tous les 3 jours |
| Courriels plafonnés à 2 par heure | Connexion Google et invitation par code, pas de lien par courriel |
| 2 projets gratuits | Un seul projet suffit |
| 2 s de processeur par fonction, 150 s au total | Le temps d'attente réseau ne compte pas ; le scoring reste léger (au plus 25 destinations) |

## Authentification

Aucun mot de passe, nulle part. C'est la principale source de friction et de
fuite, pour un bénéfice nul entre amis.

1. **Google** — un bouton, gratuit, illimité.
2. **Compte invité** — pour rejoindre un voyage par lien sans rien créer.
   Rattachable à Google plus tard sans perdre ses données.
3. **Mode local** — tant qu'aucun serveur n'est configuré, pour que
   l'application reste explorable au lieu d'afficher une erreur.

Rejoindre un voyage passe obligatoirement par la fonction
`join_trip_with_code`, qui vérifie le code, son expiration et son nombre
d'usages. Aucun client ne peut s'ajouter à un voyage en insérant une ligne.

## Modèle de données

Un **voyage** a des **membres**. Chaque membre dépose ses **préférences** et son
budget. Le voyage engendre des **propositions** (une par destination candidate)
qui reçoivent des **votes**. La destination retenue alimente un **itinéraire**
(journées → activités → lieux). **Transport**, **hébergement** et **dépenses**
se rattachent au voyage. Les tables techniques (cache, quotas) n'ont aucun lien
métier et sont invisibles aux clients.

Trois choix de modélisation qui comptent :

- **Tout montant est un entier de centimes.** Aucun flottant ne touche à
  l'argent : `0.1 + 0.2 ≠ 0.3`, et un centime d'écart sur un partage entre amis
  se voit tout de suite.
- **Le taux de change est figé sur chaque dépense.** Une dépense passée ne doit
  jamais changer de montant parce que l'euro a bougé.
- **Les positions dans l'itinéraire sont fractionnaires.** Déplacer une activité
  n'écrit qu'une ligne, ce qui évite les conflits quand deux personnes
  réorganisent la même journée en même temps.

Le schéma complet et commenté : `supabase/migrations/0001_init.sql`.

### Les applications recommandées

`travel_apps` est la seule table du projet qui ne se rattache à aucun voyage :
c'est un **catalogue partagé**, lu par tout le monde et écrit par presque
personne. Trois portées cohabitent dans la même ligne — mondiale (les deux
tableaux vides), par pays (`country_codes`), par ville (`destination_ids`) — et
c'est `@tripora/core` qui les départage : le plus local d'abord, puis l'utilité
déclarée. Le serveur ne sait pas où part le voyage, et n'a pas à le savoir.

`priority` se lit ainsi : 90, « ne pas connaître ça coûte cher » ; 55, « c'est
confortable » ; sous 50, la fiche ne sert qu'à une façon précise de voyager (van,
randonnée, covoiturage) et ferme sa rubrique. L'aperçu d'un voyage n'en montre
que cinq, une par rubrique : le local, puis ce que le trajet demande. D'où l'on
part compte : de Paris à Rome, ni eSIM ni compte en devises.

Deux règles gouvernent son contenu :

- **une proposition n'est pas une publication.** N'importe quel membre peut
  proposer une application ; elle entre en `pending`, n'est visible que de son
  auteur, et attend qu'un administrateur (`app_admins`, désigné par adresse
  e-mail pour pouvoir l'être avant sa première connexion) la publie ou l'écarte
  avec une raison. Sans ce filtre, la liste se remplirait de parrainages, et
  c'est la confiance dans ces conseils qui fait toute leur valeur ;
- **les liens de magasin sont des recherches par nom**, jamais des
  identifiants de fiche. Un identifiant inventé mène à une application
  homonyme, ce qui est pire que pas de lien du tout.

`country_codes` suit ce que dit le texte, pas la présence de l'éditeur : une fiche
qui raconte les trains chinois n'a rien à faire à Bangkok.

Une application ferme, change de pays ou devient payante sans prévenir : les
fiches se vérifient de temps en temps, à la source (la liste de pays que
l'éditeur publie), et se corrigent par une migration. Leurs textes sont traduits
dans les treize langues (`docs/TRADUCTIONS.md`, « Les applications utiles »).

## Le moteur de scoring

Six facteurs, pondérés, chacun produisant une phrase en français :

| Facteur | Poids | Ce qu'il mesure |
|---|---|---|
| Budget | 35 % | Coût **total** face au budget le plus serré du groupe |
| Envies du groupe | 30 % | 60 % de la satisfaction moyenne + 40 % de la plus basse |
| Météo de saison | 10 % | Normales climatiques du mois visé |
| Trajet | 10 % | Durée porte à porte estimée |
| Activités | 10 % | De quoi remplir la durée du séjour |
| Équité | 5 % | Écart entre le mieux et le moins bien servi |

La règle des 60/40 est le cœur de la promesse. Avec une simple moyenne, une
destination qui ravit trois amis sur quatre l'emporterait sur le compromis qui
convient à tous. Ce cas précis est testé
(`packages/core/src/scoring.test.ts`).

Le budget contraignant est **le plus bas du groupe**, jamais celui du créateur,
et il est affiché comme tel.

Le coût comparé est celui du voyage entier — transport, hébergement,
nourriture, activités, transport sur place, divers — et non celui du billet.
Un vol plus cher vers une ville bon marché sort souvent gagnant : c'est
également testé.

### Quelles destinations sont étudiées

Avant de noter, une présélection gratuite, en mémoire, sur le catalogue
(`selectCandidates`) : vingt candidates étudiées, dont les prix sont relevés,
et dix présentées au groupe. Trois garde-fous contre la monotonie, ajoutés
quand un départ « France » ramenait toujours Bruxelles, Prague, Budapest et
Berlin :

- **le groupe dit où chercher** : un ou plusieurs continents
  (`trips.destination_regions`). « Partout » garde une distance raisonnable
  pour la durée du séjour ; un continent choisi est exploré en entier, même
  loin ;
- **deux villes d'un même pays au plus**, tant qu'il en reste d'ailleurs ;
- **partir de tout un pays, c'est partir à l'étranger** : ses propres villes
  ne sont pas proposées.

« D'autres idées » met de côté les destinations que personne n'a aimées
(`trips.destination_ecartees`) : le moteur ne les étudie plus, et en propose
d'autres à leur place. Celles qui ont reçu un « J'aime » restent. Les
continents comme cette liste sont la décision de l'organisateur : un
déclencheur les lui réserve, et les autres membres reçoivent le changement en
temps réel, pour que tout le groupe vote sur la même liste.

## Le programme du séjour

Deux temps, sans modèle de langage : un squelette de journées, puis de vrais
lieux posés dessus. Un titre neutre (« Musées et monuments ») veut dire que
personne n'a rien mis là ; dès que quelqu'un écrit un nom, on n'y touche plus.

1. **Accorder le séjour aux idées** (`packages/core/src/sejour.ts`, appelé par
   `buildItinerary`). On choisit d'abord les idées du carnet d'activités, puis
   on leur fait une place : une envie garantie par personne, ce que le groupe
   réclame dans « À faire », le reste au prorata des envies. Une excursion
   garde sa journée entière, jamais celle de l'arrivée ni du départ ; une
   visite du matin a un matin. Quand les envies du groupe n'ont plus d'idée,
   une autre idée d'ici vaut mieux que quatre fois le même titre neutre, et la
   ligne dit « En plus de vos envies ». Ce que quelqu'un évite et que personne
   ne demande n'apparaît jamais.
2. **Poser les lieux** (`packages/core/src/fill.ts`). L'ordre : ce que le
   groupe réclame, le carnet du plus marquant au moins marquant, puis
   OpenStreetMap. Le moment et la durée commandent : dix heures d'activités par
   jour au plus, terminées avant de rendre les clés, et un lever de soleil à
   six heures (l'heure se lit dans le texte du carnet).

Le premier temps manquait : le squelette répartissait les envies à l'aveugle,
et quatre jours de « culture » à Rome se passaient du Colisée. Sur tout le
catalogue, deux créneaux sur trois reçoivent maintenant une vraie activité pour
un séjour de quatre jours, contre un sur trois ou moins ; `sejour.test.ts`
garde ce seuil, et vérifie qu'aucun programme n'a de doublon, de journée vide
ou d'excursion le jour de l'avion.

Dans le carnet, « à la journée » veut dire plus de quatre heures et demie, route
comprise. Une visite plus courte dit son meilleur moment, matin ou après-midi.

## Le rôle de l'IA

| Elle fait | Elle ne fait jamais |
|---|---|
| Transformer une phrase libre en contraintes structurées | Inventer un prix, une durée, une météo |
| Rédiger l'explication d'un score déjà calculé | Décider à la place du groupe |
| Proposer un compromis quand les envies divergent | Écrire en base sans passer par un outil validé |
| Commenter et ajuster un itinéraire construit par le code | Recevoir un nom, une adresse, une position |

Elle travaille par appels d'outils, pas par génération de texte libre :
`parseTripRequest`, `listCandidateDestinations`, `getFlightPriceEstimates`,
`getClimate`, `searchPlaces`, `estimateTripCost`, `scoreDestinations`,
`buildItinerary`, `replaceActivity`, `convertCurrency`.

Garde-fous : sortie validée par Zod (une relance, puis fournisseur suivant, puis
mode dégradé sans IA) ; température basse ; cache indexé sur l'empreinte des
entrées ; plafond de 40 appels par personne et par jour ; anonymisation
systématique.

## Circulation des données

```
Application PWA
   ├── directement vers Postgres (PostgREST + temps réel, filtré par RLS)
   │     voyages, membres, préférences, votes, itinéraire, dépenses
   │
   └── vers les Edge Functions
         tout ce qui touche un secret, un quota ou l'IA
         → Mistral · Travelpayouts · Open-Meteo · Geoapify · Overpass · Frankfurter
```

Le client parle directement à la base pour tout ce qui lui appartient : c'est
plus rapide, moins de code, et la RLS garantit qu'il ne voit que ses voyages.
Les fonctions serveur n'existent que là où elles sont indispensables.

Chaque appel externe est enveloppé : `withCache(withQuota(appel))`. En cas
d'échec, on descend l'escalier — cache frais, cache périmé, estimation
étiquetée, « non disponible » — sans jamais inventer.

## Hors ligne et synchronisation

Réaliste, et donc limité à ce qui sert vraiment en voyage :

| Disponible hors ligne | Pas hors ligne |
|---|---|
| Itinéraire complet, lieux, adresses | Nouvelles propositions |
| Informations du voyage, participants | Assistant IA |
| Dépenses (consultation et **ajout**, rejoué au retour du réseau) | Prix à jour |
| Carte de la destination, si téléchargée avant le départ | Météo à jour |

Conflits : les lignes sont fines (un vote, une activité), donc les collisions
sont rares. Le dernier écrit gagne, sauf pour les positions d'itinéraire qui
utilisent des valeurs fractionnaires, et pour les suppressions de voyage qui
sont douces (`deleted_at`).

## Sécurité et confidentialité

- **Aucune clé secrète dans l'application.** Tout ce qui commence par `VITE_`
  est public par construction. Mistral, Travelpayouts et Geoapify vivent
  uniquement dans les secrets Supabase. L'URL du projet et la clé « anon »,
  elles, sont versionnées dans `apps/web/.env` en connaissance de cause :
  elles partent de toute façon dans le bundle du navigateur, et la sécurité
  repose sur la RLS, pas sur leur secret.
- **PostgREST expose en RPC toute fonction du schéma `public`.** C'est le piège
  qui nous a coûté une vraie faille : `bump_api_quota` était appelable par
  n'importe qui, ce qui permettait de faire croire que le quota gratuit du jour
  était épuisé et de couper l'IA et les prix pour tout le groupe. Les droits
  d'exécution sont désormais accordés au cas par cas, selon l'usage réel de
  chaque fonction.
- **Une alerte assumée reste ouverte.** Cinq fonctions d'accès
  (`is_trip_member`, `is_trip_owner`, `can_access_*`) demeurent exécutables par
  les personnes connectées, parce que les politiques RLS les évaluent avec les
  droits de la personne qui interroge : les en priver refuserait l'accès à
  tout le monde. Les déplacer dans un schéma privé les retirerait de l'API,
  au prix de la réécriture d'une vingtaine de politiques. Ce n'est pas fait :
  ces fonctions ne révèlent que vos propres droits d'accès, sur un identifiant
  que vous devez déjà connaître. `join_trip_with_code` reste exposée
  volontairement — c'est le point d'entrée des invitations.
- **RLS sur toutes les tables**, y compris les tables techniques qui, sans
  aucune politique, sont inaccessibles aux clients. Testé : un intrus ne voit
  ni le voyage, ni les membres, ni les invitations, ni les profils.
- **Chacun n'écrit que ses propres préférences et ses propres votes.**
- **Les propositions ne sont écrites que par les fonctions serveur** : un client
  ne peut pas s'attribuer une note.
- **Invitations** : code aléatoire, expiration, nombre d'usages, révocation. La
  page publique n'expose que le titre et la photo.
- **Limitation d'appels** par personne et par jour, en plus du garde-quota par
  fournisseur.
- **Données minimales** : nom d'affichage, photo facultative, adresse
  électronique seulement via Google. La position sert au calcul, elle n'est pas
  stockée. Rien de tout cela ne part vers un modèle d'IA.

## Interface

Mobile d'abord, utilisable d'une main. Navigation par onglets en bas d'écran :
c'est la seule zone réellement atteignable au pouce sur un grand téléphone.
Quatre entrées au maximum, sinon les cibles deviennent trop étroites. Cibles
tactiles de 44 pixels minimum, marges de sécurité pour les encoches.

Photos, cartes et destinations sont mis en avant : Tripora vend de l'envie, pas
un tableau de bord. Les animations restent discrètes et disparaissent si le
système demande de réduire les animations.

Les envies se saisissent en quatre paliers — *Non merci, Un peu, Beaucoup,
Indispensable* — plutôt qu'en pourcentages : un curseur au pourcent près est
pénible au pouce, et personne ne fait la différence entre 60 % et 65 % de goût
pour les musées. Un mode de réglage fin reste accessible.

Un écran vide explique quoi faire. Un écran en panne dit ce qui s'est passé et
ce qu'on peut tenter.

## Difficulté par chantier

| Chantier | Difficulté |
|---|---|
| Fondations, PWA, comptes | Facile |
| Assistant de création, interface | Moyen |
| Catalogue de destinations (curation des tags et des coûts) | Moyen |
| Collaboration temps réel et politiques RLS | Moyen |
| Scoring explicable et équité de groupe | Moyen |
| Prix des vols en cache | Moyen |
| Vote | Facile |
| Carte et points d'intérêt | Moyen |
| **Itinéraire cohérent** (regroupement géographique, horaires, repas, budget) | **Difficile** |
| Client IA multi-fournisseurs | Moyen |
| **Assistant qui modifie l'itinéraire** | **Difficile** |
| Dépenses et simplification des dettes | Facile à moyen |
| **Transports terrestres sans source de prix** | **Difficile** (on ne peut qu'estimer honnêtement) |
| Hors ligne avec écritures différées | Moyen à difficile |
| Météo et réorganisation du planning | Moyen |
| Notifications, iOS compris | Moyen |
