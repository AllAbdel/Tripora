/**
 * Les mers qui barrent la route, et par où l'on passe.
 *
 * Une estimation de trajet fondée sur la seule distance proposait le car de
 * Paris à Tunis et le train de Nice à Ajaccio. Ces tables disent ce qui manque
 * à une ligne droite : les îles sans pont ni tunnel, les mers et les frontières
 * fermées qu'une route ne franchit pas, les passages qui existent vraiment, et
 * les lignes de ferry régulières.
 *
 * Tracés volontairement grossiers, au milieu de l'eau. Ils sont vérifiés contre
 * les contours de Natural Earth (domaine public) : pour chaque départ et chaque
 * destination à moins de 1 600 km, le chemin trouvé ici est comparé au plus
 * court chemin sur une grille de terre au dixième de degré (méthode et écarts
 * dans `apps/web/scripts/chemins.md`).
 */

/** [sud, ouest, nord, est], en degrés. */
export type Boite = readonly [number, number, number, number];
/** [latitude, longitude], en degrés. */
export type Sommet = readonly [number, number];

/**
 * Les terres où l'on n'arrive ni par la route ni par le rail. La première boîte
 * qui contient le point l'emporte : les petites îles passent donc avant leurs
 * grandes voisines. Tout le reste est « le continent ».
 *
 * Ne figurent pas ici les îles reliées par un pont ou une chaussée : Djerba,
 * Bahreïn, Singapour, Phuket, Penang, Skye, Key West, Copenhague…
 */
