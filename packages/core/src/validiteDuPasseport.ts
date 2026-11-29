import type { TripConstraints } from './types.js';

/**
 * Le passeport sera-t-il encore bon ?
 *
 * Beaucoup de pays refusent l'embarquement à un passeport qui expire moins
 * de six mois après la date de retour — la règle la plus répandue, et celle
 * qu'on découvre au comptoir. Quand la personne a indiqué la date
 * d'expiration de son passeport (dans son profil, sur son appareil), Tripora
 * la compare au retour du voyage.
 *
 * Le retour n'est pas toujours connu au jour près : sans dates exactes, on
 * prend le plus tard possible — la fin de la fenêtre, ou la fin du mois visé
 * plus la durée du séjour. Mieux vaut prévenir d'un passeport un peu juste
 * que rassurer à tort.
 */

export type ValiditeDuPasseport = 'expire-avant-le-retour' | 'moins-de-six-mois' | 'valable';

/** Une date `AAAA-MM-JJ` décalée de `jours` jours (UTC : pas d'heure d'été qui s'en mêle). */
function plusJours(date: string, jours: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + jours);
  return d.toISOString().slice(0, 10);
}

/** Une date `AAAA-MM-JJ` décalée de `mois` mois, le jour ramené à la fin d'un mois plus court. */
function plusMois(date: string, mois: number): string {
  const [annee, m, jour] = date.split('-').map(Number) as [number, number, number];
  const cible = new Date(Date.UTC(annee, m - 1 + mois, 1));
  const dernierJour = new Date(Date.UTC(cible.getUTCFullYear(), cible.getUTCMonth() + 1, 0)).getUTCDate();
  cible.setUTCDate(Math.min(jour, dernierJour));
  return cible.toISOString().slice(0, 10);
}

const DATE = /^\d{4}-\d{2}-\d{2}$/u;

/**
 * Le dernier jour possible du voyage (`AAAA-MM-JJ`), ou `null` quand rien ne
 * le situe encore. Un mois visé sans année est le prochain : juillet, en
 * novembre, c'est juillet de l'année suivante.
 */
export function retourAuPlusTard(
  constraints: Pick<TripConstraints, 'dateMode' | 'startDate' | 'endDate' | 'windowEnd' | 'month' | 'durationDays'>,
  aujourdhui: Date = new Date(),
): string | null {
  const duree = Math.max(1, constraints.durationDays || 1);
  if (constraints.endDate && DATE.test(constraints.endDate)) return constraints.endDate;
  if (constraints.startDate && DATE.test(constraints.startDate)) return plusJours(constraints.startDate, duree - 1);
  if (constraints.windowEnd && DATE.test(constraints.windowEnd)) return constraints.windowEnd;
  if (typeof constraints.month === 'number' && constraints.month >= 1 && constraints.month <= 12) {
    const moisCourant = aujourdhui.getUTCMonth() + 1;
    const annee = aujourdhui.getUTCFullYear() + (constraints.month < moisCourant ? 1 : 0);
    const finDuMois = new Date(Date.UTC(annee, constraints.month, 0)).toISOString().slice(0, 10);
    return plusJours(finDuMois, duree - 1);
  }
  return null;
}

/** Ce que vaut un passeport qui expire le `expiration` pour un retour le `retour` (`AAAA-MM-JJ`). */
export function validiteDuPasseport(expiration: string, retour: string): ValiditeDuPasseport {
  if (expiration < retour) return 'expire-avant-le-retour';
  if (expiration < plusMois(retour, 6)) return 'moins-de-six-mois';
  return 'valable';
}
