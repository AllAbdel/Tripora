import { haversineKm } from './geo.js';
import { coutVoitureAuKm } from './carburant.js';
import { DESTINATIONS } from './catalog/destinations.js';
import { RESEAUX_DE_TRAINS, SANS_GARE } from './catalog/mers.js';
import { paysDuPoint as paysAutourDe } from './catalog/origins.js';
import { codeDuPays } from './catalog/pays.js';
import {
  KMH_EN_TRAIN,
  KMH_EN_TRAIN_AILLEURS,
  KMH_SUR_L_ILE,
  KMH_SUR_ROUTE,
  KMH_SUR_ROUTE_AILLEURS,
} from './catalog/vitesses.js';
import { cheminAuSol, cheminEnFerry, terreDe, type CheminAuSol, type CheminEnFerry } from './chemins.js';
import type { PricedValue } from './freshness.js';
import { parLesGrandesLignes } from './trains.js';
import type { GeoPoint, TransportMode } from './types.js';

/**
 * Estimation du transport, en attendant les prix relevés.
 *
 * Tant qu'aucune source de prix n'est branchée, Tripora doit quand même savoir
 * comparer deux destinations. Ces modèles donnent un ordre de grandeur crédible
 * pour l'Europe, et **tout ce qu'ils produisent est marqué « indicatif »** :
 * jamais un prix estimé ne sera présenté comme un prix constaté.
 *
 * Dès qu'une source réelle répond (cache Aviasales), elle remplace l'estimation
 * pour le vol, et l'étiquette devient « prix vu le … ».
 *
 * Ordres de grandeur retenus, aller-retour par personne :
 *   avion  : 40 € de base + 5,5 c/km — 500 km ≈ 67 €, 2 000 km ≈ 150 €
 *   train  : 17 c/km                 — 500 km ≈ 85 €, 1 000 km ≈ 170 €
 *   bus    : 9 c/km                  — 500 km ≈ 45 €, 1 500 km ≈ 135 €
 *   voiture: 6,5 L/100 km au prix du carburant du pays (OpenVan), plus 3 c/km
 *            de péages, partagés entre les occupants (`carburant.ts`)
 *   ferry  : 30 € + 40 c/km d'eau, moins au-delà de 250 km, plus la route
 *            jusqu'au port au prix du bus — Nice–Bastia ≈ 112 €
 *
 * Les kilomètres de route suivent le chemin par la terre (`chemins.ts`) : rien
 * qui roule n'est proposé quand une mer sépare les deux lieux.
 *
 * Et les durées, à l'aller :
 *   avion  : de porte à porte — 45 min jusqu'à l'aéroport, 2 h sur place
 *            (3 h au-delà de 4 000 km), 40 min + 1 min par 14 km de vol, 45 min
 *            jusqu'en ville — Paris–Nice ≈ 5 h, Paris–Bangkok ≈ 16 h
 *   train  : de gare à gare, par les grandes lignes (`trains.ts`), sinon à
 *            l'allure des trains du pays — Paris–Lyon 2 h, Lyon–Nantes 4 h 50
 *   voiture: la vitesse moyenne mesurée dans chaque pays (`vitesses.ts`)
 *   bus    : un tiers de plus que la voiture
 */

export interface TransportEstimate {
  mode: TransportMode;
  price: PricedValue;
  /** L'aller et le retour, en minutes. */
  durationMin: number;
  /** Pourquoi ce mode est proposé, ou pourquoi il ne l'est pas. */
  note: string;
  /**
   * Vrai quand l'estimation repose sur les prix du carburant d'OpenVan : la
   * licence demande alors d'afficher « Data: OpenVan.camp » à côté.
   */
  carburantReleve?: boolean;
  /** Pour un ferry : les ports, les kilomètres avant, pendant et après la traversée, et les minutes de route. */
  ferry?: CheminEnFerry & { avantMin: number; apresMin: number };
  /** Pour un car ou une voiture : les bras de mer franchis en route, compris dans le prix et la durée. */
  passages?: CheminAuSol['passages'];
}

