/**
 * Les captures de l'accueil (`photos/site/capture-*.webp`), faites dans
 * Tripora avec un voyage d'exemple — jamais dessinées à la main.
 *
 *   1. construire le site sans serveur, comme pour les tests de bout en bout
 *      (`playwright.config.ts`), et le servir : PORT_E2E=4181 node e2e/serveur.mjs
 *   2. node scripts/captures-du-site.mjs [http://localhost:4181] [dossier]
 *
 * Le mode local suffit : rien ne part vers la base, aucun vrai voyage n'est
 * montré. Les PNG obtenus se réduisent en WebP avec `convert` (photos.md).
 */
/* global window -- le code des `evaluate` tourne dans la page. */
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('@playwright/test');
const BASE = process.argv[2] ?? 'http://localhost:4181';
const SORTIE = process.argv[3] ?? 'captures';
mkdirSync(SORTIE, { recursive: true });

const brouillon = (plus) => ({
  title: 'Lisbonne entre potes',
  groupType: 'friends',
  participants: 5,
  origin: { name: 'Lyon', lat: 45.764, lng: 4.8357, iata: ['LYS'] },
  destinationMode: 'fixed',
  destinationIds: ['lisbonne'],
  dateMode: 'month',
  month: 5,
  durationDays: 5,
  budgetMode: 'max_per_person',
  budgetPerPersonCents: 70_000,
  comfortLevel: 'mid',
  weights: { food: 1, culture: 0.66, nightlife: 0.66, nature: 0.33 },
  avoid: [],
  ...plus,
});
const VOYAGES = [
  { id: 'lisbonne', title: 'Lisbonne entre potes', createdAt: '2026-11-08T10:00:00.000Z', draft: brouillon() },
  {
    id: 'surprise',
    title: 'Cinq jours en mai',
    createdAt: '2026-11-07T10:00:00.000Z',
    draft: brouillon({ title: 'Cinq jours en mai', destinationMode: 'suggest', destinationIds: [] }),
  },
];

const navigateur = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});

async function capture(nom, adresse, taille, avant) {
  const contexte = await navigateur.newContext({ viewport: taille, deviceScaleFactor: 1.5, locale: 'fr-FR', reducedMotion: 'reduce' });
  await contexte.addInitScript((voyages) => {
    localStorage.setItem('tripora.local-identity', JSON.stringify({ id: 'moi', displayName: 'Voyageur', isAnonymous: true, mode: 'local' }));
    if (!localStorage.getItem('tripora.local-trips')) localStorage.setItem('tripora.local-trips', JSON.stringify(voyages));
    // L'habit « épuré » : sur le fond uni du site, les halos feraient tache.
    localStorage.setItem('tripora.theme', JSON.stringify({ state: { preference: 'light', style: 'epure' }, version: 1 }));
  }, VOYAGES);
  const page = await contexte.newPage();
  await page.goto(BASE + adresse, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  await avant(page);
  // La barre d'onglets flotte au-dessus du contenu : hors du cadre.
  await page.addStyleTag({ content: '.barre-onglets{display:none!important}' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${SORTIE}/${nom}.png` });
  await contexte.close();
}

async function remplir(page) {
  await page.getByRole('button', { name: /Générer le programme/ }).click();
  await page.getByRole('button', { name: /Compléter avec de vrais lieux/ }).click();
  await page.waitForTimeout(1500);
}
/** Place un élément en haut du cadre, un peu sous le bord. */
const cadrer = (cible, marge = 24) =>
  cible.evaluate((element, m) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - m), marge);

await Promise.all([
  capture('voyage', '/voyages/surprise', { width: 1280, height: 853 }, async (page) => {
    await page.getByRole('button', { name: 'Voter' }).or(page.getByRole('link', { name: 'Voter' })).first().click();
    await page.waitForTimeout(1500);
  }),
  capture('programme', '/voyages/lisbonne/itineraire', { width: 720, height: 540 }, async (page) => {
    await remplir(page);
    await page.getByRole('button', { name: 'Jour 2' }).click();
    await cadrer(page.getByRole('button', { name: 'Jour 1' }), 10);
  }),
  capture('carte', '/voyages/lisbonne/itineraire', { width: 720, height: 540 }, async (page) => {
    await remplir(page);
    await page.goto(`${BASE}/voyages/lisbonne/carte`, { waitUntil: 'load' });
    await page.waitForTimeout(12_000);
  }),
  capture('valise', '/voyages/lisbonne/valise', { width: 720, height: 540 }, async (page) => {
    await cadrer(page.getByText('Papiers et argent').first(), 40);
  }),
]);
await navigateur.close();
