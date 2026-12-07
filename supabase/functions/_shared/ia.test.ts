/**
 * Le repli d'un modèle à l'autre, puis d'un fournisseur à l'autre.
 *
 * `fetch` est remplacé : aucun appel ne sort. Lancer avec `--allow-env`, les
 * clés des fournisseurs se lisent dans l'environnement.
 */
import { assertEquals, assertRejects } from 'jsr:@std/assert@1';
import {
  AucuneIA,
  demanderIA,
  effortDeRaisonnement,
  modelesAEssayer,
  ordreDesFournisseurs,
  unAutreModelePeutRepondre,
} from './ia.ts';

interface Appel {
  url: string;
  modele: string;
  effort?: string;
}

/** Remplace `fetch` le temps d'un test, et note chaque appel. */
async function avecFetch(
  repondre: (appel: Appel) => Response | Promise<Response>,
  test: (appels: Appel[]) => Promise<void>,
): Promise<void> {
  const original = globalThis.fetch;
  const appels: Appel[] = [];
  globalThis.fetch = (async (entree: string | URL | Request, init?: RequestInit) => {
    const corps = JSON.parse(String(init?.body ?? '{}')) as { model: string; reasoning_effort?: string };
    const appel = { url: String(entree), modele: corps.model, effort: corps.reasoning_effort };
    appels.push(appel);
    return await repondre(appel);
  }) as typeof fetch;
  for (const cle of ['GEMINI_API_KEY', 'GROQ_API_KEY', 'MISTRAL_API_KEY']) Deno.env.set(cle, 'cle-de-test');
  try {
    await test(appels);
  } finally {
    globalThis.fetch = original;
  }
}

const texte = (contenu: string) =>
  new Response(JSON.stringify({ choices: [{ message: { content: contenu } }] }), { status: 200 });

const demande = {
  tache: 'test',
  systeme: 'Consigne',
  message: 'Message sans donnée personnelle',
  soigne: true,
  premier: 'mistral' as const,
  modeles: { mistral: 'mistral-large-latest' },
  valider: (brut: string) => (brut.startsWith('ok') ? brut : null),
};

Deno.test('modelesAEssayer : la tâche, le préféré, puis l’autre, sans doublon', () => {
  const config = { nom: 'mistral' as const, rapide: 'petit', soigne: 'moyen' };
  assertEquals(modelesAEssayer(config, { soigne: true, modeles: { mistral: 'grand' } }), ['grand', 'moyen', 'petit']);
  assertEquals(modelesAEssayer(config, { soigne: false }), ['petit', 'moyen']);
  assertEquals(modelesAEssayer(config, { soigne: true, modeles: { mistral: 'moyen' } }), ['moyen', 'petit']);
});

Deno.test('effortDeRaisonnement : seulement pour les modèles qui raisonnent', () => {
  assertEquals(effortDeRaisonnement('groq', 'openai/gpt-oss-120b'), 'low');
  assertEquals(effortDeRaisonnement('groq', 'qwen/qwen3.8-27b'), undefined);
  assertEquals(effortDeRaisonnement('gemini', 'gemini-flash-latest'), 'low');
  assertEquals(effortDeRaisonnement('gemini', 'gemini-flash-lite-latest'), undefined);
  assertEquals(effortDeRaisonnement('mistral', 'mistral-large-latest'), undefined);
});

Deno.test('unAutreModelePeutRepondre : pas après un délai dépassé', () => {
  assertEquals(unAutreModelePeutRepondre(new DOMException('Signal timed out.', 'TimeoutError')), false);
  assertEquals(unAutreModelePeutRepondre(new TypeError('connexion coupée')), false);
});

Deno.test('un modèle refusé par l’offre du compte : le suivant, chez le même fournisseur', async () => {
  await avecFetch(
    ({ modele }) =>
      modele === 'mistral-large-latest'
        ? new Response('{"type":"tier_not_allowed"}', { status: 403 })
        : texte('ok, répondu'),
    async (appels) => {
      const reponse = await demanderIA(demande);
      assertEquals(reponse, { valeur: 'ok, répondu', fournisseur: 'mistral' });
      assertEquals(appels.map((a) => a.modele), ['mistral-large-latest', 'mistral-medium-latest']);
    },
  );
});

Deno.test('une réponse vide ou un quota épuisé : on essaie ailleurs, avec une réflexion courte', async () => {
  await avecFetch(
    ({ url, modele }) => {
      if (url.includes('mistral')) return new Response('quota', { status: 429 });
      if (modele === 'openai/gpt-oss-120b') return texte('');
      if (url.includes('groq')) return texte('ok, Groq');
      return new Response('saturé', { status: 503 });
    },
    async (appels) => {
      const reponse = await demanderIA({ ...demande, premier: 'groq' });
      assertEquals(reponse, { valeur: 'ok, Groq', fournisseur: 'groq' });
      assertEquals(appels[0], { url: 'https://api.groq.com/openai/v1/chat/completions', modele: 'openai/gpt-oss-120b', effort: 'low' });
      assertEquals(appels[1]!.modele, 'qwen/qwen3.8-27b');
      assertEquals(appels[1]!.effort, undefined);
    },
  );
});

Deno.test('un délai dépassé : on change de fournisseur sans essayer ses autres modèles', async () => {
  await avecFetch(
    ({ url }) => {
      if (url.includes('mistral')) throw new DOMException('Signal timed out.', 'TimeoutError');
      return texte('ok, Gemini');
    },
    async (appels) => {
      const reponse = await demanderIA(demande);
      assertEquals(reponse.fournisseur, 'gemini');
      assertEquals(appels.filter((a) => a.url.includes('mistral')).length, 1);
    },
  );
});

Deno.test('tous épuisés : AucuneIA, avec chaque modèle essayé dans le détail', async () => {
  await avecFetch(
    () => new Response('non', { status: 403 }),
    async (appels) => {
      const erreur = await assertRejects(() => demanderIA(demande), AucuneIA);
      assertEquals(appels.length, 7);
      assertEquals(erreur.detail.includes('mistral/mistral-large-latest: HTTP 403'), true);
    },
  );
});

Deno.test('ordreDesFournisseurs : le premier, les secours dans l’ordre, puis les autres', () => {
  assertEquals(ordreDesFournisseurs('mistral', ['groq', 'gemini']).map((f) => f.nom), ['mistral', 'groq', 'gemini']);
  assertEquals(ordreDesFournisseurs('groq').map((f) => f.nom), ['groq', 'gemini', 'mistral']);
  assertEquals(ordreDesFournisseurs().map((f) => f.nom), ['gemini', 'groq', 'mistral']);
});
