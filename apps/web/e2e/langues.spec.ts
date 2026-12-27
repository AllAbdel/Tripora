import { expect, test } from '@playwright/test';
import { BALI, brouillon, poser, type VoyagePose } from './tripora';

/**
 * Le multilingue, dans un vrai navigateur.
 *
 * Les tests unitaires vérifient les dictionnaires ; ils ne peuvent pas voir si
 * la page se retourne, ni si la langue tient d'un écran à l'autre. C'est ce
 * que font ces trois-là.
 */

/** Écrit la préférence comme le ferait le réglage, avant le premier rendu. */
async function reglerLaLangue(page: import('@playwright/test').Page, langue: string) {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.evaluate(
    (valeur) =>
      localStorage.setItem(
        'tripora.langue',
        JSON.stringify({ state: { preference: valeur }, version: 0 }),
      ),
    langue,
  );
}

test('la langue choisie s’applique à la navigation', async ({ page }) => {
  await reglerLaLangue(page, 'ja');
  await poser(page, [BALI], '/voyages');
  // « exact » parce que le bouton « トリップを作る » contient le même mot : sans
  // lui, le sélecteur attrape deux liens et Playwright refuse de choisir.
  await expect(page.getByRole('link', { name: 'トリップ', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'マイトリップ' })).toBeVisible();
});

test('l’arabe retourne la page, et ses phrases gardent leur ponctuation du bon côté', async ({ page }) => {
  await reglerLaLangue(page, 'ar');
  await poser(page, [BALI], '/voyages');

  // Le sens de lecture est posé sur la racine avant le premier rendu : sans
  // ça, la page sauterait d'un côté à l'autre sous les yeux.
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.getByRole('link', { name: 'الرحلات' })).toBeVisible();

  // Les phrases mêlent l'arabe et des mots latins (Tripora, Google…), et une
  // phrase restée en français peut s'y glisser. Chaque paragraphe prend son
  // sens de lecture de son propre texte : sans `unicode-bidi: plaintext`,
  // « risqué pour un vrai voyage. » s'affichait « .risqué pour un vrai voyage ».
  const bidi = await page.evaluate(() => {
    const paragraphe = [...document.querySelectorAll('p, div')].find((element) =>
      element.textContent?.includes('محفوفة بالمخاطر لرحلة حقيقية'),
    );
    return paragraphe ? getComputedStyle(paragraphe).unicodeBidi : null;
  });
  expect(bidi).toBe('plaintext');
});

test('en arabe, la flèche de retour part à droite et les durées se disent en arabe', async ({ page }) => {
  await reglerLaLangue(page, 'ar');
  await poser(page, [BALI], `/voyages/${BALI.id}/a-faire`);
  // Une seule règle retourne toutes les flèches (`index.css`), sans classe à penser sur chacune.
  await expect(page.locator('svg.lucide-arrow-left').first()).toHaveCSS('scale', '-1 1');
  // « 4 س », et non « 4 h » : la durée d'une activité suit la langue, comme son prix.
  await expect(page.getByText(/^\d+ س(?: \d+ د)?$/u).first()).toBeVisible();
  await expect(page.getByText(/^\d+ h(?: \d+)?$/u)).toHaveCount(0);
});

test('la langue survit au changement d’écran', async ({ page }) => {
  await reglerLaLangue(page, 'de');
  await poser(page, [BALI], '/voyages');
  await expect(page.getByRole('heading', { name: 'Meine Trips' })).toBeVisible();

  await page.getByRole('link', { name: 'Profil' }).first().click();
  await expect(page.getByRole('link', { name: 'Karte' })).toBeVisible();
});

test('le carnet d’activités arrive en espagnol, juste après l’interface', async ({ page }) => {
  // Lisbonne vient du carnet, chargé à part : ses activités suivent la langue.
  await reglerLaLangue(page, 'es');
  const lisbonne: VoyagePose = {
    id: 'v3',
    titre: 'Lisboa',
    cree: '2026-09-10T10:00:00.000Z',
    draft: brouillon({ title: 'Lisboa', destinationIds: ['lisbonne'], durationDays: 4 }),
  };
  await poser(page, [lisbonne], '/voyages/v3/a-faire');
  await expect(page.getByText('El monasterio de los Jerónimos', { exact: true }).first()).toBeAttached();
  await expect(page.getByText('Le monastère des Hiéronymites', { exact: true })).toHaveCount(0);
});
