import { expect, test } from '@playwright/test';
import { brouillon, poser, type VoyagePose } from './tripora';

/**
 * Le visa se calcule d'après le passeport déclaré dans le profil, et non
 * plus seulement d'après le pays de départ : un Algérien qui part de Paris
 * n'a pas les droits d'un Français.
 */
const LONDRES: VoyagePose = {
  id: 'v1',
  titre: 'Londres',
  cree: '2026-02-08T10:00:00.000Z',
  draft: brouillon({ title: 'Londres', destinationIds: ['londres'], durationDays: 4 }),
};

test('le passeport déclaré décide du visa', async ({ page }) => {
  await poser(page, [LONDRES], '/voyages/v1');

  const ligne = page.getByText(/Pour un passeport du pays de départ/u);
  await expect(ligne).toBeVisible();
  await page.getByRole('link', { name: 'Indiquer mon passeport' }).click();
  await expect(page).toHaveURL(/\/profil#passeports$/u);

  await page.getByRole('combobox', { name: 'Pays de mon passeport' }).selectOption('DZ');
  await expect(page.getByRole('button', { name: 'Retirer le passeport Algérie' })).toBeVisible();

  await page.goto('/voyages/v1');
  await expect(page.getByText('Attention :')).toBeVisible();
  await expect(page.getByText(/Avec votre passeport \(Algérie\)/u)).toBeVisible();
});

test('la valise dit, pour ce passeport, ce que demande la destination', async ({ page }) => {
  await poser(page, [LONDRES], '/voyages/v1/valise');
  // Sans passeport déclaré : la réponse pour le pays de départ, et elle le dit.
  await expect(page.getByText('Pour un passeport du pays de départ.')).toBeVisible();

  await page.evaluate(() =>
    localStorage.setItem('tripora.passeports', JSON.stringify({ state: { passeports: ['DZ'] }, version: 0 })),
  );
  await page.reload();
  await expect(page.getByText('Visa à demander avant le départ, auprès du consulat.')).toBeVisible();
  await expect(page.getByText('Avec votre passeport (Algérie).')).toBeVisible();
});

test('un passeport qui expire trop tôt est signalé sur la fiche du voyage', async ({ page }) => {
  const voyage: VoyagePose = {
    id: 'v1',
    titre: 'Londres en mars',
    cree: '2026-02-08T10:00:00.000Z',
    draft: brouillon({
      title: 'Londres en mars',
      destinationIds: ['londres'],
      dateMode: 'exact',
      startDate: '2027-03-01',
      endDate: '2027-03-05',
      month: null,
      durationDays: 5,
    }),
  };
  await poser(page, [voyage], '/profil#passeports');
  await page.getByRole('combobox', { name: 'Pays de mon passeport' }).selectOption('DZ');
  await page.getByLabel('Date d’expiration du passeport Algérie').fill('2027-06-30');

  await page.goto('/voyages/v1');
  await expect(
    page.getByText(/Votre passeport \(Algérie\) expire le 30 juin 2027 : beaucoup de pays exigent six mois/u),
  ).toBeVisible();
});

