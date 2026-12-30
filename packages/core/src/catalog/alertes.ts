import type { Destination } from '../types.js';

/**
 * Les destinations que les autorités déconseillent.
 *
 * Le catalogue n'accueille aucun pays sous alerte de sécurité active. Reste
 * celui qui bascule une fois au catalogue : après les frappes du 28 décembre
 * 2026 sur le port de La Havane, la France et le Royaume-Uni ont déconseillé
 * tout voyage à Cuba, et l'accueil proposait La Havane pour janvier. AlUla,
 * Koweït et Bahreïn étaient dans le même cas, depuis plus longtemps.
 *
 * Une destination inscrite ici n'est plus proposée nulle part : ni sur
 * l'accueil, ni dans « Où partir en janvier ? », ni dans les propositions
 * faites au groupe. Ses pages et les voyages déjà créés restent, avec l'avis en
 * tête : les retirer cacherait le lien officiel à ceux qui en ont le plus
 * besoin.
 *
 * La règle : la France la déconseille en entier — son avis vise parfois ses
 * ressortissants en particulier, comme en Azerbaïdjan —, ou deux autres
 * ministères le font. « Sauf raison impérative » compte aussi : des vacances
 * n'en sont pas une. Un pays dont une partie seulement est déconseillée reste
 * proposé, et ses zones se lisent dans les infos pratiques (`avis.ts`).
 *
 * Cette liste s'écrit à la main, après lecture de France Diplomatie.
 * `pnpm --filter @tripora/web avis:relever` la compare aux données ouvertes du
 * Royaume-Uni. Entre deux corrections, la fonction `avis` relève celles-ci deux
 * fois par jour : un pays qu'elle déconseille en entier est suspendu aussitôt.
 *
 * Contrôlée le 30 décembre 2026, sur les 182 pays du catalogue.
 */
export interface AlerteDeVoyage {
  /** `tout` : aucun voyage. `imperatif` : aucun, sauf raison impérative. */
  niveau: 'tout' | 'imperatif';
  /** Les ministères qui le disent. */
  selon: readonly Ministere[];
  /** Le jour du plus récent de leurs avis, AAAA-MM-JJ. */
  jour: string;
  /** La page officielle, en français puis en anglais. */
  avis: Readonly<Record<'fr' | 'en', string>>;
}

/** Les ministères des Affaires étrangères de France, du Royaume-Uni et du Canada. */
export type Ministere = 'FR' | 'GB' | 'CA';

const FRANCE = 'https://www.diplomatie.gouv.fr/fr/information-par-pays';
const ROYAUME_UNI = 'https://www.gov.uk/foreign-travel-advice';

/** Les pays déconseillés en entier, par leur code. */
export const PAYS_DECONSEILLES: Readonly<Record<string, AlerteDeVoyage>> = {
  // La France seule, depuis le 7 avril : risque d'arrestation et de détention
  // arbitraires, simples touristes compris. Le Royaume-Uni ne vise que des zones.
  AZ: {
    niveau: 'imperatif',
    selon: ['FR'],
    jour: '2026-04-07',
    avis: {
      fr: `${FRANCE}/azerbaidjan/conseils-aux-voyageurs-securite`,
      en: `${FRANCE}/azerbaidjan/conseils-aux-voyageurs-securite`,
    },
  },
  // Le Royaume-Uni a levé son avis sur Bahreïn et sur le Koweït le 20 août ;
  // la France et le Canada ont maintenu le leur depuis.
  BH: {
    niveau: 'imperatif',
    selon: ['FR', 'CA'],
    jour: '2026-12-01',
    avis: {
      fr: `${FRANCE}/bahrein/dernieres-minutes-et-alertes`,
      en: 'https://travel.gc.ca/destinations/bahrain',
    },
  },
  CU: {
    niveau: 'tout',
    selon: ['FR', 'GB'],
    jour: '2026-12-28',
    avis: { fr: `${FRANCE}/cuba/dernieres-minutes-et-alertes`, en: `${ROYAUME_UNI}/cuba` },
  },
  KW: {
    niveau: 'imperatif',
    selon: ['FR', 'CA'],
    jour: '2026-12-01',
    avis: {
      fr: `${FRANCE}/koweit/dernieres-minutes-et-alertes`,
      en: 'https://travel.gc.ca/destinations/kuwait',
    },
  },
  SA: {
    niveau: 'imperatif',
    selon: ['FR', 'GB'],
    jour: '2026-12-15',
    avis: {
      fr: `${FRANCE}/arabie-saoudite/conseils-aux-voyageurs-securite`,
      en: `${ROYAUME_UNI}/saudi-arabia`,
    },
  },
};

/** Les villes du catalogue dont seule la région est déconseillée, par leur identifiant. */
export const VILLES_DECONSEILLEES: Readonly<Record<string, AlerteDeVoyage>> = {
  // La France déconseille Salalah, Duqm et Musandam, pas le reste d'Oman.
  salalah: {
    niveau: 'imperatif',
    selon: ['FR'],
    jour: '2026-07-17',
    avis: {
      fr: `${FRANCE}/oman/conseils-aux-voyageurs-securite`,
      en: `${FRANCE}/oman/conseils-aux-voyageurs-securite`,
    },
  },
};

