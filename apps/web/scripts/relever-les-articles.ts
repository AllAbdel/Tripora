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
 *
 * Il contrôle aussi les titres du carnet. Une redirection ou un article
 * disparu ne se traduit pas ; une page d'homonymie (« Alhambra peut
 * désigner… ») n'a en plus ni photo ni résumé. Le script les nomme et finit en
 * erreur : le bon titre s'écrit dans le carnet, puis on relance.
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

type Reponse = Record<string, { value: string } | undefined>[];

const chaine = (texte: string) => JSON.stringify(texte);

/** La balise de langue d'un titre, quand ce n'est pas le code du site : no.wikipedia.org écrit en bokmål. */
const BALISES: Readonly<Record<string, string>> = { no: 'nb' };

/** Les articles d'une Wikipédia, par leur titre exact. */
const articles = (source: string, titres: string[]) => `
    VALUES ?titre { ${titres.map((titre) => `${chaine(titre)}@${BALISES[source] ?? source}`).join(' ')} }
    ?article schema:name ?titre ; schema:isPartOf <https://${source}.wikipedia.org/> ; schema:about ?lieu .`;

async function interroger(requete: string): Promise<Reponse> {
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
      const { results } = (await reponse.json()) as { results: { bindings: Reponse } };
      return results.bindings;
    }
    // Un lot perdu effacerait ses articles du fichier : on préfère s'arrêter.
    if (essai === 4) throw new Error(`Wikidata ne répond pas : ${reponse instanceof Response ? reponse.status : reponse.message}`);
    await new Promise((suite) => setTimeout(suite, 4_000 * essai));
  }
}

async function demander({ source, cible, titres }: Lot): Promise<Map<string, string>> {
  const reponse = await interroger(`SELECT ?titre ?frere WHERE {${articles(source, titres)}
    ?autre schema:about ?lieu ; schema:isPartOf <https://${cible}.wikipedia.org/> ; schema:name ?frere .
  }`);
  return new Map(reponse.map(({ titre, frere }) => [titre!.value, frere!.value]));
}

/** Les titres à corriger : inconnus de Wikidata, ou page d'homonymie. */
async function controler(source: string, titres: string[]): Promise<string[]> {
  const reponse = await interroger(`SELECT ?titre (SAMPLE(?nature) AS ?homonymie) WHERE {${articles(source, titres)}
    OPTIONAL { VALUES ?nature { wd:Q4167410 } ?lieu wdt:P31 ?nature . }
  } GROUP BY ?titre`);
  const connus = new Map(reponse.map(({ titre, homonymie }) => [titre!.value, homonymie !== undefined]));
  return titres.flatMap((titre) => {
    if (!connus.has(titre)) return `${source}:${titre} (redirection ou article disparu)`;
    return connus.get(titre) ? `${source}:${titre} (page d'homonymie)` : [];
  });
}

const parLangue = new Map<string, Set<string>>();
for (const { wikipedia } of ACTIVITES) {
  if (!wikipedia) continue;
  const [langue, ...titre] = wikipedia.split(':');
  parLangue.set(langue!, (parLangue.get(langue!) ?? new Set()).add(titre.join(':')));
}

const trouves: Record<Langue, Map<string, string>> = { fr: new Map(), en: new Map() };
const aCorriger: string[] = [];
const taches: (() => Promise<void>)[] = [];
for (const [source, ensemble] of parLangue) {
  const tous = [...ensemble];
  for (let i = 0; i < tous.length; i += PAR_LOT) {
    const titres = tous.slice(i, i + PAR_LOT);
    taches.push(async () => {
      aCorriger.push(...(await controler(source, titres)));
    });
    for (const cible of LANGUES) {
      if (cible === source) continue;
      taches.push(async () => {
        for (const [titre, frere] of await demander({ source, cible, titres })) trouves[cible].set(`${source}:${titre}`, frere);
      });
    }
  }
}

let suivante = 0;
await Promise.all(
  Array.from({ length: DE_FRONT }, async () => {
    while (suivante < taches.length) await taches[suivante++]!();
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
if (aCorriger.length > 0) {
  console.error(`À corriger dans le carnet :\n${aCorriger.sort().join('\n')}`);
  process.exitCode = 1;
}
