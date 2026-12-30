import { expect, test } from '@playwright/test';
import { brouillon, poser, type VoyagePose } from './tripora';

/**
 * Les avis officiels, là où ils comptent : en tête d'un voyage vers un pays
 * déconseillé, dans les infos pratiques quand une partie seulement l'est, et
 * sur les pages publiques. Sans réseau : c'est la liste embarquée qui répond.
 */
const voyage = (ville: string, titre: string): VoyagePose => ({
  id: 'v1',
  titre,
  cree: '2026-02-08T10:00:00.000Z',
  draft: brouillon({ title: titre, destinationIds: [ville], durationDays: 5 }),
});

test('un voyage vers un pays déconseillé s’ouvre sur l’avis officiel', async ({ page }) => {
  await poser(page, [voyage('koweit', 'Escale au Koweït')], '/voyages/v1');
  const bandeau = page.getByRole('status').filter({ hasText: 'Koweït : voyage déconseillé' });
  await expect(bandeau).toContainText('La France et le Canada déconseillent tout voyage dans ce pays, sauf raison impérative');
  await expect(bandeau.getByRole('link', { name: 'Lire l’avis officiel' })).toHaveAttribute(
    'href',
    /^https:\/\/www\.diplomatie\.gouv\.fr\/fr\/information-par-pays\/koweit\//u,
  );
  // Tout le pays l'est : aucune zone à détailler.
  await expect(page.getByText('Zones déconseillées')).toHaveCount(0);
});

test('les zones déconseillées se lisent dans les infos pratiques', async ({ page }) => {
  await poser(page, [voyage('bangkok', 'Bangkok')], '/voyages/v1');
  await expect(page.getByText(/l’extrême sud : Pattani, Yala, Narathiwat/u)).toBeVisible();
  await expect(page.getByRole('link', { name: 'D’après le Royaume-Uni' })).toHaveAttribute(
    'href',
    'https://www.gov.uk/foreign-travel-advice/thailand',
  );
  await expect(page.getByText('voyage déconseillé')).toHaveCount(0);
});

test('les pages publiques disent la même chose', async ({ page }) => {
  await page.goto('/destinations/koweit');
  await expect(page.getByRole('note')).toContainText('Koweït : voyage déconseillé.');
  await page.goto('/destinations/bangkok');
  await expect(page.getByRole('note')).toHaveCount(0);
  await expect(page.locator('.a-eviter')).toContainText('Pattani');
  await page.goto('/en/destinations/bangkok');
  await expect(page.locator('.a-eviter')).toContainText('Areas to avoid');
});
