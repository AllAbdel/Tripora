import { beforeEach, describe, expect, it } from 'vitest';
import { depotLocal } from './trips';
import type { TripDraft } from '@/stores/tripDraft';

/**
 * Le voyage dont on sait déjà où il va.
 *
 * C'est le cas qui était cassé de bout en bout : on choisissait Bali, et
 * l'écran du voyage affichait une liste de villes françaises. Trois causes,
 * une par couche, et un test par cause.
 */

const BROUILLON: TripDraft = {
  title: 'Bali entre potes',
  groupType: 'friends',
  participants: 4,
  origin: { name: 'Paris', lat: 48.8566, lng: 2.3522, iata: ['CDG'] },
  destinationMode: 'fixed',
  destinationIds: ['bali', 'lombok'],
  regions: [],
  dateMode: 'month',
  startDate: null,
  endDate: null,
  windowStart: null,
  windowEnd: null,
  month: 7,
  durationDays: 12,
  budgetMode: 'max_per_person',
  budgetPerPersonCents: 180_000,
  comfortLevel: 'mid',
  weights: { nature: 1, relax: 0.66 },
  avoid: [],
};

function poser(brouillon: TripDraft): void {
  localStorage.setItem(
    'tripora.local-trips',
    JSON.stringify([
      { id: 'v1', title: brouillon.title, createdAt: '2026-09-08T10:00:00.000Z', draft: brouillon },
    ]),
  );
}

describe('voyage à destination choisie', () => {
  beforeEach(() => localStorage.clear());

  it('retient la destination choisie sans attendre le moindre vote', async () => {
    poser(BROUILLON);
    const voyage = await depotLocal.get('v1');
    // Avant la correction : `null`, parce que seule une destination votée
    // comptait. Le voyage s'affichait donc comme s'il n'en avait pas.
    expect(voyage?.lockedDestinationId).toBe('bali');
    expect(voyage?.summary.status).toBe('planned');
  });

  it('garde toutes les étapes, pas seulement la première', async () => {
    poser(BROUILLON);
    const voyage = await depotLocal.get('v1');
    // L'écran de création annonce qu'un voyage peut enchaîner plusieurs
    // villes : les perdre en silence est pire que de ne pas le proposer.
    expect(voyage?.shortlist).toEqual(['bali', 'lombok']);
  });

  it('se déclare « choisi » et non « à comparer »', async () => {
    poser(BROUILLON);
    const voyage = await depotLocal.get('v1');
    expect(voyage?.destinationMode).toBe('fixed');
  });

  it('laisse le mode « surprends-nous » sans destination ni étapes', async () => {
    poser({ ...BROUILLON, destinationMode: 'suggest', destinationIds: [] });
    const voyage = await depotLocal.get('v1');
    expect(voyage?.destinationMode).toBe('suggest');
    expect(voyage?.shortlist).toEqual([]);
    expect(voyage?.lockedDestinationId).toBeNull();
  });

  it('ne retient rien des villes cochées puis abandonnées', async () => {
    // Le mode fait foi : cocher des villes puis repasser en « surprends-nous »
    // ne doit pas laisser un voyage à moitié décidé.
    poser({ ...BROUILLON, destinationMode: 'suggest' });
    const voyage = await depotLocal.get('v1');
    expect(voyage?.shortlist).toEqual([]);
    expect(voyage?.lockedDestinationId).toBeNull();
  });
});

describe('les dates du voyage', () => {
  beforeEach(() => localStorage.clear());

  const EXACTES: TripDraft = {
    ...BROUILLON,
    dateMode: 'exact',
    // « Juillet » choisi à l'accueil, puis des dates de février.
    month: 7,
    startDate: '2027-02-13',
    endDate: '2027-02-20',
    durationDays: 8,
  };

  it('ne fait pas ressortir un mois choisi avant elles', async () => {
    poser(EXACTES);
    const voyage = await depotLocal.get('v1');
    expect(voyage?.constraints.startDate).toBe('2027-02-13');
    expect(voyage?.constraints.month).toBeUndefined();
  });

  it('les garde quand on corrige le titre', async () => {
    poser(EXACTES);
    await depotLocal.update('v1', { title: 'Bali, enfin' });
    const voyage = await depotLocal.get('v1');
    expect(voyage?.summary.title).toBe('Bali, enfin');
    expect(voyage?.constraints).toMatchObject({ dateMode: 'exact', startDate: '2027-02-13', endDate: '2027-02-20' });
  });

  it('les remplace en entier : rien ne reste du mode quitté', async () => {
    poser(EXACTES);
    await depotLocal.update('v1', { dates: { dateMode: 'window', windowStart: '2027-06-01', windowEnd: '2027-09-30' } });
    const fenetre = (await depotLocal.get('v1'))?.constraints;
    expect(fenetre).toMatchObject({ dateMode: 'window', windowStart: '2027-06-01', windowEnd: '2027-09-30' });
    expect(fenetre?.startDate).toBeUndefined();

    await depotLocal.update('v1', { dates: { dateMode: 'month', month: 5 } });
    const mois = (await depotLocal.get('v1'))?.constraints;
    expect(mois).toMatchObject({ dateMode: 'month', month: 5 });
    expect(mois?.windowStart).toBeUndefined();
    const [carte] = await depotLocal.list();
    expect(carte?.startDate ?? null).toBeNull();
  });
});

describe('la carte du voyage sur l’accueil', () => {
  beforeEach(() => localStorage.clear());

  it('nomme la destination choisie, comme le fait l’écran du voyage', async () => {
    poser(BROUILLON);
    const [carte] = await depotLocal.list();
    const voyage = await depotLocal.get('v1');
    // La liste renvoyait `null` sans condition : le voyage apparaissait sans
    // sa destination sur le premier écran, et avec elle sur le second.
    expect(carte?.destinationName).toBe(voyage?.summary.destinationName);
    expect(carte?.destinationName).toBe('Bali');
  });

  it('donne le pays, sans quoi il n’y a pas de drapeau à afficher', async () => {
    poser(BROUILLON);
    const [carte] = await depotLocal.list();
    expect(carte?.destinationCountryCode).toBeTruthy();
  });

  it('ne dit plus « brouillon » d’un voyage dont la destination est arrêtée', async () => {
    poser(BROUILLON);
    const [carte] = await depotLocal.list();
    expect(carte?.status).toBe('planned');
  });

  it('reste un brouillon tant que rien n’est décidé', async () => {
    poser({ ...BROUILLON, destinationMode: 'suggest', destinationIds: [] });
    const [carte] = await depotLocal.list();
    expect(carte?.status).toBe('draft');
    expect(carte?.destinationName).toBeNull();
    expect(carte?.destinationCountryCode).toBeNull();
  });
});