export const TERRES: readonly (readonly [nom: string, ...boites: Boite[]])[] = [
  // Europe de l'Ouest et du Nord
  ['jersey', [49.15, -2.27, 49.28, -1.98]],
  ['guernesey', [49.4, -2.7, 49.52, -2.48]],
  ['ile-de-man', [54.03, -4.87, 54.43, -4.28]],
  ['irlande', [51.35, -10.75, 55.45, -5.42]],
  ['shetland', [59.8, -2.15, 60.9, -0.7]],
  ['grande-bretagne', [49.9, -6.45, 50.9, 1.0], [50.9, -6.5, 51.5, 1.5], [51.5, -7.8, 58.8, 1.85]],
  ['islande', [63.3, -24.65, 66.6, -13.4]],
  ['feroe', [61.3, -7.75, 62.45, -6.2]],
  ['groenland', [59.7, -73.1, 83.7, -11.3]],
  ['svalbard', [76.3, 10, 80.9, 33.6]],
  ['bornholm', [54.95, 14.65, 55.35, 15.2]],
  ['gotland', [56.88, 18.05, 58.0, 19.4]],
  ['aland', [59.85, 19.3, 60.55, 21.1]],
  // Méditerranée
  ['corse', [41.3, 8.5, 43.05, 9.6]],
  ['sardaigne', [38.8, 8.1, 41.28, 9.85]],
  ['sicile', [36.6, 12.4, 38.32, 15.58]],
  ['malte', [35.78, 14.3, 36.0, 14.6]],
  ['gozo', [36.0, 14.15, 36.1, 14.36]],
  ['ischia', [40.68, 13.83, 40.78, 14.04]],
  ['majorque', [39.25, 2.3, 39.98, 3.5]],
  ['minorque', [39.78, 3.77, 40.12, 4.36]],
  ['ibiza', [38.8, 1.15, 39.15, 1.66]],
  ['formentera', [38.62, 1.36, 38.79, 1.6]],
  ['hvar', [43.11, 16.35, 43.25, 17.21]],
  ['corfou', [39.34, 19.61, 39.84, 20.14]],
  ['cephalonie', [38.04, 20.32, 38.52, 20.83]],
  ['zakynthos', [37.63, 20.6, 37.95, 21.02]],
  ['crete', [34.9, 23.45, 35.72, 26.35]],
  ['rhodes', [35.86, 27.65, 36.48, 28.26]],
  ['kos', [36.66, 26.9, 36.93, 27.37]],
  ['lesbos', [38.94, 25.82, 39.4, 26.63]],
  ['naxos', [36.9, 25.32, 37.22, 25.61]],
  ['paros', [36.97, 25.08, 37.17, 25.3]],
  ['milos', [36.63, 24.3, 36.79, 24.57]],
  ['mykonos', [37.39, 25.29, 37.53, 25.48]],
  ['santorin', [36.32, 25.33, 36.5, 25.5]],
  ['skiathos', [39.11, 23.37, 39.23, 23.53]],
  ['chypre', [34.53, 32.25, 35.72, 34.62]],
  // Atlantique
  ['tenerife', [27.98, -16.95, 28.6, -16.1]],
  ['grande-canarie', [27.7, -15.85, 28.2, -15.33]],
  ['fuerteventura', [28.03, -14.55, 28.78, -13.8]],
  ['lanzarote', [28.82, -13.9, 29.3, -13.4]],
  ['la-palma', [28.43, -18.03, 28.88, -17.7]],
  ['madere', [32.6, -17.3, 33.15, -16.25]],
  ['acores', [36.9, -31.4, 39.8, -25.0]],
  ['cap-vert', [14.7, -25.4, 17.3, -22.6]],
  ['bermudes', [32.2, -64.95, 32.42, -64.6]],
  ['saint-pierre-et-miquelon', [46.73, -56.45, 47.15, -56.1]],
  ['terre-neuve', [46.58, -59.45, 51.67, -52.58]],
  ['ile-de-vancouver', [48.3, -128.5, 50.9, -123.25]],
  // Caraïbes
  ['cuba', [19.8, -85.0, 23.25, -74.1]],
  ['jamaique', [17.68, -78.4, 18.55, -76.15]],
  ['hispaniola', [17.55, -74.5, 19.98, -68.3]],
  ['porto-rico', [17.9, -67.3, 18.55, -65.2]],
  ['iles-vierges', [18.3, -64.85, 18.8, -64.25]],
  ['saint-barthelemy', [17.86, -62.93, 17.97, -62.77]],
  ['saint-christophe', [17.08, -62.88, 17.43, -62.53]],
  ['antigua', [16.97, -61.92, 17.19, -61.65]],
  ['guadeloupe', [15.8, -61.83, 16.53, -60.98]],
  ['dominique', [15.18, -61.51, 15.66, -61.22]],
  ['martinique', [14.37, -61.25, 14.9, -60.79]],
  ['sainte-lucie', [13.7, -61.1, 14.13, -60.86]],
  ['bequia', [12.95, -61.3, 13.07, -61.18]],
  ['barbade', [13.03, -59.68, 13.36, -59.4]],
  ['grenade', [11.97, -61.82, 12.26, -61.57]],
  ['tobago', [11.1, -60.87, 11.38, -60.48]],
  ['trinite', [10.03, -61.95, 10.87, -60.9]],
  ['curacao', [12.02, -69.2, 12.42, -68.7]],
  ['aruba', [12.4, -70.1, 12.65, -69.85]],
  ['grand-cayman', [19.24, -81.45, 19.42, -81.06]],
  ['turques-et-caiques', [21.4, -72.5, 22.0, -71.0]],
  ['bahamas', [20.9, -79.3, 27.3, -72.7]],
  ['roatan', [16.25, -86.65, 16.5, -85.8]],
  // Amérique du Sud
  ['terre-de-feu', [-55.1, -70.4, -52.6, -65.1]],
  ['galapagos', [-1.5, -92.1, 0.7, -89.2]],
  ['ile-de-paques', [-27.25, -109.5, -27.0, -109.2]],
  // Aucune route ne mène à Iquitos : on y vient en avion ou en bateau sur l'Amazone.
  ['iquitos', [-4.2, -73.7, -3.3, -72.9]],
  // Afrique et océan Indien
  ['sao-tome', [-0.05, 6.4, 1.8, 7.5]],
  ['zanzibar', [-6.5, 39.15, -5.68, 39.62]],
  ['mayotte', [-13.05, 44.98, -12.6, 45.32]],
  ['comores', [-12.45, 43.2, -11.3, 44.55]],
  ['madagascar', [-25.7, 43.15, -11.9, 50.55]],
  ['reunion', [-21.42, 55.18, -20.83, 55.88]],
  ['maurice', [-20.55, 57.28, -19.95, 57.83]],
  ['seychelles', [-5.0, 55.2, -3.7, 56.1]],
  ['maldives', [-0.8, 72.6, 7.2, 73.8]],
  ['sri-lanka', [5.9, 79.65, 9.9, 81.95]],
  // Asie
  // Frontière terrestre fermée avec tous ses voisins depuis 2020, sauf un train très limité vers Tbilissi.
  ['azerbaidjan', [38.3, 46.5, 41.95, 51.2]],
  ['phu-quoc', [9.9, 103.8, 10.5, 104.12]],
  ['koh-samui', [9.38, 99.9, 9.82, 100.12]],
  ['koh-chang', [11.92, 102.23, 12.155, 102.46]],
  ['langkawi', [6.23, 99.62, 6.5, 99.95]],
  ['bali', [-8.86, 114.44, -8.05, 115.72]],
  ['lombok', [-8.96, 115.82, -8.15, 116.75]],
  ['florès', [-8.95, 119.4, -8.0, 123.1]],
  ['java', [-8.8, 105.1, -5.85, 114.6]],
  ['sumatra', [-6.0, 100.5, 0.3, 106.1], [0.3, 97.0, 1.6, 102.9], [1.6, 95.1, 5.7, 100.1]],
  ['sulawesi', [-5.75, 118.72, 1.8, 125.3]],
  ['borneo', [-4.3, 108.7, 7.1, 119.35]],
  ['boracay', [10.35, 121.8, 12.05, 123.2]],
  ['siargao', [9.7, 125.9, 10.15, 126.25]],
  ['cebu', [9.35, 123.25, 11.35, 124.65]],
  ['palawan', [8.3, 117.1, 12.45, 119.9]],
  ['lucon', [12.5, 119.75, 18.75, 124.25]],
  ['mindanao', [5.5, 121.85, 9.95, 126.65]],
  ['taiwan', [21.85, 119.9, 25.35, 122.05]],
  ['jeju', [33.1, 126.1, 33.6, 127.0]],
  // La frontière avec le Nord est infranchissable : la Corée du Sud est une île pour le voyageur.
  ['coree-du-sud', [33.9, 125.9, 38.65, 129.48]],
  ['okinawa', [24.0, 122.9, 28.6, 129.5]],
  ['hokkaido', [41.6, 139.3, 45.6, 145.9]],
  ['japon', [30.9, 129.5, 41.6, 142.2]],
  ['raja-ampat', [-1.3, 129.8, 0.4, 131.2]],
  ['atauro', [-8.33, 125.49, -8.13, 125.66]],
  // Océanie
  ['tasmanie', [-43.75, 144.5, -40.55, 148.45]],
  ['australie', [-39.25, 113.0, -10.6, 153.75]],
  ['nouvelle-zelande-nord', [-40.4, 172.5, -34.3, 178.7], [-41.7, 174.55, -40.4, 176.6]],
  ['nouvelle-zelande-sud', [-47.4, 166.3, -40.45, 174.5]],
  ['nouvelle-bretagne', [-6.4, 148.2, -4.0, 152.5]],
  ['oahu', [21.23, -158.3, 21.73, -157.63]],
  ['maui', [20.55, -156.75, 21.06, -155.95]],
];

