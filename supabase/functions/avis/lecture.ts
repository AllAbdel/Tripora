/**
 * Ce que déconseille une fiche du ministère britannique des Affaires
 * étrangères (GOV.UK, « foreign travel advice »), et où.
 *
 * Pourquoi cette source : elle est ouverte (Open Government Licence v3.0, usage
 * commercial compris), sans clé, et tenue à jour le jour même. France
 * Diplomatie n'a pas de données ouvertes et refuse les lectures automatiques ;
 * le fichier du Canada est ouvert, mais il prend parfois des semaines de retard.
 *
 * Chaque fiche porte quatre statuts possibles (tout le pays ou une partie, tout
 * voyage ou tout voyage non essentiel), puis nomme les zones, un titre par zone.
 * On garde l'ancre de ces titres (`turkey-syria-border`) : elle ne change pas
 * quand la phrase est retouchée, et suffit à savoir si la liste a bougé. Un
 * titre qui ne nomme aucun lieu (« Areas where FCDO advises against travel »,
 * ou le nom du pays) n'en dit rien : on lui ajoute le nombre de phrases et de
 * puces qui suivent.
 *
 * Aucune dépendance : testé hors ligne par `lecture.test.ts`, et repris tel
 * quel par `apps/web/scripts/relever-les-avis.ts`.
 */

export interface AvisBritannique {
  /**
   * `tout` : aucun voyage dans ce pays. `imperatif` : aucun voyage non
   * essentiel, donc pas de vacances. `zones` : une partie du pays seulement.
   */
  niveau: 'tout' | 'imperatif' | 'zones';
  /** Les titres sous lesquels une zone est déconseillée, par leur ancre, dans l'ordre de la fiche. */
  zones: string[];
  /** Le jour de la dernière mise à jour de la fiche, AAAA-MM-JJ. */
  jour: string;
}

/** Une fiche et la date de sa dernière version, d'après le sommaire. */
export interface EntreeDuSommaire {
  /** Le dernier morceau de l'adresse : `thailand`. */
  adresse: string;
  /** La date complète, telle quelle : deux versions le même jour se distinguent. */
  version: string;
}

interface Partie {
  slug?: unknown;
  body?: unknown;
}

/** Le titre qui chapeaute une liste sans nommer aucun lieu. */
const TITRE_GENERIQUE = /^areas-?where/u;

/** « … advises against all travel », balises et retours à la ligne compris. */
const DECONSEILLE = /advises?\s+against(?:[\s:]|<[^<>]*>)*all\s+(?:but\s+essential\s+)?travel/giu;

/**
 * Tout le pays, dit en toutes lettres : « … all but essential travel to the
 * rest of Saudi Arabia », « … all travel to Libya except for the cities of … ».
 * La fiche ne porte alors que des statuts partiels. Rien d'autre ne doit suivre
 * le nom du pays : « to Jordan's border » n'en vise qu'un bout.
 */
const TOUT_LE_PAYS =
  /all\s+(but\s+essential\s+)?travel\s+to\s+(?:(?:the\s+(?:rest|whole|remaining\s+areas)|all\s+other\s+regions)\s+of\s+)?(?:the\s+)?([^<.,;:()]{2,60}?)\s*(?=(except|\(with\s+the\s+exception)|[<.,;:(]|because|due\s+to|including)/giu;
/** « …, including Somaliland, except for the regions of … » : l'exception vient plus loin. */
const SAUF = /^[^.<]{0,120}?\bexcept\b/iu;

/**
 * L'avis d'une fiche ; `null` quand elle ne déconseille rien. `undefined` quand
 * elle n'a pas la forme attendue : on ne sait pas, et ce n'est pas « rien ».
 */
export function lireLaFiche(brut: unknown): AvisBritannique | null | undefined {
  const { details, public_updated_at: version } = (brut ?? {}) as {
    details?: { alert_status?: unknown; country?: { name?: unknown; slug?: unknown }; parts?: unknown };
    public_updated_at?: unknown;
  };
  // Le statut est toujours là, vide quand il n'y a rien à dire.
  const statuts = details?.alert_status;
  if (!details || !Array.isArray(statuts) || typeof version !== 'string') return undefined;
  const jour = version.slice(0, 10);

  const parties = (Array.isArray(details.parts) ? details.parts : []) as Partie[];
  const partie = parties.find(({ slug }) => slug === 'warnings-and-insurance') ?? parties[0];
  const corps = typeof partie?.body === 'string' ? partie.body : '';

  const zones: string[] = [];
  for (const section of corps.split(/(?=<h[23][\s>])/iu)) {
    const titre = /^<h[23](?:\s[^<>]*?\sid|\sid)="([^"<>]+)"[^<>]*>/iu.exec(section);
    // Le titre lui-même ne compte pas : « Zones que le ministère déconseille »
    // chapeaute la liste, il n'en fait pas partie.
    const fin = section.search(/<\/h[23]>/iu);
    const phrases = titre && fin > 0 ? section.slice(fin).match(DECONSEILLE) : null;
    if (!phrases) continue;
    const ancre = titre![1]!;
    const sansLieu = TITRE_GENERIQUE.test(ancre) || ancre === details.country?.slug;
    zones.push(sansLieu ? `${ancre}:${phrases.length + section.split(/<li[\s>]/iu).length - 1}` : ancre);
  }

  const pays = typeof details.country?.name === 'string' ? details.country.name.toLowerCase() : null;
  const enToutesLettres = [...corps.matchAll(TOUT_LE_PAYS)].flatMap((trouve) => {
    const nom = trouve[2]!.trim().toLowerCase();
    if (nom !== pays && nom !== 'country') return [];
    const suite = corps.slice(trouve.index + trouve[0].length);
    // Une ville exceptée relève encore du niveau du dessous : « sauf raison impérative ».
    return [trouve[1] || trouve[3] || SAUF.test(suite) ? 'imperatif' : 'tout'] as const;
  });

  if (statuts.includes('avoid_all_travel_to_whole_country') || enToutesLettres.includes('tout')) {
    return { niveau: 'tout', zones, jour };
  }
  if (statuts.includes('avoid_all_but_essential_travel_to_whole_country') || enToutesLettres.length > 0) {
    return { niveau: 'imperatif', zones, jour };
  }
  return statuts.length > 0 ? { niveau: 'zones', zones, jour } : null;
}

/** Les fiches du sommaire, et leur version : de quoi ne relire que celles qui ont changé. */
export function lireLeSommaire(brut: unknown): EntreeDuSommaire[] {
  const enfants = (brut as { links?: { children?: unknown } } | null)?.links?.children;
  if (!Array.isArray(enfants)) return [];
  return (enfants as { base_path?: unknown; public_updated_at?: unknown }[]).flatMap(
    ({ base_path: chemin, public_updated_at: version }) => {
      const adresse = typeof chemin === 'string' ? /^\/foreign-travel-advice\/([a-z0-9-]+)$/u.exec(chemin)?.[1] : null;
      return adresse && typeof version === 'string' ? [{ adresse, version }] : [];
    },
  );
}
