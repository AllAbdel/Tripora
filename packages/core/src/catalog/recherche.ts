import { CONTINENTS_DE_VOYAGE, continentDe, NOMS_DES_CONTINENTS } from '../continents.js';
import type { Destination } from '../types.js';
import { AUTRES_NOMS, DESTINATIONS } from './destinations.js';
import { NOMS_ETRANGERS } from './noms-etrangers.js';
import { REGIONS } from './regions.js';

/**
 * Chercher une ville, une région ou un pays — et savoir lequel des trois.
 *
 * L'ancienne recherche cherchait la saisie n'importe où dans « nom + pays » et
 * triait par ordre alphabétique : « port » donnait Bergen au même rang que
 * Porto, « grèce » une liste de villes sans dire que c'était un pays, et
 * « London » rien du tout. Ici, chaque réponse a sa nature :
 *
 *  - les **zones** (un pays, une région, un continent) que la saisie désigne,
 *    avec les villes qu'elles contiennent ;
 *  - les **villes** dont le nom répond, de la plus proche de ce qu'on a tapé à
 *    la plus éloignée : le nom exact, puis le début du nom, puis le début d'un
 *    de ses mots, puis ses autres noms.
 *
 * Et quand rien ne répond, les noms voisins — « Barcelonne », « Lisbone » —,
 * annoncés comme tels.
 */

export type NatureDeZone = 'pays' | 'region' | 'continent';

export interface Zone {
  nature: NatureDeZone;
  /** Le code du pays, l'identifiant de la région ou du continent. */
  id: string;
  /** En français, comme tout le catalogue ; l'interface traduit. */
  nom: string;
  villes: readonly Destination[];
}

export interface Trouvailles {
  zones: readonly Zone[];
  villes: readonly Destination[];
  /** Rien ne répondait exactement : ce sont des noms voisins. */
  approchant: boolean;
  /**
   * La zone que la saisie nomme sans hésiter : en toutes lettres, ou la seule à
   * répondre. « Porto » n'est pas « Porto Rico » : une ville mieux nommée l'écarte.
   */
  nommee: Zone | null;
  /** Une ville répond mieux que toute zone : « Mexico » est d'abord la ville, « Mexique » le pays. */
  villeDAbord: boolean;
}

const RIEN: Trouvailles = { zones: [], villes: [], approchant: false, nommee: null, villeDAbord: false };

export interface OptionsDeRecherche {
  /** Le nom d'une ville, d'une région ou d'un pays dans la langue de la personne, s'il diffère. */
  traduire?: (nom: string) => string | null | undefined;
  /** La langue de la personne, pour les noms de pays (« Deutschland »). */
  langue?: string;
}

const LETTRES: Readonly<Record<string, string>> = {
  ß: 'ss', ø: 'o', ł: 'l', đ: 'd', ð: 'd', þ: 'th', ı: 'i', æ: 'ae', œ: 'oe',
};

