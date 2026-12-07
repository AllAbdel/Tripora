/**
 * Des idées d'activités proposées par l'IA, puis vérifiées une par une.
 *
 * Le modèle propose ; il ne fait jamais foi. Chaque idée doit nommer son
 * article Wikipédia, et ne passe que si l'article :
 *
 *   1. existe, et n'est pas une page d'homonymie ;
 *   2. porte des coordonnées, à moins de `RAYON_KM` du centre de la
 *      destination — un lieu inventé n'a pas d'article, un lieu réel mais
 *      ailleurs (le « Louvre » proposé pour Lyon) est trop loin ;
 *   3. n'est ni la destination elle-même, ni une activité déjà proposée.
 *
 * Ce qui s'affiche ensuite vient de Wikipédia pour les faits — le titre, la
 * position, la description courte — et du modèle pour la seule phrase
 * « pourquoi y aller », présentée comme telle.
 *
 * Module sans dépendance : `recuperer` remplace `fetch` dans les tests.
 */

/** Les envies que le moteur connaît (`packages/core`, `PREFERENCE_AXES`). */
export const AXES = ['culture', 'nature', 'food', 'nightlife', 'relax', 'adventure', 'shopping', 'offbeat'] as const;
export type Axe = (typeof AXES)[number];

/** Le même seuil que le carnet : au-delà, ce n'est plus « sur place ». */
export const RAYON_KM = 80;
/** Ce qu'on demande au modèle, et ce qu'on garde au plus. */
export const IDEES_DEMANDEES = 10;

/** Les langues de Tripora, pour la phrase « pourquoi » et le nom. */
export const LANGUES_DES_IDEES: Readonly<Record<string, string>> = {
  fr: 'français',
  en: 'anglais',
  es: 'espagnol',
  it: 'italien',
  de: 'allemand',
  pt: 'portugais du Portugal',
  nl: 'néerlandais',
  pl: 'polonais',
  tr: 'turc',
  ru: 'russe',
  ar: 'arabe',
  zh: 'chinois simplifié',
  ja: 'japonais',
  ko: 'coréen',
};

export interface DestinationDesIdees {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
}

/** Ce que le modèle renvoie, une fois relu. */
export interface IdeeBrute {
  nom: string;
  wikipedia: string;
  axe: Axe;
  pourquoi: string;
}

/** Ce qui sort de la vérification : les faits de Wikipédia, la phrase du modèle. */
export interface IdeeVerifiee {
  nom: string;
  axe: Axe;
  pourquoi: string;
  /** « en:Belém Tower », après redirection. */
  wikipedia: string;
  /** L'adresse de l'article, pour « Voir sur Wikipédia ». */
  url: string;
  /** La description courte de Wikipédia, quand elle existe. */
  description: string | null;
  lat: number;
  lng: number;
  distanceKm: number;
}

export interface Ecartees {
  /** Pas d'article de ce nom : le lieu est probablement inventé. */
  inexistantes: number;
  /** Une page d'homonymie : on ne sait pas de quoi il parle. */
  ambigues: number;
  /** Un article sans coordonnées : un plat, une notion, une fête… */
  sansPosition: number;
  /** Trop loin de la destination. */
  tropLoin: number;
  /** La destination elle-même, ou une activité déjà au carnet. */
  doublons: number;
}

/** Une idée écartée, et pourquoi : de quoi juger le modèle sur pièces. */
export interface IdeeEcartee {
  nom: string;
  wikipedia: string;
  raison: keyof Ecartees;
}

export interface ResultatDesIdees {
  idees: IdeeVerifiee[];
  ecartees: Ecartees;
  rejetees: IdeeEcartee[];
}

/** La consigne : demander peu, mais sûr, et toujours avec sa source. */
export function consigneDesIdees(langue: string): string {
  const nomDeLaLangue = LANGUES_DES_IDEES[langue] ?? 'français';
  return `Tu es un guide local exigeant. On te donne une destination de voyage et ce qui est déjà proposé aux voyageurs.

Propose jusqu'à ${IDEES_DEMANDEES} autres choses à faire sur place, toutes à moins de 60 km du centre : des lieux précis — un site, un monument, un musée, un quartier, un marché, un parc, une plage, un point de vue, une adresse réputée — variés, que des amis en voyage aimeraient vraiment.

Règles absolues :
- Chaque idée doit avoir son propre article Wikipédia, dont tu donnes le titre EXACT, préfixé du code de sa langue : « en:Belém Tower », « fr:Tour de Belém », « pt:Torre de Belém ». Préfère l'anglais, sinon la langue du pays.
- N'invente rien. Si tu n'es pas certain qu'un lieu existe, qu'il est à moins de 60 km et qu'il a cet article, ne le propose pas : mieux vaut cinq idées sûres que dix douteuses.
- Rien de ce qui est déjà proposé, même sous un autre nom.
- Ni la ville elle-même, ni une région entière, ni un pays.
- « nom » : le nom usuel du lieu, en ${nomDeLaLangue}.
- « pourquoi » : une phrase concrète de 12 à 30 mots, en ${nomDeLaLangue}, sans superlatif, sans prix ni horaire.
- « axe » : une seule de ces valeurs : ${AXES.join(', ')}.

Réponds uniquement par un objet JSON : {"idees":[{"nom":"…","wikipedia":"en:…","axe":"…","pourquoi":"…"}]}`;
}

