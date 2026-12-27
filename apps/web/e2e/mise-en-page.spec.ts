import { expect, test } from '@playwright/test';
import { BALI, poser, SURPRISE } from './tripora';

/**
 * Deux mises en page, selon la taille de l'écran.
 *
 * Sur un ordinateur, Tripora affichait la colonne d'un téléphone au milieu de
 * l'écran, onglets en bas compris. La navigation passe désormais dans une
 * barre latérale à partir de 1 024 px ; en dessous, rien ne change.
 */

test.describe('sur un ordinateur', () => {
  test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false });

  test('la navigation est dans une barre latérale, avec les écrans du voyage ouvert', async ({ page }) => {
    await poser(page, [BALI], '/voyages/v1');

    // Une seule navigation principale visible : celle de la barre latérale.
    const principale = page.getByRole('navigation', { name: 'Navigation principale' });
    await expect(principale).toHaveCount(1);
    await expect(page.locator('aside').getByRole('navigation', { name: 'Navigation principale' })).toBeVisible();

    const ecrans = page.getByRole('navigation', { name: 'Écrans du voyage' });
    await expect(ecrans.getByText('Bali entre potes')).toBeVisible();
    await ecrans.getByRole('link', { name: 'Programme' }).click();
    await expect(page).toHaveURL(/\/voyages\/v1\/itineraire$/);
    await expect(ecrans.getByRole('link', { name: 'Programme' })).toHaveAttribute('aria-current', 'page');

    // Le contenu profite de la largeur : plus d'une colonne de téléphone.
    const largeur = await page.locator('main').evaluate((main) => main.getBoundingClientRect().width);
    expect(largeur).toBeGreaterThan(800);
  });

  test('hors d’un voyage, la barre latérale ne liste que la navigation principale', async ({ page }) => {
    await poser(page, [BALI], '/voyages');
    await expect(page.getByRole('navigation', { name: 'Écrans du voyage' })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Nouveau trip' })).toBeVisible();
  });
});

test.describe('l’espace connecté sur un ordinateur', () => {
  test.use({ viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false });

  test('l’assistant résume le voyage à côté des questions, et un clic y revient', async ({ page }) => {
    await poser(page, [], '/voyages/nouveau');
    const resume = page.getByRole('complementary', { name: 'Votre voyage jusqu’ici' });
    const suite = page.getByRole('button', { name: 'Continuer' });
    await suite.click();
    // Des villes que l'on connaît, pas le début de l'alphabet.
    await page.getByRole('radio', { name: /^Lyon/ }).click();
    await suite.click();
    await page.getByRole('radio', { name: /On sait déjà où aller/ }).click();
    await page.getByRole('button', { name: 'Marrakech', exact: true }).click();
    await suite.click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Quand ?');
    await expect(resume.getByRole('button', { name: /Départ\s*Lyon/ })).toBeVisible();
    await expect(resume.getByRole('button', { name: /Destination\s*Marrakech/ })).toBeVisible();

    await resume.getByRole('button', { name: /Départ\s*Lyon/ }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('D’où partez-vous ?');
    // La réponse suivante n'est pas oubliée.
    await expect(resume.getByRole('button', { name: /Destination\s*Marrakech/ })).toBeVisible();
  });

  test('Mes trips met le prochain départ en avant ; épingler et supprimer sont des boutons', async ({ page }) => {
    const jour = (dans: number) => new Date(Date.now() + dans * 86_400_000).toISOString().slice(0, 10);
    const date = (dans: number) => ({ ...BALI.draft, dateMode: 'exact', startDate: jour(dans), endDate: jour(dans + 4) });
    await poser(
      page,
      [
        { ...BALI, id: 'loin', titre: 'Plus tard', draft: date(90) },
        { ...BALI, id: 'proche', titre: 'Bientôt', draft: date(12) },
        { ...BALI, id: 'fini', titre: 'Souvenir', draft: date(-60) },
      ],
      '/voyages',
    );
    await expect(page.getByRole('heading', { level: 2 }).first()).toHaveText('Bientôt');
    await expect(page.getByText(/^Départ dans 1[12] jours$/)).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Déjà vécus' })).toBeVisible();
    await page.getByRole('button', { name: 'Épingler Plus tard' }).click();
    await expect(page.getByRole('button', { name: 'Retirer Plus tard des favoris' })).toBeVisible();
    await page.getByRole('button', { name: 'Supprimer Souvenir' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.getByRole('link', { name: 'Ouvrir le trip' }).click();
    await expect(page).toHaveURL(/\/voyages\/proche$/);
  });
});

test('sur un téléphone, les onglets restent en bas et la barre latérale n’existe pas', async ({ page }) => {
  await poser(page, [BALI], '/voyages/v1');
  await expect(page.locator('aside')).toBeHidden();
  await expect(page.getByRole('navigation', { name: 'Écrans du voyage' })).toHaveCount(0);

  const onglets = page.getByRole('navigation', { name: 'Navigation principale' });
  await expect(onglets).toHaveCount(1);
  const boite = await onglets.boundingBox();
  const hauteur = page.viewportSize()!.height;
  // Au bas de l'écran, là où le pouce arrive : collée sous l'épuré et le
  // carnet, flottant à quelques pixels du bord sous le verre (le défaut).
  expect(boite!.y + boite!.height).toBeGreaterThan(hauteur - 24);
});

test('pendant qu’on écrit, les onglets ne remontent pas sur le champ', async ({ page }) => {
  // Le clavier réduit la page de moitié, et la barre d'onglets, fixée en bas,
  // remontait avec lui jusque sur le champ qu'on remplissait.
  await poser(page, [BALI], '/voyages/v1/reservations');
  const onglets = page.getByRole('navigation', { name: 'Navigation principale' });
  await expect(onglets).toHaveCount(1);

  await page.getByRole('button', { name: /Ajouter une réservation/ }).first().click();
  const champ = page.getByRole('textbox').first();
  await champ.focus();
  await expect(onglets).toHaveCount(0);

  await champ.blur();
  await expect(onglets).toHaveCount(1);
});

test('sur un téléphone, les propositions et l’assistant ne débordent pas de l’écran', async ({ page }) => {
  // Un nom de ville tronqué suffisait à élargir toute la page : la barre
  // d'onglets se décalait, et l'on tapait à côté.
  const debord = () => page.evaluate(() => document.documentElement.scrollWidth - window.visualViewport!.width);
  await poser(page, [SURPRISE], `/voyages/${SURPRISE.id}`);
  await expect(page.getByRole('button', { name: 'D’autres idées' })).toBeVisible();
  expect(await debord()).toBeLessThanOrEqual(1);
  await page.goto('/voyages/nouveau', { waitUntil: 'networkidle' });
  expect(await debord()).toBeLessThanOrEqual(1);
});
