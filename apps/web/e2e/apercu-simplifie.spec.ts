import { expect, test } from '@playwright/test';
import { LISBONNE, poser } from './tripora';

/**
 * Deux pages devenues trop longues, et ce qui les raccourcit.
 *
 * L'aperçu d'un voyage dépassait 4 700 pixels, dont 1 400 pour les liens de
 * réservation ; le profil, 4 300. Ces tests tiennent les deux remèdes : des
 * rubriques de réservation repliées qu'on ouvre d'un geste, des outils rangés
 * par famille, et un sommaire en tête du profil.
 */

test('l’aperçu : outils rangés par famille, réservations repliées qu’on déplie', async ({ page }) => {
  await poser(page, [LISBONNE], '/voyages/v2');

  for (const famille of ['Préparer', 'Entre vous', 'Sous la main']) {
    await expect(page.getByRole('heading', { name: famille, exact: true })).toBeVisible();
  }
  await expect(page.getByRole('link', { name: /^Itinéraire/u })).toBeVisible();

  // Replié : les sites sont nommés, mais leurs liens attendent qu'on ouvre.
  const dormir = page.locator('details', { hasText: 'Où dormir' });
  await expect(dormir.locator('summary')).toContainText('Booking');
  await expect(dormir.getByRole('link', { name: /^Booking/u })).toBeHidden();

  await dormir.locator('summary').click();
  await expect(dormir.getByRole('link', { name: /^Booking/u })).toBeVisible();
});

test('le profil : le sommaire mène à chaque rubrique', async ({ page }) => {
  await poser(page, [LISBONNE], '/profil');

  const sommaire = page.getByRole('navigation', { name: 'Aller à une rubrique du profil' });
  await sommaire.getByRole('link', { name: 'Langue' }).click();
  await expect(page).toHaveURL(/\/profil#langue$/u);
  await expect(page.getByRole('heading', { name: 'Langue', exact: true })).toBeInViewport();
});
