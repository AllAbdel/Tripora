# D'où viennent les faits vérifiés

Relevé des 30 décembre 2026 au 1er janvier 2027. Un conseil de voyage vieillit :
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
| Vols | [Où et quand](https://www.ou-et-quand.net/preparer-son-voyage/corse/duree-vol/) · [Liligo](https://www.liligo.fr/vol-paris-bangkok_par-bkk.html) |

Les autres lignes (Canada, États-Unis, Inde, Viêt Nam, Égypte, Sri Lanka…) sont
des temps usuels, non relevés : à vérifier en premier au prochain passage.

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
