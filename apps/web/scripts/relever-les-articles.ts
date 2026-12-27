/**
 * Le même article Wikipédia, dans la langue de la page.
 *
 * Le carnet d'activités cite l'article le plus fourni, souvent l'anglais : la
 * page française d'une ville renvoyait alors vers « Sur Wikipédia (en
 * anglais) », même quand l'article existe en français, et la page anglaise
 * faisait l'inverse. Ce script demande à Wikidata (données CC0) l'équivalent
 * français et anglais de chaque article, et écrit `src/seo/articles.donnees.ts`
 * que les pages publiques lisent.
 *
 *     pnpm --filter @tripora/web articles:relever
 *
 * À relancer après avoir ajouté des activités : une dizaine de secondes, sans
 * clé. Derrière un proxy, ajouter `NODE_USE_ENV_PROXY=1`.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { ACTIVITES } from '@tripora/core/activites';

const SORTIE = fileURLToPath(new URL('../src/seo/articles.donnees.ts', import.meta.url));
const LANGUES = ['fr', 'en'] as const;
/** Une requête reste courte, et le service en accepte quelques-unes de front. */
const PAR_LOT = 120;
const DE_FRONT = 3;

type Langue = (typeof LANGUES)[number];
interface Lot {
  source: string;
  cible: Langue;
  titres: string[];
}

const chaine = (texte: string) => JSON.stringify(texte);

async function demander({ source, cible, titres }: Lot): Promise<Map<string, string>> {
  const requete = `SELECT ?titre ?frere WHERE {
    VALUES ?titre { ${titres.map((titre) => `${chaine(titre)}@${source}`).join(' ')} }
    ?article schema:name ?titre ; schema:isPartOf <https://${source}.wikipedia.org/> ; schema:about ?lieu .
    ?autre schema:about ?lieu ; schema:isPartOf <https://${cible}.wikipedia.org/> ; schema:name ?frere .
  }`;
  for (let essai = 1; ; essai += 1) {
    const reponse = await fetch('https://query.wikidata.org/sparql', {
      method: 'POST',
      headers: {
        'User-Agent': 'Tripora/1.0 (+https://github.com/AllAbdel/Tripora)',
        Accept: 'application/sparql-results+json',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ query: requete }),
    }).catch((erreur: unknown) => erreur as Error);
    if (reponse instanceof Response && reponse.ok) {
      const { results } = (await reponse.json()) as {
        results: { bindings: { titre: { value: string }; frere: { value: string } }[] };
      };
      return new Map(results.bindings.map(({ titre, frere }) => [titre.value, frere.value]));
    }
    // Un lot perdu effacerait ses articles du fichier : on préfère s'arrêter.
    if (essai === 4) throw new Error(`Wikidata ne répond pas : ${reponse instanceof Response ? reponse.status : reponse.message}`);
    await new Promise((suite) => setTimeout(suite, 4_000 * essai));
  }
}

const parLangue = new Map<string, Set<string>>();
for (const { wikipedia } of ACTIVITES) {
  if (!wikipedia) continue;
  const [langue, ...titre] = wikipedia.split(':');
  parLangue.set(langue!, (parLangue.get(langue!) ?? new Set()).add(titre.join(':')));
}

const lots: Lot[] = [];
for (const [source, ensemble] of parLangue) {
  const titres = [...ensemble];
  for (const cible of LANGUES) {
    if (cible === source) continue;
    for (let i = 0; i < titres.length; i += PAR_LOT) lots.push({ source, cible, titres: titres.slice(i, i + PAR_LOT) });
  }
}

const trouves: Record<Langue, Map<string, string>> = { fr: new Map(), en: new Map() };
let suivant = 0;
await Promise.all(
  Array.from({ length: DE_FRONT }, async () => {
    while (suivant < lots.length) {
      const lot = lots[suivant++]!;
      for (const [titre, frere] of await demander(lot)) trouves[lot.cible].set(`${lot.source}:${titre}`, frere);
    }
  }),
);

const table = (langue: Langue) =>
  [...trouves[langue]]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([etiquette, titre]) => `    ${chaine(etiquette)}: ${chaine(titre)},\n`)
    .join('');

await writeFile(
  SORTIE,
  `/**
 * Le même article Wikipédia, dans la langue de la page : l'étiquette du carnet
 * d'activités, puis le titre de son équivalent. Relevé sur Wikidata (CC0) par
 * \`scripts/relever-les-articles.ts\` : ne pas modifier à la main.
 */
export const ARTICLES: Readonly<Record<'fr' | 'en', Readonly<Record<string, string>>>> = {
  fr: {
${table('fr')}  },
  en: {
${table('en')}  },
};
`,
);
console.log(`${trouves.fr.size} articles trouvés en français, ${trouves.en.size} en anglais.`);
