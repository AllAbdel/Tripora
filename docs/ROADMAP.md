# Feuille de route

Le MVP s'arrête à la fin de la phase 6 : à ce stade, un groupe peut créer un
voyage, exprimer ses envies, comparer des destinations chiffrées, voter, obtenir
un itinéraire et le consulter hors ligne. Tout le reste vient ensuite.

| Phase | Contenu | État |
|---|---|---|
| **0** | **Fondations** — monorepo, PWA installable, thèmes, identité visuelle, schéma Postgres avec RLS, comptes Google et invité, intégration continue | ✅ fait |
| **1** | **Création de voyage** — assistant en six étapes (avec qui, départ, destination ou « surprends-nous », dates ou durée, budget, envies), catalogue de 55 destinations | ✅ fait |
| **2** | **Collaboration** — invitation par lien, code et QR, liste des membres, préférences et budget de chacun, mises à jour en direct | ✅ fait |
| **3** | **Propositions** — moteur de scoring, coût total, explications comparatives (ce qui distingue chaque destination des autres), prix des vols relevés chez Aviasales, climat mesuré sur trois ans | ✅ fait |
| **4** | **Vote et décision** — j'aime, je n'aime pas, favori, agrégation, verrouillage de la destination | ✅ fait |
| **5** | **Carte et lieux** — MapLibre, destinations en lice, tracé du trajet, lieux réels d'OpenStreetMap avec descriptions Wikipédia | ✅ fait |
| **6** | **Itinéraire** — génération jour par jour, réorganisation, remplissage automatique avec de vrais lieux regroupés par quartier, consultation hors ligne — **MVP atteint** | ✅ fait |
| **7** | **Intelligence artificielle** — compréhension du langage naturel, explications rédigées, assistant qui répond aux questions du groupe sans jamais rien décider ni rien modifier | ✅ fait |
| **8** | **Budget et dépenses** — saisie, parts, « qui doit combien à qui » simplifié, dépenses en devise locale converties aux taux de la BCE | ✅ fait |
| **9** | **Transport et hébergement** — comparaison avion, train, bus, voiture (carburant au prix du pays, OpenVan), départ depuis tout un pays avec l'aéroport le moins cher, liens de réservation préremplis ; prix d'hôtels **impossibles** (Hotellook retiré, aucune source gratuite, voir APIS.md) | ✅ fait, sans prix d'hôtels |
| **10** | **Confort** — météo du séjour (prévision MET Norway sur une dizaine de jours, normales climatiques au-delà), échange de deux journées quand la pluie tombe sur le programme en extérieur, rappels sur l'appareil, notifications du groupe, carte hors ligne, application Android (APK) et projet iOS compilé | ✅ fait |
| **11** | **Pendant et après** — coffre (codes, wifi, billets, même hors ligne), valise à plusieurs, sondages, « qui fait quoi », journal photo, tickets de caisse lus sur l'appareil, bilan à partager, passeport des pays visités | ✅ fait |
| **12** | **Ouverture** — trips ouverts aux inconnus (avec signalement et blocage), pages publiques « Que faire à … » en français et en anglais, quatorze langues d'interface, formalités d'entrée selon le passeport déclaré | ✅ fait |

## Où on en est

**Le MVP est atteint, et dépassé.** Un groupe peut créer un voyage — au
formulaire ou en une phrase —, s'inviter par lien ou par QR code, exprimer ses
envies chacun de son côté, comparer des destinations notées, chiffrées et
expliquées, voter, trancher, voir la carte, obtenir un itinéraire jour par jour
qu'il complète de vraies adresses, et se répartir les dépenses.

Chaque proposition dit **ce qui la distingue des autres** — la moins chère, la
plus rapide à rejoindre, celle qui devance le lot sur les envies du groupe —
plutôt que ce qu'elle partage avec les cinq suivantes. Six cartes qui disent
« tient dans le budget, forte en gastronomie » ne donnent rien à décider, et un
classement 92/91/91/91/90 ressemble alors à du bruit.

Ce qui repose sur des faits mesurés plutôt que sur des estimations :

- **les prix des vols**, relevés chez Aviasales et étiquetés de leur date ;
- **les lieux**, tirés d'OpenStreetMap et décrits par Wikipédia : l'itinéraire
  propose des visites qui existent, il n'en invente aucune. Un bouton pose ces
  endroits sur les créneaux encore génériques, en respectant l'envie de chacun
  et en regroupant la journée par quartier — sans jamais écraser ce que
  quelqu'un a écrit ;
