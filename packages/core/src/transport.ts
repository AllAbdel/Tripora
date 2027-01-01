import { haversineKm } from './geo.js';
import { coutVoitureAuKm } from './carburant.js';
import { DESTINATIONS } from './catalog/destinations.js';
import { RESEAUX_DE_TRAINS, SANS_GARE } from './catalog/mers.js';
import { codeDuPays } from './catalog/pays.js';
import { cheminAuSol, cheminEnFerry, type CheminAuSol, type CheminEnFerry } from './chemins.js';
import type { PricedValue } from './freshness.js';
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
 */

export interface TransportEstimate {
  mode: TransportMode;
  price: PricedValue;
  durationMin: number;
  /** Pourquoi ce mode est proposé, ou pourquoi il ne l'est pas. */
  note: string;
  /**
   * Vrai quand l'estimation repose sur les prix du carburant d'OpenVan : la
   * licence demande alors d'afficher « Data: OpenVan.camp » à côté.
   */
  carburantReleve?: boolean;
  /** Pour un ferry : les ports, et les kilomètres avant, pendant et après la traversée. */
  ferry?: CheminEnFerry;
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
const BUS_KMH = 65;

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
 * Le pays d'un point, quand il le dit : le code d'une destination du
 * catalogue, ou le nom de pays d'une ville de départ (« France »).
 */
function paysDuPoint(point: GeoPoint): string | undefined {
  const code = (point as { countryCode?: unknown }).countryCode;
  if (typeof code === 'string' && code) return code;
  const nom = (point as { country?: unknown }).country;
  return typeof nom === 'string' ? codeDuPays(nom) : undefined;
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
  const enPlus = (champ: 'parPersonneCents' | 'parVoitureCents' | 'routeMin' | 'trainMin') =>
    passages.reduce((total, passage) => total + (passage[champ] ?? 0), 0);

  const options: TransportEstimate[] = [];
  const avion: TransportEstimate = {
    mode: 'plane',
    price: estimated(PLANE_BASE_CENTS + direct * PLANE_PER_KM_CENTS),
    durationMin: Math.round(120 + (direct / 750) * 60 + 120),
    note: 'Vol aller-retour, transferts aéroport compris',
  };

  if (direct >= (sol ? AVION_A_PARTIR_DE_KM : AVION_SANS_ROUTE_A_PARTIR_DE_KM)) options.push(avion);

  const ferry = estimerLeFerry(origin, destination, sol);
  if (ferry) options.push(ferry);

  if (road <= 1600 && sol?.train && reliesParLeRail(origin, destination)) {
    options.push({
      mode: 'train',
      price: estimated(road * TRAIN_PER_KM_CENTS),
      durationMin: Math.round((road / 130) * 60 * 2 + enPlus('trainMin')),
      note: 'Train aller-retour, de centre-ville à centre-ville',
    });
  }

  if (road <= 2000) {
    options.push({
      mode: 'bus',
      price: estimated(road * BUS_PER_KM_CENTS + enPlus('parPersonneCents')),
      durationMin: Math.round((road / BUS_KMH) * 60 * 2 + enPlus('routeMin')),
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
      durationMin: Math.round((road / 90) * 60 * 2 + enPlus('routeMin')),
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

/** Minutes de route, au pas d'un car, puis d'eau : l'aller d'une ligne de ferry. */
const minutesDeRoute = (km: number) => ((km * DETOUR_ROUTIER) / BUS_KMH) * 60;
const minutesDeMer = (km: number) => (km / FERRY_KMH) * 60 + FERRY_EMBARQUEMENT_MIN;

/** Le ferry, quand une ligne connue raccourcit franchement le chemin par la terre. */
function estimerLeFerry(origin: GeoPoint, destination: GeoPoint, sol: CheminAuSol | null): TransportEstimate | null {
  if (sol && !sol.detour) return null;
  const ferry = cheminEnFerry(origin, destination);
  if (!ferry) return null;
  const routeKm = ferry.avantKm + ferry.apresKm;
  const allerMin = minutesDeRoute(routeKm) + minutesDeMer(ferry.merKm);
  if (allerMin > FERRY_ALLER_MAX_MIN) return null;
  if (sol && routeKm + ferry.merKm > sol.km * 0.8) return null;
  const mer =
    Math.min(ferry.merKm, FERRY_AU_LARGE_KM) * FERRY_PER_KM_CENTS +
    Math.max(0, ferry.merKm - FERRY_AU_LARGE_KM) * FERRY_AU_LARGE_PER_KM_CENTS;
  return {
    mode: 'ferry',
    price: estimated(FERRY_BASE_CENTS + mer + routeKm * DETOUR_ROUTIER * BUS_PER_KM_CENTS),
    durationMin: Math.round(allerMin * 2),
    note: 'Ferry aller-retour, à pied, sans cabine ni véhicule',
    ferry,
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
  nature: 'vol' | 'train' | 'bus' | 'route' | 'traversee' | 'transfert';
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
 * Le transfert aéroport est la seule étape ajoutée d'office, parce qu'elle est
 * certaine : on ne décolle pas du centre-ville.
 */
export function detaillerTrajet(
  depart: LieuNomme,
  arrivee: LieuNomme,
  option: TransportEstimate,
): TrajetDetaille {
  const distanceKm = Math.round(haversineKm(depart, arrivee));
  // Les durées d'`estimateTransportOptions` sont des aller-retour.
  const allerMin = Math.round(option.durationMin / 2);
  const escales = option.mode === 'plane' ? (option.price.stops ?? null) : null;

  if (option.mode === 'plane') {
    // Une heure de part et d'autre sur un long-courrier, moins sur un saut de
    // puce — et jamais au point de laisser moins de trois quarts d'heure de
    // vol, ce qui ne ressemblerait à rien. La somme des étapes fait toujours
    // exactement la durée de l'aller : un détail qui se voit à l'écran.
    const transfert = Math.min(60, Math.max(15, Math.floor((allerMin - 45) / 2)));
    const vol = allerMin - transfert * 2;
    return {
      mode: 'plane',
      distanceKm,
      escales,
      etapes: [
        { depuis: depart.name, vers: avecCode(depart), dureeMin: transfert, nature: 'transfert' },
        { depuis: avecCode(depart), vers: avecCode(arrivee), dureeMin: vol, nature: 'vol' },
        { depuis: avecCode(arrivee), vers: arrivee.name, dureeMin: transfert, nature: 'transfert' },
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
function etapesDuFerry(depart: string, arrivee: string, allerMin: number, ferry: CheminEnFerry): EtapeTrajet[] {
  const SEUIL_KM = 12;
  const avant = ferry.avantKm > SEUIL_KM ? Math.round(minutesDeRoute(ferry.avantKm)) : 0;
  const apres = ferry.apresKm > SEUIL_KM ? Math.round(minutesDeRoute(ferry.apresKm)) : 0;
  const etapes: EtapeTrajet[] = [
    { depuis: ferry.depuis, vers: ferry.vers, dureeMin: allerMin - avant - apres, nature: 'traversee' },
  ];
  if (avant) etapes.unshift({ depuis: depart, vers: ferry.depuis, dureeMin: avant, nature: 'route' });
  if (apres) etapes.push({ depuis: ferry.vers, vers: arrivee, dureeMin: apres, nature: 'route' });
  return etapes;
}

function precisionAerienne(escales: number | null): string {
  if (escales === null) {
    return 'Escales inconnues : ce prix est une estimation, aucun itinéraire réel n’a été consulté.';
  }
  if (escales === 0) return 'Vol direct, d’après la source du prix.';
  if (escales === 1) {
    return 'Une escale, d’après la source du prix. Elle n’en indique pas la ville.';
  }
  return `${escales} escales, d’après la source du prix. Elle n’en indique pas les villes.`;
}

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
