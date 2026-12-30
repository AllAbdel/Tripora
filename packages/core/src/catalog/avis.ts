import type { AvisBritannique, AvisEnDirect } from './alertes.js';
import { ADRESSES_BRITANNIQUES, AVIS_RELEVES, RELEVE_DES_AVIS } from './avis.donnees.js';

/**
 * Les zones déconseillées d'un pays où l'on peut aller, et la page officielle.
 *
 * Plus de trente pays très visités ont une frontière, une province ou une île à
 * éviter : l'extrême sud de la Thaïlande, les abords de la Syrie en Turquie.
 * Rien qui empêche le voyage, mais assez pour ne pas y dormir par hasard.
 *
 * Trois sources, et chacune dit la sienne :
 *
 *  - `avis.donnees.ts`, le relevé des fiches de GOV.UK, que régénère
 *    `pnpm --filter @tripora/web avis:relever --ecrire` ;
 *  - les résumés ci-dessous, écrits à la main d'après ces fiches ;
 *  - le relevé du jour (la fonction `avis`), qui dit si la liste a bougé depuis.
 *    Quand c'est le cas, notre résumé n'est plus sûr : on le remplace par un
 *    renvoi à la page officielle, jusqu'à ce que quelqu'un le relise.
 *
 * Une vingtaine de kilo-octets que l'application ne charge qu'à la demande
 * (`@tripora/core/avis`), pas avec le reste du cœur.
 */
export interface ZonesDeconseillees {
  /** Où, en une phrase. */
  resume: string;
  /** Le ministère qui le dit. */
  selon: 'FR' | 'GB';
  /** Le jour où nous l'avons lu, AAAA-MM-JJ. */
  releve: string;
  page: string;
}

const FRANCE = 'https://www.diplomatie.gouv.fr/fr/information-par-pays';
const ROYAUME_UNI = 'https://www.gov.uk/foreign-travel-advice';

/** Quand aucun résumé ne vaut : la liste a changé, ou le pays n'est pas au catalogue. */
export const SANS_RESUME = 'Une partie du pays : lisez l’avis officiel.';

/** Les zones de chaque fiche britannique, lues le jour du relevé. */
export const RESUMES_DES_ZONES: Readonly<Record<string, string>> = {
  AM: 'Les abords de la frontière avec l’Azerbaïdjan et la route d’Idjevan à Noyemberian.',
  AZ: 'Les abords de la frontière avec l’Arménie, le Haut-Karabagh et les districts voisins.',
  BD: 'Les Chittagong Hill Tracts, dans le sud-est.',
  BJ: 'Le nord (départements de l’Alibori et de l’Atacora, parcs du W et de la Pendjari) et l’est, le long du Nigeria.',
  BO: 'La région du Chapare (Villa Tunari), dans le département de Cochabamba.',
  BR: 'Les cours d’eau de l’ouest de l’État d’Amazonas, en amont de Codajás et de Barcelos.',
  CI: 'Le nord (abords du Burkina Faso et du Mali, parc national de la Comoé) et les abords du Liberia.',
  CM: 'L’Extrême-Nord, le Nord, le Nord-Ouest, le Sud-Ouest, la presqu’île de Bakassi et les abords du Nigeria, du Tchad et de la Centrafrique.',
  CO: 'Les abords du Venezuela, de l’Équateur et du Panama, la côte pacifique sauf quelques villes, et des régions rurales du nord, du centre et du sud.',
  DJ: 'La frontière avec l’Érythrée.',
  DZ: 'Les abords des frontières avec la Tunisie, la Libye, le Niger, le Mali et la Mauritanie.',
  EC: 'Les provinces de la côte, dont celle de Guayaquil, et les abords de la frontière avec la Colombie.',
  EG: 'Le Nord-Sinaï et l’intérieur du Sinaï, la frontière libyenne, le triangle de Hala’ib et le désert occidental, sauf les oasis et la plupart de leurs routes.',
  ET: 'Une grande partie du pays : Tigré, Amhara (dont Lalibela et Gondar), Afar, Oromia, Gambela, Benishangul-Gumuz, région Somali et frontières.',
  GE: 'L’Abkhazie, l’Ossétie du Sud et leurs abords immédiats.',
  GH: 'La commune de Bawku, dans l’extrême nord-est.',
  GT: 'Les abords de la frontière mexicaine, côté Pacifique et Huehuetenango.',
  IN: 'Le Jammu-et-Cachemire (sauf la ville de Jammu), le Manipur et les abords de la frontière avec le Pakistan, sauf Wagah.',
  JO: 'Les abords de la frontière avec la Syrie.',
  KE: 'Les comtés proches de la Somalie, Moyale et la côte au nord de Malindi, sauf les îles de Lamu et de Manda.',
  KH: 'Les abords de la frontière avec la Thaïlande, dont le temple de Preah Vihear.',
  LA: 'La province de Xaisomboun, à l’est de Vang Vieng.',
  MD: 'La Transnistrie.',
  MX: 'Les États de Sinaloa, Tamaulipas, Zacatecas, Colima, Guerrero, Michoacán et Chihuahua, sauf certaines villes et routes ; des parties du Guanajuato, du Jalisco et du Chiapas ; Tijuana et Tecate.',
  MY: 'Les îles et sites de plongée de l’est du Sabah, de Sandakan à Tawau.',
  MZ: 'La province de Cabo Delgado et quelques districts des provinces de Nampula et de Niassa.',
  PE: 'Les abords de la Colombie, hors Amazone, et la vallée des fleuves Apurímac, Ene et Mantaro (VRAEM).',
  PG: 'Les provinces de Hela, des Hautes-Terres méridionales et d’Enga.',
  PH: 'L’archipel de Sulu et l’île de Mindanao, sauf Siargao, Camiguin et Dinagat.',
  RW: 'Les abords de la frontière congolaise dans le district de Rusizi, au sud-ouest.',
  TG: 'La région des Savanes, dans l’extrême nord.',
  TH: 'Les abords de la frontière avec le Cambodge, et l’extrême sud : Pattani, Yala, Narathiwat et une partie de Songkhla.',
  TN: 'Les abords de l’Algérie et de la Libye, le gouvernorat de Kasserine et l’extrême sud.',
  TR: 'Les abords de la frontière avec la Syrie.',
  TZ: 'Les abords de la frontière avec le Mozambique.',
};

