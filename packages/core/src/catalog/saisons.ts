import { targetMonth } from '../dates.js';
import type { Poi } from '../places.js';
import { localeActive } from '../regional.js';
import type { TripConstraints } from '../types.js';

/**
 * Quand les idées du carnet sont vraiment possibles.
 *
 * Le carnet disait ce qu'il y a à faire, jamais quand : un programme de
 * janvier à Interlaken proposait le Harder Kulm, dont le funiculaire s'arrête
 * fin novembre, et un séjour de juillet à Kiruna une nuit d'aurores boréales
 * sous le soleil de minuit. Ce module le dit, et le programme, « À faire » et
 * « Découvrir » s'en servent.
 *
 * Une saison s'écrit :
 *
 *  - `'26/3-28/11'` : au jour près, quand l'exploitant publie ses dates ;
 *  - `'4-10'` : d'avril à octobre, quand il n'y a qu'un usage ;
 *  - `'5'` : en mai ;
 *  - plusieurs périodes se suivent, séparées par une virgule, et une période
 *    peut enjamber le nouvel an (`'11-3'`).
 *
 * Les dates bougent de quelques jours d'une année à l'autre : celles-ci sont
 * les dernières annoncées au 1er janvier 2027, pour 2027 quand elles étaient
 * connues. Les sources sont dans `docs/SOURCES.md`, « Saisons du carnet ».
 *
 * Ce qui n'est pas ici est possible toute l'année, ou n'a pas de saison connue.
 * Ne rien dire vaut mieux qu'écarter à tort : un lieu ouvert quelques jours par
 * semaine l'hiver, une promenade moins belle sous la pluie n'ont pas d'entrée.
 */
