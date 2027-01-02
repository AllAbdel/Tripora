import { expect, test } from '@playwright/test';
import { BALI, brouillon, poser } from './tripora';

/**
 * L'itinéraire de Bali, rempli pour de vrai.
 *
 * C'est la simulation qui a déclenché le carnet d'activités : dix jours à Bali
 * n'affichaient que « Musées et monuments ». Ce test la rejoue dans un
 * navigateur, du bouton « Générer » au remplissage, et vérifie les trois
 * choses qu'on a vu casser en regardant l'écran.
 */
test('un séjour à Bali se remplit d’activités de Bali, chacune une seule fois', async ({ page }) => {
  await poser(page, [BALI], '/voyages/v1/itineraire');
  await page.getByRole('button', { name: /Générer le programme/ }).click();

  const completer = page.getByRole('button', { name: /Compléter avec de vrais lieux/ });
  await expect(completer).toBeVisible();
  await completer.click();

  // Une seule passe suffit : le bouton disparaît, faute de quoi le second
  // appui reposait les mêmes lieux sur d'autres jours.
  await expect(completer).toHaveCount(0);

  // On relève tous les titres, jour par jour.
  const onglets = page.locator('nav button', { hasText: /^Jour \d+$/ });
  const combien = await onglets.count();
  expect(combien).toBeGreaterThanOrEqual(10);

  const titres: string[] = [];
  const heuresDuKecak: string[] = [];
  for (let index = 0; index < combien; index += 1) {
    await onglets.nth(index).click();
    const lignes = page.locator('ul li');
    const nombre = await lignes.count();
    for (let ligne = 0; ligne < nombre; ligne += 1) {
      // Sans le lieu voisin, que l'explication cite entre guillemets (« à
      // deux pas de « Le temple de Tanah Lot » ») : il a déjà sa ligne.
      const texte = (await lignes.nth(ligne).innerText()).replace(/\s+/g, ' ').replace(/«.*?»/gu, '');
      titres.push(texte);
      if (/kecak/i.test(texte)) heuresDuKecak.push(/(\d{2}:\d{2})/.exec(texte)?.[1] ?? '');
    }
  }
  const tout = titres.join(' | ');

  // Des activités de Bali, et pas des intitulés génériques partout.
  expect(tout).toMatch(/Tegallalang|Uluwatu|Tanah Lot|Batur|Ubud|Nusa Penida/u);
  // Le squelette s'accorde au carnet : presque toutes ses idées trouvent leur
  // moment, alors qu'à peine une sur deux y parvenait.
  expect(titres.filter((texte) => texte.includes('du carnet d’activités')).length).toBeGreaterThanOrEqual(9);

  // Chaque activité du carnet n'apparaît qu'une fois sur tout le séjour.
  for (const nom of ['Tegallalang', 'kecak', 'Tanah Lot', 'mont Batur', 'Nusa Penida']) {
    const occurrences = titres.filter((titre) => titre.includes(nom)).length;
    expect(occurrences, nom).toBeLessThanOrEqual(1);
  }

  // Le kecak se joue au coucher du soleil, jamais à neuf heures.
  for (const heure of heuresDuKecak) {
    expect(Number(heure.slice(0, 2)), `kecak à ${heure}`).toBeGreaterThanOrEqual(17);
  }
});

/**
 * Les envies du groupe, de « À faire » jusqu'au programme.
 *
 * On refuse les rizières de Tegallalang et on réclame la forêt des singes ;
 * le remplissage doit en tenir compte. Sans avis, Tegallalang est justement
 * l'une des premières activités posées : son absence prouve que le refus a
 * été lu, pas que le hasard l'a oubliée.
 */
test('ce que le groupe refuse n’arrive pas au programme, ce qu’il réclame y arrive', async ({ page }) => {
  await poser(page, [BALI], '/voyages/v1/a-faire');

  const refus = page.getByRole('button', { name: 'Sans moi : Les rizières en terrasses de Tegallalang' });
  await refus.click();
  await expect(refus).toHaveAttribute('aria-pressed', 'true');

  const envie = page.getByRole('button', { name: 'J’ai envie : La forêt des singes d’Ubud' });
  await envie.click();
  await expect(envie).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Vous en avez envie')).toBeVisible();

  // Le filtre « Nos envies » apparaît, et ne garde que ce qui a été réclamé.
  await page.getByRole('button', { name: /Nos envies · 1/ }).click();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText(['La forêt des singes d’Ubud']);

  await page.goto('/voyages/v1/itineraire');
  await page.getByRole('button', { name: /Générer le programme/ }).click();
  await expect(page.getByText(/Ce que le groupe a réclamé/)).toBeVisible();
  await page.getByRole('button', { name: /Compléter avec de vrais lieux/ }).click();

  const onglets = page.locator('nav button', { hasText: /^Jour \d+$/ });
  await expect(onglets.first()).toBeVisible();
  const textes: string[] = [];
  for (let index = 0; index < (await onglets.count()); index += 1) {
    await onglets.nth(index).click();
    textes.push((await page.locator('ul').first().innerText()).replace(/\s+/g, ' '));
  }
  const tout = textes.join(' | ');

  expect(tout).not.toContain('Tegallalang');
  expect(tout).toContain('forêt des singes');
});