/** Ce que la fiche britannique d'un pays déconseille. */
export interface AvisBritannique {
  /** Le dernier morceau de l'adresse de la fiche : `thailand`. */
  adresse: string;
  /** Tout le pays (`tout`, ou `imperatif`), ou une partie seulement (`zones`). */
  niveau: AlerteDeVoyage['niveau'] | 'zones';
  /** Les zones, par l'ancre de leur titre dans la fiche. */
  zones: readonly string[];
  /** Le jour de la dernière mise à jour de la fiche, AAAA-MM-JJ. */
  jour: string;
}

/** Le dernier relevé de la fonction `avis`, par code de pays : les seuls pays qui ont un avis. */
export interface AvisEnDirect {
  /** Le jour du relevé, AAAA-MM-JJ. */
  releve: string;
  pays: Readonly<Record<string, AvisBritannique>>;
}

/**
 * L'avis en cours sur un pays déconseillé en entier.
 *
 * Avec le relevé du jour, un pays absent de la liste y entre de lui-même : le
 * Royaume-Uni seul suffit alors, par précaution, le temps de lire les autres.
 */
export function alerteDuPays(countryCode: string, direct?: AvisEnDirect | null): AlerteDeVoyage | undefined {
  const code = countryCode.toUpperCase();
  const inscrite = PAYS_DECONSEILLES[code];
  const avis = direct?.pays[code];
  if (!avis || avis.niveau === 'zones') return inscrite;
  // Déjà inscrite : le relevé ne compte que s'il a durci depuis.
  if (inscrite && (inscrite.niveau === 'tout' || avis.niveau === 'imperatif')) return inscrite;
  const page = `${ROYAUME_UNI}/${avis.adresse}`;
  return { niveau: avis.niveau, selon: ['GB'], jour: avis.jour, avis: { fr: page, en: page } };
}

/** L'avis en cours sur une destination : celui de son pays, sinon celui de sa région. */
export function alerteDeVoyage(
  destination: Pick<Destination, 'id' | 'countryCode'>,
  direct?: AvisEnDirect | null,
): AlerteDeVoyage | undefined {
  return alerteDuPays(destination.countryCode, direct) ?? VILLES_DECONSEILLEES[destination.id];
}

/** Peut-on la suggérer ? Non quand elle est déconseillée, elle ou son pays. */
export function peutSeProposer(
  destination: Pick<Destination, 'id' | 'countryCode'>,
  direct?: AvisEnDirect | null,
): boolean {
  return alerteDeVoyage(destination, direct) === undefined;
}

/** Une alerte telle qu'on l'affiche : une fois par pays, même pour trois de ses villes. */
export interface AlerteAAfficher {
  /** Le code du pays, ou l'identifiant de la ville. */
  cle: string;
  titre: string;
  alerte: AlerteDeVoyage;
  /** Vrai quand l'avis ne vise que la région de la ville. */
  region: boolean;
}

export function alertesAAfficher(
  destinations: readonly Pick<Destination, 'id' | 'name' | 'country' | 'countryCode'>[],
  direct?: AvisEnDirect | null,
): AlerteAAfficher[] {
  const alertes = new Map<string, AlerteAAfficher>();
  for (const { id, name, country, countryCode } of destinations) {
    const duPays = alerteDuPays(countryCode, direct);
    const alerte = duPays ?? VILLES_DECONSEILLEES[id];
    if (!alerte) continue;
    const cle = duPays ? countryCode : id;
    alertes.set(cle, { cle, titre: titreDAlerte(duPays ? country : name, alerte), alerte, region: !duPays });
  }
  return [...alertes.values()];
}

/** « Cuba : voyage formellement déconseillé », « Koweït : voyage déconseillé ». */
export function titreDAlerte(nom: string, { niveau }: Pick<AlerteDeVoyage, 'niveau'>): string {
  return niveau === 'tout' ? `${nom} : voyage formellement déconseillé` : `${nom} : voyage déconseillé`;
}

const NOMS_DES_MINISTERES: Readonly<Record<Ministere, string>> = {
  FR: 'la France',
  GB: 'le Royaume-Uni',
  CA: 'le Canada',
};

/**
 * « La France et le Canada déconseillent tout voyage dans ce pays, sauf raison
 * impérative (avis du 1er décembre 2026). »
 *
 * Une seule phrase, que les dictionnaires traduisent d'un bloc : un test y
 * vérifie chaque combinaison en service. `jour` arrive déjà mis en forme.
 */
export function phraseDAlerte(
  { niveau, selon }: Pick<AlerteDeVoyage, 'niveau' | 'selon'>,
  jour: string,
  region = false,
): string {
  const noms = selon.map((ministere) => NOMS_DES_MINISTERES[ministere]);
  const sujet = noms.length > 1 ? `${noms.slice(0, -1).join(', ')} et ${noms.at(-1)}` : (noms[0] ?? '');
  const verbe = noms.length > 1 ? 'déconseillent' : 'déconseille';
  const sauf = niveau === 'imperatif' ? ', sauf raison impérative' : '';
  return `${sujet.charAt(0).toUpperCase()}${sujet.slice(1)} ${verbe} tout voyage dans ${region ? 'cette région' : 'ce pays'}${sauf} (avis du ${jour}).`;
}
