import { expect, test } from '@playwright/test';
import { BALI, poser } from './tripora';

/**
 * Une nouvelle version est publiée pendant qu'une page est ouverte.
 *
 * L'écran suivant réclame un morceau de code dont le nom a changé : l'hébergeur
 * répond par la page d'accueil, et l'import échoue. La page se recharge toute
 * seule, mais « Cet écran a rencontré un problème » s'affichait le temps que le
 * rechargement aboutisse, et l'erreur nous était signalée comme une panne.
 */

// Le service worker garde l'ancienne version entière : il cacherait ce qu'on vérifie.
test.use({ serviceWorkers: 'block' });

const PROBLEME = 'Cet écran a rencontré un problème';

test('la page se recharge sans montrer d’écran d’erreur', async ({ page }) => {
  let rechargee = false;
  page.on('request', (requete) => {
    if (requete.isNavigationRequest() && requete.url().endsWith('/conditions')) rechargee = true;
  });
  // Ce que répond l'hébergeur pour un fichier qui n'existe plus : la page d'accueil, avec un code 200.
  await page.route('**/assets/Conditions-*.js', (route) =>
    rechargee ? route.continue() : route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html>' }),
  );
  // Un rechargement ne dure qu'un instant ici ; en vrai, une seconde ou deux.
  await page.route('**/conditions', async (route) => {
    await new Promise((ok) => setTimeout(ok, 800));
    await route.continue();
  });
  await poser(page, [BALI], '/voyages');
  // L'écran d'erreur ne fait que passer : on le guette, et on s'en souvient après le rechargement.
  await page.evaluate((texte) => {
    new MutationObserver(() => {
      if (document.body.textContent?.includes(texte)) sessionStorage.setItem('vu', 'oui');
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }, PROBLEME);

  await page.getByRole('link', { name: /^Conditions/u }).click();
  await expect(page.getByRole('heading', { level: 1, name: /Conditions/u })).toBeVisible();
  expect(rechargee, 'la nouvelle version est bien allée chercher la page').toBe(true);
  expect(await page.evaluate(() => sessionStorage.getItem('vu'))).toBeNull();
});
