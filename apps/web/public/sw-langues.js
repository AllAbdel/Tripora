/*
 * La langue de la personne, gardée sur l'appareil.
 *
 * Importé par le service worker que génère Workbox (`importScripts` dans
 * vite.config.ts), après sw-alertes.js.
 *
 * Les textes traduits pèsent lourd : treize dictionnaires, treize calendriers,
 * treize carnets d'activités et d'applications, dont chacun ne lit qu'un jeu, et
 * le français aucun. Les précharger tous coûtait plus d'un mégaoctet à chaque visiteur.
 * On ne garde donc que les fichiers de la langue de l'interface :
 *
 * - à l'installation, avant que la nouvelle version ne prenne la main : son
 *   premier écran est déjà dans la bonne langue, même ouvert sans réseau ;
 * - à l'usage, quand on change de langue (la règle `tripora-langues` de
 *   vite.config.ts) ;
 * - à l'activation, les fichiers des versions précédentes s'en vont.
 *
 * `langues.json` (écrit au build) donne les noms de fichiers : ils portent une
 * empreinte, que rien d'autre ne connaît ici.
 */
/* global self, caches, fetch -- le contexte d'un service worker. */

const CACHE_DES_LANGUES = 'tripora-langues';
const LISTE_DES_LANGUES = '/langues.json';

async function garderLaLangue() {
  const reponse = await fetch(LISTE_DES_LANGUES, { cache: 'no-store' });
  if (!reponse.ok) return;
  const liste = await reponse.clone().json();
  const cache = await caches.open(CACHE_DES_LANGUES);
  await cache.put(LISTE_DES_LANGUES, reponse);
  const langue = await self.langueDeLInterface();
  await Promise.all(
    (liste[langue] ?? []).map(async (fichier) => {
      if (await cache.match(fichier)) return;
      const contenu = await fetch(fichier);
      // Une adresse inconnue répond la page d'accueil, avec un code 200 : gardée
      // sous le nom d'un script, elle priverait la personne de sa langue.
      if (contenu.ok && /javascript/u.test(contenu.headers.get('Content-Type') ?? '')) await cache.put(fichier, contenu);
    }),
  );
}

async function oublierLesAnciennesVersions() {
  const cache = await caches.open(CACHE_DES_LANGUES);
  const reponse = await cache.match(LISTE_DES_LANGUES);
  if (!reponse) return;
  const actuels = new Set([LISTE_DES_LANGUES, ...Object.values(await reponse.json()).flat()]);
  for (const requete of await cache.keys()) {
    if (!actuels.has(new URL(requete.url).pathname)) await cache.delete(requete);
  }
}

// Sans réseau, l'installation continue : mieux vaut la nouvelle version, dont la
// langue se chargera au retour du réseau, qu'une application bloquée sur l'ancienne.
self.addEventListener('install', (event) => {
  event.waitUntil(garderLaLangue().catch(() => {}));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(oublierLesAnciennesVersions().catch(() => {}));
});
