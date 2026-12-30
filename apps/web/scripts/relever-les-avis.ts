/**
 * Un pays du catalogue est-il déconseillé en entier ?
 *
 * Compare `packages/core/src/catalog/alertes.ts` aux avis du ministère
 * britannique des Affaires étrangères, publiés en données ouvertes (GOV.UK,
 * Open Government Licence v3.0). Rien n'est écrit : la liste se corrige à la
 * main, après avoir lu la page de France Diplomatie du pays concerné.
 *
 *     pnpm --filter @tripora/web avis:relever
 *
 * Sans clé, une demi-minute. Se termine en erreur quand la liste n'est plus à
 * jour. Derrière un proxy, ajouter `NODE_USE_ENV_PROXY=1`.
 */
import { DESTINATIONS, PAYS_DECONSEILLES } from '@tripora/core';

const API = 'https://www.gov.uk/api/content/foreign-travel-advice';
const AGENT = 'Tripora/1.0 (+https://github.com/AllAbdel/Tripora)';
const DE_FRONT = 5;

/** Les pays que GOV.UK nomme autrement que `Intl`. */
const ADRESSES: Readonly<Record<string, string>> = {
  BL: 'st-martin-and-st-barthelemy',
  CD: 'democratic-republic-of-the-congo',
  CG: 'congo',
  CK: 'cook-islands-tokelau-and-niue',
  CV: 'cape-verde',
  FM: 'federated-states-of-micronesia',
  HK: 'hong-kong',
  MF: 'st-martin-and-st-barthelemy',
  MO: 'macao',
  NU: 'cook-islands-tokelau-and-niue',
  TR: 'turkey',
  US: 'usa',
  VC: 'st-vincent-and-the-grenadines',
};
/** Sans fiche à eux : le Royaume-Uni, et des territoires suivis avec un autre pays. */
const SANS_FICHE = new Set(['GB', 'FO', 'GL', 'GG', 'IM', 'JE', 'PR', 'SJ', 'VI', 'GU', 'MP', 'AX']);

interface Fiche {
  details: { alert_status?: string[]; country?: { slug: string } };
  public_updated_at?: string;
  links: { children?: { details: { country: { slug: string } } }[] };
}

async function lire(adresse: string): Promise<Fiche> {
  const reponse = await fetch(adresse, { headers: { 'user-agent': AGENT } });
  if (!reponse.ok) throw new Error(`${adresse} : ${reponse.status}`);
  return (await reponse.json()) as Fiche;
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

const noms = new Intl.DisplayNames('en', { type: 'region' });
const codes = [...new Set(DESTINATIONS.map((destination) => destination.countryCode))].sort();
const connues = new Set((await lire(API)).links.children!.map((lien) => lien.details.country.slug));

const sansReponse: string[] = [];
const deconseilles = new Map<string, string>();
const aSurveiller: string[] = [];
const file = codes.filter((code) => !SANS_FICHE.has(code));

await Promise.all(
  Array.from({ length: DE_FRONT }, async () => {
    for (let code = file.shift(); code; code = file.shift()) {
      const nom = enAdresse(noms.of(code) ?? code);
      const adresse = [ADRESSES[code], nom, `the-${nom}`].find((essai) => essai && connues.has(essai));
      if (!adresse) {
        sansReponse.push(code);
        continue;
      }
      const fiche = await lire(`${API}/${adresse}`);
      const statuts = fiche.details.alert_status ?? [];
      const jour = fiche.public_updated_at?.slice(0, 10) ?? '?';
      if (statuts.includes('avoid_all_travel_to_whole_country')) deconseilles.set(code, `${adresse}, ${jour}`);
      else if (statuts.includes('avoid_all_but_essential_travel_to_whole_country')) aSurveiller.push(`${code} (${adresse}, ${jour})`);
    }
  }),
);

const aAjouter = [...deconseilles].filter(([code]) => !(code in PAYS_DECONSEILLES));
const aRetirer = Object.keys(PAYS_DECONSEILLES).filter((code) => !deconseilles.has(code));
console.log(`${codes.length} pays au catalogue. Déconseillés en entier : ${[...deconseilles].map(([code, quand]) => `${code} (${quand})`).join(', ') || 'aucun'}.`);
if (aSurveiller.length > 0) console.log(`Sauf raison impérative : ${aSurveiller.join(', ')}.`);
if (sansReponse.length > 0) console.log(`Sans fiche trouvée : ${sansReponse.join(', ')}.`);
if (aAjouter.length > 0) console.error(`À ajouter dans alertes.ts, après lecture de France Diplomatie : ${aAjouter.map(([code]) => code).join(', ')}.`);
if (aRetirer.length > 0) console.error(`À retirer d’alertes.ts si la France a levé son avis : ${aRetirer.join(', ')}.`);
if (aAjouter.length > 0 || aRetirer.length > 0) process.exitCode = 1;