export const SAISONS: Readonly<Record<string, string>> = {
  // --- France --------------------------------------------------------------
  'paris/giverny': '1/4-1/11',
  'chamonix/aiguille-midi': '19/12-1/11',
  'chamonix/mer-de-glace': '19/12-1/11',
  'chamonix/brevent': '12/12-15/4,13/6-20/9',
  'chamonix/lac-blanc': '15/6-15/10',
  'chamonix/tmb': '15/6-30/9,12/12-29/3',
  'annecy/gorges-fier': '15/3-15/10',
  'biarritz/rhune': '28/3-1/11',
  'biarritz/surf': '4-10',
  'la-rochelle/fort-boyard': '5/4-2/11',
  'honfleur/boudin': '2-12',
  'carcassonne/canal-carcassonne': '4-10',
  'pau/ossau': '8/5-3/10',
  'arcachon/ile-oiseaux': '4-10',
  'porto-vecchio/lavezzi': '4-10',
  'lourdes/pic-jer': '27/3-1/11',
  'lourdes/betharram': '4-10',
  'lourdes/pont-espagne': '5-10',
  'sarlat/canoe': '4-9',
  'sarlat/padirac': '27/3-3/11',
  'auvergne/vulcania': '25/3-1/11',
  'auvergne/lemptegy': '10/2-3/11',
  'saint-pierre-et-miquelon/baleines': '6-9',
  'saint-pierre-et-miquelon/langlade': '6-9',
  'saint-pierre-et-miquelon/grand-colombier': '6-9',

  // --- Italie --------------------------------------------------------------
  'cinque-terre/bateau': '28/3-2/11',
  'cinque-terre/portovenere': '28/3-2/11',
  'verone/opera-arenes': '11/6-11/9',
  'genes/portofino': '4-10',
  'come/villa-carlotta': '20/3-1/11',
  'come/balbianello': '15/3-10/1',
  'lac-de-garde/monte-baldo': '4/4-1/11,26/12-21/2',
  'lac-de-garde/gardaland': '28/3-1/11,1/12-6/1',
  'lac-de-garde/sigurta': '7/3-15/11',
  'amalfi/capri': '4-10',
  'ischia/mortella': '2/4-3/11',
  'ischia/poseidon': '4-10',
  'taormine/alcantara': '4-10',
  'olbia/tavolara': '5-10',
  'olbia/maddalena': '4-10',
  'dolomites/tre-cime': '6-10',
  'dolomites/seceda': '22/5-2/11,5/12-7/4',
  'dolomites/pordoi': '23/5-2/11,22/12-7/4',
  'dolomites/alpe-siusi': '15/5-5/11,5/12-7/4',
  'rimini/riccione': '6-9',

  // --- Espagne, Portugal ---------------------------------------------------
  'ibiza/clubs': '6-10',
  'majorque/soller': '1/2-22/11',
  'minorque/port-mahon': '5-10',
  'minorque/cova-xoroi': '4-10',
  'cordoue/patios': '5',
  'costa-brava/kayak': '4-10',
  'costa-brava/medes': '4-10',
  'asturies/tito-bustillo': '3-10',
  'andorre/grandvalira': '12-4',
  'vigo/cies': '15/5-30/9',
  'algarve/benagil': '4-10',
  'douro/rabelo': '3-11',
  'acores/baleines': '4-10',
  'nazare/vagues': '10-3',

  // --- Suisse, Autriche, Allemagne, Pays-Bas -------------------------------
  'interlaken/harder-kulm': '26/3-28/11',
  'interlaken/lauterbrunnen': '1/4-8/11',
  'interlaken/brienz': '3/4-31/10',
  'zermatt/cinq-lacs': '6-9',
  'zermatt/pont-kuonen': '1/6-27/10',
  'lugano/monte-bre': '14/2-6/1',
  'lugano/san-salvatore': '5/12-8/11',
  'bale/rhin-nage': '6-9',
  'saint-moritz/muottas-muragl': '19/12-4/4,5/6-24/10',
  'saint-moritz/diavolezza': '19/12-15/11',
  'lucerne/lac-lucerne': '5-10',
  'lucerne/pilate': '11/5-29/11',
  'salzbourg/eisriesenwelt': '1/5-1/11',
  'hallstatt/dachstein': '1/5-1/11',
  'dresde/vapeur': '25/3-31/10',
  'munich/biergarten': '4-10',
  'cologne/phantasialand': '28/3-24/1',
  'amsterdam/keukenhof': '18/3-9/5',

  // --- Îles Britanniques ---------------------------------------------------
  'oxford/punt': '15/3-15/10',
  'cork/spike-island': '2-11',
  'falaises-de-moher/inisheer': '3-10',
  'jersey/elizabeth': '3-10',
  'ile-de-man/snaefell': '28/3-1/11',
  'ile-de-man/calf': '4-9',
  'shetland/mousa': '1/4-15/9',
  'shetland/sumburgh': '5-8',

  // --- Pays nordiques, Arctique --------------------------------------------
  'reykjavik/aurores': '9-4',
  'tromso/aurores': '9-3',
  'tromso/chiens': '12-4',
  'rovaniemi/aurores': '25/8-5/4',
  'rovaniemi/traineau': '12-4',
  'lofoten/aurores': '9-3',
  'lofoten/reine': '5-10',
  'kiruna/aurores': '9-3',
  'kiruna/chiens': '12-4',
  'groenland/aurores': '9-4',
  'groenland/fjord': '5-10',
  'svalbard/nuit-polaire': '11-1',
  'svalbard/pyramiden': '5-9',
  'svalbard/glacier': '6-9',
  'copenhague/tivoli': '20/3-3/1',
  'goteborg/liseberg': '18/4-3/1',
  'tampere/sarkanniemi': '1/5-15/9',
  'turku/archipel': '8/5-13/9',
  'turku/moumines': '15/6-19/8',
  'aland/pommern': '5-9',
  'aland/velo': '5-9',
  'alesund/geiranger': '4-10',
  'alesund/runde': '15/4-5/8',
  'alesund/trollstigen': '15/5-31/10',
  'stavanger/preikestolen': '4-10',
  'stavanger/kjerag': '1/6-30/9',
  'bergen/fantoft': '15/5-15/9',
  'akureyri/baleines': '3-11',
  'akureyri/jardin': '6-9',
  'feroe/mykines': '1/5-31/8',

  // --- Europe centrale et orientale, Balkans -------------------------------
  'cesky-krumlov/vltava': '5-9',
  'bled/vintgar': '4-10',
  'hautes-tatras/popradske': '1/5-15/12',
  'masurie/krutynia': '5-9',
  'masurie/mikolajki': '5-9',
  'balaton/siofok': '6-8',
  'bansko/vihren': '6-10',
  'sibiu/transfagarasan': '7-10',
  'berat/osum': '3-10',
  'kazbegi/juta': '6-10',
  'dubrovnik/srd': '23/3-30/11',
  'dubrovnik/lokrum': '4-10',
  'dubrovnik/kayak': '4-10',
  'dubrovnik/elaphites': '4-10',
  'split/hvar': '4-10',
  'hvar/lavande': '6-7',
  'hvar/nuit': '6-9',
  'hvar/grotte-bleue': '5-10',
  'hvar/pakleni': '5-10',
  'zadar/kornati': '5-10',
  'kotor/baie-bateau': '4-10',
  'kotor/lovcen': '11/4-15/11',
  'budva/nuit': '6-9',

  // --- Grèce, Turquie, Chypre ----------------------------------------------
  'santorin/caldeira': '4-10',
  'mykonos/delos': '1/4-30/11',
  'mykonos/paradise': '5-9',
  'paros/antiparos': '4-10',
  'paros/despotiko': '5-10',
  'milos/kleftiko': '5-10',
  'crete-heraklion/spinalonga': '5/4-31/10',
  'crete-la-canee/samaria': '1/5-31/10',
  'crete-la-canee/balos': '4-10',
  'rhodes/papillons': '6-9',
  'rhodes/symi': '4-10',
  'zakynthos/grottes-bleues': '5-10',
  'zakynthos/tortues': '5-10',
  'zakynthos/marathonisi': '5-10',
  'kos/nisyros': '4-10',
  'skiathos/alonissos': '5-10',
  'skiathos/lalaria': '5-10',
  'bodrum/gulet': '5-10',
  'bodrum/nuit': '6-9',
  'fethiye/parapente': '4-11',
  'fethiye/saklikent': '4-10',
  'fethiye/papillons': '4-10',
  'chypre-paphos/akamas': '4-10',
  'chypre-larnaca/lac-sale': '11-3',

  // --- Asie, Moyen-Orient --------------------------------------------------
  'lombok/rinjani': '1/4-31/12',
  'phuket/similan': '15/10-15/5',
  'koh-samui/ang-thong': '16/12-31/10',
  'koh-chang/parc-marin': '11-5',
  'sendai/zao': '25/4-5/11',
  'harbin/glace': '20/12-25/2',
  'agra/keoladeo': '8-3',
  'goa/dudhsagar': '10-5',
  'goa/palolem': '10-5',
  'kerala/cherai': '10-5',
  'pokhara/parapente': '9-5',
  'rishikesh/rafting': '20/9-30/6',
  'leh-ladakh/nubra': '5-10',
  'leh-ladakh/pangong': '5-10',
  'vang-vieng/montgolfiere': '10-4',
  'sigiriya/minneriya': '7-10',
  'galle/mirissa': '12-4',
  'sundarbans/safari': '1/9-31/5',
  'sundarbans/tigre': '1/9-31/5',
  'sundarbans/kotka': '1/9-31/5',
  'sundarbans/dauphins': '1/9-31/5',
  'dubai/miracle-garden': '8/10-31/5',
  'dubai/ras-al-khor': '11-3',
  'riyad/boulevard-world': '30/10-2/5',
  'alula/montgolfiere': '10-4',
  'salalah/darbat': '6-9',

  // --- Afrique -------------------------------------------------------------
  'victoria-falls/devils-pool': '15/8-15/1',
  'livingstone/devils-pool': '15/8-15/1',
  'zanzibar/paje': '6-9,12-3',
  'djibouti/requins': '11-2',
  'kribi/ebodje': '10-3',
  'ouidah/vodoun': '8/1-12/1',
  'cap-vert/kitesurf': '11-5',
  'djerba/flamants': '11-3',
  'eswatini/umhlanga': '20/8-10/9',

  // --- Amérique du Nord ----------------------------------------------------
  'new-york/coney-island': '28/3-31/10',
  'boston/fenway': '4-9',
  'boston/baleines': '15/5-15/11',
  'chicago/croisiere-architecture': '15/3-22/11',
  'toronto/iles': '5-10',
  'vancouver/deep-cove': '4-10',
  'montreal/canal-lachine': '4-10',
  'terre-neuve/witless-bay': '14/5-20/9',
  'terre-neuve/icebergs': '4-6',
  'los-cabos/baleines-cabo': '15/12-15/4',
  'los-cabos/san-jose': '11-6',
  'denver/red-rocks': '4-10',
  'denver/georgetown': '20/3-3/1',
  'austin/chauves-souris': '3-10',
  'banff/moraine': '1/6-11/10',
  'banff/minnewanka': '7/5-11/10',
  'yellowstone/old-faithful': '16/4-31/10,16/12-7/3',
  'yellowstone/grand-prismatic': '16/4-31/10',
  'yellowstone/artist-point': '16/4-31/10,16/12-7/3',
  'yellowstone/west-thumb': '14/5-31/10',
  'yosemite/glacier-point': '5-10',
  'yosemite/tuolumne': '6-10',
  'yosemite/half-dome': '22/5-13/10',
  'utah-parcs/narrows': '6-10',
  'sedona/slide-rock': '5-9',
  'alaska/portage': '11/5-16/9',
  'alaska/flattop': '5-9',
  'alaska/alyeska': '22/5-12/10,25/11-15/4',
  'maui/baleines': '12-4',
  'whistler/vtt': '5-10',
  'whistler/joffre': '11/5-25/10',
  'whistler/peak2peak': '25/11-18/4,16/5-7/9',
  'yellowknife/aurores': '25/8-30/4',
  'yellowknife/route-glace': '25/12-15/4',
  'baja-la-paz/requins': '10-4',
  'baja-la-paz/islotes': '1/9-31/5',

  // --- Amérique latine, Caraïbes -------------------------------------------
  'lencois-maranhenses/lagoa-azul': '5-9',
  'lencois-maranhenses/lagoa-bonita': '5-9',
  'lencois-maranhenses/santo-amaro': '5-9',
  'lencois-maranhenses/survol': '5-9',
  'manaus/igapo': '4-8',
  'patagonie/el-chalten': '10-4',
  'ushuaia/esmeralda': '11-4',
  'torres-del-paine/base-torres': '9-4',
  'torres-del-paine/kayak': '10-4',
  'uyuni/coucher-miroir': '1-3',
  'uyuni/incahuasi': '4-11',
  'titicaca/candelaria': '1/2-15/2',
  'tobago/tortues': '3-8',
  'providenciales/baleines': '1-4',
  'encarnacion/carnaval': '1-2',

  // --- Océanie -------------------------------------------------------------
  'rarotonga/baleines': '7-10',
  'tonga/baleines': '7-10',
  'niue/baleines': '7-10',
  'atauro/baleines': '10-12',
  'fiordland/kepler': '11-4',
  'fiordland/manapouri': '10-4',
};

