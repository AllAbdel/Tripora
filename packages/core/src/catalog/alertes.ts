import type { Destination } from '../types.js';

/**
 * Les pays que les autorités déconseillent en entier.
 *
 * Le catalogue n'accueille aucun pays sous alerte de sécurité active. Reste
 * celui qui bascule une fois au catalogue : après les frappes du 28 décembre
 * 2026 sur le port de La Havane, la France et le Royaume-Uni ont déconseillé
 * tout voyage à Cuba, et l'accueil proposait La Havane pour janvier.
 *
 * Un pays inscrit ici n'est plus proposé nulle part : ni sur l'accueil, ni dans
 * « Où partir en janvier ? », ni dans les propositions faites au groupe. Ses
 * pages et les voyages déjà créés restent, avec l'avis en tête : les retirer
 * cacherait le lien officiel à ceux qui en ont le plus besoin.
 *
 * Seulement les avis qui visent un pays **entier** et que deux ministères
 * partagent. Un avis régional concerne des dizaines de pays très visités et ne
 * tient pas en une ligne : la page officielle le dit mieux que nous.
 *
 * `pnpm --filter @tripora/web avis:relever` compare cette liste aux données
 * ouvertes du Royaume-Uni. Contrôlé le 30 décembre 2026 sur les 182 pays du
 * catalogue : Cuba était le seul.
 */
export interface AlerteDeVoyage {
  /** Le jour de l'avis, AAAA-MM-JJ. */
  depuis: string;
  /** La page officielle, en français puis en anglais. */
  avis: Readonly<Record<'fr' | 'en', string>>;
}

export const PAYS_DECONSEILLES: Readonly<Record<string, AlerteDeVoyage>> = {
  CU: {
    depuis: '2026-12-28',
    avis: {
      fr: 'https://www.diplomatie.gouv.fr/fr/information-par-pays/cuba/dernieres-minutes-et-alertes',
      en: 'https://www.gov.uk/foreign-travel-advice/cuba',
    },
  },
};

/** L'avis en cours sur un pays, s'il est déconseillé en entier. */
export function alerteDeVoyage(countryCode: string): AlerteDeVoyage | undefined {
  return PAYS_DECONSEILLES[countryCode.toUpperCase()];
}

/** Peut-on la suggérer ? Non quand son pays est déconseillé en entier. */
export function peutSeProposer(destination: Pick<Destination, 'countryCode'>): boolean {
  return alerteDeVoyage(destination.countryCode) === undefined;
}
