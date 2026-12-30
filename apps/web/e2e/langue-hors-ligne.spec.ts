import { expect, test, type Page } from '@playwright/test';

/**
 * La langue hors ligne : chacun garde la sienne sur l'appareil, et elle seule.
 *
 * Les treize dictionnaires étaient préchargés chez tout le monde, plus d'un
 * mégaoctet dont un francophone ne lit pas un mot.
 */

/** Les textes traduits gardés sur l'appareil, sans leur empreinte : « phrases-de », « carnet-de »… */
function textesGardes(page: Page): Promise<string[]> {
  return page.evaluate(async () => {
    const trouves = new Set<string>();
    for (const nom of await caches.keys()) {
      for (const requete of await (await caches.open(nom)).keys()) {
        const texte = /\/assets\/((?:phrases|calendrier|carnet)-[a-z]{2})-/u.exec(requete.url)?.[1];
        if (texte) trouves.add(texte);
      }
    }
    return [...trouves].sort();
  });
}

/** Le service worker est en place, et tient cette page. */
async function installe(page: Page) {
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null)).toBe(true);
}

test.describe('en allemand', () => {
  test.use({ locale: 'de-DE' });

  test('l’application s’ouvre dans sa langue sans réseau', async ({ page, context }) => {
    await page.goto('/connexion');
    await installe(page);
    await expect.poll(() => textesGardes(page)).toEqual(['calendrier-de', 'carnet-de', 'phrases-de']);
    const titre = (await page.getByRole('heading', { level: 1 }).textContent()) ?? '';

    await context.setOffline(true);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(titre);
    // Le bas de page n'a pas de clé : c'est bien le dictionnaire gardé qui le traduit.
    await expect(page.getByRole('link', { name: 'Datenschutz' }).first()).toBeVisible();
  });
});

test('en français, aucun dictionnaire n’est téléchargé', async ({ page }) => {
  const demandes: string[] = [];
  page.context().on('request', (requete) => {
    if (/\/assets\/(?:phrases|calendrier|carnet)-/u.test(requete.url())) demandes.push(requete.url());
  });
  await page.goto('/connexion');
  await installe(page);
  expect(await textesGardes(page)).toEqual([]);
  expect(demandes).toEqual([]);
});
