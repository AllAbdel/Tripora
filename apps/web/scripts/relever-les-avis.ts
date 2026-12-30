/**
 * Les pays et les zones que le Royaume-Uni déconseille ont-ils changé ?
 *
 * Compare les fiches du ministère britannique des Affaires étrangères, en
 * données ouvertes (GOV.UK, Open Government Licence v3.0), à ce que dit le
 * cœur : `alertes.ts` pour les pays entiers, `avis.donnees.ts` pour les zones.
 *
 *     pnpm --filter @tripora/web avis:relever
 *     pnpm --filter @tripora/web avis:relever --ecrire
 *     pnpm --filter @tripora/web avis:relever --pays
 *
 * Avec `--ecrire`, `avis.donnees.ts` est régénéré. Le reste s'écrit à la main,
 * après lecture de la fiche du pays et de France Diplomatie : les alertes dans
 * `alertes.ts`, le résumé des zones dans `avis.ts`.
 *
 * Sans clé, une demi-minute. Se termine en erreur quand quelque chose a changé ;
 * avec `--pays`, seulement quand c'est un pays entier (`avis.yml`, chaque jour).
 * Derrière un proxy, ajouter `NODE_USE_ENV_PROXY=1`.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DESTINATIONS, PAYS_DECONSEILLES } from '@tripora/core';
import { lireLaFiche, lireLeSommaire, type AvisBritannique } from '../../../supabase/functions/avis/lecture';
import { AVIS_RELEVES } from '../../../packages/core/src/catalog/avis.donnees';

const API = 'https://www.gov.uk/api/content/foreign-travel-advice';
const AGENT = 'Tripora/1.0 (+https://github.com/AllAbdel/Tripora)';
const DE_FRONT = 4;
const PAUSE_MS = 400;
const FICHIER = fileURLToPath(new URL('../../../packages/core/src/catalog/avis.donnees.ts', import.meta.url));

/** Les pays que GOV.UK nomme autrement que `Intl`. */
const ADRESSES: Readonly<Record<string, string>> = {
  AQ: 'antarctica-british-antarctic-territory',
  BL: 'st-martin-and-st-barthelemy',
  BQ: 'bonaire-sint-eustatius-saba',
  CD: 'democratic-republic-of-the-congo',
  CG: 'congo',
  CK: 'cook-islands-tokelau-and-niue',
  CV: 'cape-verde',
  FM: 'federated-states-of-micronesia',
  HK: 'hong-kong',
  MF: 'st-martin-and-st-barthelemy',
  MM: 'myanmar',
  MO: 'macao',
  NR: 'naoero',
  NU: 'cook-islands-tokelau-and-niue',
  PN: 'pitcairn-island',
  PS: 'palestine',
  SH: 'st-helena-ascension-and-tristan-da-cunha',
  TK: 'cook-islands-tokelau-and-niue',
  TR: 'turkey',
  US: 'usa',
  VC: 'st-vincent-and-the-grenadines',
};
/** Sans fiche à eux : le Royaume-Uni, et des territoires suivis avec un autre pays. */
const SANS_FICHE = new Set(['GB', 'FO', 'GL', 'GG', 'IM', 'JE', 'PR', 'SJ', 'VI', 'GU', 'MP', 'AX']);

async function lire(adresse: string): Promise<unknown> {
  const reponse = await fetch(adresse, { headers: { 'user-agent': AGENT } });
  if (!reponse.ok) throw new Error(`${adresse} : ${reponse.status}`);
  return await reponse.json();
}

