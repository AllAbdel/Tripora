import { PHOTOS } from './photos.donnees';

/**
 * Les photos des destinations, servies par Tripora.
 *
 * L'application demande ses photos de couverture à Wikimedia au moment de la
 * visite ; sur la vitrine, c'était un pari : dès que Wikimedia freine, l'accueil
 * montrait des cartes grises, et les pages de destination n'avaient pas de
 * photo du tout. Celles-ci sont choisies et relues une par une, réduites en
 * WebP dans `apps/web/photos/`, et copiées dans le site au build — jamais dans
 * l'application mobile, qu'elles alourdiraient pour rien.
 *
 * Chaque photo garde son auteur et sa licence : le crédit est écrit sur la
 * photo de la page de destination, et la page « Crédits photos » les liste
 * toutes. Pour en ajouter ou en changer une : `scripts/photos.md`.
 */
export interface PhotoDeDestination {
  /** Le nom du fichier sur Wikimedia Commons, sans « File: ». */
  fichier: string;
  auteur: string | null;
  licence: string;
  adresseDeLaLicence: string | null;
}

export type LargeurDePhoto = 480 | 1200;

export function photoDe(id: string): PhotoDeDestination | null {
  const ligne = PHOTOS[id];
  if (!ligne) return null;
  const [fichier, auteur, licence, adresseDeLaLicence] = ligne;
  return { fichier, auteur: auteur || null, licence, adresseDeLaLicence: adresseDeLaLicence || null };
}

export function cheminDeLaPhoto(id: string, largeur: LargeurDePhoto): string {
  return `/photos/${largeur}/${id}.webp`;
}

/** La page du fichier sur Commons, où le crédit complet est lisible. */
export function pageDuFichier(fichier: string): string {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fichier.replaceAll(' ', '_'))}`;
}

/**
 * Les crédits pour l'application, en un fichier à part (`/photos/credits.json`) :
 * six cents lignes n'ont rien à faire dans le paquet que charge chaque visite.
 */
export function creditsPourLApplication(): string {
  return JSON.stringify(
    Object.fromEntries(Object.entries(PHOTOS).map(([id, [fichier, auteur, licence]]) => [id, [fichier, auteur, licence]])),
  );
}