/** Le message : la destination, et ce qu'il ne faut pas reproposer. */
export function messageDesIdees(destination: DestinationDesIdees, deja: readonly string[]): string {
  const lignes = [
    `Destination : ${destination.name} (${destination.country}), centre ${destination.lat.toFixed(4)}, ${destination.lng.toFixed(4)}.`,
  ];
  if (deja.length > 0) lignes.push(`Déjà proposé : ${deja.join(' ; ')}.`);
  return lignes.join('\n');
}

/** « en:Belém Tower » → langue et titre, ou rien si la forme ne va pas. */
export function lireLEtiquette(valeur: string): { langue: string; titre: string } | null {
  const trouve = /^([a-z]{2,3}):(.{2,200})$/u.exec(valeur.trim());
  if (!trouve) return null;
  const titre = trouve[2]!.trim().replace(/_/gu, ' ');
  return titre.length >= 2 ? { langue: trouve[1]!, titre } : null;
}

/** Le texte d'un modèle, sans markdown ni espaces superflus. */
function propre(texte: string, max: number): string {
  return texte.replace(/[*_#`]/gu, '').replace(/\s+/gu, ' ').trim().slice(0, max);
}

/**
 * Relit la réponse du modèle. Renvoie `null` si elle est inexploitable — le
 * fournisseur suivant aura sa chance — et ne garde que les idées bien formées.
 */
export function lireIdees(objet: unknown): IdeeBrute[] | null {
  if (typeof objet !== 'object' || objet === null) return null;
  const liste = (objet as { idees?: unknown }).idees;
  if (!Array.isArray(liste)) return null;
  const idees: IdeeBrute[] = [];
  for (const brute of liste.slice(0, IDEES_DEMANDEES * 2)) {
    if (typeof brute !== 'object' || brute === null) continue;
    const { nom, wikipedia, axe, pourquoi } = brute as Record<string, unknown>;
    if (typeof nom !== 'string' || typeof wikipedia !== 'string' || typeof pourquoi !== 'string') continue;
    if (!lireLEtiquette(wikipedia)) continue;
    const axeLu = typeof axe === 'string' ? axe.trim().toLowerCase() : '';
    const nomPropre = propre(nom, 90);
    const pourquoiPropre = propre(pourquoi, 260);
    if (nomPropre.length < 2 || pourquoiPropre.length < 20) continue;
    idees.push({
      nom: nomPropre,
      wikipedia: wikipedia.trim(),
      axe: (AXES as readonly string[]).includes(axeLu) ? (axeLu as Axe) : 'culture',
      pourquoi: pourquoiPropre,
    });
  }
  return idees.length > 0 ? idees : null;
}

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Pour comparer deux titres : sans casse, sans accent, sans ponctuation. */
export function cleDeTitre(valeur: string): string {
  return valeur
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export type Recuperer = (url: string, init?: RequestInit) => Promise<Response>;

export interface PageWikipedia {
  title?: string;
  missing?: unknown;
  invalid?: unknown;
  coordinates?: { lat?: number; lon?: number }[];
  pageprops?: { disambiguation?: unknown; 'wikibase-shortdesc'?: string };
}

const AGENT = 'Tripora/1.0 (+https://github.com/AllAbdel/Tripora)';

/**
 * Interroge une Wikipédia pour une liste de titres : une seule requête par
 * langue, redirections suivies. Renvoie, pour chaque titre demandé, sa page
 * (ou `null` si elle n'existe pas). Sert aussi aux pistes de destinations.
 */
export async function chercherLesPages(
  langue: string,
  titres: readonly string[],
  recuperer: Recuperer,
): Promise<Map<string, PageWikipedia | null>> {
  const adresse = new URL(`https://${langue}.wikipedia.org/w/api.php`);
  adresse.search = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    redirects: '1',
    prop: 'coordinates|pageprops',
    ppprop: 'disambiguation|wikibase-shortdesc',
    titles: titres.join('|'),
  }).toString();
  const reponse = await recuperer(adresse.toString(), {
    headers: { 'user-agent': AGENT, 'api-user-agent': AGENT },
    signal: AbortSignal.timeout(8000),
  });
  if (!reponse.ok) throw new Error(`Wikipédia ${langue} : HTTP ${reponse.status}`);
  const corps = (await reponse.json()) as {
    query?: {
      normalized?: { from: string; to: string }[];
      redirects?: { from: string; to: string }[];
      pages?: PageWikipedia[];
    };
  };
  const requete = corps.query ?? {};
  const normalises = new Map((requete.normalized ?? []).map((n) => [n.from, n.to]));
  const redirections = new Map((requete.redirects ?? []).map((r) => [r.from, r.to]));
  const pages = new Map((requete.pages ?? []).map((page) => [page.title ?? '', page]));
  const resultat = new Map<string, PageWikipedia | null>();
  for (const titre of titres) {
    const normalise = normalises.get(titre) ?? titre;
    const final = redirections.get(normalise) ?? normalise;
    const page = pages.get(final);
    resultat.set(titre, page && page.missing === undefined && page.invalid === undefined ? page : null);
  }
  return resultat;
}

/**
 * Vérifie les idées sur Wikipédia et ne garde que celles qui tiennent.
 *
 * `deja` : les titres Wikipédia (« en:Belém Tower ») et les noms des activités
 * déjà au carnet, pour écarter un doublon même renommé par le modèle.
 */
export async function verifierLesIdees(
  idees: readonly IdeeBrute[],
  destination: DestinationDesIdees,
  deja: readonly string[],
  recuperer: Recuperer = fetch,
): Promise<ResultatDesIdees> {
  const ecartees: Ecartees = { inexistantes: 0, ambigues: 0, sansPosition: 0, tropLoin: 0, doublons: 0 };
  const rejetees: IdeeEcartee[] = [];
  const ecarter = (idee: IdeeBrute, raison: keyof Ecartees) => {
    ecartees[raison] += 1;
    rejetees.push({ nom: idee.nom, wikipedia: idee.wikipedia, raison });
  };
  const connus = new Set(
    deja.map((valeur) => {
      const etiquette = lireLEtiquette(valeur);
      return cleDeTitre(etiquette ? etiquette.titre : valeur);
    }),
  );
  connus.add(cleDeTitre(destination.name));

  // Une requête par langue, au plus cinquante titres chacune (limite de l'API).
  const parLangue = new Map<string, string[]>();
  for (const idee of idees) {
    const etiquette = lireLEtiquette(idee.wikipedia)!;
    const liste = parLangue.get(etiquette.langue) ?? [];
    if (!liste.includes(etiquette.titre) && liste.length < 50) liste.push(etiquette.titre);
    parLangue.set(etiquette.langue, liste);
  }
  const trouvees = new Map<string, PageWikipedia | null>();
  await Promise.all(
    [...parLangue].map(async ([langue, titres]) => {
      const pages = await chercherLesPages(langue, titres, recuperer);
      for (const [titre, page] of pages) trouvees.set(`${langue}:${titre}`, page);
    }),
  );

  const gardees: IdeeVerifiee[] = [];
  const dejaGardees = new Set<string>();
  for (const idee of idees) {
    const etiquette = lireLEtiquette(idee.wikipedia)!;
    const page = trouvees.get(`${etiquette.langue}:${etiquette.titre}`);
    if (!page) {
      ecarter(idee, 'inexistantes');
      continue;
    }
    if (page.pageprops?.disambiguation !== undefined) {
      ecarter(idee, 'ambigues');
      continue;
    }
    const position = page.coordinates?.[0];
    if (typeof position?.lat !== 'number' || typeof position.lon !== 'number') {
      ecarter(idee, 'sansPosition');
      continue;
    }
    const titre = page.title ?? etiquette.titre;
    const cle = cleDeTitre(titre);
    if (connus.has(cle) || connus.has(cleDeTitre(idee.nom)) || dejaGardees.has(cle)) {
      ecarter(idee, 'doublons');
      continue;
    }
    const km = distanceKm(destination, { lat: position.lat, lng: position.lon });
    if (km > RAYON_KM) {
      ecarter(idee, 'tropLoin');
      continue;
    }
    dejaGardees.add(cle);
    gardees.push({
      nom: idee.nom,
      axe: idee.axe,
      pourquoi: idee.pourquoi,
      wikipedia: `${etiquette.langue}:${titre}`,
      url: `https://${etiquette.langue}.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/ /gu, '_'))}`,
      description: page.pageprops?.['wikibase-shortdesc'] ?? null,
      lat: Number(position.lat.toFixed(5)),
      lng: Number(position.lon.toFixed(5)),
      distanceKm: Math.round(km * 10) / 10,
    });
  }
  return { idees: gardees.slice(0, IDEES_DEMANDEES), ecartees, rejetees };
}
