import { dateDuJour, localeActive, momentDuVoyage } from '@tripora/core';
import type { TripSummary } from './trips';

/** L'état d'un voyage, en deux mots. */
const ETATS: Record<string, string> = {
  draft: 'Brouillon',
  proposing: 'En recherche',
  voting: 'Vote en cours',
  planned: 'Destination choisie',
  ongoing: 'En cours',
  done: 'Terminé',
};

export const etatDuVoyage = (statut: string): string => ETATS[statut] ?? statut;

const DATE = /^\d{4}-\d{2}-\d{2}$/u;

/**
 * Les dates du voyage, au plus court : « 12–18 juil. », « Jul 12 – 18 ».
 * `Intl` les écrit dans la langue de la personne, mois abrégé compris ; rien
 * à traduire. Sans dates arrêtées, rien : une étiquette n'invente pas.
 */
export function datesCourtes(de: string | null | undefined, a: string | null | undefined): string | null {
  if (!de || !a || !DATE.test(de) || !DATE.test(a)) return null;
  const format = new Intl.DateTimeFormat(localeActive(), { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const debut = new Date(`${de}T00:00:00Z`);
  return de === a ? format.format(debut) : format.formatRange(debut, new Date(`${a}T00:00:00Z`));
}

/** Un voyage dont le retour est passé. */
export const estPasse = (trip: TripSummary, aujourdhui = dateDuJour()): boolean =>
  Boolean(trip.endDate && trip.endDate < aujourdhui);

/**
 * Le voyage à mettre en avant : celui qu'on vit, sinon le prochain départ
 * daté, sinon le plus récent qui ne soit pas fini.
 */
export function voyageEnVedette(trips: readonly TripSummary[], aujourdhui = dateDuJour()): TripSummary | null {
  const aVenir = trips.filter((trip) => !estPasse(trip, aujourdhui));
  const [prochain] = aVenir
    .filter((trip) => trip.startDate && trip.endDate)
    .sort((a, b) => a.startDate!.localeCompare(b.startDate!));
  return prochain ?? aVenir[0] ?? null;
}

/** « Départ dans 24 jours », « Jour 2 sur 5 » ; rien sans dates arrêtées. */
export function compteARebours(trip: TripSummary, aujourdhui = dateDuJour()): string | null {
  const moment = momentDuVoyage(trip.startDate ?? null, trip.endDate ?? null, aujourdhui);
  if (!moment || moment.phase === 'apres') return null;
  if (moment.phase === 'pendant') return `Jour ${moment.jour} sur ${moment.sur}`;
  return moment.dansJours === 1 ? 'Départ demain' : `Départ dans ${moment.dansJours} jours`;
}
