import {
  LIGNES_DE_FERRY,
  MERS,
  PACIFIQUE,
  PASSAGES,
  RELAIS,
  RELAIS_SANS_RAIL,
  TERRES,
  type Boite,
  type Passage,
  type Relais,
  type Sommet,
} from './catalog/mers.js';
import { haversineKm } from './geo.js';
import type { GeoPoint } from './types.js';

/**
 * Par où passe un trajet au sol, et par où passe un ferry.
 *
 * La ligne droite suffit entre Lyon et Berlin ; elle ment entre Bari et
 * Dubrovnik (200 km d'eau, 1 500 km de route) et entre Nice et Ajaccio (pas de
 * route du tout). Ce module cherche le plus court chemin qui ne traverse
 * aucune mer du catalogue, en passant par les relais connus : Trieste, Gênes,
 * le tunnel sous la Manche, le détroit de Messine…
 */

export interface CheminAuSol {
  /** Longueur du chemin, d'un relais à l'autre à vol d'oiseau. */
  km: number;
  /** Vrai quand il a fallu contourner une mer ou franchir un passage. */
  detour: boolean;
  /** Les bras de mer franchis sans quitter son train, son car ou sa voiture. */
  passages: readonly Passage[];
  /** Vrai quand un train peut suivre ce chemin de bout en bout. */
  train: boolean;
}

export interface CheminEnFerry {
  /** Le port où l'on embarque, puis celui où l'on débarque. */
  depuis: string;
  vers: string;
  /** Kilomètres par la route avant la traversée, sur l'eau, puis après. */
  avantKm: number;
  merKm: number;
  apresKm: number;
}

/** Plus loin, personne n'y va par la route : on ne cherche plus. */
const PORTEE_KM = 2000;

const contient = ([sud, ouest, nord, est]: Boite, { lat, lng }: GeoPoint) =>
  lat >= sud && lat <= nord && lng >= ouest && lng <= est;

/**
 * La terre qui porte un point : le nom d'une île sans pont, ou « continent »
 * pour tout ce que les routes relient, des deux Amériques à l'Eurasie.
 */
export function terreDe(point: GeoPoint): string {
  for (const [nom, ...boites] of TERRES) {
    if (boites.some((boite) => contient(boite, point))) return nom;
  }
  if (PACIFIQUE.some((boite) => contient(boite, point))) {
    return `pacifique/${Math.round(point.lat)}/${Math.round(point.lng)}`;
  }
  return 'continent';
}

/** Les mers découpées en segments, avec leur boîte pour écarter vite ceux qui sont loin. */
const COUPURES: readonly (readonly [Sommet, Sommet])[] = MERS.flatMap(([, ...trace]) =>
  trace.slice(1).map((fin, index) => [trace[index]!, fin] as const),
);

const cote = (a: Sommet, b: Sommet, lat: number, lng: number) =>
  (b[1] - a[1]) * (lat - a[0]) - (b[0] - a[0]) * (lng - a[1]);

/** La ligne droite entre deux points du continent traverse-t-elle une mer ? */
function traverseUneMer(depart: GeoPoint, arrivee: GeoPoint): boolean {
  const sud = Math.min(depart.lat, arrivee.lat);
  const nord = Math.max(depart.lat, arrivee.lat);
  const ouest = Math.min(depart.lng, arrivee.lng);
  const est = Math.max(depart.lng, arrivee.lng);
  const debut: Sommet = [depart.lat, depart.lng];
  const fin: Sommet = [arrivee.lat, arrivee.lng];
  return COUPURES.some(([a, b]) => {
    if (Math.max(a[0], b[0]) < sud || Math.min(a[0], b[0]) > nord) return false;
    if (Math.max(a[1], b[1]) < ouest || Math.min(a[1], b[1]) > est) return false;
    return (
      cote(debut, fin, a[0], a[1]) > 0 !== cote(debut, fin, b[0], b[1]) > 0 &&
      cote(a, b, depart.lat, depart.lng) > 0 !== cote(a, b, arrivee.lat, arrivee.lng) > 0
    );
  });
}

/** Un pas de la recherche : deux points de la même terre, sans mer entre eux. */
function pasDirect(depart: GeoPoint, terreDepart: string, arrivee: GeoPoint, terreArrivee: string): number {
  if (terreDepart !== terreArrivee) return Infinity;
  const km = haversineKm(depart, arrivee);
  if (km > PORTEE_KM || (terreDepart === 'continent' && traverseUneMer(depart, arrivee))) return Infinity;
  return km;
}

/**
 * Peut-on aller tout droit d'un point à l'autre sans traverser de mer ? Jersey
 * est à soixante kilomètres de Cherbourg, mais on n'en est pas voisin.
 */
export function memeRive(un: GeoPoint, autre: GeoPoint): boolean {
  return pasDirect(un, terreDe(un), autre, terreDe(autre)) !== Infinity;
}

const NOMS_DES_RELAIS = Object.keys(RELAIS) as Relais[];
const POINTS_RELAIS = NOMS_DES_RELAIS.map((nom) => {
  const [lat, lng, terre] = RELAIS[nom];
  return { lat, lng, terre: terre as string };
});

/** Un bout de chemin : sa longueur, et les bras de mer qu'il franchit. */
type Troncon = Pick<CheminAuSol, 'km' | 'passages'>;

