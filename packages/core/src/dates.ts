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

/** Le mois d'une date ISO, lu en UTC ; rien pour une date absente ou illisible. */
function moisDe(iso: string | undefined): number | undefined {
  if (!iso) return undefined;
  const mois = new Date(iso).getUTCMonth() + 1;
  return Number.isNaN(mois) ? undefined : mois;
}

/** « juillet », pour une phrase ; vide si le mois n'est pas fixé. */
export function monthNameFr(month: number | undefined): string {
  if (month === undefined || month < 1 || month > 12) return '';
  return MONTHS_FR[month - 1]!;
}