const PLANE_BASE_CENTS = 4000;
const PLANE_PER_KM_CENTS = 5.5;
const TRAIN_PER_KM_CENTS = 17;
const BUS_PER_KM_CENTS = 9;
// Repères du 1er janvier 2027, à pied et sans cabine, l'aller simple :
// Nice–Bastia dès 47 € (6 h 30), Le Pirée–Mykonos de 38 à 53 € (5 h).
const FERRY_BASE_CENTS = 3000;
const FERRY_PER_KM_CENTS = 40;
const FERRY_AU_LARGE_PER_KM_CENTS = 15;
const FERRY_AU_LARGE_KM = 250;
const FERRY_KMH = 33;
/** L'embarquement et l'attente au port, à l'aller comme au retour. */
const FERRY_EMBARQUEMENT_MIN = 60;
/** En deçà, le port est dans la ville : rien à raconter. */
const PORT_EN_VILLE_KM = 12;

/** Rejoindre l'aéroport, ou en revenir. */
const TRANSFERT_MIN = 45;
/** L'enregistrement, les contrôles et les bagages, au départ et à l'arrivée. */
const AEROPORT_MIN = 120;
const AEROPORT_LONG_COURRIER_MIN = 180;
const LONG_COURRIER_KM = 4000;
/** Rouler jusqu'à la piste, monter, descendre ; puis 840 km/h. */
const VOL_MIN = 40;
const VOL_KM_PAR_MINUTE = 14;
/** Sortir d'une ville et entrer dans l'autre. */
const SORTIES_DE_VILLE_MIN = 10;
/** Un car s'arrête, et roule moins vite qu'une voiture : Paris–Lyon 6 h 30 contre 4 h 50. */
const ALLURE_DU_CAR = 0.75;

/** Détour moyen d'une route par rapport à la ligne droite. */
export const DETOUR_ROUTIER = 1.25;

/** En deçà, un avion n'a pas de sens… sauf quand aucune route ne mène là-bas. */
const AVION_A_PARTIR_DE_KM = 300;
const AVION_SANS_ROUTE_A_PARTIR_DE_KM = 120;
/** Un contournement plus long que ça, et deux fois plus long que la ligne droite, n'est pas une option. */
const CONTOURNEMENT_MAX_KM = 900;
/** Au-delà d'une journée pleine, route comprise, le ferry n'est plus une option de week-end. */
const FERRY_ALLER_MAX_MIN = 24 * 60;

/** Les kilomètres de route d'un chemin par la terre, ou `null` quand personne ne ferait un tel détour. */
function kilometresDuChemin(sol: CheminAuSol | null, direct: number): number | null {
  if (!sol) return null;
  const route = sol.km * DETOUR_ROUTIER;
  return sol.detour && route > CONTOURNEMENT_MAX_KM && sol.km > direct * 2 ? null : route;
}

/**
 * Les kilomètres de route entre deux points, ou `null` quand aucune route
 * raisonnable ne les relie : une mer, une frontière fermée, un détour absurde.
 */
export const kilometresDeRoute = (origin: GeoPoint, destination: GeoPoint): number | null =>
  kilometresDuChemin(cheminAuSol(origin, destination), haversineKm(origin, destination));

/**
 * Le pays d'un point : le code d'une destination du catalogue, le nom de pays
 * d'une ville de départ (« France ») ou, à défaut, celui des villes alentour.
 */
function paysDuPoint(point: GeoPoint): string | undefined {
  const code = (point as { countryCode?: unknown }).countryCode;
  if (typeof code === 'string' && code) return code;
  const nom = (point as { country?: unknown }).country;
  return codeDuPays(typeof nom === 'string' ? nom : paysAutourDe(point, 120));
}

/** Les noms des lieux sans gare : une ville de départ n'a pas d'identifiant. */
const NOMS_SANS_GARE = new Set(DESTINATIONS.filter(({ id }) => SANS_GARE.has(id)).map(({ name }) => name));
const sansGare = (point: GeoPoint) => NOMS_SANS_GARE.has((point as { name?: string }).name ?? '');

/** Un même réseau de trains dessert-il les deux lieux ? Un pays inconnu reçoit le bénéfice du doute. */
function reliesParLeRail(origin: GeoPoint, destination: GeoPoint): boolean {
  if (sansGare(origin) || sansGare(destination)) return false;
  const pays = [paysDuPoint(origin), paysDuPoint(destination)].filter((code) => code !== undefined);
  return pays.length === 0 || RESEAUX_DE_TRAINS.some((reseau) => pays.every((code) => reseau.includes(code)));
}

