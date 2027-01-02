/**
 * Les applications à installer avant de partir, triées pour une destination.
 *
 * Le catalogue est mondial mais l'écran ne l'est pas : à Istanbul, on veut voir
 * l'İstanbulkart et BiTaksi, pas la carte de transport japonaise. Ce module
 * fait le tri, et surtout il l'ordonne — c'est là que se joue l'utilité, parce
 * que personne ne lit cinquante fiches.
 *
 * Trois règles, dans cet ordre :
 *
 *  1. **le plus local d'abord.** Une application citée pour cette ville
 *     précise sait quelque chose qu'une application mondiale ignore. Une
 *     application nationale de même. Le classement le reflète avant toute
 *     autre considération ;
 *  2. **à portée égale, l'utilité affichée.** La priorité est un jugement
 *     assumé, saisi à la main : « ne pas connaître ça coûte cher » vaut 90,
 *     « c'est confortable » vaut 55, et sous 50 on ne s'adresse plus qu'à une
 *     façon précise de voyager (dormir en van, suivre une trace) ;
 *  3. **une seule catégorie n'écrase pas l'écran.** Les catégories sont
 *     servies dans l'ordre du voyage — se connecter, s'orienter, se déplacer,
 *     dormir — et chacune est plafonnée, sinon les six applications de
 *     livraison de repas repoussent le reste hors de vue.
 *
 * Aucun appel réseau ici : on reçoit les fiches, on les range. Le même calcul
 * sert donc à l'affichage et aux tests.
 */

import { currencyForCountry } from './currency.js';

/** Les rubriques, dans l'ordre où elles servent réellement à un voyageur. */
export const CATEGORIES_APP = [
  'connectivite',
  'orientation',
  'transport_local',
  'transport_longue',
  'hebergement',
  'activites',
  'nourriture',
  'argent',
  'langue',
  'securite',
] as const;

export type CategorieApp = (typeof CATEGORIES_APP)[number];

export const LIBELLES_CATEGORIE: Readonly<Record<CategorieApp, string>> = {
  connectivite: 'Rester connecté',
  orientation: 'S’orienter',
  transport_local: 'Se déplacer sur place',
  transport_longue: 'Aller d’une ville à l’autre',
  hebergement: 'Se loger',
  activites: 'Visiter et réserver',
  nourriture: 'Manger',
  argent: 'Payer et changer',
  langue: 'Se faire comprendre',
  securite: 'Avant de partir',
};

export interface ApplicationUtile {
  id: string;
  name: string;
  category: CategorieApp;
  tagline: string;
  why: string;
  caveat: string | null;
  iosUrl: string | null;
  androidUrl: string | null;
  webUrl: string | null;
  /**
   * Lien de parrainage, **en plus** du lien direct et jamais à sa place.
   *
   * Il n'entre dans aucun calcul de ce fichier, et c'est délibéré : le jour où
   * le classement dépendrait d'un parrainage, ces recommandations ne
   * vaudraient plus rien. `comparer()` ne le lit pas, et un test le vérifie.
   */
  referralUrl?: string | null;
  /** Ce que Tripora y gagne, dit en clair. Sans ça, on n'affiche pas le lien. */
  referralNote?: string | null;
  /** Codes pays ISO 3166-1 alpha-2. Vide = partout. */
  countryCodes: readonly string[];
  /** Identifiants de destination du catalogue. Vide = pas de ville imposée. */
  destinationIds: readonly string[];
  /**
   * Pays d'où il faut partir pour que la fiche serve : une banque n'ouvre de
   * compte qu'aux gens de chez elle. Vide = d'où que l'on parte.
   */
  originCountryCodes?: readonly string[];
  priority: number;
}

/** À quel point la fiche a été écrite pour cet endroit-là. */
export type PorteeApp = 'ville' | 'pays' | 'monde';

export interface ApplicationClassee extends ApplicationUtile {
  portee: PorteeApp;
}

export interface RubriqueApp {
  categorie: CategorieApp;
  libelle: string;
  applications: readonly ApplicationClassee[];
  /** Combien la rubrique en contenait avant plafonnement. */
  total: number;
}

/** Où l'on va. Les deux champs sont facultatifs : sans destination arrêtée,
 *  on montre quand même ce qui sert partout. */
export interface DestinationCible {
  destinationId?: string | null;
  countryCode?: string | null;
  /** Le code du pays d'où l'on part : il dit si une eSIM ou du change servent. */
  paysDeDepart?: string | null;
}

const RANG_PORTEE: Readonly<Record<PorteeApp, number>> = {
  ville: 0,
  pays: 1,
  monde: 2,
};

/**
 * Au-delà, une rubrique cesse d'être une liste et devient un annuaire.
 * Six applications de livraison ne valent pas mieux que trois : c'est la
 * même décision, prise une fois.
 */
const PAR_RUBRIQUE = 4;