/**
 * Deux pays où la France déconseille des zones voisines de nos villes, et pas
 * le Royaume-Uni. Relu à la main : France Diplomatie n'a pas de données ouvertes.
 */
export const ZONES_SELON_LA_FRANCE: Readonly<Record<string, { resume: string; releve: string }>> = {
  OM: {
    resume: 'Salalah, Duqm, la péninsule de Musandam et la frontière avec le Yémen.',
    releve: '2026-12-30',
  },
  TJ: {
    resume: 'La frontière avec l’Afghanistan, y compris la route qui la longe jusqu’à Khorog.',
    releve: '2026-12-30',
  },
};

/** Ce qu'il faut savoir d'un pays avant d'y choisir ses étapes ; `null` quand rien n'y est déconseillé. */
export function zonesDeconseillees(countryCode: string, direct?: AvisEnDirect | null): ZonesDeconseillees | null {
  const code = countryCode.toUpperCase();
  const francaises = ZONES_SELON_LA_FRANCE[code];
  if (francaises) return { ...francaises, selon: 'FR', page: pageOfficielle(code, 'fr') };

  const connu = AVIS_RELEVES[code];
  // Un relevé gardé sur l'appareil peut dater d'avant le nôtre.
  const duJour = direct && direct.releve >= RELEVE_DES_AVIS ? direct : null;
  const avis = duJour ? duJour.pays[code] : connu;
  if (!avis || avis.niveau !== 'zones') return null;

  const page = pageOfficielle(code, 'en');
  const inchangee = connu !== undefined && memes(connu.zones, avis.zones);
  const resume = inchangee ? RESUMES_DES_ZONES[code] : undefined;
  if (resume) return { resume, selon: 'GB', releve: RELEVE_DES_AVIS, page };
  return { resume: SANS_RESUME, selon: 'GB', releve: duJour?.releve ?? RELEVE_DES_AVIS, page };
}

const memes = (avant: readonly string[], apres: readonly string[]) =>
  avant.length === apres.length && avant.every((zone) => apres.includes(zone));

/**
 * La réponse de la fonction `avis`, rangée par code de pays : elle ne connaît
 * que les adresses de GOV.UK, dont une même fiche peut couvrir deux pays.
 */
export function rangerParPays(
  releve: string,
  parAdresse: Readonly<Record<string, Omit<AvisBritannique, 'adresse'>>>,
): AvisEnDirect {
  const pays: Record<string, AvisBritannique> = {};
  for (const [code, adresse] of Object.entries(ADRESSES_BRITANNIQUES)) {
    const avis = parAdresse[adresse];
    if (avis) pays[code] = { ...avis, adresse };
  }
  return { releve: releve.slice(0, 10), pays };
}

