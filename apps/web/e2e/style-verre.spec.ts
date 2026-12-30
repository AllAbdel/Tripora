import { expect, test } from '@playwright/test';
import { LISBONNE, poser } from './tripora';

/**
 * Le style « Verre », à l'essai : il se choisit dans le profil comme les deux
 * autres, habille aussitôt la page, et tient au rechargement.
 */

test('le verre se choisit dans le profil et tient au rechargement', async ({ page }) => {
  await poser(page, [LISBONNE], '/profil');

  const style = page.getByRole('radiogroup', { name: 'Style' });
  await style.getByRole('radio', { name: /Verre/u }).click();
  await expect(page.locator('html')).toHaveAttribute('data-style', 'verre');

  // La barre d'onglets se détache du bord et floute ce qui passe dessous.
  const barre = page.getByRole('navigation', { name: 'Navigation principale' });
  const habit = await barre.evaluate((element) => {
    const calcule = getComputedStyle(element);
    return { flou: calcule.backdropFilter, bas: calcule.bottom, rayon: calcule.borderTopLeftRadius };
  });
  expect(habit.flou).toContain('blur');
  expect(Number.parseFloat(habit.bas)).toBeGreaterThan(0);
  expect(Number.parseFloat(habit.rayon)).toBeGreaterThan(0);

  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-style', 'verre');
  await expect(page.getByRole('radiogroup', { name: 'Style' }).getByRole('radio', { name: /Verre/u })).toHaveAttribute(
    'aria-checked',
    'true',
  );
});

test('en verre, une liste déroulante garde sa flèche', async ({ page }) => {
  // Le reflet des plaques prenait la place de son image de fond : on aurait
  // dit un champ de texte.
  await poser(page, [LISBONNE], '/profil');
  await expect(page.locator('html')).toHaveAttribute('data-style', 'verre');
  const listes = page.locator('select.surface-raised');
  await expect(listes.first()).toBeVisible();
  for (const image of await listes.evaluateAll((elements) => elements.map((e) => getComputedStyle(e).backgroundImage))) {
    expect(image).toContain('data:image/svg+xml');
  }
});

/** L'opacité du fond d'un élément, d'après sa couleur calculée. */
function opaciteDuFond(element: Element): number {
  const couleur = getComputedStyle(element).backgroundColor;
  const parties = /\(([^)]+)\)/u.exec(couleur)?.[1]?.split(/[\s,/]+/u).filter(Boolean) ?? [];
  return parties.length > 3 ? Number(parties[3]) : 1;
}

test('en verre, Plumio parle sur un fond plein : la page ne se lit pas à travers', async ({ page }) => {
  await poser(page, [LISBONNE], '/profil');
  await page.getByRole('radiogroup', { name: 'Style' }).getByRole('radio', { name: /Verre/u }).click();
  await expect(page.locator('html')).toHaveAttribute('data-style', 'verre');

  await page.getByRole('button', { name: 'Découvrir Tripora avec Plumio' }).click();
  const accueil = page.getByRole('dialog', { name: 'Bonjour, moi c’est Plumio !' });
  await expect(accueil).toBeVisible();
  expect(await accueil.evaluate(opaciteDuFond)).toBe(1);

  await accueil.getByRole('button', { name: 'C’est parti' }).click();
  const bulle = page.getByRole('group', { name: 'Visite guidée' });
  await expect(bulle).toBeVisible();
  expect(await bulle.evaluate(opaciteDuFond)).toBe(1);
});