function normaliserPays(code: string | null | undefined): string {
  return (code ?? '').trim().toUpperCase();
}

function estParmi(pays: readonly string[], code: string | null | undefined): boolean {
  const cherche = normaliserPays(code);
  return cherche !== '' && pays.some((p) => normaliserPays(p) === cherche);
}

/** Même forfait, même monnaie, même langue : vu de Paris, La Réunion n'est pas un pays étranger. */
const FRANCE_D_OUTRE_MER: ReadonlySet<string> = new Set(['GP', 'MQ', 'GF', 'RE', 'YT', 'PM', 'BL', 'MF']);

/** D'où l'on part et où l'on va, l'outre-mer compté avec la métropole. */
function trajet(cible: DestinationCible): { depart: string; arrivee: string } {
  const pays = (code: string | null | undefined) => {
    const connu = normaliserPays(code);
    return FRANCE_D_OUTRE_MER.has(connu) ? 'FR' : connu;
  };
  return { depart: pays(cible.paysDeDepart), arrivee: pays(cible.countryCode) };
}

const memeMonnaie = (depart: string, arrivee: string) => currencyForCountry(depart) === currencyForCountry(arrivee);

/**
 * Une fiche liée au pays de départ sert-elle pour ce trajet ?
 *
 * Il faut partir d'un de ses pays. Et un compte de chez soi n'apporte rien tant
 * qu'on paie dans sa monnaie : une application d'argent attend donc que la
 * monnaie change, et qu'on sache où l'on va.
 */
function sertAuDepartDe(app: ApplicationUtile, cible: DestinationCible): boolean {
  if (!app.originCountryCodes || app.originCountryCodes.length === 0) return true;
  if (!estParmi(app.originCountryCodes, cible.paysDeDepart)) return false;
  const { depart, arrivee } = trajet(cible);
  return app.category !== 'argent' || (arrivee !== '' && !memeMonnaie(depart, arrivee));
}

/**
 * La portée d'une fiche pour un endroit donné, ou `null` si elle ne le
 * concerne pas.
 *
 * Une fiche qui nomme des villes ne sort que pour ces villes-là, même si le
 * pays correspond : l'İstanbulkart n'aide personne à Antalya. C'est le sens
 * de la nuance entre les deux colonnes, et c'est volontairement strict.
 */
export function porteeDeApplication(
  app: ApplicationUtile,
  cible: DestinationCible,
): PorteeApp | null {
  if (!sertAuDepartDe(app, cible)) return null;

  const villes = app.destinationIds;
  const pays = app.countryCodes;

  if (villes.length > 0) {
    return cible.destinationId && villes.includes(cible.destinationId) ? 'ville' : null;
  }
  if (pays.length > 0) return estParmi(pays, cible.countryCode) ? 'pays' : null;
  return 'monde';
}

/**
 * En dessous, une fiche ne sert qu'à une façon précise de voyager : dormir en
 * van, suivre une trace de randonnée, covoiturer. Elle a sa place au bout de sa
 * rubrique, pas en tête, ni parmi les cinq qu'on conseille à tout un groupe.
 */
const SEUIL_ESSENTIEL = 50;

/**
 * L'ordre de deux fiches.
 *
 * Ce qui sert à tout le monde d'abord, puis quatre critères, et pas un de plus :
 * la portée, l'utilité déclarée, le nombre de pays couverts, l'alphabet. Un lien
 * de parrainage ne figure volontairement pas dans cette fonction — c'est la
 * seule garantie qui vaille que la liste reste honnête, et c'est aussi ce qu'un
 * test vérifie explicitement.
 */
function comparer(a: ApplicationClassee, b: ApplicationClassee): number {
  const parUsage = Number(a.priority < SEUIL_ESSENTIEL) - Number(b.priority < SEUIL_ESSENTIEL);
  if (parUsage !== 0) return parUsage;
  const parPortee = RANG_PORTEE[a.portee] - RANG_PORTEE[b.portee];
  if (parPortee !== 0) return parPortee;
  if (a.priority !== b.priority) return b.priority - a.priority;
  // Aussi utiles l'une que l'autre : celle écrite pour deux pays en sait plus
  // sur celui-ci que celle qui en couvre trente (les trains italiens avant
  // l'autocar européen).
  const parPays = a.countryCodes.length - b.countryCodes.length;
  if (parPays !== 0) return parPays;
  // Dernier départage : l'ordre alphabétique, pour que deux affichages
  // successifs du même écran ne se réordonnent pas dans le dos de l'utilisateur.
  return a.name.localeCompare(b.name, 'fr');
}