/**
 * La page officielle d'un pays : France Diplomatie en français, GOV.UK dans les
 * autres langues, et leur sommaire quand nous n'avons pas l'adresse du pays.
 *
 * Le Royaume-Uni n'a pas de fiche sur lui-même ni sur les territoires qui
 * dépendent d'un pays voisin : le sommaire du Canada, lui, les a tous.
 */
export function pageOfficielle(countryCode: string, langue: string): string {
  const code = countryCode.toUpperCase();
  if (langue === 'fr') {
    const adresse = ADRESSES_FRANCAISES[code];
    return adresse
      ? `${FRANCE}/${adresse}/conseils-aux-voyageurs-securite`
      : 'https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs';
  }
  const adresse = ADRESSES_BRITANNIQUES[code];
  return adresse ? `${ROYAUME_UNI}/${adresse}` : 'https://travel.gc.ca/travelling/advisories';
}

/**
 * Les adresses de France Diplomatie que nous avons vues. Le site refuse les
 * lectures automatiques : on n'en devine donc aucune, une page absente serait
 * pire que le sommaire.
 */
const ADRESSES_FRANCAISES: Readonly<Record<string, string>> = {
  AE: 'emirats-arabes-unis',
  AL: 'albanie',
  AM: 'armenie',
  AR: 'argentine',
  AT: 'autriche',
  AU: 'australie',
  AZ: 'azerbaidjan',
  BD: 'bangladesh',
  BE: 'belgique',
  BG: 'bulgarie',
  BH: 'bahrein',
  BJ: 'benin',
  BO: 'bolivie',
  BR: 'bresil',
  BS: 'bahamas',
  BT: 'bhoutan',
  CA: 'canada',
  CH: 'suisse',
  CI: 'cote-d-ivoire',
  CL: 'chili',
  CM: 'cameroun',
  CN: 'chine',
  CO: 'colombie',
  CR: 'costa-rica',
  CU: 'cuba',
  CV: 'cap-vert',
  CY: 'chypre',
  CZ: 'republique-tcheque',
  DE: 'allemagne',
  DJ: 'djibouti',
  DK: 'danemark',
  DO: 'republique-dominicaine',
  DZ: 'algerie',
  EC: 'equateur',
  EE: 'estonie',
  EG: 'egypte',
  ES: 'espagne',
  ET: 'ethiopie',
  FI: 'finlande',
  GB: 'royaume-uni',
  GD: 'grenade',
  GE: 'georgie',
  GH: 'ghana',
  GM: 'gambie',
  GR: 'grece',
  GT: 'guatemala',
  HR: 'croatie',
  HU: 'hongrie',
  ID: 'indonesie',
  IE: 'irlande',
  IN: 'inde',
  IS: 'islande',
  IT: 'italie',
  JM: 'jamaique',
  JO: 'jordanie',
  JP: 'japon',
  KE: 'kenya',
  KG: 'kirghizstan',
  KH: 'cambodge',
  KR: 'coree-du-sud',
  KW: 'koweit',
  KZ: 'kazakhstan',
  LA: 'laos',
  LK: 'sri-lanka',
  MA: 'maroc',
  MD: 'moldavie',
  ME: 'montenegro',
  MG: 'madagascar',
  MN: 'mongolie',
  MT: 'malte',
  MU: 'maurice',
  MV: 'maldives',
  MX: 'mexique',
  MY: 'malaisie',
  MZ: 'mozambique',
  NA: 'namibie',
  NI: 'nicaragua',
  NL: 'pays-bas',
  NO: 'norvege',
  NP: 'nepal',
  NZ: 'nouvelle-zelande',
  OM: 'oman',
  PA: 'panama',
  PE: 'perou',
  PG: 'papouasie-nouvelle-guinee',
  PH: 'philippines',
  PL: 'pologne',
  PT: 'portugal',
  PW: 'republique-des-palaos',
  PY: 'paraguay',
  QA: 'qatar',
  RO: 'roumanie',
  RW: 'rwanda',
  SA: 'arabie-saoudite',
  SC: 'seychelles',
  SE: 'suede',
  SG: 'singapour',
  SI: 'slovenie',
  SK: 'slovaquie',
  SN: 'senegal',
  TG: 'togo',
  TH: 'thailande',
  TJ: 'tadjikistan',
  TN: 'tunisie',
  TR: 'turquie',
  TW: 'taiwan',
  TZ: 'tanzanie',
  UG: 'ouganda',
  US: 'etats-unis',
  UZ: 'ouzbekistan',
  VN: 'vietnam',
  ZA: 'afrique-du-sud',
  ZM: 'zambie',
  ZW: 'zimbabwe',
};
