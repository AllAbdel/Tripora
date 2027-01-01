import {
  calendrierDuVoyage,
  evenementsDesReservations,
  formatCents,
  fold,
  type EvenementDuProgramme,
  type Reservation,
} from '@tripora/core';
import { traduireDansLaLangueActive } from '@/i18n/traductionAuRendu';
import type { ItineraryDayView } from './itinerary';
import { partagerUnFichier } from './natif';

/**
 * Du programme affiché au fichier téléchargé.
 *
 * Le format lui-même vit dans le moteur, où il est testé ; ici on ne fait que
 * traduire les journées de l'écran en événements, et déclencher le
 * téléchargement. Sur téléphone, ouvrir le fichier propose directement
 * d'ajouter les événements au calendrier. Dans l'application mobile, où un
 * lien de téléchargement ne fait rien, il passe par la feuille de partage :
 * on choisit son agenda, ou on l'envoie au groupe.
 */

/** Les journées sans date ne peuvent pas aller dans un calendrier. */
export function programmeDate(journees: readonly ItineraryDayView[]): boolean {
  return journees.length > 0 && journees.every((jour) => Boolean(jour.date));
}

export function evenementsDuProgramme(
  journees: readonly ItineraryDayView[],
  devise = 'EUR',
): EvenementDuProgramme[] {
  return journees.flatMap((jour) =>
    jour.date
      ? jour.items.map((item) => {
          const details = [
            item.notes ?? item.reason,
            item.costCents > 0
              ? `Budget indicatif : ${formatCents(item.costCents, devise, { hideCentimes: true })}`
              : null,
          ].filter(Boolean);
          return {
            id: item.id,
            titre: item.title,
            date: jour.date!,
            debut: item.startTime,
            fin: item.endTime,
            ...(details.length > 0 ? { description: details.join('\n') } : {}),
          };
        })
      : [],
  );
}

/** Les mots de Tripora dans un rendez-vous tiré d'une réservation ; le reste a été tapé par la personne. */
const NOS_MOTS = /^(?:(?:Arrivée|Départ) : |Réservation n° )/u;

/**
 * L'agenda sort de la page : la traduction au rendu ne le voit pas passer, et
 * le programme arrivait en français dans l'agenda de tout le monde. Le nom
 * d'un logement, une adresse, un lien restent tels qu'ils ont été saisis.
 */
export function dansLaLangueActive(
  evenements: readonly EvenementDuProgramme[],
  aTraduire: (texte: string) => boolean = () => true,
): EvenementDuProgramme[] {
  const dire = (texte: string) => (aTraduire(texte) ? traduireDansLaLangueActive(texte) : texte);
  return evenements.map((evenement) => ({
    ...evenement,
    titre: dire(evenement.titre),
    ...(evenement.description ? { description: evenement.description.split('\n').map(dire).join('\n') } : {}),
  }));
}

/** « Bali entre potes » devient « bali-entre-potes.ics ». */
export function nomDuFichier(titre: string): string {
  const base = fold(titre)
    .replace(/[^a-z0-9]+/gu, '-')
    .replace(/^-+|-+$/gu, '')
    .slice(0, 60);
  return `${base || 'voyage'}.ics`;
}

export async function telechargerLeProgramme({
  titre,
  fuseau,
  journees,
  reservations = [],
}: {
  titre: string;
  fuseau: string | undefined;
  journees: readonly ItineraryDayView[];
  /** L'hôtel, les visites réservées : dans l'agenda avec le reste. */
  reservations?: readonly Reservation[];
}): Promise<void> {
  const contenu = calendrierDuVoyage({
    titre,
    fuseau,
    evenements: [
      ...dansLaLangueActive(evenementsDuProgramme(journees)),
      ...dansLaLangueActive(evenementsDesReservations(reservations), (texte) => NOS_MOTS.test(texte)),
    ],
    maintenant: new Date(),
  });
  if (await partagerUnFichier({ nom: nomDuFichier(titre), contenu, titre })) return;

  const url = URL.createObjectURL(new Blob([contenu], { type: 'text/calendar;charset=utf-8' }));
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = nomDuFichier(titre);
  document.body.append(lien);
  lien.click();
  lien.remove();
  // Laisser au navigateur le temps de lire le fichier avant de le libérer.
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
