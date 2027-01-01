/**
 * Le moteur de la traduction au rendu, sans navigateur : chercher une phrase
 * française dans un dictionnaire, puis dans ses motifs.
 *
 * À part pour servir aussi aux scripts (`scripts/extraire-les-textes.ts`) et
 * aux tests, qui n'ont ni DOM ni Vite.
 */

/** Un traducteur de morceau, donné aux motifs qui composent leur phrase. */
export type Traducteur = (francais: string) => string | null;
export type Remplacement = string | ((t: Traducteur, ...groupes: string[]) => string | null);
export type Motif = readonly [RegExp, Remplacement];
export interface Dictionnaire {
  phrases: Readonly<Record<string, string>>;
  motifs: readonly Motif[];
}
/** Ce qu'exporte chaque `phrases-<code>.ts`. */
export interface ModuleDeDictionnaire {
  PHRASES: Readonly<Record<string, string>>;
  MOTIFS: readonly Motif[];
  /**
   * Le carnet d'activités dans la langue, son calendrier (jours fériés,
   * vacances scolaires, régions) et les applications utiles : chargés à part,
   * après l'interface, parce qu'ils pèsent plus lourd qu'elle et ne servent
   * qu'une fois un voyage ouvert. Leurs phrases complètent `PHRASES` sans la remplacer.
   */
  CARNET?: () => Promise<Readonly<Record<string, string>>>;
}

/** La clé d'une phrase : ses espaces (insécables compris) resserrés. */
export const normaliser = (texte: string) => texte.replace(/\s+/gu, ' ').trim();

/** La traduction d'une phrase déjà normalisée, ou `null`. */
export function traduireCle(dictionnaire: Dictionnaire, cle: string): string | null {
  const exacte = dictionnaire.phrases[cle];
  if (exacte !== undefined) return exacte;
  const morceau: Traducteur = (francais) => dictionnaire.phrases[normaliser(francais)] ?? null;
  for (const [motif, remplacement] of dictionnaire.motifs) {
    const trouve = motif.exec(cle);
    if (!trouve) continue;
    if (typeof remplacement === 'string') return cle.replace(motif, remplacement);
    // Une fonction peut renoncer (null) : le motif suivant a sa chance.
    const compose = remplacement(morceau, ...trouve.slice(1).map((g) => g ?? ''));
    if (compose !== null) return compose;
  }
  // Une étiquette double (« Le tram 28 — Point de vue », les épingles de la
  // carte) : ses deux moitiés, si le dictionnaire les connaît l'une et l'autre.
  const [gauche, droite, ...suite] = cle.split(' — ');
  if (gauche && droite && suite.length === 0) {
    const debut = morceau(gauche);
    const fin = /\p{L}/u.test(droite) ? morceau(droite) : droite;
    if (debut !== null && fin !== null) return `${debut} — ${fin}`;
  }
  return null;
}
