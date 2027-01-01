import { fileURLToPath, URL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import type { Plugin } from 'vite';
import { creditsPourLApplication } from './src/seo/photos';

/**
 * L'adresse publique du site, pour les balises de partage.
 *
 * Open Graph veut une URL absolue : une image en chemin relatif n'est pas
 * suivie par tous les robots, et le lien collé dans la conversation du groupe
 * s'affiche alors sans aperçu. On la prend dans l'environnement — c'est la
 * même que celle de l'authentification quand elle est renseignée — et à
 * défaut on retombe sur le chemin relatif, qui marche chez la plupart.
 */
function origineDuSite(mode: string): Plugin {
  // Le fichier .env compte aussi : c'est là que l'adresse du site est déclarée.
  const env = { ...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env };
  return {
    name: 'tripora-origine-du-site',
    transformIndexHtml(html) {
      const brute = env['VITE_SITE_ORIGIN'] ?? env['VITE_AUTH_ORIGIN'] ?? '';
      const origine = brute.trim().replace(/\/+$/u, '');
      return html.replaceAll('%ORIGINE_DU_SITE%', origine);
    },
  };
}

/**
 * La lecture des tickets de caisse, servie par Tripora lui-même.
 *
 * Tesseract.js va chercher par défaut son moteur et ses données sur un CDN :
 * la CSP le refuserait, l'application hors ligne ne le trouverait pas, et ce
 * serait un tiers de plus à qui chaque scan se signale. On copie donc, depuis
 * les paquets installés, les seuls fichiers utiles — l'ouvrier, le moteur
 * WebAssembly en trois variantes (le navigateur prend la plus rapide qu'il
 * sait exécuter), le modèle français compact — sous un chemin qui porte la
 * version : un fichier gardé en cache ne peut pas être périmé.
 *
 * Rien de tout cela n'est préchargé : quelques mégaoctets, téléchargés au
 * premier ticket scanné seulement.
 */
function lectureDesTickets(): Plugin {
  const exiger = createRequire(import.meta.url);
  const tesseract = dirname(exiger.resolve('tesseract.js/package.json'));
  const coeur = dirname(createRequire(join(tesseract, 'package.json')).resolve('tesseract.js-core/package.json'));
  const francais = dirname(exiger.resolve('@tesseract.js-data/fra/package.json'));
  const version = (JSON.parse(readFileSync(join(tesseract, 'package.json'), 'utf8')) as { version: string }).version;
  const dossier = `ocr/${version}/`;
  const fichiers: Record<string, string> = {
    'worker.min.js': join(tesseract, 'dist/worker.min.js'),
    'tesseract-core-lstm.wasm.js': join(coeur, 'tesseract-core-lstm.wasm.js'),
    'tesseract-core-simd-lstm.wasm.js': join(coeur, 'tesseract-core-simd-lstm.wasm.js'),
    'tesseract-core-relaxedsimd-lstm.wasm.js': join(coeur, 'tesseract-core-relaxedsimd-lstm.wasm.js'),
    'fra.traineddata.gz': join(francais, '4.0.0_best_int/fra.traineddata.gz'),
  };
  return {
    name: 'tripora-lecture-des-tickets',
    config: () => ({ define: { __DOSSIER_OCR__: JSON.stringify(`/${dossier}`) } }),
    configureServer(serveur) {
      serveur.middlewares.use((requete, reponse, suite) => {
        const chemin = (requete.url ?? '').split('?')[0] ?? '';
        const source = chemin.startsWith(`/${dossier}`) ? fichiers[chemin.slice(dossier.length + 1)] : undefined;
        if (!source) return suite();
        reponse.setHeader('Content-Type', chemin.endsWith('.js') ? 'text/javascript' : 'application/octet-stream');
        reponse.end(readFileSync(source));
      });
    },
    generateBundle() {
      for (const [nom, source] of Object.entries(fichiers)) {
        this.emitFile({ type: 'asset', fileName: dossier + nom, source: readFileSync(source) });
      }
    },
  };
}

/**
 * En développement, `/photos/…` se sert depuis `apps/web/photos/` : le build
 * les copie dans le site (`generer-pages-publiques.ts`), hors de `public/`
 * pour ne pas les embarquer dans l'application mobile.
 */
function photosEnDeveloppement(): Plugin {
  return {
    name: 'tripora-photos',
    configureServer(serveur) {
      serveur.middlewares.use((requete, reponse, suite) => {
        const chemin = /^\/photos\/((?:\d+|site)\/[a-z0-9-]+\.webp)$/u.exec((requete.url ?? '').split('?')[0] ?? '')?.[1];
        const fichier = chemin ? fileURLToPath(new URL(`./photos/${chemin}`, import.meta.url)) : null;
        if (!fichier || !existsSync(fichier)) return suite();
        reponse.setHeader('Content-Type', 'image/webp');
        reponse.end(readFileSync(fichier));
      });
      serveur.middlewares.use('/photos/credits.json', (_, reponse) => {
        reponse.setHeader('Content-Type', 'application/json');
        reponse.end(creditsPourLApplication());
      });
    },
  };
}

/**
 * Les fichiers de chaque langue, dont le nom porte une empreinte : écrits dans
 * `langues.json`, où le service worker trouve ceux de la langue de la personne
 * (`public/sw-langues.js`). Les autres langues ne sont pas téléchargées.
 */
function fichiersDesLangues(): Plugin {
  return {
    name: 'tripora-fichiers-des-langues',
    apply: 'build',
    generateBundle(_, sortie) {
      const langues: Record<string, string[]> = {};
      for (const morceau of Object.values(sortie)) {
        const langue = morceau.type === 'chunk' && /^(?:phrases|calendrier|carnet|applications)-([a-z]{2,3})$/u.exec(morceau.name)?.[1];
        if (langue) (langues[langue] ??= []).push(`/${morceau.fileName}`);
      }
      this.emitFile({ type: 'asset', fileName: 'langues.json', source: JSON.stringify(langues) });
    },
  };
}

export default defineConfig(({ mode }) => {
  /**
   * L'application mobile embarque ce même site, construit avec `--mode mobile`.
   *
   * Deux différences seulement. Pas de Service Worker : les fichiers sont déjà
   * sur le téléphone, dans l'application, et un cache par-dessus ne ferait que
   * servir l'ancienne version après une mise à jour de l'APK. Et un dossier de
   * sortie à part, pour qu'un build mobile n'écrase jamais celui du site.
   */
  const mobile = mode === 'mobile';
  return {
    // La version construite (le commit, court), jointe aux erreurs remontées :
    // savoir si une erreur vient de la dernière mise en ligne ou d'un cache.
    define: {
      __VERSION__: JSON.stringify(
        (process.env['CF_PAGES_COMMIT_SHA'] ?? process.env['VERCEL_GIT_COMMIT_SHA'] ?? process.env['GITHUB_SHA'] ?? 'locale').slice(0, 7),
      ),
    },
    plugins: [
      react(),
      tailwindcss(),
      origineDuSite(mode),
      lectureDesTickets(),
      photosEnDeveloppement(),
      ...(mobile ? [] : [fichiersDesLangues()]),
      VitePWA({
        disable: mobile,
        registerType: 'autoUpdate',
        // Ce que la page demande elle-même à chaque ouverture, et qui doit donc
        // rester disponible hors ligne.
        includeAssets: ['icons/favicon.svg', 'icons/apple-touch-icon.png'],
        // Les icônes du manifeste, elles, sont récupérées par le navigateur au
        // moment d'installer, puis gardées par le système. Le réglage par défaut
        // les précharge malgré tout — un demi-mégaoctet téléchargé deux fois,
        // qu'aucun écran ne demande jamais.
        includeManifestIcons: false,
        manifest: {
          // L'identité stable de l'application installée : sans elle, le
          // navigateur la déduit de `start_url`, et la changer un jour ferait
          // apparaître une deuxième application.
          id: '/',
          name: 'Tripora — voyages entre amis',
          short_name: 'Tripora',
          description:
            "Organisez un voyage à plusieurs : envies de chacun, budget réel, vote du groupe, itinéraire et carte.",
          lang: 'fr',
          dir: 'ltr',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          orientation: 'portrait',
          background_color: '#0b1220',
          theme_color: '#0a84ff',
          categories: ['travel', 'lifestyle', 'productivity'],
          // Tripora apparaît dans le menu Partager d'Android une fois
          // installé : une vidéo TikTok, une fiche Google Maps, un article
          // arrivent sur /partager, qui y trouve les lieux à épingler.
          share_target: {
            action: '/partager',
            method: 'GET',
            params: { title: 'titre', text: 'texte', url: 'lien' },
          },
          // Un appui long sur l'icône installée mène droit à l'essentiel.
          shortcuts: [
            { name: 'Nouveau voyage', short_name: 'Nouveau', url: '/voyages/nouveau' },
            { name: 'Mes voyages', short_name: 'Voyages', url: '/voyages' },
          ],
          // L'invite d'installation d'Android (et celle de Chrome sur
          // ordinateur) montre ces captures au lieu d'une simple icône. En
          // JPEG, hors du préchargement : on ne les télécharge qu'en installant.
          screenshots: [
            { src: '/captures/creer.jpg', sizes: '824x1830', type: 'image/jpeg', form_factor: 'narrow', label: 'Créer un voyage en six questions' },
            { src: '/captures/voyage.jpg', sizes: '824x1830', type: 'image/jpeg', form_factor: 'narrow', label: 'Tout le voyage au même endroit' },
            { src: '/captures/voyage-large.jpg', sizes: '1366x860', type: 'image/jpeg', form_factor: 'wide', label: 'Le voyage sur ordinateur' },
          ],
          icons: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            {
              src: '/icons/icon-maskable-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          // Les notifications des alertes de prix : afficher le message fixe
          // et ouvrir /alertes au toucher (public/sw-alertes.js). Puis la
          // langue de la personne, seule gardée sur l'appareil (sw-langues.js).
          importScripts: ['/sw-alertes.js', '/sw-langues.js'],
          globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
          /**
           * Ce que la première visite ne doit pas payer.
           *
           * Le préchargement était devenu un forfait de 4,5 Mo téléchargés
           * avant le premier écran, sur un produit qu'on ouvre en déplacement,
           * souvent en itinérance. Presque tout était du poids mort :
           *
           * — les 147 drapeaux, un mégaoctet à eux seuls et presque tout dû à
           *   une vingtaine d'armoiries détaillées, alors que chacun n'en voit
           *   qu'une poignée ;
           * — la carte et son ouvrier de rendu, 1,5 Mo, pour un onglet que
           *   beaucoup n'ouvrent jamais ;
           * — l'image de partage, que seuls les robots des messageries vont
           *   chercher, jamais le navigateur de quelqu'un ;
           * — l'image de couverture d'un écran de soutien, vue une fois ;
           * — les trois grandes icônes du manifeste, un demi-mégaoctet que le
           *   navigateur va chercher lui-même au moment d'installer et que le
           *   système garde ensuite : les précharger, c'est les télécharger
           *   deux fois. Le favicon et l'icône Apple, eux, restent : la page
           *   les demande à chaque ouverture.
           *
           * Rien de tout cela ne disparaît hors ligne pour autant : la règle
           * « ressources de l'application » plus bas les garde dès la première
           * fois qu'on s'en sert. On paie ce qu'on utilise, quand on l'utilise.
           */
          globIgnores: [
            '**/flags/*.svg',
            '**/assets/TripMapScreen-*',
            '**/assets/maplibre-gl-worker-*',
            '**/icons/og-image.png',
            '**/icons/icon-192.png',
            '**/icons/icon-512.png',
            '**/icons/icon-maskable-512.png',
            '**/*.jpg',
            '**/retour-app/**',
            // La feuille de style des pages publiques du carnet : l'application
            // ne s'en sert jamais.
            '**/pages.css',
            '**/icons/logo.svg',
            '**/pages.js',
            // Importés par le service worker lui-même, jamais demandés par une page.
            '**/sw-alertes.js',
            '**/sw-langues.js',
            // La lecture des tickets : plusieurs mégaoctets, pour qui scanne.
            '**/ocr/**',
            // Les textes traduits (interface, calendrier, activités, applications) :
            // 1,3 Mo de dictionnaires pour treize langues, dont chacun ne lit
            // qu'une, et le français aucune. `sw-langues.js` garde la bonne.
            '**/assets/phrases-*',
            '**/assets/calendrier-*',
            '**/assets/applications-*',
            '**/assets/carnet-*',
          ],
          // La page de retour de connexion de l'application mobile ne doit
          // jamais être remplacée par Tripora : le site, voyant un code sans
          // sa preuve PKCE, relancerait la connexion dans le navigateur.
          //
          // Les pages publiques du carnet (/destinations…, et leur version
          // anglaise sous /en/) et les fichiers pour les robots sont de vrais
          // fichiers : l'application ne doit pas les remplacer par son propre
          // écran.
          //
          // Les redirections déclarées pour l'hébergeur (/go/… vers un
          // partenaire, /telechargement/… vers l'APK Android) ne vivent que sur
          // le serveur : servies par le service worker, elles ouvriraient
          // l'application au lieu de partir vers leur destination.
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/retour-app\//,
            /^\/go\//,
            /^\/telechargement\//,
            /^\/destinations(\/|$)/,
            /^\/ou-partir-en\//,
            /^\/credits-photos$/,
            /^\/en\//,
            /^\/(sitemap\.xml|robots\.txt|llms\.txt)$/,
          ],
          runtimeCaching: [
            {
              // Tuiles de carte : réutilisées agressivement, elles ne changent
              // presque jamais et représentent le gros du trafic.
              //
              // `statuses: [200]` et non `[0, 200]`, et le nom du cache a changé
              // pour abandonner ce qu'un appareil garde peut-être déjà. Un statut
              // 0 est une réponse opaque : elle se présente comme un succès mais
              // son corps est illisible. Mise en cache par une stratégie
              // « cache d'abord », elle transforme un incident réseau d'une
              // seconde en carte vide pendant trente jours — le style se charge,
              // sa couleur de fond s'affiche, aucune tuile n'arrive jamais, et
              // MapLibre ne signale rien.
              urlPattern: /^https:\/\/tiles\.openfreemap\.org\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'openfreemap-tuiles-v2',
                expiration: { maxEntries: 3000, maxAgeSeconds: 60 * 60 * 24 * 30 },
                cacheableResponse: { statuses: [200] },
              },
            },
            {
              // Photos de couverture : une par ville, jamais modifiées sur
              // Commons sous le même nom. Gardées longtemps pour qu'un voyage
              // reste illustré hors ligne, et plafonnées pour ne pas remplir le
              // stockage d'un téléphone avec des villes qu'on ne reverra pas.
              urlPattern: /^https:\/\/[a-z]+\.wikimedia\.org\/.*\.(?:jpe?g|png)/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'tripora-couvertures',
                expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 180 },
                // Voir les tuiles : une réponse opaque gardée six mois par une
                // stratégie « cache d'abord » est une image morte pour six mois.
                cacheableResponse: { statuses: [200] },
              },
            },
            {
              // Les photos servies par le site : les voyages gardent leur
              // visage hors ligne.
              urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith('/photos/'),
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'tripora-photos',
                expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 90 },
                cacheableResponse: { statuses: [200] },
              },
            },
            {
              // Drapeaux : immuables une fois copiés, gardés longtemps, et
              // disponibles hors ligne dès qu'ils ont été vus une fois.
              urlPattern: /\/flags\/[a-z]{2}\.svg$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'tripora-drapeaux',
                expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 180 },
                cacheableResponse: { statuses: [200] },
              },
            },
            {
              // Les textes d'une langue : gardés là où `sw-langues.js` range
              // celle de la personne, et retire les versions précédentes.
              urlPattern: ({ sameOrigin, url }: { sameOrigin: boolean; url: URL }) =>
                sameOrigin && /\/assets\/(?:phrases|calendrier|carnet|applications)-/u.test(url.pathname),
              handler: 'CacheFirst',
              options: { cacheName: 'tripora-langues', cacheableResponse: { statuses: [200] } },
            },
            {
              // Ce que le préchargement laisse de côté : morceaux de code
              // chargés à la demande, images lourdes. Leur nom contient une
              // empreinte, donc un fichier gardé ne peut pas être périmé — une
              // version différente a un autre nom. « Cache d'abord » est ici
              // exact, et non un pari.
              urlPattern: ({ sameOrigin, url }: { sameOrigin: boolean; url: URL }) =>
                sameOrigin && (/\/(?:assets|icons)\//u.test(url.pathname) || /\.jpe?g$/u.test(url.pathname)),
              handler: 'CacheFirst',
              options: {
                cacheName: 'tripora-ressources-v1',
                expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 60 },
                cacheableResponse: { statuses: [200] },
              },
            },
            {
              // La lecture des tickets, une fois téléchargée : disponible hors
              // ligne ensuite. Le dossier porte la version, « cache d'abord »
              // ne peut donc pas servir un moteur périmé.
              urlPattern: ({ sameOrigin, url }: { sameOrigin: boolean; url: URL }) =>
                sameOrigin && url.pathname.startsWith('/ocr/'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'tripora-lecture-des-tickets',
                expiration: { maxEntries: 8, maxAgeSeconds: 60 * 60 * 24 * 180 },
                cacheableResponse: { statuses: [200] },
              },
            },
            {
              // Données du voyage : on affiche vite, on rafraîchit derrière.
              urlPattern: /\/rest\/v1\/.*/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'tripora-api',
                networkTimeoutSeconds: 6,
                expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 7 },
              },
            },
          ],
        },
        devOptions: { enabled: false },
      }),
    ],
    // MapLibre demande un ouvrier de type module ; Vite doit donc l'émettre
    // comme tel, sinon il retombe sur une variante classique que la
    // bibliothèque recharge ensuite par blob — ce que la CSP refuse.
    worker: { format: 'es' },
    build: {
      outDir: mobile ? 'dist-mobile' : 'dist',
      rollupOptions: {
        // Deux pages : l'application, et la page de passage qui rend la main à
        // l'application mobile après la connexion Google (voir lib/retourApp).
        input: {
          index: fileURLToPath(new URL('./index.html', import.meta.url)),
          retour: fileURLToPath(new URL('./retour-app/index.html', import.meta.url)),
        },
        output: {
          /**
           * Les dépendances changent rarement, le code de Tripora souvent.
           * Les séparer permet au navigateur — et au Service Worker — de garder
           * React et le client Supabase en cache d'un déploiement à l'autre,
           * au lieu de retélécharger 200 Ko à chaque correction de texte.
           */
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return undefined;
            if (id.includes('@supabase')) return 'supabase';
            if (id.includes('react-dom') || id.includes('/react/') || id.includes('react-router')) {
              return 'react';
            }
            return undefined;
          },
        },
      },
      // MapLibre dépasse à lui seul le seuil, et c'est assumé : il est chargé
      // à la demande par la seule route qui en a besoin.
      chunkSizeWarningLimit: 1100,
    },
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: { port: 5173, host: true },
    test: {
      // Deux exécuteurs, deux territoires : Vitest prend les `.test.` de `src`,
      // Playwright les `.spec.` de `e2e`. Sans cette limite, Vitest ramassait
      // les parcours de bout en bout et échouait sur leurs imports, qui
      // n'existent que dans un vrai navigateur.
      include: ['src/**/*.test.{ts,tsx}'],
      /**
       * Les tests unitaires tournent sans serveur, toujours.
       *
       * `apps/web/.env` est versionné — il ne contient que des valeurs
       * publiques — donc sans cette mise à blanc, le client Supabase existe dès
       * qu'on lance les tests depuis le dépôt, et le code qui teste « y a-t-il
       * un serveur ? » part interroger la vraie base. Un test passait alors sur
       * une machine au réseau fermé et échouait en intégration continue, où il
       * atteignait la production pour de bon.
       *
       * Un test qui veut le chemin serveur remplace le module explicitement.
       */
      env: { VITE_SUPABASE_URL: '', VITE_SUPABASE_ANON_KEY: '' },
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setup.ts'],
      css: true,
    },
  };
});