/** L'après-midi doit être au moins aussi doux pour une journée de plage. */
export const SEUIL_DE_PLAGE_C = 19;

/**
 * Les plages où l'on va pour se baigner : les mois où l'après-midi atteint
 * dix-neuf degrés en moyenne, d'après les normales de la destination.
 *
 * Seules y figurent celles dont on attend du soleil : un village de pêcheurs,
 * une promenade de bord de mer, une plage de sable noir battue par les vagues
 * ou une colonie de manchots se visitent aussi l'hiver. Un test refait le
 * calcul (`apps/web/src/seo/saisons.test.ts`) : la table ne peut pas s'écarter
 * du climat affiché sur la fiche.
 */
export const BAIGNADES: Readonly<Record<string, string>> = {
  'nice/villefranche': '5-10',
  'bastia/saint-florent': '5-10',
  'porto-vecchio/palombaggia': '4-10',
  'cinque-terre/monterosso': '5-10',
  'palerme/mondello': '4-11',
  'taormine/isola-bella': '5-10',
  'agrigente/san-leone': '4-11',
  'cagliari/chia': '4-11',
  'alghero/mugoni': '4-11',
  'olbia/costa-smeralda': '4-11',
  'lecce/grotta-poesia': '4-11',
  'rimini/plage': '5-10',
  'barcelone/barceloneta': '4-11',
  'valence/malvarrosa': '3-11',
  'alicante/tabarca': '3-11',
  'murcie/mar-menor': '2-11',
  'majorque/calo-moro': '4-11',
  'minorque/macarella': '4-11',
  'ibiza/cala-comte': '4-11',
  'ibiza/formentera': '4-11',
  'formentera/illetes': '5-11',
  'formentera/cala-saona': '5-11',
  'madere/porto-santo': '4-11',
  'vienne/donauinsel': '5-9',
  'berlin/wannsee': '5-9',
  'zurich/limmat': '6-9',
  'riga/jurmala': '6-9',
  'parnu/plage': '6-9',
  'novi-sad/strand': '5-10',
  'ohrid/baignade': '5-9',
  'split/zlatni-rat': '5-10',
  'pula/kamenjak': '5-10',
  'budva/mogren': '5-10',
  'saranda/ksamil': '4-10',
  'corfou/paleokastritsa': '4-10',
  'kefalonia/myrtos': '4-11',
  'skiathos/koukounaries': '5-10',
  'lesbos/skala-eresou': '4-11',
  'naxos/plaka': '4-11',
  'paros/kolymbithres': '4-11',
  'kos/kefalos': '4-11',
  'rhodes/anthony-quinn': '3-11',
  'crete-la-canee/elafonissi': '4-11',
  'antalya/konyaalti': '3-11',
  'fethiye/oludeniz': '3-11',
  'chypre-larnaca/nissi': '3-12',
  'malte/lagon-bleu': '4-11',
  'gozo/ramla': '5-11',
  'gozo/comino': '5-11',
  'hammamet/plage': '3-11',
  'oran/andalouses': '3-11',
  'charleston/folly-beach': '3-11',
};