/** Le plus court chemin de chaque relais à tous les autres, pour un train ou pour qui roule. */
function tronconsEntreRelais(enTrain: boolean): Troncon[][] {
  const ferme = (relais: number) => enTrain && RELAIS_SANS_RAIL.has(NOMS_DES_RELAIS[relais]!);
  const troncons = POINTS_RELAIS.map((a, i) =>
    POINTS_RELAIS.map<Troncon>((b, j) => ({
      km: ferme(i) || ferme(j) ? Infinity : i === j ? 0 : pasDirect(a, a.terre, b, b.terre),
      passages: [],
    })),
  );
  for (const passage of PASSAGES) {
    if (enTrain && passage.trainMin === null) continue;
    const i = NOMS_DES_RELAIS.indexOf(passage.de);
    const j = NOMS_DES_RELAIS.indexOf(passage.a);
    const km = haversineKm(POINTS_RELAIS[i]!, POINTS_RELAIS[j]!);
    troncons[i]![j] = troncons[j]![i] = { km, passages: [passage] };
  }
  troncons.forEach((depuisLe, par) => {
    for (const ligne of troncons) {
      const avant = ligne[par]!;
      depuisLe.forEach((apres, vers) => {
        const km = avant.km + apres.km;
        if (km < ligne[vers]!.km) ligne[vers] = { km, passages: [...avant.passages, ...apres.passages] };
      });
    }
  });
  return troncons;
}

interface Situation {
  terre: string;
  /** Kilomètres jusqu'à chaque relais, sans traverser de mer. */
  auxRelais: readonly number[];
}

/** Les points déjà situés : un voyage compare des centaines de destinations au même départ. */
const situes = new Map<string, Situation>();

function situer(point: GeoPoint): Situation {
  const cle = `${point.lat} ${point.lng}`;
  let situation = situes.get(cle);
  if (!situation) {
    const terre = terreDe(point);
    situation = { terre, auxRelais: POINTS_RELAIS.map((relais) => pasDirect(point, terre, relais, relais.terre)) };
    situes.set(cle, situation);
  }
  return situation;
}

let reseaux: { tous: Troncon[][]; trains: Troncon[][] } | null = null;

const AUCUN: Troncon = { km: Infinity, passages: [] };

/** Par les relais, le plus court chemin ; de longueur infinie quand il n'y en a pas. */
function parLesRelais(depart: Situation, arrivee: Situation, reseau: readonly Troncon[][]): Troncon {
  let meilleur = AUCUN;
  depart.auxRelais.forEach((avantKm, i) => {
    if (avantKm >= meilleur.km) return;
    arrivee.auxRelais.forEach((apresKm, j) => {
      const entre = reseau[i]![j]!;
      const km = avantKm + entre.km + apresKm;
      if (km < meilleur.km) meilleur = { km, passages: entre.passages };
    });
  });
  return meilleur;
}

/**
 * Le plus court chemin par la terre entre deux points, ou `null` quand une mer
 * ou une frontière fermée les sépare sans passage connu, et quand ils sont trop
 * loin l'un de l'autre pour que la question se pose.
 */
export function cheminAuSol(depart: GeoPoint, arrivee: GeoPoint): CheminAuSol | null {
  const d = situer(depart);
  const a = situer(arrivee);
  const direct = pasDirect(depart, d.terre, arrivee, a.terre);
  if (direct !== Infinity) return { km: direct, detour: false, passages: [], train: true };

  reseaux ??= { tous: tronconsEntreRelais(false), trains: tronconsEntreRelais(true) };
  const chemin = parLesRelais(d, a, reseaux.tous);
  if (chemin.km === Infinity) return null;
  // Un train ne fait pas un détour que personne ne ferait : même chemin, ou rien.
  return { ...chemin, detour: true, train: parLesRelais(d, a, reseaux.trains).km <= chemin.km * 1.05 };
}

/** Au-delà, « rejoindre le port par la route » n'a plus rien d'une promenade. */
const ROUTE_MAX_KM = 1200;

const QUAIS = LIGNES_DE_FERRY.flatMap(([un, autre]) => [[un, autre] as const, [autre, un] as const]).map(
  ([embarquement, debarquement]) => {
    const quai = { lat: embarquement[1], lng: embarquement[2] };
    const rive = { lat: debarquement[1], lng: debarquement[2] };
    return { depuis: embarquement[0], vers: debarquement[0], quai, rive, merKm: haversineKm(quai, rive) };
  },
);

/**
 * La ligne de ferry qui raccourcit le plus le trajet, route comprise, ou `null`
 * quand aucune ligne connue ne relie ces deux terres.
 */
export function cheminEnFerry(depart: GeoPoint, arrivee: GeoPoint): CheminEnFerry | null {
  let meilleur: CheminEnFerry | null = null;
  let leMoins = Infinity;
  for (const { depuis, vers, quai, rive, merKm } of QUAIS) {
    // À vol d'oiseau, déjà trop long : inutile de chercher la route.
    const auMoins = haversineKm(depart, quai) + haversineKm(rive, arrivee);
    if (auMoins > ROUTE_MAX_KM || auMoins + merKm >= leMoins) continue;
    const avantKm = cheminAuSol(depart, quai)?.km ?? Infinity;
    const apresKm = cheminAuSol(rive, arrivee)?.km ?? Infinity;
    if (avantKm + apresKm > ROUTE_MAX_KM || avantKm + merKm + apresKm >= leMoins) continue;
    meilleur = { depuis, vers, avantKm, merKm, apresKm };
    leMoins = avantKm + merKm + apresKm;
  }
  return meilleur;
}
