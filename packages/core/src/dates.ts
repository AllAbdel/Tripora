import { MONTHS_FR } from './preferences.js';
import type { TripConstraints } from './types.js';

/**
 * Mois que vise le voyage, de 1 à 12, ou rien s'il n'est pas encore arrêté.
 *
 * Trois écrans et trois modules posaient la même question et la résolvaient
 * chacun de leur côté ; il suffisait qu'une des copies oublie `startDate` pour
 * qu'une destination soit notée sur un autre mois que celui affiché. Une seule
 * réponse, ici.
 */
export function targetMonth(constraints: TripConstraints): number | undefined {
  const { dateMode, month, startDate, windowStart } = constraints;
  const demande = typeof month === 'number' ? month : undefined;
  // Des dates posées l'emportent sur un mois choisi avant elles : il reste
  // dans le voyage, et un séjour de janvier affichait la météo de mai.
  if (dateMode === 'exact') return moisDe(startDate) ?? demande;
  if (dateMode === 'window') return moisDe(windowStart) ?? demande;
  return demande ?? moisDe(startDate) ?? moisDe(windowStart);
}

/** Ce qui dit quand un voyage a lieu. */
export type DatesDuTrip = Pick<
  TripConstraints,
  'dateMode' | 'startDate' | 'endDate' | 'windowStart' | 'windowEnd' | 'month'
>;

/**
 * Le voyage avec les seules dates de son mode.
 *
 * L'assistant garde ce qui a été saisi dans chaque mode, pour qui change
 * d'avis. Enregistrés tels quels, ces restes ressortaient plus loin : un mois
 * choisi à l'accueil, des dates précises ensuite, et corriger le titre
 * suffisait à perdre les dates. Le week-end garde son mois : « un week-end en
 * mars » se dit.
 */
export function sansDatesPerimees<T extends DatesDuTrip>(constraints: T): T {
  const propre = { ...constraints };
  if (propre.dateMode !== 'exact') {
    delete propre.startDate;
    delete propre.endDate;
  }
  if (propre.dateMode !== 'window') {
    delete propre.windowStart;
    delete propre.windowEnd;
  }
  if (propre.dateMode === 'exact' || propre.dateMode === 'window') delete propre.month;
  return propre;
}

const JOUR_MS = 86_400_000;

/** Combien de jours du départ au retour, les deux compris ; zéro si le retour précède. */
export function joursDuSejour(debut: string, fin: string): number {
  const jours = Math.round((Date.parse(fin) - Date.parse(debut)) / JOUR_MS) + 1;
  return Number.isNaN(jours) ? 0 : Math.max(0, jours);
}

/** La date de la n-ième journée, tant que le départ est fixé au jour près ; rien sinon. */
export function dateDeLaJournee(
  { dateMode, startDate }: Pick<DatesDuTrip, 'dateMode' | 'startDate'>,
  journee: number,
): string | undefined {
  if (dateMode !== 'exact' || !startDate) return undefined;
  const depart = Date.parse(`${startDate}T00:00:00Z`);
  if (Number.isNaN(depart)) return undefined;
  return new Date(depart + (journee - 1) * JOUR_MS).toISOString().slice(0, 10);
}

/** Le mois d'une date ISO, lu en UTC ; rien pour une date absente ou illisible. */
function moisDe(iso: string | undefined): number | undefined {
  if (!iso) return undefined;
  const mois = new Date(iso).getUTCMonth() + 1;
  return Number.isNaN(mois) ? undefined : mois;
}

/** Jusqu'à ce jour du mois, on peut encore proposer de partir ce mois-ci. */
const DERNIER_JOUR_POUR_CE_MOIS = 15;

/**
 * Le mois dont on parle à qui se demande où partir : celui-ci dans sa première
 * quinzaine, le suivant après. Un groupe s'y prend quelques semaines à
 * l'avance, et le 30 décembre « Où partir en décembre ? » n'aide plus personne.
 */
export function moisOuPartir(maintenant: Date = new Date()): number {
  const mois = maintenant.getMonth() + 1;
  return maintenant.getDate() <= DERNIER_JOUR_POUR_CE_MOIS ? mois : (mois % 12) + 1;
}

/** « juillet », pour une phrase ; vide si le mois n'est pas fixé. */
export function monthNameFr(month: number | undefined): string {
  if (month === undefined || month < 1 || month > 12) return '';
  return MONTHS_FR[month - 1]!;
}