/** Un arrêt annoncé, en dates ISO, bornes comprises. */
export type Arret = readonly [du: string, au: string];

/**
 * Les arrêts annoncés, datés, de ce qui marche le reste du temps : des travaux
 * sur un train à crémaillère, un funiculaire, un téléphérique. Une entrée
 * périmée ne gêne personne : elle ne concerne plus aucune date à venir.
 */
export const ARRETS: Readonly<Record<string, readonly Arret[]>> = {
  'turin/superga': [['2026-11-23', '2027-03-25']],
  'montreux/rochers-naye': [['2027-04-01', '2027-05-21']],
  'heidelberg/konigstuhl': [['2027-10-04', '2028-04-07']],
  // Le train, cinq jours à chaque fois ; puis les cabines, qui ne remontent
  // jusqu'à Kuranda que le 7 décembre.
  'cairns/kuranda': [
    ['2027-05-10', '2027-05-14'],
    ['2027-06-07', '2027-06-11'],
    ['2027-07-19', '2027-12-06'],
  ],
};

/** Ce qu'il faut savoir d'un lieu pour connaître sa saison. */
export type LieuDeSaison = Pick<Poi, 'id'> & Partial<Pick<Poi, 'category' | 'lat'>>;

/**
 * Ce qu'on sait des jours d'un voyage.
 *
 * `fixes` : le groupe y sera tous ces jours-là. Sinon il ne sait que le mois,
 * ou la fenêtre, et son séjour tombera quelque part dedans.
 */
