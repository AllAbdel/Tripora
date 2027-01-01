import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

/**
 * La langue gardée sur l'appareil (`public/sw-langues.js`), exécutée telle
 * quelle avec un faux service worker : ce qu'il garde à l'installation, ce
 * qu'il retire à l'activation.
 */
const LISTE = {
  de: [
    '/assets/phrases-de-AAAA.js',
    '/assets/calendrier-de-BBBB.js',
    '/assets/carnet-de-CCCC.js',
    '/assets/applications-de-FFFF.js',
  ],
  en: ['/assets/phrases-en-DDDD.js', '/assets/carnet-en-EEEE.js'],
};

/** Un cache de navigateur, réduit à ce que le script en fait. */
function fauxCache(initial: Record<string, string> = {}) {
  const contenu = new Map(Object.entries(initial).map(([chemin, corps]) => [chemin, new Response(corps)]));
  const chemin = (cle: string | Request) => new URL(typeof cle === 'string' ? cle : cle.url, 'https://tripora.test').pathname;
  return {
    contenu,
    match: async (cle: string | Request) => contenu.get(chemin(cle))?.clone(),
    put: async (cle: string | Request, reponse: Response) => void contenu.set(chemin(cle), reponse),
    keys: async () => [...contenu.keys()].map((cle) => ({ url: `https://tripora.test${cle}` })),
    delete: async (cle: string | Request) => contenu.delete(chemin(cle)),
  };
}

const script = () => new Response('export {};', { headers: { 'Content-Type': 'text/javascript' } });

async function lancer(
  evenement: 'install' | 'activate',
  { langue, cache = fauxCache(), reseau }: {
    langue: string;
    cache?: ReturnType<typeof fauxCache>;
    reseau?: (adresse: string) => Response | Promise<Response>;
  },
) {
  const ecouteurs: Record<string, (e: { waitUntil: (p: Promise<unknown>) => void }) => void> = {};
  const faux = {
    addEventListener: (nom: string, ecouteur: (typeof ecouteurs)[string]) => void (ecouteurs[nom] = ecouteur),
    langueDeLInterface: async () => langue,
  };
  const fetch = vi.fn(async (adresse: string) =>
    reseau ? reseau(adresse) : adresse === '/langues.json' ? Response.json(LISTE) : script(),
  );
  const source = readFileSync(join(process.cwd(), 'public/sw-langues.js'), 'utf8');
  new Function('self', 'caches', 'fetch', source)(faux, { open: async () => cache }, fetch);
  const attentes: Promise<unknown>[] = [];
  ecouteurs[evenement]!({ waitUntil: (promesse) => void attentes.push(promesse) });
  await Promise.all(attentes);
  return { garde: [...cache.contenu.keys()].sort(), demandes: fetch.mock.calls.map(([adresse]) => adresse) };
}

describe('la langue gardée sur l’appareil', () => {
  it('garde les textes de la langue, et eux seuls', async () => {
    const { garde } = await lancer('install', { langue: 'de' });
    expect(garde).toEqual(['/langues.json', ...LISTE.de].sort());
  });

  it('ne télécharge aucun dictionnaire pour qui lit en français', async () => {
    const { demandes } = await lancer('install', { langue: 'fr' });
    expect(demandes).toEqual(['/langues.json']);
  });

  it('ne redemande pas ce qui est déjà là', async () => {
    const cache = fauxCache({ '/assets/phrases-de-AAAA.js': 'déjà là' });
    const { demandes } = await lancer('install', { langue: 'de', cache });
    expect(demandes).toEqual(['/langues.json', ...LISTE.de.slice(1)]);
  });

  it('ne garde pas la page d’accueil servie à la place d’un script introuvable', async () => {
    const page = () => new Response('<!doctype html>', { headers: { 'Content-Type': 'text/html' } });
    const { garde } = await lancer('install', {
      langue: 'de',
      reseau: (adresse) => (adresse === '/langues.json' ? Response.json(LISTE) : adresse.includes('carnet') ? page() : script()),
    });
    expect(garde).toEqual([
      '/assets/applications-de-FFFF.js',
      '/assets/calendrier-de-BBBB.js',
      '/assets/phrases-de-AAAA.js',
      '/langues.json',
    ]);
  });

  it('laisse l’installation aboutir sans réseau', async () => {
    const { garde } = await lancer('install', { langue: 'de', reseau: () => Promise.reject(new TypeError('hors ligne')) });
    expect(garde).toEqual([]);
  });

  it('retire les fichiers des versions précédentes, et garde les autres langues déjà lues', async () => {
    const cache = fauxCache({
      '/langues.json': JSON.stringify(LISTE),
      '/assets/phrases-de-ANCIEN.js': '',
      '/assets/carnet-ja-ANCIEN.js': '',
      '/assets/phrases-de-AAAA.js': '',
      '/assets/phrases-en-DDDD.js': '',
    });
    const { garde } = await lancer('activate', { langue: 'de', cache });
    expect(garde).toEqual(['/assets/phrases-de-AAAA.js', '/assets/phrases-en-DDDD.js', '/langues.json']);
  });
});
