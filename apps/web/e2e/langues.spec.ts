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

test('en arabe, les liens et les montants se rangent à droite, et ce qui est centré le reste', async ({ page }) => {
  await reglerLaLangue(page, 'ar');
  await poser(page, [BALI], `/voyages/${BALI.id}/trajet`);
  // Un lien dessiné en bouton est seul sur sa ligne, et cette ligne n'a pas de
  // lettre à elle : elle comptait pour gauche à droite, et le lien de retour
  // de chaque écran partait à gauche.
  const retour = page.getByRole('link', { name: 'العودة إلى الرحلة' });
  await expect(retour).toBeVisible();
  const ecart = await retour.evaluate((lien) => {
    const cadre = lien.parentElement!;
    const bord = cadre.getBoundingClientRect().right - parseFloat(getComputedStyle(cadre).paddingRight);
    return bord - lien.getBoundingClientRect().right;
  });
  expect(Math.abs(ecart)).toBeLessThanOrEqual(10);

  // Un écran vide est centré : son texte l'est aussi, et non rangé à droite.
  await page.goto(`/voyages/${BALI.id}/sondages`);
  const vide = page.getByText('اسأل المجموعة', { exact: false }).first();
  await expect(vide).toBeVisible();
  await expect(vide).toHaveCSS('text-align', 'center');
});

test('en arabe, sur ordinateur, « Découvrir » ne passe pas sur le menu', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await reglerLaLangue(page, 'ar');
  await poser(page, [BALI], `/voyages/${BALI.id}/decouvrir`);
  const menu = page.locator('aside').first();
  await expect(menu).toBeVisible();
  const ecran = page.locator('.fixed.inset-0').first();
  await expect(ecran).toBeVisible();
  // Le menu est à droite en arabe : l'écran plein s'arrête avant lui.
  const [duMenu, deLEcran] = [await menu.boundingBox(), await ecran.boundingBox()];
  expect(deLEcran!.x + deLEcran!.width).toBeLessThanOrEqual(duMenu!.x + 1);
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