export interface DatesDuVoyage {
  jours: readonly string[];
  fixes: boolean;
}

/** Une période de l'année, bornes comprises, en « mois × 100 + jour ». */
type Periode = readonly [du: number, au: number];

/** « 26/3 » → 326 ; « 4 » → 401 au début d'une période, 431 à la fin. */
function borne(texte: string, fin: boolean): number {
  const [premier = 0, second] = texte.split('/').map(Number);
  return second === undefined ? premier * 100 + (fin ? 31 : 1) : second * 100 + premier;
}

/** Les périodes d'une saison : « 12/12-15/4,13/6-20/9 » en compte deux. */
function lireLaSaison(saison: string): Periode[] {
  return saison.split(',').map((periode) => {
    const [du = '', au = du] = periode.split('-');
    return [borne(du, false), borne(au, true)];
  });
}

/** Une période dont la fin précède le début enjambe le nouvel an. */
const comprend = ([du, au]: Periode, jour: number): boolean =>
  du <= au ? jour >= du && jour <= au : jour >= du || jour <= au;

const LONGUEUR_DES_MOIS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

/** Combien de jours la saison couvre, mois par mois. */
function joursParMois(periodes: readonly Periode[]): number[] {
  return LONGUEUR_DES_MOIS.map((longueur, mois) => {
    let jours = 0;
    for (let jour = 1; jour <= longueur; jour += 1) {
      if (periodes.some((periode) => comprend(periode, (mois + 1) * 100 + jour))) jours += 1;
    }
    return jours;
  });
}