/** Le Pacifique insulaire : chaque lieu y est sa propre terre. */
export const PACIFIQUE: readonly Boite[] = [
  [-28, 155, 20, 180],
  [-28, -180, 12, -140],
  [0.5, 134, 20, 155],
];

/** Ce qu'une route ne franchit pas : le milieu d'une mer, ou une frontière fermée. */
export const MERS: readonly (readonly [nom: string, ...trace: Sommet[]])[] = [
  [
    'Méditerranée, d’ouest en est',
    [33, -14], [35.95, -7], [35.95, -5.55], [36.1, -3], [37.2, 0.5], [38, 3.5], [38, 6.5], [38, 9.5],
    [37.4, 11.3], [36.3, 12.3], [35.3, 13.5], [34.6, 17], [34.3, 22], [33.8, 27.3], [33.6, 31.5],
  ],
  ['Mer Ligure et mer de Sardaigne', [44.33, 8.85], [43.2, 8.1], [41.5, 7.3], [39.5, 6.8], [38, 6.5]],
  ['Golfe du Lion', [42.75, 3.35], [42.2, 5], [41.5, 7.3]],
  ['Golfe de Gascogne', [43.75, -2.1], [44.8, -4], [47, -7], [47.5, -12]],
  [
    'Adriatique et mer Ionienne',
    [45.45, 13.2], [44.6, 13.2], [43.6, 14.4], [42.7, 16], [41.6, 17.8], [40.3, 18.95], [39, 19], [37, 19], [34.5, 19],
  ],
  ['Égée', [40.55, 25.95], [39.9, 25.2], [39, 25.5], [38, 25.9], [37, 26.5], [36.2, 27.2], [33.8, 27.3]],
  // Syrie et Irak : voyage formellement déconseillé, aucun trajet n'est proposé à travers eux.
  ['Syrie, Irak et Iran', [33.6, 31.5], [35.9, 35.4], [36.8, 37], [36.9, 40], [37.2, 42.4], [36.4, 45.5], [36.4, 52], [36.6, 54], [36, 61], [35.3, 62]],
  ['Gaza et frontière égypto-israélienne', [33.6, 31.5], [31.9, 33.7], [31.2, 34.25], [29.58, 34.85]],
  ['Mer Noire, Caucase du Nord et Caspienne', [41.35, 29.2], [43, 33], [43.3, 39.8], [42.9, 43.5], [42.75, 46], [42.3, 50.5]],
  ['Caspienne', [55, 50], [47.3, 50.9], [45, 50.4], [42.3, 50.5], [39, 51.5], [36.4, 52]],
  [
    'Baltique',
    [65.6, 23.5], [64.5, 22.8], [63.5, 20.8], [62, 19.2], [60.7, 18.8], [59.9, 19.2], [59.3, 20], [58.3, 19.6],
    [56.5, 18.3], [55.6, 16.5], [55, 14.2], [54.75, 12.6], [54.5, 11.4], [54.55, 10.4],
  ],
  // Les postes de la frontière russe sont fermés depuis le 15 décembre 2023.
  [
    'Golfe de Finlande et frontière finno-russe',
    [59.3, 20], [59.55, 23], [59.85, 25.2], [60.05, 27.5], [61.3, 29.4], [62.9, 31.4], [64.5, 30.1], [66.8, 29.3], [68.5, 28.5], [69.3, 29.5], [70.5, 32],
  ],
  [
    'Kattegat, Skagerrak et mer du Nord',
    [56.15, 11.6], [57, 11.3], [57.8, 10.9], [58.3, 10.2], [57.9, 8.5], [57.3, 6], [56.5, 3], [57, -1.5], [58, -5], [57, -14],
  ],
  // Fermée depuis 1994 : elle ne s'ouvre que pour des remises de personnes entre les deux États.
  ['Frontière entre le Maroc et l’Algérie', [36.1, -3], [35.2, -2.2], [34, -1.72], [32.2, -1.15], [31, -3.75], [29.4, -6], [28.6, -8.7], [20, -8.7]],
  // Libye : voyage formellement déconseillé.
  ['Libye', [34.6, 17], [20, 17]],
  ['Mer Rouge', [29.75, 32.58], [29.2, 32.8], [28.65, 33.1], [28.2, 33.4], [27.55, 34.05], [26.5, 35.2], [24, 36.9], [20, 38.5], [16, 41], [13, 43.1], [12.3, 43.9], [12.2, 47], [13, 54]],
  ['Golfe d’Aqaba', [29.42, 34.87], [28.2, 34.6], [27.55, 34.05]],
  ['Golfe de Guinée', [5.9, 2.9], [4, 5], [3.2, 8.3], [1.5, 7]],
  [
    'Iran, Himalaya et Birmanie',
    [15, 56], [24.6, 59.5], [25, 61.5], [35.3, 62], [36.6, 68], [37.2, 74.5], [35.5, 78], [32, 79.3], [30.3, 81.4],
    [28.9, 84.2], [28.2, 87], [27.95, 89.5], [28.3, 97.4], [24, 94.3], [21, 92.3], [15, 92], [6.3, 94.6],
  ],
  ['Golfe du Siam', [13.35, 100.45], [12.3, 100.7], [11.3, 101.6], [9, 102.5], [7, 104], [4, 105.3], [1.5, 105]],
  ['Golfe du Tonkin', [21.35, 108.2], [20, 107.8], [18.5, 107.3], [17.2, 108.2], [15.5, 110.5], [10, 112.5]],
  // Postes fermés depuis juin 2025.
  ['Frontière entre la Thaïlande et le Cambodge', [11.3, 101.6], [11.6, 102.85], [12.6, 102.5], [13.6, 102.35], [14.35, 103], [14.42, 104.5], [14.35, 105.2]],
  ['Californie', [31.6, -114.4], [29, -112.9], [27, -111.2], [25, -109.3], [23.2, -108.2], [20, -109]],
  ['Golfe du Mexique', [30.1, -88.4], [28.8, -89.2], [28.7, -93], [27, -96], [23, -96.5], [19.3, -94.9]],
  ['Caraïbes et jungle du Darién', [28.8, -89.2], [24, -87], [21.7, -85.4], [19.5, -84.5], [16, -81.5], [11.5, -79.5], [9.4, -78.3], [8.4, -77.2], [7.2, -77.9], [5, -81], [5, -86]],
  ['Río de la Plata', [-34.05, -58.3], [-34.6, -57.85], [-35.3, -56.5], [-36.5, -54]],
];

