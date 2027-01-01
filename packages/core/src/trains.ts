import { DESTINATIONS } from './catalog/destinations.js';
import { ORIGINS } from './catalog/origins.js';
import { LIGNES_DE_TRAIN } from './catalog/trains.js';
import { memeRive } from './chemins.js';
import { haversineKm } from './geo.js';
import type { GeoPoint } from './types.js';

/**
 * Combien de temps en train, d'une ville à l'autre.
 *
 * Une vitesse moyenne ne dit rien : Paris–Lyon se fait à 200 km/h, Lyon–Nantes
 * à 100, Bucarest–Cluj à 40. On cherche donc le plus court chemin sur les
 * grandes lignes du catalogue, correspondances comprises, et l'on rejoint la
 * première comme la dernière gare au pas d'un train ordinaire.
 */

/** Descendre, attendre, remonter. */
const CORRESPONDANCE_MIN = 40;
/** Là où les lignes n'arrivent pas dans la même gare, il faut aussi traverser la ville. */
const CORRESPONDANCE_ENTRE_GARES_MIN: Readonly<Record<string, number>> = { paris: 65, londres: 75, madrid: 55 };
/** En deçà, la gare est dans la ville : on ne compte ni métro ni taxi. */
const EN_VILLE_KM = 15;
/** Au-delà, on ne va plus chercher une grande ligne. */
const ACCES_MAX_KM = 150;

interface Gare extends GeoPoint {
  nom: string;
}

/** Un arrêt s'écrit comme une destination (`lyon`), ou comme une ville de départ avec sa majuscule (`Metz`). */
function gareDe(nom: string): Gare {
  const lieu = DESTINATIONS.find(({ id }) => id === nom) ?? ORIGINS.find(({ name }) => name === nom);
  // `trains.test.ts` vérifie que chaque arrêt du catalogue existe.
  if (!lieu) throw new RangeError(nom);
  return { nom, lat: lieu.lat, lng: lieu.lng };
}

/** Une ligne écrite « lyon 120 · marseille 195 », arrêt par arrêt. */
export function arretsDeLaLigne(ligne: string): { nom: string; minutes: number }[] {
  return ligne.split(' · ').map((arret, index) => {
    const coupure = index === 0 ? arret.length : arret.lastIndexOf(' ');
    return { nom: arret.slice(0, coupure), minutes: Number(arret.slice(coupure + 1)) || 0 };
  });
}

interface Reseau {
  gares: readonly Gare[];
  /** Pour chaque gare, celles qu'un même train atteint, et en combien de minutes. */
  directs: readonly ReadonlyMap<number, number>[];
}

const correspondance = ({ nom }: Gare) => CORRESPONDANCE_ENTRE_GARES_MIN[nom] ?? CORRESPONDANCE_MIN;

let reseauLu: Reseau | undefined;

/** Le réseau se lit une fois, au premier trajet demandé. */
function reseau(): Reseau {
  if (reseauLu) return reseauLu;
  const gares: Gare[] = [];
  const rangs = new Map<string, number>();
  const directs: Map<number, number>[] = [];
  const rangDe = (nom: string) => {
    let rang = rangs.get(nom);
    if (rang === undefined) {
      rang = gares.push(gareDe(nom)) - 1;
      rangs.set(nom, rang);
      directs.push(new Map());
    }
    return rang;
  };
  for (const ligne of LIGNES_DE_TRAIN) {
    const arrets = arretsDeLaLigne(ligne).map(({ nom, minutes }) => [rangDe(nom), minutes] as const);
    arrets.forEach(([de, debut], index) => {
      for (const [vers, fin] of arrets.slice(index + 1)) {
        const duree = Math.min(fin - debut, directs[de]!.get(vers) ?? Infinity);
        directs[de]!.set(vers, duree);
        directs[vers]!.set(de, duree);
      }
    });
  }
  reseauLu = { gares, directs };
  return reseauLu;
}

/** Les gares d'où partir d'un lieu, et le temps pour les rejoindre. */
function accesAuxGares(lieu: GeoPoint, kmh: number): [gare: number, minutes: number][] {
  const acces: [number, number][] = [];
  reseau().gares.forEach((gare, rang) => {
    if (Math.abs(gare.lat - lieu.lat) * 111 > ACCES_MAX_KM) return;
    const km = haversineKm(lieu, gare);
    if (km > ACCES_MAX_KM || !memeRive(lieu, gare)) return;
    acces.push([rang, km <= EN_VILLE_KM ? 0 : (km / kmh) * 60]);
  });
  return acces;
}

/** Le temps pour atteindre chaque gare depuis un lieu, par les grandes lignes. */
function minutesVersLesGares(origine: GeoPoint, kmh: number): readonly number[] {
  const { gares, directs } = reseau();
  const temps = gares.map(() => Infinity);
  for (const [rang, minutes] of accesAuxGares(origine, kmh)) temps[rang] = minutes;
  const faites = new Set<number>();
  for (;;) {
    let ici = -1;
    temps.forEach((minutes, rang) => {
      if (minutes < Infinity && !faites.has(rang) && (ici < 0 || minutes < temps[ici]!)) ici = rang;
    });
    if (ici < 0) return temps;
    faites.add(ici);
    // Au départ de sa propre ville, on monte sans attendre de correspondance.
    const depart = temps[ici]! + (temps[ici] === 0 ? 0 : correspondance(gares[ici]!));
    for (const [vers, duree] of directs[ici]!) temps[vers] = Math.min(temps[vers]!, depart + duree);
  }
}

let dernier: { origine: GeoPoint; kmh: number; temps: readonly number[] } | undefined;

/**
 * L'aller en train par les grandes lignes. Les vitesses sont celles des trains
 * ordinaires, pour rejoindre une gare au départ et en repartir à l'arrivée.
 *
 * `direct` est le temps d'une seule ligne d'une ville à l'autre, quand il y en a
 * une : il l'emporte alors sur tout calcul.
 */
export function parLesGrandesLignes(
  origine: GeoPoint,
  destination: GeoPoint,
  kmhAuDepart: number,
  kmhALArrivee: number,
): { minutes: number; direct: number | null } {
  // Une recherche note toutes les destinations depuis un même départ.
  if (dernier?.origine.lat !== origine.lat || dernier.origine.lng !== origine.lng || dernier.kmh !== kmhAuDepart) {
    dernier = { origine, kmh: kmhAuDepart, temps: minutesVersLesGares(origine, kmhAuDepart) };
  }
  const { temps } = dernier;
  let minutes = Infinity;
  let direct = Infinity;
  for (const [rang, acces] of accesAuxGares(destination, kmhALArrivee)) {
    minutes = Math.min(minutes, temps[rang]! + acces + (acces > 0 ? CORRESPONDANCE_MIN : 0));
    if (acces > 0) continue;
    for (const [gare, duree] of reseau().directs[rang]!) if (temps[gare] === 0) direct = Math.min(direct, duree);
  }
  return { minutes, direct: direct === Infinity ? null : direct };
}