/** Une saisie ou un nom, réduit à ce qui compte : ni accents, ni majuscules, ni ponctuation. */
export function cleDeRecherche(texte: string): string {
  return texte
    .toLowerCase()
    .replace(/[ßøłđðþıæœ]/gu, (lettre) => LETTRES[lettre] ?? lettre)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** « Bergen et les fjords » s'appelle d'abord « Bergen ». */
const nomPrincipal = (nom: string): string => nom.split(/ et (?:le |la |les |l’|son |ses )?| — |, /u)[0] ?? nom;

/** De 0 (c'est lui) à 4 (la saisie est au milieu d'un mot) ; `null` si rien ne répond. */
function proximite(cle: string, saisie: string): number | null {
  if (cle === saisie) return 0;
  if (cle.startsWith(`${saisie} `)) return 0.5;
  if (cle.startsWith(saisie)) return 1;
  if (` ${cle}`.includes(` ${saisie}`)) return 2;
  // Au milieu d'un mot, seulement avec de quoi être sûr : « lona » n'est pas un hasard, « on » si.
  if (saisie.length >= 4 && cle.includes(saisie)) return 4;
  return null;
}

/** Un autre nom — anglais, local, surnom — passe un cran derrière le nom affiché. */
const CRAN_DES_AUTRES_NOMS = 0.6;
const enToutesLettres = (note: number): boolean => note === 0 || note === CRAN_DES_AUTRES_NOMS;

/** La meilleure des proximités : le nom d'abord, ses autres noms un cran derrière. */
function noter(noms: readonly string[], autres: readonly string[], saisie: string): number | null {
  let meilleure: number | null = null;
  const retenir = (note: number | null) => {
    if (note !== null && (meilleure === null || note < meilleure)) meilleure = note;
  };
  for (const nom of noms) retenir(proximite(nom, saisie));
  for (const nom of autres) {
    const note = proximite(nom, saisie);
    retenir(note === null ? null : note + CRAN_DES_AUTRES_NOMS);
  }
  return meilleure;
}

/** Les pays du catalogue, une fois pour toutes. */
const PAYS: readonly { code: string; nom: string; villes: Destination[] }[] = (() => {
  const parCode = new Map<string, { code: string; nom: string; villes: Destination[] }>();
  for (const destination of DESTINATIONS) {
    const pays = parCode.get(destination.countryCode);
    if (pays) pays.villes.push(destination);
    else parCode.set(destination.countryCode, { code: destination.countryCode, nom: destination.country, villes: [destination] });
  }
  return [...parCode.values()];
})();

/** Le pays d'un code, avec ses villes du catalogue. */
export function paysDuCatalogue(code: string): Zone | undefined {
  const pays = PAYS.find((entree) => entree.code === code);
  return pays && { nature: 'pays', id: pays.code, nom: pays.nom, villes: triees(pays.villes) };
}

/** Tous les pays du catalogue, dans l'ordre de l'alphabet français. */
export function lesPaysDuCatalogue(): Zone[] {
  return [...PAYS]
    .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
    .map((pays) => ({ nature: 'pays', id: pays.code, nom: pays.nom, villes: triees(pays.villes) }));
}

/** Les villes où il y a le plus à voir d'abord : c'est par elles qu'on commence. */
const triees = (villes: readonly Destination[]): Destination[] =>
  [...villes].sort((a, b) => b.poiRichness - a.poiRichness || a.name.localeCompare(b.name, 'fr'));

/** Ce qu'on tape pour un pays et que ni son nom français ni l'anglais ne disent. */
export const SURNOMS_DES_PAYS: Readonly<Record<string, readonly string[]>> = {
  US: ['USA', 'US', 'Etats Unis d’Amérique', 'Amérique', 'America'],
  GB: ['UK', 'Grande-Bretagne', 'Great Britain', 'Angleterre et Écosse'],
  NL: ['Hollande', 'Holland'],
  CZ: ['République tchèque', 'Czech Republic', 'Česko'],
  AE: ['EAU', 'UAE', 'Émirats'],
  KR: ['Corée', 'South Korea', 'Korea'],
  BA: ['Bosnie'],
  MK: ['Macédoine', 'Macedonia'],
  CV: ['Cabo Verde'],
  TR: ['Türkiye', 'Turkey'],
  CI: ['Ivory Coast'],
  SZ: ['Swaziland'],
  TL: ['Timor'],
  VN: ['Vietnam'],
  RE: ['Réunion'],
  MU: ['Maurice', 'Mauritius'],
  DO: ['République Dominicaine', 'Punta Cana'],
  ZA: ['South Africa'],
  NZ: ['New Zealand'],
  SA: ['Arabie', 'KSA'],
};

const nomsRegionaux = new Map<string, Intl.DisplayNames | null>();
function nomDePays(code: string, langue: string): string | null {
  if (!nomsRegionaux.has(langue)) {
    try {
      nomsRegionaux.set(langue, new Intl.DisplayNames([langue], { type: 'region' }));
    } catch {
      // Une langue que le navigateur ne connaît pas : le français et l'anglais suffiront.
      nomsRegionaux.set(langue, null);
    }
  }
  try {
    return nomsRegionaux.get(langue)?.of(code) ?? null;
  } catch {
    return null;
  }
}

interface ZoneIndexee {
  zone: Zone;
  noms: string[];
  autres: string[];
}
interface VilleIndexee {
  ville: Destination;
  noms: string[];
  autres: string[];
}
interface Index {
  zones: ZoneIndexee[];
  villes: VilleIndexee[];
}

const uniques = (noms: readonly (string | null | undefined)[]): string[] => [
  ...new Set(noms.filter((nom): nom is string => Boolean(nom)).map(cleDeRecherche).filter(Boolean)),
];

function indexer({ traduire, langue }: OptionsDeRecherche): Index {
  const enLangue = (nom: string) => traduire?.(nom) ?? null;
  const parId = new Map(DESTINATIONS.map((destination) => [destination.id, destination]));
  const villes = DESTINATIONS.map((ville) => {
    const traduit = enLangue(ville.name);
    return {
      ville,
      noms: uniques([ville.name, nomPrincipal(ville.name), traduit, traduit && nomPrincipal(traduit)]),
      autres: uniques([...(NOMS_ETRANGERS[ville.id] ?? []), ...(AUTRES_NOMS[ville.id] ?? [])]),
    };
  });
  const zones: ZoneIndexee[] = [
    ...PAYS.map((pays) => ({
      zone: { nature: 'pays' as const, id: pays.code, nom: pays.nom, villes: triees(pays.villes) },
      noms: uniques([pays.nom, enLangue(pays.nom), langue && nomDePays(pays.code, langue)]),
      autres: uniques([nomDePays(pays.code, 'en'), nomDePays(pays.code, 'fr'), ...(SURNOMS_DES_PAYS[pays.code] ?? [])]),
    })),
    ...REGIONS.map((region) => ({
      zone: {
        nature: 'region' as const,
        id: region.id,
        nom: region.nom,
        villes: region.villes.map((id) => parId.get(id)).filter((ville): ville is Destination => ville !== undefined),
      },
      noms: uniques([region.nom, enLangue(region.nom)]),
      autres: uniques(region.autresNoms),
    })),
    ...CONTINENTS_DE_VOYAGE.map((continent) => ({
      zone: {
        nature: 'continent' as const,
        id: continent,
        nom: NOMS_DES_CONTINENTS[continent],
        villes: triees(DESTINATIONS.filter((ville) => continentDe(ville.countryCode) === continent)),
      },
      noms: uniques([NOMS_DES_CONTINENTS[continent], enLangue(NOMS_DES_CONTINENTS[continent])]),
      autres: [],
    })),
  ];
  return { zones, villes };
}

/** L'index ne se refait que si la langue change : six cents noms à plier à chaque lettre, sinon. */
let dernier: { options: OptionsDeRecherche; index: Index } | null = null;
function indexPour(options: OptionsDeRecherche): Index {
  if (dernier && dernier.options.langue === options.langue && dernier.options.traduire === options.traduire) {
    return dernier.index;
  }
  dernier = { options, index: indexer(options) };
  return dernier.index;
}

const RANG_DES_NATURES: Readonly<Record<NatureDeZone, number>> = { pays: 0, region: 1, continent: 2 };

export function rechercher(saisieBrute: string, options: OptionsDeRecherche = {}): Trouvailles {
  const saisie = cleDeRecherche(saisieBrute);
  if (!saisie) return RIEN;
  const index = indexPour(options);

  // Une zone se nomme : le milieu d'un mot n'en désigne aucune, et une lettre
  // seule les désignerait toutes.
  const zones = saisie.length < 2 ? [] : index.zones
    .map((entree) => ({ zone: entree.zone, note: noter(entree.noms, entree.autres, saisie) }))
    .filter((entree): entree is { zone: Zone; note: number } => entree.note !== null && entree.note < 3 && entree.zone.villes.length > 0)
    .sort((a, b) =>
      a.note - b.note ||
      RANG_DES_NATURES[a.zone.nature] - RANG_DES_NATURES[b.zone.nature] ||
      b.zone.villes.length - a.zone.villes.length);

  const villes = index.villes
    .map((entree) => ({ ville: entree.ville, note: noter(entree.noms, entree.autres, saisie) }))
    .filter((entree): entree is { ville: Destination; note: number } => entree.note !== null)
    .sort((a, b) =>
      a.note - b.note ||
      b.ville.poiRichness - a.ville.poiRichness ||
      a.ville.name.localeCompare(b.ville.name, 'fr'));

  // Une réponse nette fait taire les ressemblances : qui tape « Porto » ne
  // cherche pas les villes qui contiennent « porto » quelque part.
  const nettes = villes.filter((entree) => entree.note < 3);
  const retenues = nettes.length > 0 || zones.length > 0 ? nettes : villes;

  if (retenues.length > 0 || zones.length > 0) {
    const premiere = zones[0];
    const villeDAbord = (retenues[0]?.note ?? Infinity) < (premiere?.note ?? Infinity);
    const nommee = premiere && (enToutesLettres(premiere.note) || (zones.length === 1 && !villeDAbord));
    // « Takayama et les Alpes japonaises » ne répond pas mieux que Tokyo à
    // « Japon » : une ville du pays nommé garde sa place parmi les autres, sauf
    // si elle porte elle-même ce nom.
    const dejaDansLaZone = new Set(nommee ? premiere.zone.villes : []);
    return {
      zones: zones.map((entree) => entree.zone),
      villes: retenues
        .filter((entree) => entree.note < 1 || !dejaDansLaZone.has(entree.ville))
        .map((entree) => entree.ville),
      approchant: false,
      nommee: nommee ? premiere.zone : null,
      villeDAbord,
    };
  }
  return nomsVoisins(saisie, index);
}

/** Les fautes de frappe : une lettre d'écart pour un nom court, deux pour un long. */
function nomsVoisins(saisie: string, index: Index): Trouvailles {
  if (saisie.length < 4) return RIEN;
  const tolerance = saisie.length >= 8 ? 2 : 1;
  const ecart = (entree: { noms: string[]; autres: string[] }): number =>
    Math.min(...[...entree.noms, ...entree.autres].map((nom) => distance(nom, saisie, tolerance)));
  const proches = <T extends { noms: string[]; autres: string[] }>(entrees: readonly T[]) =>
    entrees
      .map((entree) => ({ entree, ecart: ecart(entree) }))
      .filter((proche) => proche.ecart <= tolerance)
      .sort((a, b) => a.ecart - b.ecart)
      .map((proche) => proche.entree);
  const zones = proches(index.zones).slice(0, 2).map((entree) => entree.zone);
  const villes = proches(index.villes).slice(0, 6).map((entree) => entree.ville);
  if (zones.length + villes.length === 0) return RIEN;
  return { zones, villes, approchant: true, nommee: null, villeDAbord: zones.length === 0 };
}

/** Distance de Damerau-Levenshtein, abandonnée dès qu'elle dépasse `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let avant: number[] = [];
  let precedente = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const ligne = [i];
    let minimum = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cout = a[i - 1] === b[j - 1] ? 0 : 1;
      let valeur = Math.min(ligne[j - 1]! + 1, precedente[j]! + 1, precedente[j - 1]! + cout);
      // Deux lettres interverties comptent pour une faute, pas deux.
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) valeur = Math.min(valeur, avant[j - 2]! + 1);
      ligne.push(valeur);
      minimum = Math.min(minimum, valeur);
    }
    if (minimum > max) return max + 1;
    avant = precedente;
    precedente = ligne;
  }
  return precedente[b.length]!;
}

/**
 * Les destinations d'une saisie, à plat : les villes qui répondent, puis
 * celles de la zone désignée. Pour qui n'a qu'une liste à montrer.
 */
export function searchDestinations(query: string, limit = 30, options: OptionsDeRecherche = {}): Destination[] {
  if (!cleDeRecherche(query)) {
    return [...DESTINATIONS].sort((a, b) => a.name.localeCompare(b.name, 'fr')).slice(0, limit);
  }
  const { zones, villes } = rechercher(query, options);
  return [...new Set([...villes, ...(zones[0]?.villes ?? [])])].slice(0, limit);
}