/**
 * Les points par où passe une route qui contourne une mer, et les deux rives
 * des passages qui relient deux terres. Le troisième champ est la terre du point.
 */
export const RELAIS = {
  coquelles: [50.92, 1.81, 'continent'],
  folkestone: [51.09, 1.13, 'grande-bretagne'],
  reggio: [38.22, 15.64, 'continent'],
  messine: [38.19, 15.55, 'sicile'],
  algesiras: [36.13, -5.45, 'continent'],
  tanger: [35.79, -5.8, 'continent'],
  genes: [44.42, 8.93, 'continent'],
  narbonne: [43.15, 2.95, 'continent'],
  hendaye: [43.35, -1.75, 'continent'],
  padoue: [45.5, 11.95, 'continent'],
  rimini: [44.05, 12.5, 'continent'],
  trieste: [45.75, 13.65, 'continent'],
  thessalonique: [40.7, 23, 'continent'],
  ipsala: [40.95, 26.35, 'continent'],
  istanbul: [41.05, 28.95, 'continent'],
  hambourg: [53.55, 10, 'continent'],
  riga: [56.95, 24.1, 'continent'],
  flensbourg: [54.8, 9.4, 'continent'],
  copenhague: [55.65, 12.55, 'continent'],
  svinesund: [59.1, 11.25, 'continent'],
  sundsvall: [62.39, 17.2, 'continent'],
  lulea: [65.65, 21.95, 'continent'],
  haparanda: [65.85, 24.14, 'continent'],
  suez: [30.05, 32.57, 'continent'],
  'ain-sokhna': [29.6, 32.25, 'continent'],
  'ras-gharib': [28.5, 32.9, 'continent'],
  'el-tor': [28.35, 33.65, 'continent'],
  taba: [29.5, 34.94, 'continent'],
  bangkok: [13.75, 100.5, 'continent'],
  chumphon: [10.5, 99.1, 'continent'],
  ubon: [15.1, 104.9, 'continent'],
  champassak: [14.1, 105.8, 'continent'],
  vinh: [18.6, 105.6, 'continent'],
  'mong-cai': [21.6, 107.9, 'continent'],
  mobile: [30.75, -88.1, 'continent'],
  houston: [29.76, -95.4, 'continent'],
  brownsville: [26, -97.6, 'continent'],
  veracruz: [19.1, -96.2, 'continent'],
  coatzacoalcos: [17.9, -94.5, 'continent'],
  mexicali: [32.55, -115.1, 'continent'],
  gualeguaychu: [-33.1, -58.3, 'continent'],
  'rio-gallegos': [-52.45, -69.5, 'continent'],
  'terre-de-feu': [-52.7, -69.4, 'terre-de-feu'],
  ketapang: [-8.14, 114.4, 'java'],
  gilimanuk: [-8.16, 114.46, 'bali'],
  aomori: [40.83, 140.71, 'japon'],
  hakodate: [41.79, 140.73, 'hokkaido'],
} as const satisfies Record<string, readonly [number, number, string]>;

