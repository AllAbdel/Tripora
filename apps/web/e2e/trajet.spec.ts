import { expect, test } from '@playwright/test';
import { BALI, brouillon, poser } from './tripora';

/**
 * Le trajet : de la ville de départ à la destination retenue.
 *
 * L'itinéraire porte à porte est confié à Google Maps, qui connaît les
 * horaires et les correspondances : on vérifie que les liens lui passent le
 * bon départ, la bonne arrivée et le bon mode. Le « Programme », lui, reste
 * celui des journées sur place.
 */

test('l’aperçu distingue le programme sur place et le trajet jusqu’à la destination', async ({ page }) => {
  await poser(page, [BALI], '/voyages/v1');
  await expect(page.getByRole('link', { name: /^Programme/u })).toBeVisible();
  await page.getByRole('link', { name: /^Trajet/u }).click();
  await expect(page).toHaveURL(/\/voyages\/v1\/trajet$/u);
  await expect(page.getByRole('heading', { name: 'Trajet', level: 1 })).toBeVisible();
});

test('le trajet confie l’itinéraire porte à porte à Google Maps, départ et arrivée compris', async ({ page }) => {
  await poser(page, [BALI], '/voyages/v1/trajet');

  await expect(page.getByText('Paris', { exact: true })).toBeVisible();
  await expect(page.getByText(/à vol d’oiseau$/u).first()).toBeVisible();

  const transports = page.getByRole('link', { name: /En transports en commun/u });
  const voiture = page.getByRole('link', { name: /En voiture/u });
  const position = page.getByRole('link', { name: /Depuis ma position/u });

  const lien = async (element: typeof transports) => new URL((await element.getAttribute('href'))!);
  const enCommun = await lien(transports);
  expect(enCommun.origin + enCommun.pathname).toBe('https://www.google.com/maps/dir/');
  expect(enCommun.searchParams.get('origin')).toBe('48.8566,2.3522');
  expect(enCommun.searchParams.get('destination')).toMatch(/^-8\.\d+,115\.\d+$/u);
  expect(enCommun.searchParams.get('travelmode')).toBe('transit');
  expect((await lien(voiture)).searchParams.get('travelmode')).toBe('driving');
  // Depuis ma position : sans départ, Google Maps part de l'appareil.
  expect((await lien(position)).searchParams.has('origin')).toBe(false);
  await expect(transports).toHaveAttribute('target', '_blank');
  await expect(transports).toHaveAttribute('rel', /noopener/u);

  // Les façons d'y aller, en ordre de grandeur.
  await expect(page.getByRole('heading', { name: 'Comment y aller' })).toBeVisible();
  await expect(page.getByText('Avion', { exact: true }).first()).toBeVisible();
});

test('vers une île, un ferry de port à port, et rien qui roule sur la mer', async ({ page }) => {
  const origin = { name: 'Nice', country: 'France', lat: 43.7102, lng: 7.262, iata: ['NCE'] };
  const draft = brouillon({ title: 'Ajaccio en famille', origin, destinationIds: ['ajaccio'] });
  await poser(page, [{ ...BALI, titre: 'Ajaccio en famille', draft }], '/voyages/v1/trajet');

  await expect(page.getByRole('heading', { name: 'Comment y aller' })).toBeVisible();
  await expect(page.getByText('Nice → Ajaccio', { exact: true })).toBeVisible();
  await expect(page.getByText(/^Prix estimé à pied, sans cabine ni voiture\./u)).toBeVisible();
  const facons = page.getByRole('list').filter({ hasText: 'Nice → Ajaccio' }).first();
  await expect(facons.getByText('Avion', { exact: true })).toBeVisible();
  for (const mode of ['Train', 'Bus', 'Voiture']) await expect(facons.getByText(mode, { exact: true })).toHaveCount(0);
});