/** Un mois compte quand on y a huit jours : sur une semaine prise au hasard, près d'une chance sur deux. */
const JOURS_POUR_UN_MOIS = 8;

/** Le même compte pour une saison très courte : la fête du vodoun ne dure que cinq jours. */
const joursVoulus = (parMois: readonly number[]): number =>
  Math.min(JOURS_POUR_UN_MOIS, Math.ceil(parMois.reduce((somme, jours) => somme + jours, 0) / 2));

/**
 * Les mois de plage d'après la seule latitude, pour les plages relevées sur
 * OpenStreetMap : elles n'ont ni texte ni climat à elles. C'est grossier, et
 * ça suffit pour ne pas envoyer un groupe se baigner à Copenhague en janvier.
 */
function saisonDUnePlage(lat: number): string | undefined {
  if (lat >= 0) {
    if (lat < 28) return undefined;
    if (lat < 35) return '4-11';
    if (lat < 42) return '5-10';
    return lat < 48 ? '6-9' : '6-8';
  }
  if (lat > -28) return undefined;
  return lat > -35 ? '10-4' : '12-3';
}

/** L'identifiant du carnet : un lieu du programme le porte derrière « activite: ». */
const cle = (lieu: LieuDeSaison): string => lieu.id.replace(/^activite:/, '');

function saisonDe(lieu: LieuDeSaison): string | undefined {
  if (lieu.id.startsWith('osm:')) {
    return lieu.category === 'plage' && lieu.lat !== undefined ? saisonDUnePlage(lieu.lat) : undefined;
  }
  return SAISONS[cle(lieu)] ?? BAIGNADES[cle(lieu)];
}

/** Ce lieu est-il possible ce jour-là (« 2027-01-15 ») ? */
export function ouvertLe(lieu: LieuDeSaison, jour: string): boolean {
  if ((ARRETS[cle(lieu)] ?? []).some(([du, au]) => jour >= du && jour <= au)) return false;
  const saison = saisonDe(lieu);
  const quantieme = Number(jour.slice(5, 7)) * 100 + Number(jour.slice(8, 10));
  return saison === undefined || lireLaSaison(saison).some((periode) => comprend(periode, quantieme));
}

/**
 * Le groupe peut-il y aller pendant son voyage ?
 *
 * Un seul jour suffit quand les dates sont fixées : le programme choisira
 * celui-là. Quand on ne connaît que le mois, il en faut assez pour que ce soit
 * probable : l'aiguille du Midi ouvre le 1er novembre, ce qui n'en fait pas
 * une idée de novembre.
 */
export function estPossible(lieu: LieuDeSaison, dates: DatesDuVoyage | null): boolean {
  if (!dates) return true;
  const saison = saisonDe(lieu);
  if (saison === undefined && !ARRETS[cle(lieu)]) return true;
  const voulus = dates.fixes
    ? 1
    : Math.min(dates.jours.length, saison ? joursVoulus(joursParMois(lireLaSaison(saison))) : JOURS_POUR_UN_MOIS);
  return dates.jours.filter((jour) => ouvertLe(lieu, jour)).length >= voulus;
}