const enAdresse = (nom: string) =>
  nom
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/&/gu, 'and')
    .replace(/[’']/gu, '-')
    .replace(/[^a-z]+/gu, '-')
    .replace(/^-|-$/gu, '');

const noms = new Intl.DisplayNames('en', { type: 'region', fallback: 'none' });
const ALPHABET = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
/** Tous les pays du monde : on peut taper une ville hors catalogue, et l'IA en proposer une. */
const pays = ALPHABET.flatMap((a) => ALPHABET.map((b) => a + b)).filter(
  // Les codes abandonnés (« BU » pour la Birmanie) se ramènent à leur successeur.
  (code) => noms.of(code) && Intl.getCanonicalLocales(`und-${code}`)[0] === `und-${code}`,
);
const auCatalogue = new Set(DESTINATIONS.map((destination) => destination.countryCode));
const connues = new Set(lireLeSommaire(await lire(API)).map(({ adresse }) => adresse));

const adresses: Record<string, string> = {};
const sansAdresse: string[] = [];
for (const code of pays) {
  if (SANS_FICHE.has(code)) continue;
  const nom = enAdresse(noms.of(code)!);
  const adresse = [ADRESSES[code], nom, `the-${nom}`].find((essai) => essai && connues.has(essai));
  if (adresse) adresses[code] = adresse;
  else if (auCatalogue.has(code)) sansAdresse.push(code);
}
const orphelines = [...connues].filter((adresse) => !Object.values(adresses).includes(adresse));

const parAdresse = new Map<string, AvisBritannique>();
const illisibles: string[] = [];
const file = [...new Set([...auCatalogue].flatMap((code) => adresses[code] ?? []))];
await Promise.all(
  Array.from({ length: DE_FRONT }, async () => {
    for (let adresse = file.shift(); adresse; adresse = file.shift()) {
      const avis = lireLaFiche(await lire(`${API}/${adresse}`));
      if (avis === undefined) illisibles.push(adresse);
      else if (avis) parAdresse.set(adresse, avis);
      await new Promise((resolve) => setTimeout(resolve, PAUSE_MS));
    }
  }),
);

const releves = Object.fromEntries(
  Object.entries(adresses).flatMap(([code, adresse]) => {
    const avis = auCatalogue.has(code) ? parAdresse.get(adresse) : null;
    return avis ? [[code, avis] as const] : [];
  }),
);
const entiers = Object.entries(releves).filter(([, avis]) => avis.niveau !== 'zones');

// Les différences.
const aAjouter = entiers.filter(([code, { niveau }]) => {
  const inscrite = PAYS_DECONSEILLES[code];
  return !inscrite || (niveau === 'tout' && inscrite.niveau !== 'tout');
});
const aRevoir = Object.entries(PAYS_DECONSEILLES).filter(
  ([code, { selon }]) => selon.includes('GB') && !entiers.some(([entier]) => entier === code),
);
const memes = (code: string) => AVIS_RELEVES[code]?.zones.join() === releves[code]?.zones.join();
const zonesChangees = [...new Set([...Object.keys(AVIS_RELEVES), ...Object.keys(releves)])]
  .filter((code) => !memes(code) && !entiers.some(([entier]) => entier === code))
  .sort();

console.log(
  `${auCatalogue.size} pays au catalogue. Déconseillés en entier : ` +
    `${entiers.map(([code, { niveau, jour }]) => `${code} (${niveau}, ${jour})`).join(', ') || 'aucun'}. ` +
    `Avec des zones déconseillées : ${Object.keys(releves).length - entiers.length}.`,
);
if (sansAdresse.length > 0) console.error(`Sans fiche trouvée : ${sansAdresse.join(', ')}.`);
if (orphelines.length > 0) console.log(`Fiches sans pays reconnu : ${orphelines.join(', ')}.`);
if (illisibles.length > 0) console.error(`Fiches d’une forme inattendue : ${illisibles.join(', ')}.`);
if (aAjouter.length > 0) {
  console.error(`À inscrire dans alertes.ts, après lecture de France Diplomatie : ${aAjouter.map(([code]) => code).join(', ')}.`);
}
if (aRevoir.length > 0) {
  console.error(`Avis levé par le Royaume-Uni, à revoir dans alertes.ts : ${aRevoir.map(([code]) => code).join(', ')}.`);
}
for (const code of zonesChangees) {
  console.error(
    `Zones à relire dans avis.ts : ${code}, https://www.gov.uk/foreign-travel-advice/${adresses[code] ?? ''}\n` +
      `  avant : ${AVIS_RELEVES[code]?.zones.join(', ') || 'aucune'}\n  après : ${releves[code]?.zones.join(', ') || 'aucune'}`,
  );
}

if (process.argv.includes('--ecrire') && illisibles.length === 0) {
  const texte = (valeur: string) => `'${valeur}'`;
  const lignes = [
    '// Généré par `pnpm --filter @tripora/web avis:relever --ecrire` — ne pas modifier à la main.',
    '// Source : GOV.UK, « Foreign travel advice », sous Open Government Licence v3.0',
    '// (https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).',
    "import type { AvisBritannique } from './alertes.js';",
    '',
    '/** Le jour du relevé. */',
    `export const RELEVE_DES_AVIS = ${texte(new Date().toISOString().slice(0, 10))};`,
    '',
    '/** La fiche britannique de chaque pays du monde, par le dernier morceau de son adresse. */',
    'export const ADRESSES_BRITANNIQUES: Readonly<Record<string, string>> = {',
    ...Object.entries(adresses).map(([code, adresse]) => `  ${code}: ${texte(adresse)},`),
    '};',
    '',
    '/** Celles du catalogue qui déconseillent quelque chose, et quoi. */',
    "export const AVIS_RELEVES: Readonly<Record<string, Omit<AvisBritannique, 'adresse'>>> = {",
    ...Object.entries(releves).flatMap(([code, { niveau, zones, jour }]) => [
      `  ${code}: {`,
      `    niveau: ${texte(niveau)},`,
      ...(zones.length > 0 ? ['    zones: [', ...zones.map((zone) => `      ${texte(zone)},`), '    ],'] : ['    zones: [],']),
      `    jour: ${texte(jour)},`,
      '  },',
    ]),
    '};',
    '',
  ];
  writeFileSync(FICHIER, lignes.join('\n'));
  console.log('avis.donnees.ts est régénéré.');
}
const urgent = aAjouter.length + aRevoir.length + illisibles.length > 0;
const aRelire = zonesChangees.length + sansAdresse.length > 0;
if (urgent || (aRelire && !process.argv.includes('--pays'))) process.exitCode = 1;