/** Une estimation n'est pas juste à la minute : 5 h 50, pas 5 h 47. */
function arrondi(minutes: number): number {
  const pas = minutes < 180 ? 5 : minutes < 600 ? 10 : 30;
  return Math.max(pas, Math.round(minutes / pas) * pas);
}

/** Les deux bouts d'un trajet, chacun à l'allure de son pays. */
const allureMoyenne = (km: number, kmhAuDepart: number, kmhALArrivee: number) =>
  (km / 2 / kmhAuDepart + km / 2 / kmhALArrivee) * 60;

/** La vitesse moyenne sur les routes autour d'un point, en km/h. */
const kmhSurRoute = (point: GeoPoint) =>
  KMH_SUR_L_ILE[terreDe(point)] ?? KMH_SUR_ROUTE[paysDuPoint(point) ?? ''] ?? KMH_SUR_ROUTE_AILLEURS;

const kmhEnTrain = (point: GeoPoint) => KMH_EN_TRAIN[paysDuPoint(point) ?? ''] ?? KMH_EN_TRAIN_AILLEURS;

/** Un vol direct, de piste à piste. */
const minutesDeVol = (km: number) => VOL_MIN + km / VOL_KM_PAR_MINUTE;
const minutesALAeroport = (km: number) => (km > LONG_COURRIER_KM ? AEROPORT_LONG_COURRIER_MIN : AEROPORT_MIN);

/** L'aller en train : par les grandes lignes quand elles passent, sinon de proche en proche. */
function minutesEnTrain(origin: GeoPoint, destination: GeoPoint, sol: CheminAuSol): number {
  const [depart, arrivee] = [kmhEnTrain(origin), kmhEnTrain(destination)];
  const ligne = parLesGrandesLignes(origin, destination, depart, arrivee);
  // Un train direct connu en dit plus qu'une vitesse moyenne : Ajaccio–Bastia, 3 h 40.
  if (ligne.direct !== null) return ligne.direct;
  const traversees = sol.passages.reduce((total, passage) => total + (passage.trainMin ?? 0) / 2, 0);
  return Math.min(ligne.minutes, allureMoyenne(sol.km, depart, arrivee) + traversees);
}

const estimated = (cents: number): PricedValue => ({
  cents: Math.round(cents),
  source: 'estimated',
});

/**
 * Options de transport plausibles entre deux points, de la moins chère à la
 * plus chère. Le nombre de participants ne change que la voiture, qui se
 * partage.
 */