- **le climat**, normales mensuelles calculées sur les archives 2023-2025 :
  les 604 destinations du catalogue les ont, relevées par `climate-normals` ;
  55 d'entre elles sont en plus écrites dans le code et servent de repli hors
  ligne — aucun appel, aucun quota.

Sans aucune clé d'API, tout continue de fonctionner : les prix redeviennent des
estimations, l'IA disparaît de l'écran, et rien d'autre ne bouge.

Le groupe peut aussi **poser une question sur son propre voyage** — « pourquoi
la première est devant la deuxième ? », « qu'est-ce qui nous empêche de
trancher ? ». L'assistant lit le dossier de faits calculé par le moteur et
répond en trois phrases. Il n'a aucun outil, ne peut rien modifier, et aucun
prénom ne lui est transmis : les participants sont « Participant A, B, C », et
un contrôle vérifie avant chaque envoi qu'aucun nom n'a glissé.

Et pendant le voyage, **une dépense se note dans la monnaie qu'on a payée** :
le zloty, la couronne, la livre. La conversion utilise les taux de référence de
la Banque centrale européenne, avec leur date de publication affichée, et le
taux est figé dans la dépense pour que les comptes ne bougent plus.

À l'approche du départ, **la vraie météo remplace les moyennes** : la fiche du
voyage montre les jours du séjour, et chaque journée de l'itinéraire porte sa
prévision — « pluie, 18 ° — plutôt à l'abri ». Au-delà d'une dizaine de jours la
prévision n'existe pas, et les normales reprennent la main, sans que personne
ait à choisir.

Et quand la randonnée tombe le jour de pluie pendant que le musée prend le
grand soleil, Tripora le remarque et propose d'échanger les deux journées.
**Il ne le fait pas** : un itinéraire qui se réorganiserait tout seul serait
impossible à suivre. Il le dit, le groupe décide.

Depuis, tout le reste de la liste est arrivé : les notifications, la carte
hors ligne, l'application Android, puis ce qui sert pendant et après le
voyage — le coffre, la valise, le journal, le bilan. Et avant de choisir,
chacun voit les formalités d'entrée **pour son propre passeport** : un
Algérien qui part de Paris n'a pas les droits d'un Français, et la carte de
chaque proposition le dit au moment de comparer, pas une fois le billet pris.

La suite :

- **publier sur le Play Store** : la fiche et le formulaire « Sécurité des
  données » sont prêts dans [LANCEMENT.md](LANCEMENT.md) ;
- **l'iPhone** : le projet se compile, l'installer demande un compte
  développeur Apple (voir `apps/mobile/README.md`) ;
- **les douze autres langues** au-delà du français et de l'anglais : le
  mécanisme est en place, il manque les phrases ([TRADUCTIONS.md](TRADUCTIONS.md)) ;
- **les prix d'hôtels**, le jour où une source gratuite et honnête existe ;
- **la voix de Plumio**, à explorer avec un moteur libre qui tourne sur
  l'appareil plutôt qu'un service payant.

La marche à suivre pour tout essayer soi-même est dans [TESTER.md](TESTER.md).

## Pourquoi cet ordre

**Le vote avant l'IA.** Un groupe qui ne peut pas trancher n'a pas besoin d'un
assistant : il a besoin d'un bouton. Les phases 3 et 4 livrent la valeur
centrale — comparer et décider — avec du code déterministe et testable.

**L'itinéraire avant les hôtels.** Voir sa journée sur une carte donne envie de
partir ; une liste d'hôtels sans itinéraire ne sert à rien.

**Les dépenses après le MVP.** Elles servent *pendant* le voyage, pas pour le
choisir. Mais la logique financière (centimes entiers, répartition exacte) est
déjà écrite et testée en phase 0, parce que c'est la partie où une erreur se
voit le plus.

**Les transports en phase 9.** Aucune source gratuite ne donne les prix des
trains et des bus. Retarder ce chantier laisse le temps de vérifier ce qui est
réellement possible plutôt que de promettre une comparaison qu'on ne peut pas
tenir.

## Chaque phase se termine par

- tests verts (`pnpm check` et, si le schéma bouge, `./supabase/tests/run.sh`) ;
- au moins un commit en français décrivant ce qui change et pourquoi ;
- la memory bank mise à jour ;
- la liste de ce qui reste à faire côté humain : créer un compte, coller une clé.