/**
 * Une envie posée juste avant de recharger n'est pas perdue.
 *
 * Le cache n'était rangé qu'une seconde après le dernier changement. Une page
 * restée ouverte plus d'une seconde avait déjà rangé l'état « sans avis » ;
 * le « j'ai envie » suivi d'un rechargement immédiat ramenait cet état-là, tenu
 * pour frais une minute, et l'itinéraire se remplissait sans l'envie. Le
 * parcours précédent échouait ainsi par intermittence en intégration continue.
 */
test('une envie posée juste avant un rechargement arrive quand même au programme', async ({ page }) => {
  await poser(page, [BALI], '/voyages/v1/a-faire');
  const envie = page.getByRole('button', { name: 'J’ai envie : La forêt des singes d’Ubud' });
  await expect(envie).toBeVisible();
  // Le temps que le cache soit rangé une première fois, sans aucun avis.
  await page.waitForTimeout(1_500);
  await envie.click();
  await expect(envie).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/voyages/v1/itineraire');
  await page.getByRole('button', { name: /Générer le programme/ }).click();
  await expect(page.getByText(/Ce que le groupe a réclamé/)).toBeVisible();
});

/**
 * Le programme dans le calendrier : un vrai fichier, lisible par un agenda.
 */
test('un séjour daté se télécharge en calendrier, à l’heure de Bali', async ({ page }) => {
  const date = { ...BALI, draft: brouillon({ dateMode: 'exact', startDate: '2026-07-10', endDate: '2026-07-19' }) };
  await poser(page, [date], '/voyages/v1/itineraire');
  await page.getByRole('button', { name: /Générer le programme/ }).click();

  const bouton = page.getByRole('button', { name: /Ajouter à mon calendrier/ });
  await expect(bouton).toBeEnabled();
  const [telechargement] = await Promise.all([page.waitForEvent('download'), bouton.click()]);
  expect(telechargement.suggestedFilename()).toBe('bali-entre-potes.ics');

  const flux = await telechargement.createReadStream();
  let contenu = '';
  for await (const morceau of flux) contenu += morceau.toString('utf8');
  expect(contenu.startsWith('BEGIN:VCALENDAR')).toBe(true);
  expect(contenu).toContain('TZID:Asia/Makassar');
  expect(contenu).toContain('DTSTART;TZID=Asia/Makassar:20260710T');
});

test('un séjour sans dates explique pourquoi le calendrier attend', async ({ page }) => {
  await poser(page, [BALI], '/voyages/v1/itineraire');
  await page.getByRole('button', { name: /Générer le programme/ }).click();
  await expect(page.getByRole('button', { name: /Ajouter à mon calendrier/ })).toBeDisabled();
  await expect(page.getByText(/Fixez les dates exactes du voyage/)).toBeVisible();
});

/**
 * La saison, de « À faire » jusqu'au programme.
 *
 * Un séjour de janvier à Interlaken montait au Harder Kulm, dont le
 * funiculaire s'arrête de fin novembre à fin mars. L'idée reste lisible, à
 * part ; le programme ne la pose plus, et le choix d'un lieu prévient.
 */
test('un séjour de janvier à Interlaken ne monte pas au Harder Kulm', async ({ page }) => {
  const sejour = {
    id: 'v1',
    titre: 'Interlaken en janvier',
    cree: '2026-09-08T10:00:00.000Z',
    draft: brouillon({
      title: 'Interlaken en janvier',
      destinationIds: ['interlaken'],
      dateMode: 'exact',
      startDate: '2028-01-10',
      endDate: '2028-01-15',
      durationDays: 6,
    }),
  };
  await poser(page, [sejour], '/voyages/v1/a-faire');
  const aPart = page.getByRole('region', { name: 'Hors saison à vos dates' });
  const harder = aPart.getByRole('article').filter({ hasText: 'Le Harder Kulm' });
  await expect(harder).toContainText('Avril – novembre');
  await expect(page.getByRole('heading', { name: 'Le Jungfraujoch' })).toBeVisible();
  await expect(aPart.getByRole('heading', { name: 'Le Jungfraujoch' })).toHaveCount(0);

  await page.goto('/voyages/v1/itineraire');
  await page.getByRole('button', { name: /Générer le programme/ }).click();
  await page.getByRole('button', { name: /Compléter avec de vrais lieux/ }).click();

  const onglets = page.locator('nav button', { hasText: /^Jour \d+$/ });
  await expect(onglets.first()).toBeVisible();
  const textes: string[] = [];
  for (let index = 0; index < (await onglets.count()); index += 1) {
    await onglets.nth(index).click();
    textes.push((await page.locator('ul').first().innerText()).replace(/\s+/g, ' '));
  }
  expect(textes.join(' | ')).toContain('Jungfraujoch');
  expect(textes.join(' | ')).not.toContain('Harder Kulm');

  // Rien n'empêche de l'ajouter soi-même : la liste prévient, sans interdire.
  await page.getByRole('button', { name: 'Ajouter un lieu à cette journée' }).click();
  await page.getByLabel('Chercher un lieu').fill('harder');
  const propose = page.getByRole('button', { name: /Le Harder Kulm/ });
  await expect(propose).toContainText('Hors saison à vos dates');

  // Et le programme le rappelle, à qui l'ajoute quand même ou déplace ses dates après coup.
  await propose.click();
  await page.getByRole('button', { name: 'Ajouter', exact: true }).click();
  const pose = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: 'Retirer Le Harder Kulm' }) });
  await expect(pose).toContainText('Hors saison à vos dates');
  await expect(pose).toContainText('Avril – novembre');
});