export function estimateTransportOptions(
  origin: GeoPoint,
  destination: GeoPoint,
  participants = 1,
): TransportEstimate[] {
  const direct = haversineKm(origin, destination);
  const sol = cheminAuSol(origin, destination);
  const road = kilometresDuChemin(sol, direct) ?? Infinity;
  // Le tunnel sous la Manche, le détroit de Messine… : un billet et une attente de plus.
  const passages = sol?.passages ?? [];
  const enPlus = (champ: 'parPersonneCents' | 'parVoitureCents' | 'routeMin') =>
    passages.reduce((total, passage) => total + passage[champ], 0);
  const auVolantMin = allureMoyenne(road, kmhSurRoute(origin), kmhSurRoute(destination)) + SORTIES_DE_VILLE_MIN;

  const options: TransportEstimate[] = [];
  const avion: TransportEstimate = {
    mode: 'plane',
    price: estimated(PLANE_BASE_CENTS + direct * PLANE_PER_KM_CENTS),
    durationMin: 2 * (arrondi(minutesDeVol(direct)) + minutesALAeroport(direct) + 2 * TRANSFERT_MIN),
    note: 'Vol aller-retour, transferts aéroport compris',
  };

  if (direct >= (sol ? AVION_A_PARTIR_DE_KM : AVION_SANS_ROUTE_A_PARTIR_DE_KM)) options.push(avion);

  const ferry = estimerLeFerry(origin, destination, sol);
  if (ferry) options.push(ferry);

  if (road <= 1600 && sol?.train && reliesParLeRail(origin, destination)) {
    options.push({
      mode: 'train',
      price: estimated(road * TRAIN_PER_KM_CENTS),
      durationMin: 2 * arrondi(minutesEnTrain(origin, destination, sol)),
      note: 'Train aller-retour, de centre-ville à centre-ville',
    });
  }

  if (road <= 2000) {
    options.push({
      mode: 'bus',
      price: estimated(road * BUS_PER_KM_CENTS + enPlus('parPersonneCents')),
      durationMin: 2 * arrondi(auVolantMin / ALLURE_DU_CAR + enPlus('routeMin') / 2),
      note: 'Bus aller-retour : le moins cher, le plus long',
      passages,
    });
  }

  if (road <= 2000 && participants >= 1) {
    // Une voiture pour quatre revient à un quart du carburant chacun.
    const occupants = Math.min(5, Math.max(1, participants));
    const auKm = coutVoitureAuKm(paysDuPoint(origin), paysDuPoint(destination));
    options.push({
      mode: 'car',
      price: estimated((road * 2 * auKm.centimes + enPlus('parVoitureCents')) / occupants + enPlus('parPersonneCents')),
      carburantReleve: auKm.releve,
      durationMin: 2 * arrondi(auVolantMin + enPlus('routeMin') / 2),
      note:
        occupants > 1
          ? `Voiture partagée à ${occupants}, carburant et péages estimés`
          : 'Voiture seul, carburant et péages estimés',
      passages,
    });
  }

  // Une île sans ligne connue, à moins de 120 km : mieux vaut l'avion que rien.
  if (options.length === 0) options.push(avion);

  return options.sort((a, b) => (a.price.cents ?? 0) - (b.price.cents ?? 0));
}

/** Entre une ville et son port, au pas d'un car ; rien quand le port est dans la ville. */
const minutesJusquAuPort = (km: number, ville: GeoPoint) =>
  km > PORT_EN_VILLE_KM ? arrondi(((km * DETOUR_ROUTIER) / (kmhSurRoute(ville) * ALLURE_DU_CAR)) * 60) : 0;

/** Le ferry, quand une ligne connue raccourcit franchement le chemin par la terre. */
function estimerLeFerry(origin: GeoPoint, destination: GeoPoint, sol: CheminAuSol | null): TransportEstimate | null {
  if (sol && !sol.detour) return null;
  const ferry = cheminEnFerry(origin, destination);
  if (!ferry) return null;
  const routeKm = ferry.avantKm + ferry.apresKm;
  const avantMin = minutesJusquAuPort(ferry.avantKm, origin);
  const apresMin = minutesJusquAuPort(ferry.apresKm, destination);
  const allerMin = avantMin + arrondi((ferry.merKm / FERRY_KMH) * 60 + FERRY_EMBARQUEMENT_MIN) + apresMin;
  if (allerMin > FERRY_ALLER_MAX_MIN) return null;
  if (sol && routeKm + ferry.merKm > sol.km * 0.8) return null;
  const mer =
    Math.min(ferry.merKm, FERRY_AU_LARGE_KM) * FERRY_PER_KM_CENTS +
    Math.max(0, ferry.merKm - FERRY_AU_LARGE_KM) * FERRY_AU_LARGE_PER_KM_CENTS;
  return {
    mode: 'ferry',
    price: estimated(FERRY_BASE_CENTS + mer + routeKm * DETOUR_ROUTIER * BUS_PER_KM_CENTS),
    durationMin: 2 * allerMin,
    note: 'Ferry aller-retour, à pied, sans cabine ni véhicule',
    ferry: { ...ferry, avantMin, apresMin },
  };
}

/** Une étape du trajet, telle qu'on peut honnêtement la décrire. */
export interface EtapeTrajet {
  /** « Paris » ou « Paris (CDG) » quand on connaît l'aéroport. */
  depuis: string;
  vers: string;
  /** Aller simple, en minutes. */
  dureeMin: number;
  /** Ce qu'on fait pendant cette étape. */
  nature: 'vol' | 'train' | 'bus' | 'route' | 'traversee' | 'transfert' | 'aeroport';
}

