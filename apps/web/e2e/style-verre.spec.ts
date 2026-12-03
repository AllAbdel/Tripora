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
