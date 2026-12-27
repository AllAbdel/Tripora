import { expect, test } from '@playwright/test';

/**
 * L'arrivée sur Tripora sans compte.
 *
 * On arrivait sur l'écran de connexion : rien à voir avant d'avoir donné un
 * compte. L'accueil se lit maintenant sans rien demander, et la connexion ne
 * vient qu'au moment d'agir — puis ramène là où l'on allait.
 */

test('l’accueil se lit sans compte, et « Créer un voyage » ouvre la création sans rien demander', async ({
  page,
}) => {
  const plantages: string[] = [];
  page.on('pageerror', (erreur) => plantages.push(erreur.message));

  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Le voyage entre amis, sans les quinze conversations.',
  );
  await expect(page.getByRole('heading', { name: 'Du « on part où ? » au départ' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /^Où partir en / })).toBeVisible();

  await page.getByRole('link', { name: 'Créer un voyage' }).first().click();
  // Pas d'écran de connexion à l'entrée : le compte n'est proposé qu'au
  // moment d'enregistrer le trip (voir creation.spec.ts).
  await expect(page).toHaveURL(/\/voyages\/nouveau$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Avec qui partez-vous ?');
  expect(plantages).toEqual([]);
});

test('la recherche de l’accueil commence le voyage là où il manque une réponse', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const depart = page.getByRole('combobox', { name: 'D’où partez-vous ?' });
  await depart.fill('lyo');
  await page.getByRole('option', { name: /^Lyon/ }).click();
  await expect(depart).toHaveValue('Lyon');
  await page.getByLabel('Quand ?').selectOption('5');
  await page.getByLabel('Combien êtes-vous ?').selectOption('6');
  await page.getByRole('button', { name: 'Trouver où partir' }).click();

  await expect(page).toHaveURL(/\/voyages\/nouveau$/);
  const brouillon = await page.evaluate(
    () =>
      (JSON.parse(localStorage.getItem('tripora.trip-draft') ?? '{}') as { state?: Record<string, unknown> }).state,
  );
  expect(brouillon).toMatchObject({
    origin: { name: 'Lyon' },
    month: 5,
    participants: 6,
    durationDays: 4,
    destinationMode: 'suggest',
  });
  // Avec qui, combien, d'où, où : déjà dit. Il reste le budget et les envies.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/budget/i);
});

test('l’accueil du site propose l’APK Android en téléchargement direct, et dit où en est l’iPhone', async ({
  page,
}) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  // Un lien de téléchargement, pas une page : l'hébergeur redirige cette
  // adresse vers le dernier APK publié (voir hebergeurs.test.ts).
  const android = page.getByRole('link', { name: /Application Android/u });
  await expect(android).toHaveAttribute('href', '/telechargement/tripora.apk');
  await expect(android).toHaveAttribute('download', 'tripora.apk');
  await expect(android).toContainText('Télécharger l’APK');
  // L'iPhone n'est pas un lien : il n'y a encore rien à télécharger.
  await expect(page.getByText('Application iPhone')).toBeVisible();
  await expect(page.getByText('Pas encore disponible')).toBeVisible();
  await expect(page.getByRole('link', { name: /Application iPhone/u })).toHaveCount(0);
});

test('le pied de page mène aux pages légales, lisibles sans compte', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const pied = page.getByRole('contentinfo');

  await pied.getByRole('link', { name: 'Mentions légales' }).click();
  await expect(page).toHaveURL(/\/mentions-legales$/);
  await expect(page.getByRole('heading', { name: 'Mentions légales', level: 1 })).toBeVisible();
  await expect(page).toHaveTitle('Mentions légales — Tripora');

  await page.getByRole('contentinfo').getByRole('link', { name: 'Conditions d’utilisation' }).click();
  await expect(page.getByRole('heading', { name: 'Conditions d’utilisation', level: 1 })).toBeVisible();

  await page.getByRole('contentinfo').getByRole('link', { name: 'Confidentialité' }).click();
  await expect(page.getByRole('heading', { name: 'Confidentialité', level: 1 })).toBeVisible();

  await page.getByRole('contentinfo').getByRole('link', { name: 'Comment Tripora est financé' }).click();
  await expect(page.getByRole('heading', { name: 'Soutenir Tripora' })).toBeVisible();
});

test('une page qui demande un compte mène à la connexion, puis y revient', async ({ page }) => {
  await page.goto('/passeport', { waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/\/connexion$/);
  await page.getByRole('button', { name: /Découvrir en mode local/ }).click();
  await expect(page).toHaveURL(/\/passeport$/);
});

test.describe('le guide de démarrage', () => {
  // Un navigateur qui n'a jamais vu Tripora.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('ne s’impose jamais, et se lance depuis le pied de page', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    // Ni fenêtre ni carte d'invitation, même en laissant le temps à l'ancienne
    // carte d'arriver (elle venait après une seconde et quart).
    await page.waitForTimeout(1500);
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByRole('complementary', { name: 'Guide de démarrage' })).toHaveCount(0);

    await page.getByRole('contentinfo').getByRole('button', { name: 'Comment ça marche' }).first().click();
    // L'accueil de Plumio, en grand : il se présente.
    const accueil = page.getByRole('dialog', { name: 'Bonjour, moi c’est Plumio !' });
    await expect(accueil).toBeVisible();
    await expect(accueil.getByRole('button', { name: 'C’est parti' })).toBeFocused();
    // Échap vaut « Passer ».
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);

    // Après la connexion non plus, rien ne s'ouvre de soi-même.
    await page.goto('/connexion', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Découvrir en mode local/ }).click();
    await expect(page.getByRole('heading', { name: 'Mes trips' })).toBeVisible();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  // La visite elle-même, de l'accueil à « Créer le voyage » : `visite.spec.ts`.
});