export interface TrajetDetaille {
  mode: TransportMode;
  etapes: EtapeTrajet[];
  /**
   * Nombre de changements sur l'aller.
   *
   * `null` quand personne ne nous l'a dit — et c'est une information en soi.
   * Afficher « direct » par défaut serait la pire des réponses : le voyageur
   * réserverait en croyant à un vol sans escale.
   */
  escales: number | null;
  /** Ce qu'on sait, et surtout ce qu'on ne sait pas, du parcours. */
  precision: string;
  /** Distance à vol d'oiseau, arrondie au kilomètre. */
  distanceKm: number;
}

/** Point de départ ou d'arrivée nommé, avec son aéroport quand il en a un. */
export interface LieuNomme extends GeoPoint {
  name: string;
  iata?: readonly string[];
}

const avecCode = (lieu: LieuNomme): string => {
  const code = lieu.iata?.[0];
  return code ? `${lieu.name} (${code})` : lieu.name;
};

/**
 * Le détail d'un trajet, sans jamais inventer d'étape.
 *
 * Ce que Tripora sait réellement varie beaucoup selon le mode et selon la
 * source du prix, et ce module s'interdit de combler les trous :
 *
 *  - **l'avion** : quand le prix vient du cache Aviasales, on connaît le
 *    nombre de changements. On l'affiche, sans prétendre savoir *où* ils ont
 *    lieu — la source ne le dit pas. Sans prix relevé, on ne sait rien du
 *    routage, et on le dit.
 *  - **le train, le bus, la voiture** : aucune API gratuite ne donne le
 *    parcours réel. On décrit donc un trajet d'un point à l'autre, avec sa
 *    durée estimée, et on renvoie vers le transporteur pour les
 *    correspondances.
 *
 * Les transferts et l'attente à l'aéroport sont les seules étapes ajoutées
 * d'office, parce qu'elles sont certaines : on ne décolle ni du centre-ville, ni
 * à l'instant où l'on arrive.
 */
export function detaillerTrajet(
  depart: LieuNomme,
  arrivee: LieuNomme,
  option: TransportEstimate,
): TrajetDetaille {
  const direct = haversineKm(depart, arrivee);
  const distanceKm = Math.round(direct);
  // Les durées d'`estimateTransportOptions` sont des aller-retour.
  const allerMin = Math.round(option.durationMin / 2);
  const escales = option.mode === 'plane' ? (option.price.stops ?? null) : null;

  if (option.mode === 'plane') {
    // La somme des étapes fait toujours exactement la durée de l'aller : un
    // détail qui se voit à l'écran.
    const attente = minutesALAeroport(direct);
    const vol = allerMin - attente - 2 * TRANSFERT_MIN;
    return {
      mode: 'plane',
      distanceKm,
      escales,
      etapes: [
        { depuis: depart.name, vers: avecCode(depart), dureeMin: TRANSFERT_MIN, nature: 'transfert' },
        { depuis: avecCode(depart), vers: avecCode(depart), dureeMin: attente, nature: 'aeroport' },
        { depuis: avecCode(depart), vers: avecCode(arrivee), dureeMin: vol, nature: 'vol' },
        { depuis: avecCode(arrivee), vers: arrivee.name, dureeMin: TRANSFERT_MIN, nature: 'transfert' },
      ],
      precision: precisionAerienne(escales),
    };
  }

  if (option.mode === 'ferry' && option.ferry) {
    return {
      mode: 'ferry',
      distanceKm,
      escales: null,
      etapes: etapesDuFerry(depart.name, arrivee.name, allerMin, option.ferry),
      precision:
        'Prix estimé à pied, sans cabine ni voiture. Certaines lignes ne circulent qu’à la belle ' +
        'saison : vérifiez auprès de la compagnie.',
    };
  }

  const nature = option.mode === 'train' ? 'train' : option.mode === 'bus' ? 'bus' : 'route';
  return {
    mode: option.mode,
    distanceKm,
    escales: null,
    etapes: [{ depuis: depart.name, vers: arrivee.name, dureeMin: allerMin, nature }],
    precision: precisionAuSol(option),
  };
}