export type Relais = keyof typeof RELAIS;

/** Un bras de mer que l'on passe sans changer de mode : un tunnel, ou un ferry où embarquent cars et voitures. */
export interface Passage {
  de: Relais;
  a: Relais;
  /** Aller et retour, par personne, en plus des kilomètres. */
  parPersonneCents: number;
  /** Aller et retour, pour la voiture : ses occupants se le partagent. */
  parVoitureCents: number;
  /** Aller et retour, attente comprise, pour un car ou une voiture. */
  routeMin: number;
  /** Aller et retour, en train ; `null` quand aucun train ne passe. */
  trainMin: number | null;
}

/**
 * Prix relevés le 1er janvier 2027 et arrondis (sources dans `docs/SOURCES.md`) :
 * LeShuttle de 71 à 149 € l'aller par voiture ; Messine 83 € l'aller-retour en
 * voiture, et les wagons montent à bord ; Tarifa–Tanger 40 € l'aller à pied, dès
 * 165 € la voiture, moins depuis Algésiras ; Ketapang–Gilimanuk une dizaine
 * d'euros la voiture ; Aomori–Hakodate de 3 160 à 4 150 ¥ l'aller par personne,
 * les trains passant par le tunnel. Le bac du détroit de Magellan n'a pas de
 * prix relevé.
 */
export const PASSAGES: readonly Passage[] = [
  { de: 'folkestone', a: 'coquelles', parPersonneCents: 0, parVoitureCents: 22000, routeMin: 160, trainMin: 0 },
  { de: 'messine', a: 'reggio', parPersonneCents: 0, parVoitureCents: 8300, routeMin: 120, trainMin: 180 },
  { de: 'algesiras', a: 'tanger', parPersonneCents: 8000, parVoitureCents: 25000, routeMin: 300, trainMin: null },
  { de: 'aomori', a: 'hakodate', parPersonneCents: 4200, parVoitureCents: 25000, routeMin: 560, trainMin: 0 },
  { de: 'ketapang', a: 'gilimanuk', parPersonneCents: 100, parVoitureCents: 2000, routeMin: 150, trainMin: null },
  { de: 'rio-gallegos', a: 'terre-de-feu', parPersonneCents: 0, parVoitureCents: 0, routeMin: 90, trainMin: null },
];

/** Les relais qu'aucun train ne dessert : les rives du Sinaï, la Basse-Californie. */
export const RELAIS_SANS_RAIL: ReadonlySet<Relais> = new Set(['ain-sokhna', 'ras-gharib', 'el-tor', 'taba', 'mexicali']);

type Port = readonly [nom: string, lat: number, lng: number];