/**
 * On décale le voyage : le programme suit.
 *
 * Les dates précises ne se choisissaient qu'à la création, et le programme
 * gardait celles du jour où il avait été fait. Pire : un mois choisi avant
 * elles suffisait à les perdre, au premier titre corrigé.
 */
test('décaler un voyage déplace son programme, et dit ce qui sera fermé', async ({ page }) => {
  const sejour = {
    id: 'v1',
    titre: 'Interlaken en juin',
    cree: '2026-09-08T10:00:00.000Z',
    draft: brouillon({
      title: 'Interlaken en juin',
      destinationIds: ['interlaken'],
      dateMode: 'exact',
      // Resté du champ « Quand ? » de l'accueil.
      month: 9,
      startDate: '2028-06-05',
      endDate: '2028-06-08',
      durationDays: 4,
    }),
  };
  await poser(page, [sejour], '/voyages/v1/itineraire');
  await page.getByRole('button', { name: /Générer le programme/ }).click();
  await expect(page.getByText(/lundi 5 juin/)).toBeVisible();
  await page.getByRole('button', { name: 'Ajouter un lieu à cette journée' }).click();
  await page.getByLabel('Chercher un lieu').fill('harder');
  await page.getByRole('button', { name: /Le Harder Kulm/ }).click();
  await page.getByRole('button', { name: 'Ajouter', exact: true }).click();
  const harder = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: 'Retirer Le Harder Kulm' }) });
  await expect(harder).toBeVisible();
  await expect(harder).not.toContainText('Hors saison');

  // Un titre corrigé : les dates ne bougent pas.
  await page.goto('/voyages/v1/modifier');
  await page.getByLabel('Titre').fill('Interlaken, enfin');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page).toHaveURL(/\/voyages\/v1$/);
  await page.goto('/voyages/v1/modifier');
  await expect(page.getByText('Du 5 juin au 8 juin')).toBeVisible();

  // Puis on part en janvier : le retour suit le départ, le programme aussi.
  await page.getByRole('button', { name: 'Modifier les dates' }).click();
  await page.getByLabel('Date de départ').fill('2028-01-10');
  await expect(page.getByLabel('Date de retour')).toHaveValue('2028-01-13');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page).toHaveURL(/\/voyages\/v1$/);
  await page.goto('/voyages/v1/itineraire');
  await expect(page.getByText(/lundi 10 janvier/)).toBeVisible();
  await expect(harder).toContainText('Hors saison à vos dates');

  // Deux jours de plus : ils se glissent avant le départ, sans refaire le reste.
  const onglets = page.locator('nav button', { hasText: /^Jour \d+$/ });
  const changerLeRetour = async (date: string) => {
    await page.goto('/voyages/v1/modifier');
    await page.getByRole('button', { name: 'Modifier les dates' }).click();
    await page.getByLabel('Date de retour').fill(date);
    await page.getByRole('button', { name: 'Enregistrer' }).click();
    await expect(page).toHaveURL(/\/voyages\/v1$/);
    await page.goto('/voyages/v1/itineraire');
  };
  await changerLeRetour('2028-01-15');
  await expect(onglets).toHaveCount(4);
  await page.getByRole('button', { name: 'Ajouter les jours manquants' }).click();
  await expect(onglets).toHaveCount(6);
  await expect(page.getByText('Le voyage est plus long que le programme')).toHaveCount(0);
  await expect(harder).toBeVisible();
  await onglets.nth(4).click();
  await expect(page.getByText(/vendredi 14 janvier/)).toBeVisible();
  await expect(page.getByText('Dîner')).toBeVisible();
  await onglets.nth(5).click();
  await expect(page.getByText('Libérer l’hébergement')).toBeVisible();

  // Trois de moins : on dit lesquels, et on demande avant.
  await changerLeRetour('2028-01-12');
  await expect(page.getByText('Jour 3 · Jour 4 · Jour 5')).toBeVisible();
  page.once('dialog', (fenetre) => void fenetre.accept());
  await page.getByRole('button', { name: 'Retirer les jours en trop' }).click();
  await expect(onglets).toHaveCount(3);
  await expect(harder).toBeVisible();
  await onglets.nth(2).click();
  await expect(page.getByText('Libérer l’hébergement')).toBeVisible();
});