/** Le tunnel ou le bac du parcours est dans le prix et la durée : on le dit. */
function precisionAuSol({ mode, passages = [] }: TransportEstimate): string {
  const traverse = mode !== 'train' && passages.length > 0;
  if (mode === 'car') {
    return traverse
      ? 'Trajet par la route, tunnel ou ferry compris. Durée estimée hors pauses et hors trafic.'
      : 'Trajet direct par la route. Durée estimée hors pauses et hors trafic.';
  }
  return traverse
    ? 'Tunnel ou ferry compris. Correspondances non connues : aucune source gratuite ne donne le ' +
        'détail des parcours. Durée estimée pour un trajet d’un bout à l’autre.'
    : 'Correspondances non connues : aucune source gratuite ne donne le détail des ' +
        'parcours. Durée estimée pour un trajet d’un bout à l’autre.';
}

/** Rejoindre le port, traverser, rejoindre la ville ; une étape de quelques kilomètres ne se montre pas. */
function etapesDuFerry(
  depart: string,
  arrivee: string,
  allerMin: number,
  ferry: NonNullable<TransportEstimate['ferry']>,
): EtapeTrajet[] {
  const { avantMin: avant, apresMin: apres } = ferry;
  const etapes: EtapeTrajet[] = [
    { depuis: ferry.depuis, vers: ferry.vers, dureeMin: allerMin - avant - apres, nature: 'traversee' },
  ];
  if (avant) etapes.unshift({ depuis: depart, vers: ferry.depuis, dureeMin: avant, nature: 'route' });
  if (apres) etapes.push({ depuis: ferry.vers, vers: arrivee, dureeMin: apres, nature: 'route' });
  return etapes;
}

function precisionAerienne(escales: number | null): string {
  if (escales === null) {
    return (
      'Escales inconnues : ce prix est une estimation, aucun itinéraire réel n’a été consulté. ' +
      'Durée estimée pour un vol direct.'
    );
  }
  if (escales === 0) return 'Vol direct, d’après la source du prix.';
  if (escales === 1) {
    return 'Une escale, d’après la source du prix. Elle n’en indique pas la ville : l’attente s’ajoute à la durée affichée.';
  }
  return `${escales} escales, d’après la source du prix. Elle n’en indique pas les villes : l’attente s’ajoute à la durée affichée.`;
}

/** Rejoindre la gare, la gare routière ou le port, puis en repartir. L'avion compte déjà ses transferts. */
const ACCES_MIN: Readonly<Record<TransportMode, number>> = { plane: 0, car: 0, train: 40, bus: 40, ferry: 40 };

/** L'aller le plus rapide de ces trajets, en minutes et de porte à porte. */
export const minutesPorteAPorte = (options: readonly TransportEstimate[]): number =>
  Math.min(...options.map(({ mode, durationMin }) => durationMin / 2 + ACCES_MIN[mode]));

/** L'option la moins chère, celle qui sert de référence au budget. */
export function cheapestTransport(
  origin: GeoPoint,
  destination: GeoPoint,
  participants = 1,
): TransportEstimate | null {
  return estimateTransportOptions(origin, destination, participants)[0] ?? null;
}

/** L'option au meilleur compromis temps/prix, souvent la plus raisonnable. */
export function bestValueTransport(
  origin: GeoPoint,
  destination: GeoPoint,
  participants = 1,
): TransportEstimate | null {
  const options = estimateTransportOptions(origin, destination, participants);
  if (options.length === 0) return null;
  // On paie chaque heure gagnée : 8 € l'heure, ce qui départage un bus à 55 €
  // en 8 h d'un train à 95 € en 5 h sans favoriser systématiquement l'avion.
  const HOUR_VALUE_CENTS = 800;
  return [...options].sort(
    (a, b) =>
      (a.price.cents ?? 0) + (a.durationMin / 60) * HOUR_VALUE_CENTS -
      ((b.price.cents ?? 0) + (b.durationMin / 60) * HOUR_VALUE_CENTS),
  )[0]!;
}

export const TRANSPORT_LABELS_FR: Record<TransportMode, string> = {
  plane: 'Avion',
  train: 'Train',
  bus: 'Bus',
  car: 'Voiture',
  ferry: 'Ferry',
};