const MARSEILLE: Port = ['Marseille', 43.31, 5.36];
const TOULON: Port = ['Toulon', 43.11, 5.93];
const NICE: Port = ['Nice', 43.69, 7.29];
const BARCELONE: Port = ['Barcelone', 41.36, 2.17];
const VALENCE: Port = ['Valence', 39.45, -0.32];
const DENIA: Port = ['Dénia', 38.84, 0.12];
const ALMERIA: Port = ['Almería', 36.83, -2.47];
const ALICANTE: Port = ['Alicante', 38.33, -0.49];
const LIVOURNE: Port = ['Livourne', 43.56, 10.3];
const GENES: Port = ['Gênes', 44.41, 8.91];
const CIVITAVECCHIA: Port = ['Civitavecchia', 42.1, 11.78];
const NAPLES: Port = ['Naples', 40.84, 14.26];
const PALERME: Port = ['Palerme', 38.13, 13.37];
const ANCONE: Port = ['Ancône', 43.62, 13.51];
const BARI: Port = ['Bari', 41.14, 16.86];
const SPLIT: Port = ['Split', 43.5, 16.44];
const BASTIA: Port = ['Bastia', 42.7, 9.45];
const AJACCIO: Port = ['Ajaccio', 41.92, 8.74];
const OLBIA: Port = ['Olbia', 40.92, 9.52];
const PORTO_TORRES: Port = ['Porto Torres', 40.84, 8.4];
const CAGLIARI: Port = ['Cagliari', 39.21, 9.11];
const PALMA: Port = ['Palma', 39.55, 2.63];
const IBIZA: Port = ['Ibiza', 38.91, 1.44];
const MAHON: Port = ['Mahón', 39.89, 4.27];
const TUNIS: Port = ['Tunis', 36.81, 10.3];
const ALGER: Port = ['Alger', 36.77, 3.07];
const ORAN: Port = ['Oran', 35.71, -0.64];
const PIREE: Port = ['Le Pirée', 37.94, 23.63];
const IGOUMENITSA: Port = ['Igoumenitsa', 39.5, 20.26];
const PATRAS: Port = ['Patras', 38.25, 21.73];
const KYLLINI: Port = ['Kyllini', 37.94, 21.14];
const HERAKLION: Port = ['Héraklion', 35.34, 25.14];
const SANTORIN: Port = ['Santorin', 36.39, 25.43];
const MYKONOS: Port = ['Mykonos', 37.46, 25.33];
const NAXOS: Port = ['Naxos', 37.11, 25.37];
const PAROS: Port = ['Paros', 37.09, 25.15];
const KOS: Port = ['Kos', 36.89, 27.29];
const RHODES: Port = ['Rhodes', 36.45, 28.23];
const DUBLIN: Port = ['Dublin', 53.35, -6.2];
const CAIRNRYAN: Port = ['Cairnryan', 54.97, -5.02];
const ROSSLARE: Port = ['Rosslare', 52.25, -6.34];
const LIVERPOOL: Port = ['Liverpool', 53.41, -3];
const BELFAST: Port = ['Belfast', 54.62, -5.9];
const DOUGLAS: Port = ['Douglas', 54.15, -4.47];
const STOCKHOLM: Port = ['Stockholm', 59.33, 18.1];
const HELSINKI: Port = ['Helsinki', 60.16, 24.96];
const TURKU: Port = ['Turku', 60.43, 22.22];
const TALLINN: Port = ['Tallinn', 59.45, 24.76];
const MARIEHAMN: Port = ['Mariehamn', 60.09, 19.93];
const VISBY: Port = ['Visby', 57.64, 18.28];
const RONNE: Port = ['Rønne', 55.1, 14.69];
const LAS_PALMAS: Port = ['Las Palmas', 28.15, -15.42];
const SANTA_CRUZ: Port = ['Santa Cruz de Tenerife', 28.47, -16.24];
const ROSEAU: Port = ['Roseau', 15.3, -61.39];
const FORT_DE_FRANCE: Port = ['Fort-de-France', 14.6, -61.07];
const PHU_QUOC: Port = ['Phú Quốc', 10.22, 103.97];
const BUENOS_AIRES: Port = ['Buenos Aires', -34.6, -58.37];
const BUSAN: Port = ['Busan', 35.11, 129.04];
const SAINT_MALO: Port = ['Saint-Malo', 48.64, -2.02];
const JERSEY: Port = ['Jersey', 49.18, -2.12];

/**
 * Les lignes de ferry régulières pour passagers, d'un port à l'autre et dans
 * les deux sens. Certaines ne circulent qu'à la belle saison : l'écran invite
 * toujours à vérifier auprès de la compagnie.
 */
