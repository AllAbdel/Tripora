import { expect, test } from '@playwright/test';
import { BALI, brouillon, poser, type VoyagePose } from './tripora';

/**
 * Le multilingue, dans un vrai navigateur.
 *
 * Les tests unitaires vérifient les dictionnaires ; ils ne peuvent pas voir si
 * la page se retourne, ni si la langue tient d'un écran à l'autre. C'est ce
 * que font ces trois-là.
 */

/** Écrit la préférence comme le ferait le réglage, avant le premier rendu. */
async function reglerLaLangue(page: import('@playwright/test').Page, langue: string) {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.evaluate(
    (valeur) =>
      localStorage.setItem(
        'tripora.langue',
        JSON.stringify({ state: { preference: valeur }, version: 0 }),
      ),
    langue,
  );
}

test('la langue choisie s’applique à la navigation', async ({ page }) => {
  await reglerLaLangue(page, 'ja');
  await poser(page, [BALI], '/voyages');
  // « exact » parce que le bouton « トリップを作る » contient le même mot : sans
  // lui, le sélecteur attrape deux liens et Playwright refuse de choisir.
  await expect(page.getByRole('link', { name: 'トリップ', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'マイトリップ' })).toBeVisible();
});

test('l’arabe retourne la page', async ({ page }) => {
  await reglerLaLangue(page, 'ar');
  await poser(page, [BALI], '/voyages');

  // Le sens de lecture est posé sur la racine avant le premier rendu : sans
  // ça, la page sauterait d'un côté à l'autre sous les yeux.
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.getByRole('link', { name: 'الرحلات' })).toBeVisible();
});

test('en arabe, une phrase suit la page, et ce que les gens écrivent garde son sens', async ({ page }) => {
  await reglerLaLangue(page, 'ar');
  await poser(page, [{ ...BALI, titre: 'Bali entre amis.' }], `/voyages/${BALI.id}`);
  const phrase = page.getByText('Tripora لا يحجز أي شيء');
  await expect(phrase).toBeVisible();

  /** Où tombent le premier mot et le point final d'un texte : ce que voit l'œil, pas ce que dit le style. */
  const reperes = (element: Element) => {
    const marcheur = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const textes: Text[] = [];
    while (marcheur.nextNode()) if ((marcheur.currentNode as Text).data.trim()) textes.push(marcheur.currentNode as Text);
    const boite = (texte: Text, debut: number, fin: number) => {
      const portee = document.createRange();
      portee.setStart(texte, debut);
      portee.setEnd(texte, fin);
      return portee.getBoundingClientRect();
    };
    const [premier, dernier] = [textes[0]!, textes.at(-1)!];
    const fin = dernier.data.trimEnd().length;
    return {
      bordDroit: element.getBoundingClientRect().right,
      premierMot: boite(premier, 0, premier.data.search(/\s/u)).right,
      point: boite(dernier, fin - 1, fin).left,
      derniereLettre: boite(dernier, fin - 2, fin - 1).left,
    };
  };

  // « Tripora مجاني. » prenait le sens de sa première lettre : le mot partait en
  // bout de ligne et le point passait devant.
  const arabe = await phrase.evaluate(reperes);
  expect(arabe.bordDroit - arabe.premierMot, 'le premier mot ouvre la ligne, à droite').toBeLessThan(4);
  expect(arabe.point, 'le point ferme la phrase, à gauche').toBeLessThan(arabe.derniereLettre);

  // Le titre du voyage est écrit par quelqu'un, en français : son point reste à droite.
  const titre = await page.getByRole('heading', { level: 1, name: 'Bali entre amis.' }).evaluate(reperes);
  expect(titre.point).toBeGreaterThan(titre.derniereLettre);
});

test('en arabe, la flèche de retour part à droite et les durées se disent en arabe', async ({ page }) => {
  await reglerLaLangue(page, 'ar');
  await poser(page, [BALI], `/voyages/${BALI.id}/a-faire`);
  // Une seule règle retourne toutes les flèches (`index.css`), sans classe à penser sur chacune.
  await expect(page.locator('svg.lucide-arrow-left').first()).toHaveCSS('scale', '-1 1');
  // « 4 س », et non « 4 h » : la durée d'une activité suit la langue, comme son prix.
  await expect(page.getByText(/^\d+ س(?: \d+ د)?$/u).first()).toBeVisible();
  await expect(page.getByText(/^\d+ h(?: \d+)?$/u)).toHaveCount(0);
});

test('en arabe, les liens et les montants se rangent à droite, et ce qui est centré le reste', async ({ page }) => {
  await reglerLaLangue(page, 'ar');
  await poser(page, [BALI], `/voyages/${BALI.id}/trajet`);
  // Un lien dessiné en bouton est seul sur sa ligne, et cette ligne n'a pas de
  // lettre à elle : elle comptait pour gauche à droite, et le lien de retour
  // de chaque écran partait à gauche.
  const retour = page.getByRole('link', { name: 'العودة إلى الرحلة' });
  await expect(retour).toBeVisible();
  const ecart = await retour.evaluate((lien) => {
    const cadre = lien.parentElement!;
    const bord = cadre.getBoundingClientRect().right - parseFloat(getComputedStyle(cadre).paddingRight);
    return bord - lien.getBoundingClientRect().right;
  });
  expect(Math.abs(ecart)).toBeLessThanOrEqual(10);

  // Un écran vide est centré : son texte l'est aussi, et non rangé à droite.
  await page.goto(`/voyages/${BALI.id}/sondages`);
  const vide = page.getByText('اسأل المجموعة', { exact: false }).first();
  await expect(vide).toBeVisible();
  await expect(vide).toHaveCSS('text-align', 'center');
});

test('en arabe, sur ordinateur, « Découvrir » ne passe pas sur le menu', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await reglerLaLangue(page, 'ar');
  await poser(page, [BALI], `/voyages/${BALI.id}/decouvrir`);
  const menu = page.locator('aside').first();
  await expect(menu).toBeVisible();
  const ecran = page.locator('.fixed.inset-0').first();
  await expect(ecran).toBeVisible();
  // Le menu est à droite en arabe : l'écran plein s'arrête avant lui.
  const [duMenu, deLEcran] = [await menu.boundingBox(), await ecran.boundingBox()];
  expect(deLEcran!.x + deLEcran!.width).toBeLessThanOrEqual(duMenu!.x + 1);
});

test('la langue survit au changement d’écran', async ({ page }) => {
  await reglerLaLangue(page, 'de');
  await poser(page, [BALI], '/voyages');
  await expect(page.getByRole('heading', { name: 'Meine Trips' })).toBeVisible();

  await page.getByRole('link', { name: 'Profil' }).first().click();
  await expect(page.getByRole('link', { name: 'Karte' })).toBeVisible();
});

test('le carnet d’activités arrive en espagnol, juste après l’interface', async ({ page }) => {
  // Lisbonne vient du carnet, chargé à part : ses activités suivent la langue.
  await reglerLaLangue(page, 'es');
  const lisbonne: VoyagePose = {
    id: 'v3',
    titre: 'Lisboa',
    cree: '2026-09-10T10:00:00.000Z',
    draft: brouillon({ title: 'Lisboa', destinationIds: ['lisbonne'], durationDays: 4 }),
  };
  await poser(page, [lisbonne], '/voyages/v3/a-faire');
  await expect(page.getByText('El monasterio de los Jerónimos', { exact: true }).first()).toBeAttached();
  await expect(page.getByText('Le monastère des Hiéronymites', { exact: true })).toHaveCount(0);
});
