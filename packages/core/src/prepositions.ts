/**
 * « de » et « à » devant un nom de lieu.
 *
 * L'écran disait « Départ de Alger », « au départ de Oslo » : l'élision
 * manquait partout où un nom de ville suit « de ». Le français veut
 * « d’Alger », « du Caire », « des Açores », « de l’île Maurice » — et « à »
 * devient « au Caire », « aux Maldives », « en Crète ».
 *
 * Les règles couvrent les villes, qui sont l'immense majorité des départs :
 * élision devant une voyelle, article contracté devant « Le » et « Les ».
 * Rien devant le h : « de Hambourg » et « d’Hanoï » se disent tous les deux,
 * et une élision fautive se remarque plus qu'une élision absente. Les noms du
 * carnet qui sont des îles, des lacs, des régions ou des pays ont leur forme
 * écrite ici ; un lieu inconnu (une ville trouvée sur la carte) suit les règles.
 *
 * `nomDuLieu` fait le chemin inverse, pour la traduction : l'anglais retrouve
 * « Le Caire » dans « du Caire » avant de le traduire.
 */

import { MENTION_TOUT_LE_PAYS } from './catalog/origins.js';

/** Les noms qui ne suivent pas les règles : pluriels, pays et régions, noms composés. */
const FORMES: Readonly<Record<string, { a: string; de: string }>> = {
  'Açores': { a: 'aux Açores', de: 'des Açores' },
  'Asturies et Picos de Europa': {
    a: 'dans les Asturies et les Picos de Europa',
    de: 'des Asturies et des Picos de Europa',
  },
  'Maldives': { a: 'aux Maldives', de: 'des Maldives' },
  'Seychelles': { a: 'aux Seychelles', de: 'des Seychelles' },
  'Bahamas': { a: 'aux Bahamas', de: 'des Bahamas' },
  'Comores': { a: 'aux Comores', de: 'des Comores' },
  'Galápagos': { a: 'aux Galápagos', de: 'des Galápagos' },
  'Fidji': { a: 'aux Fidji', de: 'des Fidji' },
  'Samoa': { a: 'aux Samoa', de: 'des Samoa' },
  'Tonga': { a: 'aux Tonga', de: 'des Tonga' },
  'Palaos': { a: 'aux Palaos', de: 'des Palaos' },
  'Shetland': { a: 'aux Shetland', de: 'des Shetland' },
  'Dolomites': { a: 'dans les Dolomites', de: 'des Dolomites' },
  'Météores': { a: 'aux Météores', de: 'des Météores' },
  'Cinque Terre': { a: 'aux Cinque Terre', de: 'des Cinque Terre' },
  'Lençóis Maranhenses': { a: 'aux Lençóis Maranhenses', de: 'des Lençóis Maranhenses' },
  'Highlands d’Écosse': { a: 'dans les Highlands d’Écosse', de: 'des Highlands d’Écosse' },
  'Hautes Tatras': { a: 'dans les Hautes Tatras', de: 'des Hautes Tatras' },
  'Cornouailles': { a: 'en Cornouailles', de: 'de Cornouailles' },
  'Forêt-Noire': { a: 'en Forêt-Noire', de: 'de la Forêt-Noire' },
  'Costa Brava': { a: 'sur la Costa Brava', de: 'de la Costa Brava' },
  'Ruta de las Flores': { a: 'sur la Ruta de las Flores', de: 'de la Ruta de las Flores' },
  'Guadeloupe': { a: 'en Guadeloupe', de: 'de Guadeloupe' },
  'Martinique': { a: 'en Martinique', de: 'de Martinique' },
  'Jamaïque': { a: 'en Jamaïque', de: 'de Jamaïque' },
  'Barbade': { a: 'à la Barbade', de: 'de la Barbade' },
  'Tasmanie': { a: 'en Tasmanie', de: 'de Tasmanie' },
  'Cappadoce': { a: 'en Cappadoce', de: 'de Cappadoce' },
  'Nouvelle-Calédonie': { a: 'en Nouvelle-Calédonie', de: 'de Nouvelle-Calédonie' },
  'Eswatini': { a: 'en Eswatini', de: 'd’Eswatini' },
  'Andorre': { a: 'en Andorre', de: 'd’Andorre' },
  'Costa Rica': { a: 'au Costa Rica', de: 'du Costa Rica' },
  'Cap-Vert': { a: 'au Cap-Vert', de: 'du Cap-Vert' },
  'Liechtenstein': { a: 'au Liechtenstein', de: 'du Liechtenstein' },
  'Vanuatu': { a: 'au Vanuatu', de: 'du Vanuatu' },
  'Svalbard': { a: 'au Svalbard', de: 'du Svalbard' },
  'Wadi Rum': { a: 'au Wadi Rum', de: 'du Wadi Rum' },
  'Kerala et les backwaters': { a: 'au Kerala et sur les backwaters', de: 'du Kerala et des backwaters' },
  'Kilimandjaro et Arusha': { a: 'au Kilimandjaro et à Arusha', de: 'du Kilimandjaro et d’Arusha' },
  'Grand Canyon et l’Ouest américain': {
    a: 'au Grand Canyon et dans l’Ouest américain',
    de: 'du Grand Canyon et de l’Ouest américain',
  },
  'Le Caire et les pyramides': { a: 'au Caire et aux pyramides', de: 'du Caire et des pyramides' },
  'Groenland — Nuuk': { a: 'au Groenland — Nuuk', de: 'du Groenland — Nuuk' },
  'Sri Lanka — Colombo et Kandy': { a: 'au Sri Lanka — Colombo et Kandy', de: 'du Sri Lanka — Colombo et Kandy' },
  'Chiapas — San Cristóbal': { a: 'au Chiapas — San Cristóbal', de: 'du Chiapas — San Cristóbal' },
  'Crète — Héraklion': { a: 'en Crète — Héraklion', de: 'de Crète — Héraklion' },
  'Crète — La Canée': { a: 'en Crète — La Canée', de: 'de Crète — La Canée' },
  'Namibie — Windhoek et le Namib': { a: 'en Namibie — Windhoek et le Namib', de: 'de Namibie — Windhoek et le Namib' },
  'Patagonie — El Calafate': { a: 'en Patagonie — El Calafate', de: 'de Patagonie — El Calafate' },
  'Alaska — Anchorage': { a: 'en Alaska — Anchorage', de: 'd’Alaska — Anchorage' },
};