export const LIGNES_DE_FERRY: readonly (readonly [Port, Port])[] = [
  // Corse et Sardaigne
  [NICE, BASTIA],
  [NICE, AJACCIO],
  [TOULON, BASTIA],
  [TOULON, AJACCIO],
  [MARSEILLE, BASTIA],
  [MARSEILLE, AJACCIO],
  [LIVOURNE, BASTIA],
  [['Savone', 44.31, 8.49], BASTIA],
  [['Bonifacio', 41.39, 9.16], ['Santa Teresa Gallura', 41.24, 9.19]],
  [CIVITAVECCHIA, OLBIA],
  [LIVOURNE, OLBIA],
  [GENES, OLBIA],
  [GENES, PORTO_TORRES],
  [BARCELONE, PORTO_TORRES],
  [NAPLES, CAGLIARI],
  [CIVITAVECCHIA, CAGLIARI],
  // Baléares
  [BARCELONE, PALMA],
  [VALENCE, PALMA],
  [BARCELONE, IBIZA],
  [VALENCE, IBIZA],
  [DENIA, IBIZA],
  [BARCELONE, MAHON],
  [VALENCE, MAHON],
  [PALMA, IBIZA],
  [['Alcúdia', 39.84, 3.13], ['Ciutadella', 39.99, 3.82]],
  [IBIZA, ['Formentera', 38.73, 1.42]],
  // Italie du Sud et Malte
  [NAPLES, ['Ischia', 40.75, 13.95]],
  [['Pozzallo', 36.71, 14.84], ['La Valette', 35.89, 14.51]],
  [['Ċirkewwa', 35.99, 14.33], ['Mġarr', 36.03, 14.3]],
  // Maghreb
  [MARSEILLE, ALGER],
  [MARSEILLE, TUNIS],
  [ALICANTE, ORAN],
  [ALICANTE, ALGER],
  [ALMERIA, ORAN],
  [ALMERIA, ['Nador', 35.28, -2.93]],
  [GENES, TUNIS],
  [CIVITAVECCHIA, TUNIS],
  [PALERME, TUNIS],
  // Adriatique et mer Ionienne
  [ANCONE, SPLIT],
  [ANCONE, ['Zadar', 44.12, 15.22]],
  [BARI, ['Dubrovnik', 42.66, 18.08]],
  [BARI, ['Bar (Monténégro)', 42.09, 19.08]],
  [BARI, ['Durrës', 41.31, 19.45]],
  [['Brindisi', 40.64, 17.96], ['Vlora', 40.45, 19.48]],
  [BARI, IGOUMENITSA],
  [BARI, PATRAS],
  [ANCONE, IGOUMENITSA],
  [ANCONE, PATRAS],
  [SPLIT, ['Stari Grad', 43.18, 16.58]],
  // Grèce
  [IGOUMENITSA, ['Corfou', 39.63, 19.91]],
  [KYLLINI, ['Zakynthos', 37.78, 20.9]],
  [KYLLINI, ['Poros', 38.15, 20.78]],
  [['Volos', 39.36, 22.95], ['Skiathos', 39.16, 23.49]],
  [PIREE, HERAKLION],
  [PIREE, ['La Canée', 35.49, 24.07]],
  [PIREE, SANTORIN],
  [PIREE, MYKONOS],
  [PIREE, NAXOS],
  [PIREE, PAROS],
  [PIREE, ['Milos', 36.72, 24.45]],
  [PIREE, KOS],
  [PIREE, RHODES],
  [PIREE, ['Mytilène', 39.1, 26.56]],
  [HERAKLION, SANTORIN],
  [MYKONOS, NAXOS],
  [MYKONOS, PAROS],
  [MYKONOS, SANTORIN],
  [NAXOS, PAROS],
  [NAXOS, SANTORIN],
  [PAROS, SANTORIN],
  [KOS, RHODES],
  [KOS, ['Bodrum', 37.03, 27.43]],
  [RHODES, ['Marmaris', 36.85, 28.27]],
  // Îles Britanniques et Manche
  [SAINT_MALO, JERSEY],
  [['Poole', 50.71, -1.98], JERSEY],
  [['Cherbourg', 49.65, -1.6], DUBLIN],
  [['Cherbourg', 49.65, -1.6], ROSSLARE],
  [['Roscoff', 48.72, -3.97], ['Cork', 51.83, -8.29]],
  [['Holyhead', 53.31, -4.63], DUBLIN],
  [['Fishguard', 52.01, -4.98], ROSSLARE],
  [['Pembroke', 51.69, -4.95], ROSSLARE],
  [CAIRNRYAN, BELFAST],
  [LIVERPOOL, BELFAST],
  [LIVERPOOL, DOUGLAS],
  [['Heysham', 54.03, -2.91], DOUGLAS],
  [['Aberdeen', 57.14, -2.08], ['Lerwick', 60.16, -1.16]],
  // Baltique
  [STOCKHOLM, HELSINKI],
  [STOCKHOLM, TURKU],
  [STOCKHOLM, TALLINN],
  [STOCKHOLM, MARIEHAMN],
  [TURKU, MARIEHAMN],
  [HELSINKI, MARIEHAMN],
  [HELSINKI, TALLINN],
  [HELSINKI, ['Travemünde', 53.94, 10.86]],
  [['Nynäshamn', 58.9, 17.95], VISBY],
  [['Oskarshamn', 57.27, 16.46], VISBY],
  [['Nynäshamn', 58.9, 17.95], ['Gdańsk', 54.4, 18.67]],
  [['Karlskrona', 56.16, 15.62], ['Gdynia', 54.53, 18.55]],
  [['Karlshamn', 56.17, 14.87], ['Klaipėda', 55.68, 21.13]],
  [['Ystad', 55.43, 13.83], ['Świnoujście', 53.9, 14.27]],
  [['Ystad', 55.43, 13.83], RONNE],
  [['Køge', 55.45, 12.2], RONNE],
  [['Sassnitz', 54.49, 13.58], RONNE],
  [['Hirtshals', 57.6, 9.96], ['Kristiansand', 58.14, 8]],
  [['Hirtshals', 57.6, 9.96], ['Bergen', 60.39, 5.32]],
  [['Hirtshals', 57.6, 9.96], ['Stavanger', 58.97, 5.73]],
  [['Kiel', 54.32, 10.14], ['Oslo', 59.91, 10.74]],
  [['Kiel', 54.32, 10.14], ['Göteborg', 57.7, 11.94]],
  // Canaries
  [SANTA_CRUZ, LAS_PALMAS],
  [LAS_PALMAS, ['Morro Jable', 28.05, -14.36]],
  [LAS_PALMAS, ['Arrecife', 28.97, -13.53]],
  [['Corralejo', 28.74, -13.86], ['Playa Blanca', 28.86, -13.83]],
  [['Los Cristianos', 28.05, -16.72], ['Santa Cruz de La Palma', 28.68, -17.77]],
  // Amériques
  [['North Sydney', 46.21, -60.25], ['Port aux Basques', 47.57, -59.14]],
  [['Fortune (Terre-Neuve)', 47.07, -55.83], ['Saint-Pierre', 46.78, -56.17]],
  [['Tsawwassen', 49.01, -123.13], ['Swartz Bay', 48.69, -123.41]],
  [['Pointe-à-Pitre', 16.23, -61.53], ROSEAU],
  [['Pointe-à-Pitre', 16.23, -61.53], FORT_DE_FRANCE],
  [ROSEAU, FORT_DE_FRANCE],
  [FORT_DE_FRANCE, ['Castries', 14.01, -60.99]],
  [['Port of Spain', 10.65, -61.52], ['Scarborough', 11.18, -60.74]],
  [['La Ceiba', 15.79, -86.76], ['Roatán', 16.32, -86.54]],
  [['La Paz', 24.28, -110.33], ['Mazatlán', 23.19, -106.41]],
  [BUENOS_AIRES, ['Montevideo', -34.9, -56.21]],
  [BUENOS_AIRES, ['Colonia del Sacramento', -34.47, -57.84]],
  // Afrique, Asie, Océanie
  [['Dar es Salaam', -6.82, 39.29], ['Zanzibar', -6.16, 39.19]],
  [['Donsak', 9.33, 99.69], ['Koh Samui', 9.53, 99.94]],
  [['Laem Ngop', 12.17, 102.39], ['Koh Chang', 12.1, 102.3]],
  [['Hà Tiên', 10.38, 104.48], PHU_QUOC],
  [['Rạch Giá', 10.01, 105.08], PHU_QUOC],
  [['Kuala Perlis', 6.4, 100.13], ['Langkawi', 6.31, 99.85]],
  [['Padangbai', -8.53, 115.51], ['Lembar', -8.73, 116.07]],
  [['Mokpo', 34.79, 126.39], ['Jeju', 33.52, 126.53]],
  [BUSAN, ['Fukuoka', 33.61, 130.4]],
  [BUSAN, ['Osaka', 34.64, 135.43]],
  [['Wellington', -41.28, 174.78], ['Picton', -41.28, 174]],
  [['Geelong', -38.1, 144.38], ['Devonport', -41.18, 146.37]],
];

