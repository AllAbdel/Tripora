/** Une ville, une île ou un pays entier, avec le pays où il se trouve. */
interface Lieu {
  readonly name: string;
  readonly country?: string | undefined;
}

/**
 * Le pays à écrire à côté d'un lieu, ou rien.
 *
 * Une quarantaine de destinations portent le nom de leur pays : « Maldives,
 * Maldives » n'apprend rien, et fait douter de ce qui l'entoure.
 */
export function paysAPreciser({ name, country }: Lieu): string | null {
  return country && country !== name ? country : null;
}

/** « Lisbonne, Portugal » ; « Singapour », tout court. */
export function villeEtPays(lieu: Lieu): string {
  const pays = paysAPreciser(lieu);
  return pays ? `${lieu.name}, ${pays}` : lieu.name;
}
