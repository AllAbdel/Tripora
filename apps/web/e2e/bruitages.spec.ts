import { expect, test, type Page } from '@playwright/test';
import { BALI, poser } from './tripora';

/**
 * Plumio se tait. Ses bruitages sont débranchés (`mascotte/bruitages.ts`,
 * `BRANCHEMENT`) : gardés dans le code, ils ne jouent plus nulle part. Ce test
 * le vérifie dans un vrai navigateur, après de vrais appuis — ceux qui, avant,
 * suffisaient à les faire entendre.
 */
test.use({ storageState: { cookies: [], origins: [] } });

declare global {
  interface Window {
    __bruitages: { contextes: number; sons: number };
  }
}

/**
 * Compte les contextes audio ouverts et les sons fabriqués.
 *
 * Et rend à `navigator.userActivation` son sens ordinaire : piloté par
 * Playwright, Chromium tient chaque page pour déjà touchée dès son
 * ouverture, ce qu'aucun visiteur ne fait.
 */
async function ecouter(page: Page) {
  await page.addInitScript(() => {
    let touchee = false;
    for (const nom of ['pointerdown', 'keydown']) {
      window.addEventListener(nom, () => (touchee = true), { capture: true });
    }
    Object.defineProperty(Navigator.prototype, 'userActivation', {
      configurable: true,
      get: () => ({ hasBeenActive: touchee, isActive: touchee }),
    });
    const compte = { contextes: 0, sons: 0 };
    window.__bruitages = compte;
    const Origine = window.AudioContext;
    window.AudioContext = class extends Origine {
      constructor(options?: AudioContextOptions) {
        super(options);
        compte.contextes += 1;
      }
      override createOscillator() {
        compte.sons += 1;
        return super.createOscillator();
      }
      override createBufferSource() {
        compte.sons += 1;
        return super.createBufferSource();
      }
    };
  });
}

test('Plumio ne fait plus un bruit, même après un appui', async ({ page }) => {
  const plantages: string[] = [];
  page.on('pageerror', (erreur) => plantages.push(erreur.message));
  await ecouter(page);
  await poser(page, [BALI], '/profil');
  await page.getByRole('button', { name: 'Découvrir Tripora avec Plumio' }).click();

  const accueil = page.getByRole('dialog', { name: 'Bonjour, moi c’est Plumio !' });
  await expect(accueil).toBeVisible();
  await accueil.getByRole('button', { name: 'C’est parti' }).click();
  await expect(page.getByRole('group', { name: 'Visite guidée' })).toBeVisible();
  // Le temps de son demi-tour et du premier geste de la visite, qui sonnaient autrefois.
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => window.__bruitages.sons)).toBe(0);
  expect(plantages).toEqual([]);
});

test('le profil ne propose plus de régler ses sons', async ({ page }) => {
  await poser(page, [BALI], '/profil');
  await expect(page.getByRole('button', { name: 'Découvrir Tripora avec Plumio' })).toBeVisible();
  await expect(page.getByRole('switch', { name: 'Sons discrets' })).toHaveCount(0);
});