/**
 * L'adresse par laquelle ouvrir un lien de parrainage.
 *
 * Jamais l'adresse finale : elle contient souvent un identifiant qui ressemble
 * à un nom propre — celui de Wise se termine par le prénom du parrain — et il
 * se retrouverait alors dans la barre d'état au survol, dans le menu
 * « copier le lien », et imprimé dans le PDF récapitulatif.
 *
 * Le passage par `/go/<identifiant>` sur notre propre domaine le retire de
 * partout où on le lit. Ce n'est pas un secret pour autant : l'adresse finale
 * s'affiche dans la barre d'adresse après la redirection, et c'est très bien —
 * l'objectif est de ne pas étaler un nom, pas de cacher où l'on envoie les
 * gens. Les règles de redirection vivent dans `public/_redirects` et
 * `vercel.json`.
 */
export function adresseDeParrainage(app: Pick<ApplicationUtile, 'id' | 'referralUrl'>): string | null {
  return app.referralUrl ? `/go/${app.id}` : null;
}

/**
 * Les applications qui concernent cet endroit, classées, sans regroupement.
 *
 * Utile quand on veut les dix premières toutes catégories confondues — par
 * exemple un encart « à installer avant de partir » sur l'aperçu du voyage.
 */
export function applicationsPour(
  catalogue: readonly ApplicationUtile[],
  cible: DestinationCible,
): ApplicationClassee[] {
  const retenues: ApplicationClassee[] = [];
  for (const app of catalogue) {
    const portee = porteeDeApplication(app, cible);
    if (portee) retenues.push({ ...app, portee });
  }
  return retenues.sort(comparer);
}

/**
 * Les mêmes, rangées par rubrique et plafonnées.
 *
 * Les rubriques vides disparaissent : un titre sans rien dessous laisse croire
 * que le chargement a échoué.
 */
export function rubriquesPour(
  catalogue: readonly ApplicationUtile[],
  cible: DestinationCible,
  parRubrique = PAR_RUBRIQUE,
): RubriqueApp[] {
  const classees = applicationsPour(catalogue, cible);
  const rubriques: RubriqueApp[] = [];

  for (const categorie of CATEGORIES_APP) {
    const dedans = classees.filter((app) => app.category === categorie);
    if (dedans.length === 0) continue;
    rubriques.push({
      categorie,
      libelle: LIBELLES_CATEGORIE[categorie],
      applications: dedans.slice(0, parRubrique),
      total: dedans.length,
    });
  }

  return rubriques;
}

/**
 * Là où un forfait européen marche comme à la maison : l'Union, l'Islande, le
 * Liechtenstein et la Norvège, rejoints par l'Ukraine et la Moldavie le 1er
 * janvier 2026. Les Balkans occidentaux négocient encore leur entrée.
 */
const ITINERANCE_INCLUSE: ReadonlySet<string> = new Set(
  'AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK IS LI NO UA MD'.split(' '),
);

/**
 * Ce qui sert partout, mais pas pour ce trajet-là.
 *
 * Les plateformes mondiales de logement et d'activités n'y sont jamais : l'aperçu
 * d'un voyage les propose déjà sous « Réserver ».
 */
function rubriquesInutiles(cible: DestinationCible): ReadonlySet<CategorieApp> {
  const inutiles = new Set<CategorieApp>(['hebergement', 'activites']);
  const { depart, arrivee } = trajet(cible);
  if (!depart || !arrivee) return inutiles;

  if (depart === arrivee) inutiles.add('langue').add('securite');
  if (depart === arrivee || (ITINERANCE_INCLUSE.has(depart) && ITINERANCE_INCLUSE.has(arrivee))) inutiles.add('connectivite');
  if (memeMonnaie(depart, arrivee)) inutiles.add('argent');
  return inutiles;
}

/**
 * Ce qu'on met en avant : les quelques-unes qui changent vraiment le séjour.
 *
 * On ne prend qu'une application par rubrique — deux applications de taxi en
 * tête de liste, c'est une comparaison à faire, pas un conseil. Le local passe
 * d'abord ; ce qui sert partout ne fait que compléter, et seulement quand le
 * trajet le demande : quelqu'un qui va de Paris à Rome n'a besoin ni d'une eSIM
 * ni d'un compte en devises.
 *
 * Une place reste à la connexion quand le forfait ne suit pas. C'est la seule
 * de la liste qu'on ne peut plus installer une fois sur place.
 */
export function essentielles(
  catalogue: readonly ApplicationUtile[],
  cible: DestinationCible,
  combien = 5,
): ApplicationClassee[] {
  const inutiles = rubriquesInutiles(cible);
  const premieres = new Map<CategorieApp, ApplicationClassee>();
  for (const app of applicationsPour(catalogue, cible)) {
    if (app.priority < SEUIL_ESSENTIEL || premieres.has(app.category)) continue;
    if (app.portee === 'monde' && inutiles.has(app.category)) continue;
    premieres.set(app.category, app);
  }

  const tete = [...premieres.values()];
  const connexion = premieres.get('connectivite');
  return connexion && tete.indexOf(connexion) >= combien
    ? [...tete.slice(0, combien - 1), connexion]
    : tete.slice(0, combien);
}