/**
 * Les noms communs qui ouvrent un nom de lieu : « Lac de Côme », « Îles
 * Lofoten ». Ils prennent leur article, et la minuscule qui va avec :
 * « au lac de Côme », « des îles Lofoten ».
 */
const NOMS_COMMUNS: readonly { tete: string; nom: string; a: string; de: string }[] = [
  { tete: 'Île ', nom: 'île ', a: 'à l’', de: 'de l’' },
  { tete: 'Îles ', nom: 'îles ', a: 'aux ', de: 'des ' },
  { tete: 'Lac ', nom: 'lac ', a: 'au ', de: 'du ' },
  { tete: 'Lacs ', nom: 'lacs ', a: 'aux ', de: 'des ' },
  { tete: 'Archipel ', nom: 'archipel ', a: 'dans l’', de: 'de l’' },
  { tete: 'Anneau ', nom: 'anneau ', a: 'sur l’', de: 'de l’' },
  { tete: 'Baie ', nom: 'baie ', a: 'dans la ', de: 'de la ' },
  { tete: 'Vallée ', nom: 'vallée ', a: 'dans la ', de: 'de la ' },
  { tete: 'Côte ', nom: 'côte ', a: 'sur la ', de: 'de la ' },
  { tete: 'Route ', nom: 'route ', a: 'sur la ', de: 'de la ' },
  { tete: 'Chutes ', nom: 'chutes ', a: 'aux ', de: 'des ' },
  { tete: 'Falaises ', nom: 'falaises ', a: 'aux ', de: 'des ' },
  { tete: 'Châteaux ', nom: 'châteaux ', a: 'aux ', de: 'des ' },
  { tete: 'Parcs ', nom: 'parcs ', a: 'dans les ', de: 'des ' },
  { tete: 'Parc ', nom: 'parc ', a: 'au ', de: 'du ' },
  { tete: 'Désert ', nom: 'désert ', a: 'dans le ', de: 'du ' },
  { tete: 'Delta ', nom: 'delta ', a: 'dans le ', de: 'du ' },
  { tete: 'Salar ', nom: 'salar ', a: 'au ', de: 'du ' },
];

/** Voyelle (ou e dans l'o) au début du nom : « d’Alger », « d’Œsel ». */
const VOYELLE = /^[aeiouàâäéèêëîïôöûüùœæ]/iu;

/**
 * Partir de tout un pays (« Maroc (tous les aéroports) ») : les pays
 * masculins prennent « du », les pluriels « des » ; les féminins et ceux qui
 * commencent par une voyelle gardent « de » ou « d’ » — « de France »,
 * « d’Algérie ».
 */
