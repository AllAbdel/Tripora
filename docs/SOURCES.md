# D'où viennent les faits vérifiés

Relevé du 30 décembre 2026 au 1er janvier 2027. Un conseil de voyage vieillit :
une application quitte un pays, un sentier ferme, un tarif change. Cette page
dit quelle source a tranché, pour repartir de là à la prochaine vérification.

Les textes de Tripora sont écrits à partir de ces pages, jamais recopiés. Les
prix du carnet restent des ordres de grandeur.

Seuls les conseils aux voyageurs se relisent tout seuls : la fonction `avis`
interroge GOV.UK deux fois par jour, et `.github/workflows/avis.yml` compare
chaque jour ses fiches à `packages/core/src/catalog/alertes.ts`. Quand ce
contrôle passe au rouge, son journal nomme les pays à revoir. France Diplomatie
refuse la lecture automatique : ses pages ne se relisent qu'à la main.

## Conseils aux voyageurs

Retirés des suggestions : Arabie saoudite, Azerbaïdjan, Bahreïn, Koweït, Cuba et
la ville de Salalah.

| Lieu | Sources |
|---|---|
| Arabie saoudite | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/arabie-saoudite/conseils-aux-voyageurs-securite) · [GOV.UK](https://www.gov.uk/foreign-travel-advice/saudi-arabia) |
| Azerbaïdjan | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/azerbaidjan/conseils-aux-voyageurs-securite) |
| Bahreïn | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/bahrein/dernieres-minutes-et-alertes) · [GOV.UK](https://www.gov.uk/foreign-travel-advice/bahrain) · [ambassade des États-Unis](https://bh.usembassy.gov/security-alert-u-s-embassy-manama-december-29-2026/) |
| Koweït | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/koweit/dernieres-minutes-et-alertes) · [ambassade de France](https://kw.diplomatie.gouv.fr/fr/en-cas-durgence) · [GOV.UK](https://www.gov.uk/foreign-travel-advice/kuwait) · [ambassade des États-Unis](https://kw.usembassy.gov/security-alert-u-s-embassy-kuwait-december-29-2026/) |
| Cuba | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/cuba/dernieres-minutes-et-alertes) · [GOV.UK](https://www.gov.uk/foreign-travel-advice/cuba) |
| Oman (Salalah) | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/oman/conseils-aux-voyageurs-securite) |
| Tadjikistan | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/tadjikistan/conseils-aux-voyageurs-securite) |
| Mexique | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/mexique/conseils-aux-voyageurs-securite) · [GOV.UK, par État](https://www.gov.uk/foreign-travel-advice/mexico/regional-risks) |
| Géorgie, Tunisie | [GOV.UK, Géorgie](https://www.gov.uk/foreign-travel-advice/georgia) · [GOV.UK, Tunisie](https://www.gov.uk/foreign-travel-advice/tunisia) |
| Guatemala | [France Diplomatie](https://www.diplomatie.gouv.fr/fr/information-par-pays/guatemala/dernieres-minutes-et-alertes) |
| Tous les pays | [données ouvertes du Canada](https://open.canada.ca/data/en/dataset/bef2ebb3-ca9a-485f-aaff-5dc36eb89426) |

S'inscrire avant de partir, selon le pays où l'on vit :
[Allemagne](https://www.auswaertiges-amt.de/de/-krisenvorsorgeliste-387662) ·
[Espagne](https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Registro-de-Viajeros.aspx) ·
[Italie](https://www.enac.gov.it/campagna-informativa-viaggiare-sicuri-dove-siamo-nel-mondo/) ·
[Pays-Bas](https://apps.apple.com/app/id534520540) ·
[Pologne](https://www.gov.pl/web/dania/odyseusz-podrozuj-bezpiecznie-z-msz) ·
[Portugal](https://www.gov.pt/servicos/registar-para-protecao-no-estrangeiro) ·
[Corée du Sud](https://apps.apple.com/app/id1469501110) ·
[Chine](https://apps.apple.com/app/id1385502150) ·
[Japon](https://www.ezairyu.mofa.go.jp/tabireg/index.html) ·
France, Fil d'Ariane : [question à l'Assemblée](https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE14018) et
[difficulté d'inscription signalée](https://www.plus.transformation.gouv.fr/experiences/7169485_inscription-impossible).

## Lieux fermés, déplacés ou réglementés

- **Nevado de Toluca** (Mexique) : [fermé pour restauration](https://ecoosfera.com/medio-ambiente/nevado-de-toluca-recuperacion-2026/).
- **Volcan Acatenango** (Guatemala), ascension déconseillée :
  [Conred](https://agn.gt/conred-llama-a-reforzar-la-prevencion-ante-riesgos-en-el-volcan-acatenango) ·
  [Inguat](https://agn.gt/inguat-insta-a-no-ascender-al-volcan-de-acatenango) ·
  [Conred et Conap](https://centra.news/nacionales/esta-prohibido-subir-al-volcan-acatenango-esto-dicen-conred-y-conap/) ·
  [en anglais](https://www.agenciaocote.com/blog/2026/12/17/acatenango-english/).
  À la place : [Iximché](https://livinginguatemala.com/activities/iximche-ruins/) et
  [Hobbitenango](https://livinginguatemala.com/hiking/hobbitenango/).
- **Vallée de Truso** (Géorgie), zone déconseillée. À la place :
  [têtes de pierre de Sno](https://wander-lush.org/sno-village-giant-stone-heads/)
  ([autre source](https://www.atlasobscura.com/places/sno-giant-head-sculptures)) et
  [cascades de Gveleti](https://www.caucasus-trekking.com/treks/gveleti).
- **Ladakh**, permis par une agence de Leh pour la Nubra et le lac Pangong :
  [démarches](https://discoverwithdheeraj.com/protected-area-permit-in-ladakh-for-foreigners/).
- **Chebika** (Tunisie) : [l'oasis](https://generationvoyage.fr/attraction/oasis-chebika-tozeur/).
- **Port d'Agadir** : [Bab Al Marsa](https://fr.le360.ma/economie/tourisme-a-agadir-le-complexe-bab-al-marsa-pret-a-accueillir-ses-premiers-visiteurs_Y2HWDKZQ75DILPZGFWXXTUU7BI/)
  remplace les étals de poisson ([restaurants du port](https://www.lejardinauxetoiles.net/en/restaurants/restaurants-du-port-agadir)).
- **Madère**, sentiers payants : [questions et tarifs](https://ifcn.madeira.gov.pt/en/atividades-de-natureza/percursos-pedestres-recomendados/faq-s-taxas-percursos-pedestres-classificados/frequently-asked-questions-fees-classified-walking-routes.html) ·
  [réouverture du Pico do Areeiro](https://www.dnoticias.pt/2026/5/31/493857-vereda-do-pico-do-areeiro-reabre-a-26-de-junho/) ·
  [ferry de Porto Santo](https://awesometravelguides.com/blogs/portugal/porto-santo-ferry-funchal-beach-day-or-overnight-no-car).
- **Gorges de Masca** (Tenerife) : [accès limité](https://www.teneriffa-news.com/en/hiking-on-tenerife/masca-gorge-hike-tenerife_1464658.html).
- **Rue du train, Hanoï** : [fréquentation et fermetures](https://news.tuoitre.vn/hanois-trackside-coffee-street-remains-bustling-after-foreign-tourists-phone-knocked-away-by-train-103260811185725616.htm) ·
  **pont Long Biên** : [réouverture](https://vietnamnews.vn/society/1782283/ha-no-i-s-iconic-bridge-reopens-after-two-month-renovation.html).
- **Gibraltar**, téléphérique en reconstruction, réouverture en 2027 sans date :
  [navette de la réserve](https://www.gibraltar.gov.gi/press-releases/new-electric-shuttle-to-serve-upper-rock-nature-reserve-2542026-11881).
  Entrée : 30 £ d'après des visiteurs de 2026 ; la [page officielle](https://www.visitgibraltar.gi/nature-reserve-info),
  non datée, annonce encore 19 £.
- **Stade Moses Mabhida** (Durban), on ne monte plus sur l'arche :
  [travaux jusqu'en 2027](https://capeargus.co.za/news/south-africa/kwazulu-natal/2025-08-06-moses-mabhida-stadium-to-undergo-major-refurbishment-over-the-next-30-months) ·
  [la ville](https://www.durban.gov.za/press-statement/Update+on+the+Refurbishment+of+the+Moses+Mabhida+Stadium) ·
  [le funiculaire, à l'arrêt depuis 2018](https://independentonsaturday.co.za/news/2025-09-11-revitalising-moses-mabhida-stadium-a-boost-for-durbans-tourism-sector).
- **Narikala** (Tbilissi) : [intérieur fermé, crête et statue accessibles](https://madloba.info/en/blog/sights-of-georgia/krepost-narikala-samoe-populyarnoe-mesto-u-turistov-s-detmi-v-gruzii/).
- **Funiculaire de Pau**, arrêté sans date : [état des lieux](https://onivapp.com/blog/que-faire-pau-en-famille).
  À la place : le [musée des Beaux-Arts](https://www.tourisme64.com/activites/pau/PCUAQU064FS00051-musee-des-beaux-arts/),
  gratuit, dont les travaux d'automne devaient finir le 18 décembre 2026.
- **Gorges d'Avakas** (Chypre), fermées depuis décembre 2025 :
  [en mai 2026](https://cyprus-mail.com/2026/05/06/forestry-department-not-responsible-for-visitors-to-closed-avakas-gorge) ·
  [en décembre 2026](https://visitcyprus365.com/blog/avakas-gorge-cyprus-is-it-open).
  À la place : l'[épave de l'Edro III](https://en.wikipedia.org/wiki/EDRO_III)
  ([autre source](https://www.atlasobscura.com/places/edro-iii-shipwreck)).
- **Maya Bay** (Phi Phi), fermée chaque année en août et septembre :
  [Time Out](https://www.timeout.com/bangkok/news/thailand-famous-maya-bay-reopens-092926) ·
  [Asian Trails](https://www.asiantrails.travel/latest-news/annual-closure-of-iconic-island-bay/).
- **Petit train d'Artouste** : ce n'est pas le plus haut d'Europe, la gare du
  Jungfraujoch est à 3 454 m.

## Saisons du carnet

La table est dans `packages/core/src/catalog/saisons.ts`. Quand l'exploitant
publie ses dates, la saison est au jour près ; sinon elle dit les mois d'usage.
Les plages suivent nos propres relevés de climat : à partir de 19 °C l'après-midi.

**Arrêts annoncés**, à retirer de la table une fois passés :
[crémaillère de Superga](https://www.torinofree.it/news/torino-la-tranvia-sassi-superga-si-ferma-per-quattro-mesi-come-raggiungere-la-basilica.html) ·
[Rochers-de-Naye](https://www.mob.ch/fr/stories/assainissement-du-pont-et-de-la-halte-des-planches) ·
[funiculaires de Heidelberg](https://www.bergbahn-heidelberg.de/) ·
Kuranda, [le téléphérique](https://skyrail.com.au/upgrade/) et [le train](https://www.ksr.com.au/planning-and-pricing/departure-times/planned-closure-dates).

**Vérifiés le 1er janvier 2027, toujours en service** :
[téléphérique de Sarajevo](https://fena.ba/article/1673878/helicopter-engaged-for-maintenance-of-trebevic-cable-car-reopening-planned-for-april-20) ·
[téléphérique du Dajti](https://dajtiekspres.com/rates-and-opening-hours/) (entretien annuel, jusqu'au 3 mai) ·
[Grouse Mountain](https://dailyhive.com/vancouver/grouse-mountain-blue-grouse-gondola-open-expansion) (nouvelle télécabine) ·
[tramway St. Charles](https://www.norta.com/news-list/rta-to-begin-connected-rail-improvement-projects-along-the-st-charles-streetcar-line)
(travaux depuis juillet 2026 : des bus aux deux bouts de la ligne) ·
[téléphérique de Hakone](https://www.hakonenavi.jp/international/tw/wp-content/uploads/sites/3/2026/09/b6bd6f185258e2ce9301307196063e7e.pdf)
(du 12 janvier au 26 février 2027, des bus entre Togendai et Owakudani ; l'accès par Sounzan reste ouvert).
Aucun arrêt trouvé pour Chimgan ni pour la ligne de Kurama.

**Saisons au jour près ou au mois près** :

- **France** :
  [Chamonix, remontées](https://www.chamonix.net/francais/actualite/montenvers-planpraz-et-aiguille-du-midi-ferme-1-nov-2026)
  ([hiver](https://www.chamonix.net/francais/actualite/stations-de-ski-pourraient-ouvrir-des-l28-novembre-2026),
  [été](https://www.chamonix.net/francais/actualite/le-calendrier-ouverture-remontees-ete-2026),
  [tramway du Mont-Blanc](https://en.chamonix.com/activities/practical-information-about-the-lifts/tramway-du-mont-blanc)) ·
  [gorges du Fier](https://www.cirkwi.com/fr/point-interet/1394803-les-gorges-du-fier) ·
  [pic du Jer](https://www.tourisme-occitanie.com/fr/fiche/restauration/le-haut-de-lourdes-bar-restaurant-du-pic-du-jer-lourdes_TFORESMID065FS0009V/) ·
  [Pont d'Espagne](https://guide-ski.fr/stations-de-ski-france/cauterets-hiver/) ·
  [Artouste](https://www.tourisme64.com/activites/artouste/LOIAQU064FS0001P-train-touristique-du-lac-d-artouste/) ·
  [La Rhune](https://www.tourisme64.com/sur-place/activites/sare/LOIAQU064FS0001H-train-de-la-rhune/) ·
  [fort Boyard](https://www.nouvelle-aquitaine-tourisme.com/en/sit/poi/2131135/sea-tour-with-commentary-of-fort-boyard-croisieres-inter-iles/94587) ·
  [Padirac](https://www.tendancehotellerie.fr/articles-breves/communique-de-presse/26103-article/bilan-de-saison-2026-bien-plus-qu-une-saison-touristique-une-annee-portee-par-la-creation-et-le-partage-au-gouffre-de-padirac) ·
  [Vulcania](https://www.parcs-france.com/vulcania/) ·
  [Saint-Pierre-et-Miquelon](https://en.spm-tourisme.fr/enjoy/nautical-activities/ocean-tours-en/grand-colombier-tour-en)
- **Italie** :
  [Cinque Terre](https://www.cinqueterre.it/en/?p=25569) ·
  [arènes de Vérone](https://www.arena.it/en/magazine/news/104-arena-di-verona-opera-festival-scopri-il-programma-2027/) ·
  [villa Carlotta](https://www.villacarlotta.it/en/visit/) ·
  [Balbianello](https://fondoambiente.it/luoghi/villa-del-balbianello/visita?lang=eng) ·
  [Monte Baldo](https://funiviedelbaldo.it/en/timetable-rates/) ·
  [Gardaland](https://www.qualitytravel.it/novita-gardaland-2026-festival-k-pop-minecraft-dal-vivo-e-9-mesi-di-eventi-il-calendario-completo/187235) ·
  [Sigurtà](https://www.familygo.eu/?p=109833) ·
  [La Mortella](https://www.grandigiardini.it/lang_EN/5310-event-The-La-Mortella-Gardens-reopen) ·
  [Dolomites, remontées](https://www.fassa.com/en/ski-lifts-slopes/summer-lifts)
- **Espagne** : [îles Cíes](https://lasislascies.com/autorizacion-billetes-islas-cies-ons/) ·
  [train de Sóller](https://www.mallorca.com/en/magazin/news/soller-train-closure-mallorca)
- **Suisse** :
  [Harder Kulm](https://www.myswissalps.com/harderkulm/tickets) ·
  [Trümmelbach](https://jungfrauregion.swiss/en/summer/see-and-do/excursions/trip-destinations/truemmelbach-waterfalls) ·
  [Giessbach](https://giessbach.ch/en/giessbach-bahn-1) ·
  [pont de Randa](https://www.randa.ch/en/tourism/the-charles-kuonen-suspension-bridge-on-the-europaweg/) ·
  [Lugano](https://holidaystoswitzerland.com/cable-car-and-funicular-closures-winter/)
  ([San Salvatore](https://www.montesansalvatore.ch/en/san-salvatore-anche-dinverno)) ·
  [Muottas Muragl](https://www.muottasmuragl.ch/en/about-us/arrival/operating-hours/) ·
  [Pilate](https://www.pilatus.ch/en/inform/timetable)
- **Allemagne, Autriche, Pays-Bas** :
  [vapeurs de l'Elbe](https://www.mvp.de/sachsen/entdecken/saechsische-dampfschifffahrt-anleger-kurort-rathen/) ·
  [Phantasialand](https://www.koelner.de/news/phantasialand-macht-es-moeglich/) ·
  [Eisriesenwelt](https://www.eisriesenwelt.at/en/plan-your-visit/all-at-a-glance) ·
  [Dachstein](https://www.salzkammergut.at/oesterreich-poi/detail/105011/freesports-arena-dachstein-krippenstein.html) ·
  [Keukenhof](https://keukenhof.nl/en/)
- **Îles Britanniques** :
  [Oxford](https://cherwellboathouse.co.uk/punting) ·
  [Spike Island](https://www.spikeislandcork.ie/visit-us/) ·
  [Jersey](https://www.jersey.com/things-to-do/attractions/listings/elizabeth-castle/) ·
  [île de Man](https://www.visitisleofman.com/trade/information/product-catch-all/shona-boat-trips-p1291311)
  ([Snaefell](https://manxelectricrailway.co.uk/snaefell/current-timetable/)) ·
  [Mousa](https://www.rspb.org.uk/days-out/reserves/mousa)
- **Pays nordiques** :
  [Tivoli](https://www.tivolihotel.com/tivoli-gardens) ·
  [Liseberg](https://www.goteborg.com/en/events/winter-in-kaninlandet) ·
  [Särkänniemi](https://www.sttinfo.fi/tiedote/71856557/sarkanniemi-panostaa-kesaan-uusi-vuoristorata-ja-edullisempi-porttihinta) ·
  [archipel de Turku](https://www.finferries.fi/en/news/traffic-news/the-archipelago-trail-is-open.html) ·
  [monde des Moumines](https://locotabi.jp/specials/turku/moominworld/) ·
  [Geiranger](https://www.fjordnorway.com/en/see-and-do/fjordcruise-alesund---geiranger-round-trip) ·
  [Runde](https://www.fjordnorway.com/en/see-and-do/round-trip-to-runde-bird-island) ·
  [Trollstigen](https://fjordnorway.com/en/inspiration/information-about-the-closure-of-trollstigen-road) ·
  [Kjerag](https://www.fjordnorway.com/en/see-and-do/kjerag) ·
  [chiens de traîneau](https://www.visittromso.no/dog-sledding) ·
  [Icehotel](https://traveltomorrow.com/swedens-icehotel-opens-with-12-new-art-suites-and-an-ice-podcast-studio/) ·
  [baleines d'Islande](https://www.northsailing.is/best-time-to-see-whales/) ·
  [Mykines](https://guidetofaroeislands.fo/nature-in-faroe-islands/mykines) ·
  [Pyramiden](https://en.visitsvalbard.com/things-to-do/wildlife-and-glacier-cruise-hurtigruten-svalbard-p5213823)
- **Europe centrale et Balkans** :
  [Vintgar](https://www.vintgar.si/en/my-visit/opening-hours/) ·
  [Tatras](https://www.tatry.sk/en/information-center/tatra-national-park/visiting-rules/winter-closure-of-marked-hiking-trails/) ·
  [Lokrum](https://croatiaunscripted.com/new-lokrum-boat-schedule/) ·
  [téléphérique de Dubrovnik](https://www.dubrovnikcablecar.com/contact) ·
  [grotte bleue de Biševo](https://en.wikipedia.org/wiki/Blue_Grotto_(Bi%C5%A1evo)) ·
  [Lovćen](https://en.narodnimuzej.me/posjeta-njegosev-mauzolej/)
- **Grèce et Turquie** :
  [Délos](https://www.hh.gr/en/destinations/delos/) ·
  [Spinalonga](https://www.checkyeti.com/en/d/2343/18879) ·
  [Samaria](https://greekcitytimes.com/2026/05/19/samaria-gorge-opens-2026-season-may-19) ·
  [grotte d'Antiparos](https://antiparos.com/explore/antiparos-cave/) ·
  [grottes de Céphalonie](https://visitkefaloniaisland.gr/april-2026-opening-hours-for-melissani-drogarati-caves/), ouvertes l'hiver ·
  [Saklıkent](https://www.alongdustyroads.com/posts/visit-saklikent-gorge-turkey)
- **Asie et Moyen-Orient** :
  [Rinjani](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/25/indonesia-to-close-its-popular-mount-rinjani-hiking-trails-for-three-months-from-jan-1) ·
  [parcs nationaux thaïlandais](https://www.tatnews.org/2025/12/annual-seasonal-opening-closure-of-attractions-of-thailands-national-park-system/) ·
  [Zaō](https://watabi.org/en/articles/zao-okama-guide) ·
  [Pokhara](https://trade.ntb.gov.np/tourist-activities/paragliding) ·
  [Rishikesh](https://www.euttaranchal.com/tourism/rafting-in-rishikesh.php) ·
  [Palolem](https://www.beachatlas.com/a-guide-to-palolem-beach-goa-for-2026-1794495785145) ·
  [Cherai](https://www.nakshiq.com/hi/destination/cherai/june) ·
  Sundarbans, [fermés de juin à août](https://www.dhakatribune.com/bangladesh/411422/govt-imposes-3-month-ban-from-june-1-on-visitor%E2%80%99s)
  ([autre source](https://bdnews24.com/bangladesh/ae9f4ae8f4cc)) ·
  [Miracle Garden](https://www.wam.ae/en/article/c2n1ihx-theyab-bin-tahnoon-inaugurates-15th-season-dubai) ·
  [Boulevard World](https://whatsonsaudiarabia.com/2026/04/boulevard-world-closing-date/) ·
  [AlUla](https://houseofsaud.com/travel/al-ula-winter-season/)
- **Afrique** : [tortues d'Ebodjé](https://ajol.info/index.php/ijbcs/article/view/60472/48701)
- **Amérique du Nord** :
  [Coney Island](https://www.iloveny.com/thebeat/post/luna-park-set-to-celebrate-opening-weekend-march-28-29/) ·
  [baleines de Boston](https://www.neaq.org/?p=22963) ·
  [croisière d'architecture de Chicago](https://www.architecture.org/river-cruise) ·
  [Georgetown Loop](https://www.georgetownlooprr.com/opening-day-2026-announced) ·
  Yellowstone, [routes](https://www.nps.gov/yell/planyourvisit/parkroads.htm),
  [hiver](https://www.nps.gov/yell/learn/news/26028.htm) et
  [autoneiges](https://www.yellowstonenationalparklodges.com/adventure/winter-adventures/snowcoach-transportation/) ·
  Yosemite, [Tioga](https://www.nps.gov/yose/planyourvisit/tiogaopen.htm),
  [Half Dome](https://www.nps.gov/yose/planyourvisit/halfdome.htm) et
  [Mariposa](https://www.nps.gov/yose/planyourvisit/mg.htm) ·
  [Narrows de Zion](https://www.nps.gov/zion/planyourvisit/thenarrows.htm) ·
  [lac Moraine](https://parks.canada.ca/pn-np/ab/banff/visit/parkbus/louise) ·
  [lac Minnewanka](https://www.banffjaspercollection.com/attractions/lake-minnewanka-cruise/hours-rates/) ·
  [Whistler](https://www.whistlerblackcomb.com/explore-the-resort/about-the-resort/hours-of-operation)
  ([lacs Joffre](https://news.gov.bc.ca/releases/2026ENV0022-000507)) ·
  Yellowknife, [route de glace](https://cabinradio.ca/287868/news/yellowknife/dettah-yellowknife-ice-road-set-to-close-for-2026-on-friday-april-24/) et
  [aurores](https://travel.destinationcanada.com/en-us/things-to-do/the-best-time-to-see-the-aurora-in-yellowknife-a-month-by-month-guide) ·
  [macareux de Terre-Neuve](https://www.newfoundlandlabrador.com/trip-ideas/travel-stories/where-to-see-puffins-in-newfoundland-and-labrador) ·
  Alaska, [Portage](https://www.alaska.org/detail/portage-glacier-cruise) et [Alyeska](https://www.alyeskaresort.com/?p=29773)
- **Amérique latine** :
  La Paz, [requins-baleines](https://thecabosun.com/cabos-top-wildlife-day-trip-finally-opens-after-warm-water-delays-with-strict-tourist-caps/) et
  [Los Islotes](https://www.nationalgeographic.com/travel/article/baja-california-sur-los-islotes-sea-lion-snorkel) ·
  [Torres del Paine](https://www.gochile.cl/es/articulos/torres-del-paine-2-nuevas-medidas-de-seguridad-para-ingresar-recorrer.htm)

**Idées ajoutées pour la saison creuse** :
[musée du Mont-Blanc](https://hautesavoiemontblanc-tourisme.com/offres/le-musee-du-mont-blanc-chamonix-mont-blanc-fr-5888476/) et
[bains de Chamonix](https://hautesavoiemontblanc-tourisme.com/offres/qc-spa-chamonix-chamonix-mont-blanc-fr-5896207/) ·
[théâtre de Hvar](https://visithvar.hr/working-hours-and-admission-fees-for-museums-and-cultural-heritage-sites-in-hvar/) ·
[Vrboska](https://www.inyourpocket.com/hvar/fortified-church-of-st-mary-vrboska_173674v) ·
[lac de Carezza](https://www.volpidelvajolet.it/2026/06/lago-di-carezza-come-arrivare.html) ·
[marché de Bolzano](https://www.suedtirolerland.it/it/sport-e-tempo-libero/fiere-mercati-e-shopping/piazza-delle-erbe-a-bolzano/) ·
[Tlos](https://myturkeyadventure.com/blog/tlos-pinara-lycian-cities-guide) ·
[marché aux poissons de Fethiye](https://www.turkeysforlife.com/2010/06/eating-drinking-in-fethiye-fish-market.html) ·
[rio Formiga](https://guia.melhoresdestinos.com.br/povoado-da-cardosa-e-flutuacao-no-rio-formiga-220-6108-l.html) ·
[fibre de buriti](https://www.360meridianos.com/lencois-maranhenses-artesanato/) ·
[ours et loups de West Yellowstone](https://grizzlydiscoveryctr.org/hours-rates)

## Tarifs et visites

[Crocoparc d'Agadir](https://visitagadir.info/blog/crocoparc-agadir-tickets-and-prices) ·
[musées et sites du Mexique](https://www.excelsior.com.mx/cultura/inah-actualiza-tarifas-2026-quedan-precios-museos-zonas-arqueologicas) ·
[château de Chapultepec](https://lugares.inah.gob.mx/en/node/4961) ·
[piscines de Reykjavik](https://reykjavik.is/en/news/2026/updated-fee-schedule-swimming-pools-geothermal-beach-and-reykjavik-family-park-zoo) ·
[Phuket Elephant Sanctuary](https://www.phuketelephantsanctuary.org/programs/half-day/) ·
[Trang An](https://www.vietnamtourism.com/en/trang-an-boat-tours-the-complete-guide-to-ninh-binh-s-karst-waterways) ·
[église en bois debout de Fantoft](https://en.visitbergen.com/things-to-do/fantoft-stave-church-p824893) ·
[île Contoy](https://www.cancuntripinsider.com/guides/es-mx/tour-isla-contoy-cancun) ·
[musées de Carthagène](https://www.eluniversal.com.co/turismo/2026/04/14/ruta-de-los-museos-de-cartagena-y-bolivar-todo-lo-que-debes-visitar-en-2026/) ·
[volière nationale de Barú](https://www.publimetro.co/barranquilla/2026/10/07/de-un-terreno-casi-vacio-a-un-refugio-de-aves-la-historia-del-aviario-nacional-que-cumple-10-anos-en-baru/)

Noms dans d'autres langues : [Perlan en chinois](https://perlan.is/zh) ·
[pont Long Biên en chinois](https://gs.ctrip.com/html5/you/sight/100046/1482212.html) ·
[café Giảng en japonais](https://www.trvlogue.com/ja/cafe-giang-hanoi-egg-coffee)

## Applications utiles

**Où chaque service fonctionne** (à relire d'abord, ce sont leurs propres listes) :
[Bolt](https://bolt.eu/en/cities/) · [Wolt](https://wolt.com/en/discovery) ·
[Glovo](https://glovoapp.com/en) · [maxim](https://taximaxim.com/en/country/) ·
[Yango](https://yango.com/en_int/) · [Cabify](https://cabify.com/en/about-us) ·
[talabat](https://ir.talabat.com/) · [FlixBus](https://www.mappr.co/countries-where-flixbus-operates/) ·
[BlaBlaCar](https://newsroom.blablacar.com/news/blablacar-announces-global-expansion-into-20-new-countries) ·
[Lyft et FREENOW en Europe](https://www.lyft.com/blog/posts/lyft-app-launches-in-europe)

**Départs de pays** :

- Deliveroo et Wolt, quatre marchés : [annonce](https://finance.yahoo.com/news/doordash-close-deliveroo-wolt-operations-112734718.html) · [Qatar](https://gulfnews.com/business/retail/deliveroo-exits-qatar-in-global-pullback-from-four-markets-1.500456651) · [Wolt en Ouzbékistan](https://kun.uz/en/news/2026/02/25/wolt-announces-exit-from-uzbekistan-market)
- foodpanda : [Thaïlande](https://www.khaosodenglish.com/news/business/2025/04/23/foodpanda-exits-thailands-food-delivery-market-after-years-of-losses/) · [Taïwan, vente à Grab refusée](https://live.deutsche-boerse.com/nachrichten/EQS-Adhoc-Delivery-Hero-SE-Die-Taiwanesische-Wettbewerbsbehoerde-TFTC-erteilt-keine-Freigabe-fuer-den-Verkauf-des-Foodpanda-Geschaefts-in-Taiwan-an-A2G-Holdings-Inc-Grab-b278f003-1ec5-4810-a2d1-e8f81f87be98)
- Gojek : [Viêt Nam](https://e.vnexpress.net/news/business/companies/gojek-to-exit-vietnam-4789229.html)
- Careem : [Qatar](https://www.cnbc.com/2023/02/28/uber-backed-ride-hailing-app-careem-to-halt-its-operations-in-qatar.html) · Pakistan ([Dawn](https://www.dawn.com/news/1917884), [Business Recorder](https://www.brecorder.com/news/40368383)) · [ailleurs](https://monocle.com/business/careem-middle-east-super-app-success/)
- Zomato : [Émirats](https://gulfbusiness.com/en/2022/uae/zomato-uae-to-shut-down-customers-redirected-to-talabat/)
- Bolt : [Tunisie](https://techcabal.com/2025/03/26/tunisia-to-suspend-bolt-for-alleged-tax-evasion-launch-state-backed-ride-hailing-app/)
- Uber : [Afrique](https://www.aljazeera.com/news/2026/9/11/why-is-uber-pulling-out-of-some-african-markets) · [livraison de Getir, Turquie](https://techcrunch.com/2026/02/09/uber-to-buy-delivery-arm-of-turkeys-getir/)

**Par pays** :

- Afrique : [Gozem au Congo](https://techafricanews.com/2025/11/06/gozem-launches-in-brazzaville-expanding-its-super-app-footprint-across-central-africa) · [Yassir](https://apps.apple.com/us/app/yassir/id1239926325) · [inDrive en Algérie](https://www.algerie360.com/indrive-en-algerie-les-courses-interwilayas-multipliees-par-4-les-ambitions-pour-2027-devoilees/) · [YEGO au Rwanda](https://apps.apple.com/us/app/id1489275831) · [taxis de Kigali](https://www.newtimes.co.rw/article/39993/news/rwanda/kigalis-evolving-taxi-market-offers-commuters-more-choice)
- Amérique latine : [DiDi](https://apps.apple.com/mx/app/didi-rider/id1362398401) · [taxis en Bolivie](https://bento.travel/bolivia/ride-hailing) · [inDrive en Équateur](https://www.descubre.vc/noticia/indrive-transforma-su-estrategia-en-ecuador-para-convertirse-en-una-superapp-regional-2026-07-29)
- Asie centrale et Caucase : [Yandex Go](https://apps.apple.com/uz/app/id472650686) · [taxis en Ouzbékistan](https://uz.kursiv.media/en/2026-08-03/more-than-pricing-uzbekistans-ride-hailing-market-gets-crowded/)
- Chine : [vente des billets de train](https://english.beijing.gov.cn/travellinginbeijing/transportation/railway/202601/t20260120_4449242.html) · [les acheter en étranger](https://wise.com/en-cn/blog/how-to-buy-train-tickets-in-china)
- Corée du Sud : [Kakao T et les visiteurs](https://koreatimes.co.kr/business/companies/20261208/foreign-tourist-taxi-trips-surge-outside-seoul-double-in-busan-kakao-mobility) · Google Maps ([état des lieux](https://breezekorea.com/why-google-maps-korea/), [ce qui marche](https://seoulfield.com/google-maps-korea/), [autorisation](https://techcrunch.com/2026/02/27/south-korea-opens-the-door-to-let-google-maps-operate-fully))
- Inde : [billets de train](https://telanganatoday.com/can-foreign-tourists-book-train-tickets-online-in-india) · [motos-taxis au Karnataka](https://www.barandbench.com/news/supreme-court-allows-bike-taxis-in-karnataka-rejects-states-appeal-to-restore-ban)
- Japon : [Safety tips, langues](https://www.mlit.go.jp/kankocho/content/810002936.pdf) · [GO](https://go.goinc.jp/en) · [Welcome Suica Mobile](https://www.jreast.co.jp/multi/en/wsmlp/)
- Maldives, ferries publics : [Avas](https://avas.mv/en/118952) · [MMTV](https://en.mmtv.mv/5210) · [PSM](https://psmnews.mv/en/123606)
- Pays-Bas : [supplément Intercity direct](https://www.treinreiziger.nl/icd-toeslag-noord-nederland-rotterdam-niet-terecht-maar-niet-te-voorkomen/)
- Turquie : [transports d'Istanbul](https://en.bilet.com/blog/istanbul-public-transportation-fares-2026-full-list) · [vapurs et İstanbulkart](https://www.feribotseferleri.com.tr/en/guides/istanbulkart-vapur-ucreti-2026)
- Tunnel sous la Manche : [enregistrement](https://www.eurostar.com/uk-en/travel-info/your-trip/check-in) et [réservation](https://help.eurostar.com/faq/uk-en/question/How-far-in-advance-can-I-book-Eurostar-tickets) Eurostar

**Ce qui est gratuit ou payant** :
[komoot](https://support.komoot.com/hc/articles/10163258809626) ·
[Pleco](https://pleco.com/ipmanual/ocr.html) ·
[PeakVisor](https://peakvisor.com/en/news/peakvisor-app-is-free.html) ·
[iOverlander](https://apps.apple.com/us/app/ioverlander-2/id1486556203) ·
[WiFi Map](https://apps.apple.com/us/app/wifi-map-scan-get-fast-internet-password/id548925969) ·
[park4night](https://apps.apple.com/FR/app/id430946556) ·
[Trafi](https://apps.apple.com/lv/app/trafi/id791973944) ·
[DeepL](https://support.deepl.com/hc/articles/4408415322130) ·
[Revolut](https://revolut.com/fr-FR/legal/personal-fees) ·
BoursoBank ([brochure tarifaire](https://www.boursobank.com/brochure-tarifaire/moyens-paiement-operations), [à l'étranger](https://www.boursobank.com/banque/cartes-sans-frais-et-services-a-l-etranger)) ·
[Too Good To Go](https://www.combak.co/blog/toogoodtogo-avis) ·
TheFork ([France](https://www.lasourisglobe-trotteuse.fr/resto-pas-cher-lafourchette/), [pays couverts](https://www.mydealz.de/gutscheine/20eur-rabatt-bei-thefork-30eur-mbw-einlosbar-in-atdebechitnlfrptesseuk-2773492)) ·
[échange de maison](https://www.quechoisir.org/actualite-echange-de-maison-les-bons-reflexes-pour-voyager-sans-frais-d-hebergement-n177202/)

**Itinérance sans frais** (pour savoir quand une eSIM ne sert à rien) :
Ukraine et Moldavie ([NMHH](https://english.nmhh.hu/article/256462/We_can_now_use_our_digital_devices_in_Ukraine_and_Moldova_under_the_same_conditions_as_at_home), [AKOS](https://www.akos-rs.si/en/telecommunications/explore/news/news/eu-mobile-roaming-benefits-to-be-extended-to-ukraine-and-moldova-from-2026)) ·
[négociations avec les Balkans](https://digital-strategy.ec.europa.eu/en/news/commission-opens-negotiations-extend-roam-home-western-balkans)

## Trajets : passages, ferries et frontières

Méthode et calage : `apps/web/scripts/chemins.md`. Une ligne saisonnière ou une
frontière se revérifie avant chaque été.

| Passage | Source |
|---|---|
| Tunnel sous la Manche, en voiture | [LeShuttle](https://www.leshuttle.com/fr-fr/billets-et-tarifs) |
| Détroit de Messine | [Traghettilines](https://www.traghettilines.it/it/sicilia/traghetti-villa-san-giovanni-messina.aspx) |
| Détroit de Gibraltar | [Ferryhopper](https://www.ferryhopper.com/fr/ferry-routes/direct/ferry-tarifa-tanger) · [Baleària](https://www.balearia.com/fr/routes-horaires/bateau-tarifa-tanger-ville) |
| Java – Bali | [Detik](https://www.detik.com/bali/berita/d-6320243/cek-ton-tarif-penyeberangan-gilimanuk-ketapang-per-1-oktober-2022) (2022) |
| Aomori – Hakodate | [Tsugaru Kaikyo Ferry](https://monomoney-living.com/tsugaru-kaikyo-ferry-2026/) |
| Nice – Corse | [Direct Ferries](https://www.directferries.fr/nice_bastia_ferry.htm) · [AFerry](https://www.aferry.com/fr-fr/nice-bastia/) · [Ulysse](https://ulysse.com/news/corse-sans-avion-ferry-train-guide-2026) |
| Le Pirée – Mykonos | [Ferryhopper](https://www.ferryhopper.com/en/ferry-routes/direct/piraeus-athens-to-mykonos) |

Frontières tenues pour fermées aux voyageurs :
[Maroc – Algérie](https://observalgerie.com/2026/12/25/faits-divers/algerie-maroc-la-frontiere-terrestre-rouverte-temporairement-voici-pourquoi-93/) ·
[Thaïlande – Cambodge](https://lepetitjournal.com/cambodge/thailande-cambodge-frontieres-fermees-mais-cooperation-policiere-renforcee-422412) ·
[Finlande – Russie](https://stm.fi/en/web/intermin/current-issues/situation-at-the-eastern-border) ·
[Azerbaïdjan](https://oc-media.org/azerbaijan-extends-covid-land-border-closure-until-summer-2026)

Trains qui ne circulent pas :
[Budapest – Belgrade](https://vozovi.rs/en/vodic/voz-beograd-budimpesta) ·
[Sofia – Thessalonique](https://www.novinite.com/articles/236754/Regular+Rail+Service+Between+Sofia+and+Thessaloniki+to+Resume+After+9+Years) ·
[les Météores](https://everyrail.com/greece/kalambaka/), où un car remplace le train

Le bac du détroit de Magellan n'a pas de tarif récent : il ne compte que pour sa
durée.

## Trajets : durées

Méthode et écarts : `apps/web/scripts/chemins.md`. Relevé de janvier 2027.

**Vitesse moyenne sur route, par pays** : Moszoro et Soto,
[Road Quality and Mean Speed Score](https://www.imf.org/en/publications/wp/issues/2022/05/20/road-quality-and-mean-speed-score-518200),
Fonds monétaire international, WP/22/95 (162 pays).

**Horaires ouverts** :
[SNCF](https://www.data.gouv.fr/datasets/horaires-sncf) (ODbL) ·
[Eurostar](https://www.data.gouv.fr/datasets/eurostar-gtfs-plan-de-transport-et-temps-reel) (Licence Ouverte 2.0) ·
[Deutsche Bahn, par gtfs.de et DELFI](https://gtfs.de/de/feeds/de_fv/) (CC BY 4.0) ·
[Renfe](https://data.renfe.com/dataset/horarios-de-alta-velocidad-larga-distancia-y-media-distancia) (CC BY 4.0) ·
[Comboios de Portugal](https://publico.cp.pt/gtfs/gtfs.zip) (fichier public, licence non précisée).
Seuls des temps de parcours arrondis en sont tirés.

**Temps annoncés** :

| Lignes | Source |
|---|---|
| Madrid – Barcelone, plus lente depuis février 2026 | [CNMC](https://www.cnmc.es/sites/default/files/7006849.pdf) |
| Italie | [Trenitalia](https://www.trenitalia.com/it/frecciarossa/collegamenti-frecciarossa.html) · [CFF](https://www.sbb.ch/en/leisure-holidays/destinations/destinations-europe/italy/frecce.html) |
| Royaume-Uni | [Trainline](https://www.thetrainline.com/livetimes/en) · [Visit London](https://www.visitlondon.com/traveller-information/travel-to-london/trains-to-london) |
| Autriche et voisins | [ÖBB](https://www.oebb.at/en/neuigkeiten/fahrplan-2027) · [Seat 61](https://seat61.com/trains-and-routes/vienna-to-budapest-by-train.htm) |
| Berlin – Hanovre, fermée jusqu'en décembre 2027 | [InFranken](https://www.infranken.de/deutschland/bahn-saniert-strecke-berlin-lehrte-14-monate-vollsperrung-art-6400189) |
| Pologne | [TVP](https://www.tvp.info/96991120/nowy-rozklad-jazdy-pkp-intercity-20262027-od-13-grudnia-nowe-polaczenia-krotsze-czasy-przejazdow-i-utrudnienia-na-kolei) |
| Suède, Danemark, Norvège | [Seat 61](https://www.seat61.com/international-trains/trains-from-Stockholm) |
| Roumanie, Croatie | [Eurail](https://www.eurail.com/en/plan-your-trip/trip-ideas/top-destinations/romania-train) · [Rail.cc](https://rail.cc/train/split-to-bucharest) |
| Turquie | [Türkiye Today](https://www.turkiyetoday.com/nation/ankara-istanbul-high-speed-train-journey-to-be-cut-by-30-minutes-3221672) |
| Maroc | [Hespress](https://fr.hespress.com/30451-al-boraq-ce-quil-faut-savoir-sur-la-l.html) |
| Japon | [Nippon.com](https://www.nippon.com/en/features/h00077/) |
| Corée du Sud | [National Geographic](https://www.nationalgeographic.com/travel/article/how-to-travel-around-south-korea-by-train) |
| Chine | [Trip.com](https://uk.trip.com/blog/bullet-train-china-routes/) |
| Thaïlande, Malaisie | [Train36](https://www.train36.com/bangkok-to-chiang-mai-train.html) · [Train36](https://www.train36.com/ets-kl-sentral-to-jb-sentral.html) |
| Ouzbékistan | [Advantour](https://www.advantour.com/uzbekistan/trains/afrosiyob.htm) |
| Géorgie, Arménie | [Advantour](https://www.advantour.com/georgia/trains/timetable.htm) · [Wander-Lush](https://wander-lush.org/train-from-tbilisi-to-yerevan/) |
| Delhi – Varanasi | [Business Today](https://businesstoday.in/latest/trends/photo/8-vande-bharat-trains-that-depart-in-the-morning-and-arrive-by-evening-a-complete-guide-546980-2026-08-03) |
| Viêt Nam, Laos, Kenya | Seat 61 : [Viêt Nam](https://www.seat61.com/vietnam.htm) · [Laos](https://www.seat61.com/Laos.htm) · [Kenya](https://www.seat61.com/kenya.htm) |
| Égypte | [Rome2Rio](https://www.rome2rio.com/Train/Cairo/Luxor) · [trains-couchettes](https://vacationsinegypt.com/watania-sleeping-train) |
| Algérie | [Mediaterranée](https://www.mediaterranee.com/guides/train-en-algerie-sntf-lignes-horaires-prix-et-achat-du-billet) |
| Boston – New York – Washington | [NerdWallet](https://www.nerdwallet.com/travel/learn/acela-vs-northeast-regional) |
| New York – Montréal, New York – Toronto | [Adirondack](https://travelswithkev.com/amtrak-adirondack-schedule/) · [Maple Leaf](https://content.amtrak.com/content/timetable/Maple%20Leaf.pdf) |
| Montréal – Toronto, Montréal – Ottawa | [Wanderu](https://www.wanderu.com/en-ca/train/ca-on/toronto/ca-qc/montreal/) |
| Vols | [Où et quand](https://www.ou-et-quand.net/preparer-son-voyage/corse/duree-vol/) · [Liligo](https://www.liligo.fr/vol-paris-bangkok_par-bkk.html) |

Restent des temps usuels, non relevés, à vérifier en premier au prochain
passage : le reste de l'Inde, Java, l'Australie, l'Éthiopie, Taïwan, et les
lignes américaines du centre et de l'ouest.

Au Sri Lanka, [plus aucun train ne monte de Colombo ni de Kandy à Ella](https://byc.lk/colombo-kandy-ella-train-status-2026)
depuis le cyclone Ditwah, et aucune date de reprise n'est fixée ; seul le tronçon
des collines, [de Nanu Oya à Badulla](https://www.thesrilankaguides.com/news/2026-06-20-hill-country-train-restores-nanu-oya-badulla-link-on-20-june/),
a rouvert le 20 juin 2026. Tripora ne propose donc pas le train pour s'y rendre.

## Données

| Donnée | Source |
|---|---|
| Position des lieux du carnet | OpenStreetMap, par [QLever](https://qlever.dev/osm-planet) et Nominatim ; Wikidata (CC0) |
| Jours fériés | [vacanza/holidays](https://github.com/vacanza/holidays) (MIT) |
| Noms des régions | Wikidata (CC0) |
| Noms des villes, des ports et des aéroports | recoupés avec le [CLDR](https://cldr.unicode.org/) d'Unicode et Wikidata (CC0) |
| Mers, îles et côtes | [Natural Earth](https://www.naturalearthdata.com/) (domaine public), voir `apps/web/scripts/chemins.md` |
| Température de la mer | NOAA OISST, voir `apps/web/scripts/mer.md` |
| Articles de Wikipédia | `apps/web/scripts/relever-les-articles.ts` |
