import { expect, test } from '@playwright/test';

/**
 * Les pages publiques du carnet, telles qu'un moteur de recherche et un
 * visiteur les trouvent : du HTML servi tel quel, sous la vraie politique de
 * sécurité, puis le chemin vers l'application.
 */

test('une page de destination se lit sans compte et mène à la création du voyage', async ({
  page,
}) => {
  const plantages: string[] = [];
  page.on('pageerror', (erreur) => plantages.push(erreur.message));

  await page.goto('/destinations/bergen');
  await expect(page).toHaveTitle(/^Bergen et les fjords : que faire \?/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bergen et les fjords : que faire ?');
  await expect(page.getByRole('heading', { name: 'Les activités' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Quand partir ?' })).toBeVisible();
  // La feuille de style est bien servie : sans elle, la barre ne colle pas.
  await expect(page.locator('.barre')).toHaveCSS('position', 'sticky');

  await page.getByRole('link', { name: 'Organiser ce voyage' }).first().click();
  await expect(page).toHaveURL(/\/voyages\/nouveau\?destination=bergen$/);

  // Pas de compte, et pas de mur : la création s'ouvre directement, la
  // destination déjà choisie. Le compte ne sera proposé qu'à la fin.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Avec qui partez-vous ?');
  await expect(page).toHaveURL(/\/voyages\/nouveau\?destination=bergen$/);

  const brouillon = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem('tripora.trip-draft') ?? '{}') as {
        state?: { destinationMode?: string; destinationIds?: string[] };
      },
  );
  expect(brouillon.state?.destinationMode).toBe('fixed');
  expect(brouillon.state?.destinationIds).toEqual(['bergen']);
  expect(plantages).toEqual([]);
});

test('le sommaire mène à chaque destination, et la confidentialité se lit sans compte', async ({
  page,
}) => {
  await page.goto('/destinations');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Où partir ?');
  await page.getByRole('link', { name: 'Lisbonne', exact: true }).click();
  await expect(page).toHaveURL(/\/destinations\/lisbonne$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Lisbonne');

  await page.getByRole('link', { name: 'Confidentialité' }).click();
  await expect(page.getByRole('heading', { name: 'Confidentialité', level: 1 })).toBeVisible();
});

test('la page Destinations se cherche, se filtre et se trie', async ({ page }) => {
  await page.goto('/destinations');
  const cartes = page.locator('#grille .carte:visible');
  const compte = page.getByRole('status');

  // Sans accent ni majuscule, par la ville comme par le pays.
  await page.getByLabel('Chercher').fill('quebec');
  await expect(cartes).toHaveCount(1);
  await expect(compte).toHaveText('1 destination');
  await page.getByLabel('Chercher').fill('portugal');
  expect(await cartes.count()).toBeGreaterThan(5);

  await page.getByLabel('Chercher').fill('zzzz');
  await expect(cartes).toHaveCount(0);

  // Les filtres s'ajoutent, et l'adresse les garde.
  await page.getByLabel('Chercher').fill('');
  // Sur téléphone, les choix attendent derrière un bouton.
  await page.getByRole('button', { name: 'Filtrer et trier' }).click();
  await page.getByLabel('Envie de').selectOption('nature');
  await page.getByRole('combobox', { name: 'Quand', exact: true }).selectOption('7');
  await expect(page).toHaveURL(/envie=nature/);
  await page.reload();
  await expect(page.getByLabel('Envie de')).toHaveValue('nature');
  expect(await cartes.count()).toBeGreaterThan(0);
});

test('la recherche distingue un pays, une région et une ville', async ({ page }) => {
  const plantages: string[] = [];
  page.on('pageerror', (erreur) => plantages.push(erreur.message));
  await page.goto('/destinations');
  const champ = page.getByLabel('Chercher');
  const zones = page.locator('#zones li');
  const cartes = page.locator('#grille .carte:visible');

  // Une ville : elle d'abord. « Porto Rico » s'annonce à part.
  await champ.fill('porto');
  await expect(cartes.first()).toContainText('Porto');
  await expect(zones).toHaveText([/Pays\s*Porto Rico/]);

  // Une faute de frappe : les noms voisins, annoncés comme tels.
  await champ.fill('barcelonne');
  await expect(page.getByText('Des noms voisins')).toBeVisible();
  await expect(cartes.first()).toContainText('Barcelone');

  // Une région, puis un pays, qui a sa page.
  await champ.fill('toscane');
  await expect(zones).toHaveText([/Région\s*Toscane/]);
  await expect(cartes.filter({ hasText: 'Florence' })).toHaveCount(1);
  await champ.fill('Portugal');
  await expect(zones).toHaveText([/Pays\s*Portugal/]);
  await zones.getByRole('link').click();
  await expect(page).toHaveURL(/\/destinations\/pays\/portugal$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Portugal : où aller ?');
  await page.getByRole('link', { name: 'Porto', exact: true }).click();
  await expect(page).toHaveURL(/\/destinations\/porto$/);
  // Et de la ville, on remonte au pays.
  await expect(page.locator('.ariane').getByRole('link', { name: 'Portugal' })).toHaveAttribute('href', '/destinations/pays/portugal');
  expect(plantages).toEqual([]);
});

test('où se baigner en octobre : le filtre, puis la température de la mer', async ({ page }) => {
  await page.goto('/destinations?envie=baignade&mois=10');
  // Les choix faits dans l'adresse se montrent d'emblée, même sur téléphone.
  await expect(page.getByLabel('Envie de')).toHaveValue('baignade');
  await expect(page.getByRole('status')).toHaveText(/\d+ destinations · mer à 20\s°C ou plus/);
  await page.getByLabel('Chercher').fill('grèce');
  await page.locator('#grille .carte:visible').filter({ hasText: 'Rhodes' }).getByRole('link').click();
  await expect(page.getByText(/^Baignade .+\s: la mer atteint 27\s°C en août\.$/)).toBeVisible();
});

test('les crédits photos nomment l’auteur et la licence de chaque photo', async ({ page }) => {
  await page.goto('/destinations');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Crédits photos' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Crédits photos');
  expect(await page.locator('.credits li').count()).toBeGreaterThan(500);
});

test('les robots trouvent le plan du site', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Disallow: /voyages');
  const plan = await (await request.get('/sitemap.xml')).text();
  expect(plan).toContain('/destinations/bergen</loc>');
});

test('les pages par mois se lisent et mènent aux destinations', async ({ page }) => {
  await page.goto('/ou-partir-en/octobre');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Où partir en octobre ?');
  await page.getByRole('link', { name: 'novembre' }).click();
  await expect(page).toHaveURL(/\/ou-partir-en\/novembre$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Où partir en novembre ?');
  await page.locator('main a[href^="/destinations/"]').first().click();
  await expect(page).toHaveURL(/\/destinations\/[a-z0-9-]+$/);
  await expect(page.getByRole('heading', { name: 'Réserver sur place' })).toBeVisible();
});

test('la version anglaise se lit, renvoie au français et ouvre l’application en anglais', async ({
  page,
}) => {
  const plantages: string[] = [];
  page.on('pageerror', (erreur) => plantages.push(erreur.message));

  // Le lien « In English » de la page française mène à sa traduction.
  await page.goto('/destinations/bergen');
  await page.getByRole('link', { name: 'In English' }).click();
  await expect(page).toHaveURL(/\/en\/destinations\/bergen$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Things to do in Bergen and the fjords');
  await expect(page.getByRole('heading', { name: 'When to go' })).toBeVisible();

  await page.getByRole('link', { name: 'Plan this trip' }).first().click();
  await expect(page).toHaveURL(/\/voyages\/nouveau\?destination=bergen&langue=en$/);
  // Un navigateur réglé en français, mais l'adresse demande l'anglais.
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Who are you traveling with?');
  const brouillon = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem('tripora.trip-draft') ?? '{}') as {
        state?: { destinationIds?: string[] };
      },
  );
  expect(brouillon.state?.destinationIds).toEqual(['bergen']);
  expect(plantages).toEqual([]);
});

test('les mois en anglais se suivent et mènent aux destinations anglaises', async ({ page }) => {
  await page.goto('/en/where-to-go-in/october');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Where to go in October?');
  await page.getByRole('link', { name: 'November', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/where-to-go-in\/november$/);
  await page.locator('main a[href^="/en/destinations/"]').first().click();
  await expect(page).toHaveURL(/\/en\/destinations\/[a-z0-9-]+$/);
  await expect(page.getByRole('heading', { name: 'Book on the ground' })).toBeVisible();
});

test('sur le plus petit téléphone, les pages publiques tiennent dans l’écran', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  // Un long nom de pays dans un bouton, douze mois de climat, des cartes par deux.
  for (const adresse of ['/destinations/abou-dabi', '/en/destinations/abou-dabi', '/destinations', '/ou-partir-en/mai']) {
    await page.goto(adresse);
    const debord = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(debord, adresse).toBeLessThanOrEqual(0);
    // Le nom du site n'est pas caché sous le bouton de création.
    const marque = (await page.locator('.barre .marque').boundingBox())!;
    const bouton = (await page.locator('.barre .bouton-du-tiroir').boundingBox())!;
    expect(marque.x + marque.width, adresse).toBeLessThanOrEqual(bouton.x);
  }
});