/**
 * Les réseaux de trains de voyageurs : on passe d'un pays à l'autre à
 * l'intérieur d'un groupe, jamais d'un groupe à l'autre. Un pays absent n'a pas
 * de trains entre ses villes (Islande, Albanie, Jordanie, Colombie, Népal…), ou
 * seulement des lignes de promenade (Pérou, Brésil). Andorre et Saint-Marin
 * comptent : la gare est à leur porte.
 */
export const RESEAUX_DE_TRAINS: readonly (readonly string[])[] = [
  'AD AT BE BG CH CZ DE DK EE ES FR GB HR HU IE IT LI LT LU LV MC MD NL NO PL PT RO SE SI SK SM TR'.split(' '),
  ['RS', 'ME'],
  ['BA'],
  ['GR'],
  ['FI'],
  ['AM', 'GE'],
  ['KZ', 'UZ'],
  'CN HK LA MY SG TH VN'.split(' '),
  ['IN'],
  ['JP'],
  ['KR'],
  ['LK'],
  ['TW'],
  ['ID'],
  ['AU'],
  ['CA', 'US'],
  ['MA'],
  ['DZ'],
  ['TN'],
  ['EG'],
  ['KE'],
  ['DJ', 'ET'],
];

/**
 * Les destinations de ces pays où aucun train de voyageurs n'arrive, à une
 * vingtaine de kilomètres près. Les Météores y sont le temps que la ligne de
 * Kalambaka, emportée par les inondations de 2023, rouvre : un car la remplace.
 * Ella aussi : on ne monte plus en train depuis Colombo ni Kandy, seuls
 * circulent les trains des collines, à partir de Nanu Oya.
 */
export const SANS_GARE: ReadonlySet<string> = new Set([
  // Europe
  'parnu', 'nida', 'falaises-de-moher', 'porto-vecchio', 'meteores', 'dubrovnik', 'zadar', 'pula', 'kotor', 'budva', 'tromso', 'lofoten', 'alesund',
  'antalya', 'bodrum', 'fethiye', 'trabzon', 'cappadoce', 'kazbegi',
  // Afrique du Nord
  'agadir', 'essaouira', 'chefchaouen', 'merzouga', 'ouarzazate', 'dakhla', 'djerba', 'tozeur', 'hurghada', 'charm-el-cheikh',
  // Asie et Océanie
  'leh-ladakh', 'phuket', 'krabi', 'chiang-rai', 'halong', 'dalat', 'ella', 'uluru',
  // Amérique du Nord
  'banff', 'whistler', 'yellowknife', 'yosemite', 'las-vegas', 'yellowstone', 'nashville', 'utah-parcs', 'sedona', 'big-sur',
  'key-west', 'alaska',
]);
