import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Le même site est servi par deux hébergeurs : Cloudflare Pages lit
 * `public/_headers` et `public/_redirects`, Vercel lit `vercel.json`. Les deux
 * fichiers se recopient à la main, et c'est là que le défaut que ce test
 * empêche s'est glissé : `'wasm-unsafe-eval'`, ajouté à la politique de
 * sécurité de Cloudflare pour la lecture des tickets de caisse, manquait à
 * celle de Vercel. Sur Vercel, le scanner de tickets échouait en silence.
 */

const RACINE = join(process.cwd(), '..', '..');
const PUBLIC = join(process.cwd(), 'public');

interface RegleVercel {
  source: string;
  headers: { key: string; value: string }[];
}

interface Vercel {
  headers: RegleVercel[];
  redirects: { source: string; destination: string; permanent: boolean }[];
}

const vercel = JSON.parse(readFileSync(join(RACINE, 'vercel.json'), 'utf8')) as Vercel;

/** Les blocs de `_headers` : un chemin, puis ses en-têtes indentés. */
function enTetesCloudflare(): Map<string, Record<string, string>> {
  const blocs = new Map<string, Record<string, string>>();
  let courant: Record<string, string> | null = null;
  for (const ligne of readFileSync(join(PUBLIC, '_headers'), 'utf8').split('\n')) {
    if (/^\/\S/u.test(ligne)) {
      courant = {};
      blocs.set(ligne.trim(), courant);
      continue;
    }
    const paire = /^\s{2}([A-Za-z-]+):\s*(.+)$/u.exec(ligne);
    if (paire && courant) courant[paire[1]!] = paire[2]!.trim();
  }
  return blocs;
}

/** `/assets/*` chez Cloudflare s'écrit `/assets/(.*)` chez Vercel. */
function versVercel(chemin: string): string {
  return chemin.replace(/\*$/u, '(.*)');
}

describe('les deux hébergeurs', () => {
  it('posent les mêmes en-têtes, chemin par chemin', () => {
    const cloudflare = enTetesCloudflare();
    expect(cloudflare.size).toBeGreaterThan(0);
    for (const [chemin, enTetes] of cloudflare) {
      const regle = vercel.headers.find((r) => r.source === versVercel(chemin));
      expect(regle, `vercel.json n'a pas de règle pour ${chemin}`).toBeDefined();
      const chezVercel = Object.fromEntries(regle!.headers.map((e) => [e.key, e.value]));
      expect(chezVercel, chemin).toEqual(enTetes);
    }
    // Et rien de plus chez Vercel : une règle orpheline serait tout aussi divergente.
    const attendues = new Set([...cloudflare.keys()].map(versVercel));
    expect(vercel.headers.map((r) => r.source).filter((s) => !attendues.has(s))).toEqual([]);
  });

  it('redirigent les mêmes adresses vers l’extérieur', () => {
    // Les liens partenaires (/go/…) et l'APK Android (/telechargement/…). La
    // règle de l'application à page unique (`/*  /index.html  200`) n'en est
    // pas une : Vercel l'écrit en réécriture, pas en redirection.
    const cloudflare = readFileSync(join(PUBLIC, '_redirects'), 'utf8')
      .split('\n')
      .map((ligne) => ligne.trim())
      .filter((ligne) => /^\/\S+\s+https:\/\//u.test(ligne))
      .map((ligne) => {
        const [source, destination, code] = ligne.split(/\s+/u);
        return { source, destination, permanent: code === '301' };
      });
    expect(cloudflare.map((regle) => regle.source)).toEqual(
      expect.arrayContaining(['/go/boursobank', '/telechargement/tripora.apk']),
    );
    expect(vercel.redirects).toEqual(cloudflare);
  });

  it('envoient l’APK Android vers la dernière version publiée par l’intégration continue', () => {
    // L'adresse que `.github/workflows/mobile.yml` remplace à chaque construction.
    const apk = vercel.redirects.find((regle) => regle.source === '/telechargement/tripora.apk');
    expect(apk?.destination).toBe('https://github.com/AllAbdel/Tripora/releases/download/android/tripora.apk');
    // Temporaire : une redirection permanente resterait dans le cache du
    // navigateur le jour où l'APK changerait d'adresse.
    expect(apk?.permanent).toBe(false);
  });
});