const PAYS_MASCULINS = new Set([
  'Brésil', 'Canada', 'Chili', 'Danemark', 'Japon', 'Kenya', 'Laos', 'Maroc', 'Mexique',
  'Népal', 'Portugal', 'Pérou', 'Royaume-Uni', 'Viêt Nam', 'Luxembourg', 'Liban', 'Qatar',
  'Sénégal', 'Cambodge', 'Vietnam', 'Pakistan', 'Bangladesh', 'Venezuela', 'Guatemala',
  'Honduras', 'Nicaragua', 'Panama', 'Paraguay', 'Costa Rica', 'Cap-Vert', 'Monténégro', 'Kosovo',
  'Kazakhstan', 'Kirghizistan', 'Tadjikistan', 'Turkménistan', 'Sri Lanka', 'Bhoutan', 'Botswana',
  'Malawi', 'Mozambique', 'Rwanda', 'Zimbabwe', 'Ghana', 'Gabon', 'Togo', 'Bénin', 'Cameroun',
  'Suriname', 'Guyana', 'Salvador', 'Belize', 'Liechtenstein', 'Vanuatu', 'Groenland',
]);
const PAYS_PLURIELS = new Set([
  'Pays-Bas', 'Philippines', 'États-Unis', 'Émirats arabes unis', 'Maldives', 'Seychelles',
  'Bahamas', 'Comores', 'Fidji', 'Îles Féroé', 'Îles Cook', 'Îles Salomon', 'Bermudes',
]);

function dePays(pays: string): string {
  if (PAYS_PLURIELS.has(pays)) return `des ${pays}`;
  if (PAYS_MASCULINS.has(pays)) return `du ${pays}`;
  return VOYELLE.test(pays) ? `d’${pays}` : `de ${pays}`;
}

/** « de » devant un lieu : « d’Alger », « de Paris », « du Caire », « des Açores ». */
export function deLieu(nom: string): string {
  const lieu = nom.trim();
  if (lieu.endsWith(MENTION_TOUT_LE_PAYS)) {
    return `${dePays(lieu.slice(0, -MENTION_TOUT_LE_PAYS.length))}${MENTION_TOUT_LE_PAYS}`;
  }
  const forme = FORMES[lieu];
  if (forme) return forme.de;
  const commun = NOMS_COMMUNS.find(({ tete }) => lieu.startsWith(tete));
  if (commun) return `${commun.de}${commun.nom}${lieu.slice(commun.tete.length)}`;
  if (lieu.startsWith('Le ')) return `du ${lieu.slice(3)}`;
  if (lieu.startsWith('Les ')) return `des ${lieu.slice(4)}`;
  return VOYELLE.test(lieu) ? `d’${lieu}` : `de ${lieu}`;
}

/** « à » devant un lieu : « à Alger », « au Caire », « aux Maldives », « en Crète — Héraklion ». */
export function aLieu(nom: string): string {
  const lieu = nom.trim();
  const forme = FORMES[lieu];
  if (forme) return forme.a;
  const commun = NOMS_COMMUNS.find(({ tete }) => lieu.startsWith(tete));
  if (commun) return `${commun.a}${commun.nom}${lieu.slice(commun.tete.length)}`;
  if (lieu.startsWith('Le ')) return `au ${lieu.slice(3)}`;
  if (lieu.startsWith('Les ')) return `aux ${lieu.slice(4)}`;
  return `à ${lieu}`;
}

/**
 * Le nom, sans la préposition que `deLieu` ou `aLieu` lui a donnée :
 * « du Caire » → « Le Caire », « aux îles Lofoten » → « Îles Lofoten ».
 * Une expression qui ne commence par aucune d'elles est rendue telle quelle.
 */
export function nomDuLieu(expression: string): string {
  const texte = expression.trim();
  if (texte.endsWith(MENTION_TOUT_LE_PAYS)) {
    const pays = texte.slice(0, -MENTION_TOUT_LE_PAYS.length).replace(/^(?:des |du |d’|de )/u, '');
    return `${pays}${MENTION_TOUT_LE_PAYS}`;
  }
  for (const [nom, forme] of Object.entries(FORMES)) {
    if (forme.a === texte || forme.de === texte) return nom;
  }
  for (const commun of NOMS_COMMUNS) {
    for (const prefixe of [`${commun.a}${commun.nom}`, `${commun.de}${commun.nom}`]) {
      if (texte.startsWith(prefixe)) return `${commun.tete}${texte.slice(prefixe.length)}`;
    }
  }
  const prefixes: readonly [string, string][] = [
    ['du ', 'Le '],
    ['au ', 'Le '],
    ['des ', 'Les '],
    ['aux ', 'Les '],
    ['d’', ''],
    ['de ', ''],
    ['à ', ''],
  ];
  for (const [prefixe, article] of prefixes) {
    if (texte.startsWith(prefixe)) return `${article}${texte.slice(prefixe.length)}`;
  }
  return texte;
}