/** Les mois d'une activité du carnet (`[[4, 10]]` : d'avril à octobre) ; rien quand elle se fait toute l'année. */
export function moisDeLaSaison(lieu: LieuDeSaison): (readonly [du: number, au: number])[] {
  const saison = SAISONS[cle(lieu)] ?? BAIGNADES[cle(lieu)];
  if (!saison) return [];
  const jours = joursParMois(lireLaSaison(saison));
  const bons = jours.map((nombre) => nombre >= joursVoulus(jours));
  const plages: [number, number][] = [];
  // Partir d'un mois fermé garde d'un seul tenant une saison qui enjambe le
  // nouvel an. S'il n'y en a pas, il n'y a rien à dire.
  const ferme = bons.indexOf(false);
  if (ferme < 0) return [];
  for (let pas = 1; pas < 12; pas += 1) {
    const mois = (ferme + pas) % 12;
    if (!bons[mois]) continue;
    const derniere = plages.at(-1);
    if (derniere && bons[(mois + 11) % 12]) derniere[1] = mois + 1;
    else plages.push([mois + 1, mois + 1]);
  }
  return plages;
}

/** « Avril – octobre », dans la langue demandée ; vide quand l'idée vaut toute l'année. */
export function direLaSaison(lieu: LieuDeSaison, locale: string = localeActive()): string {
  const format = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' });
  const nom = (mois: number) => format.format(new Date(Date.UTC(2024, mois - 1, 15)));
  const trait = /^ja/.test(locale) ? '～' : ' – ';
  const texte = moisDeLaSaison(lieu)
    .map(([du, au]) => (du === au ? nom(du) : `${nom(du)}${trait}${nom(au)}`))
    .join(/^ar/.test(locale) ? '، ' : ', ');
  return texte.charAt(0).toLocaleUpperCase(locale) + texte.slice(1);
}

/**
 * L'arrêt à annoncer : celui qui tombe pendant le voyage ou, tant qu'on n'en
 * connaît pas les dates, le prochain.
 */
export function arretAnnonce(
  lieu: LieuDeSaison,
  dates: DatesDuVoyage | null,
  maintenant: Date = new Date(),
): Arret | undefined {
  const aujourdhui = maintenant.toISOString().slice(0, 10);
  return ARRETS[cle(lieu)]?.find(([du, au]) =>
    dates ? dates.jours.some((jour) => jour >= du && jour <= au) : au >= aujourdhui,
  );
}

/** « 23 novembre 2026 – 25 mars 2027 », « 1er avril – 21 mai 2027 ». */
export function direLArret([du, au]: Arret, locale: string = localeActive()): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .formatRangeToParts(new Date(du), new Date(au))
    .map(({ type, value }) => (type === 'day' && value === '1' && /^fr/.test(locale) ? '1er' : value))
    .join('');
}

/** Un an : au-delà, une fenêtre de départ ne départage plus rien. */
const JOURS_AU_PLUS = 366;

/** Les jours de `du` à `au`, bornes comprises ; aucun si la date est illisible. */
function joursDe(du: string, au: string, auPlus = JOURS_AU_PLUS): string[] {
  const jour = new Date(`${du}T00:00:00Z`);
  const jours: string[] = [];
  while (jours.length < auPlus && !Number.isNaN(jour.getTime())) {
    const iso = jour.toISOString().slice(0, 10);
    if (iso > au) break;
    jours.push(iso);
    jour.setUTCDate(jour.getUTCDate() + 1);
  }
  return jours;
}

const SANS_FIN = '9999-12-31';

/** Les jours où le voyage peut tomber ; rien tant que le groupe n'a pas parlé de dates. */
export function datesDuVoyage(
  constraints: TripConstraints,
  maintenant: Date = new Date(),
): DatesDuVoyage | null {
  const { dateMode, startDate, endDate, windowStart, windowEnd, durationDays } = constraints;
  if (dateMode === 'exact' && startDate) {
    const jours = endDate ? joursDe(startDate, endDate) : joursDe(startDate, SANS_FIN, durationDays);
    if (jours.length > 0) return { jours, fixes: true };
  }
  if (dateMode === 'window' && windowStart && windowEnd) {
    const jours = joursDe(windowStart, windowEnd);
    if (jours.length > 0) return { jours, fixes: false };
  }
  const mois = targetMonth(constraints);
  if (mois === undefined) return null;
  // Un mois déjà passé, c'est celui de l'an prochain.
  const annee = maintenant.getFullYear() + (mois <= maintenant.getMonth() ? 1 : 0);
  const debut = `${annee}-${String(mois).padStart(2, '0')}`;
  return { jours: joursDe(`${debut}-01`, `${debut}-31`), fixes: false };
}
