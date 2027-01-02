import { beforeEach, describe, expect, it } from 'vitest';
import type { Itinerary } from '@tripora/core';
import { useTripDraft } from '@/stores/tripDraft';
import { ajustementDesJours, getItinerary, positionEntre, positionPourHeure } from './itinerary';
import { depotLocal } from './trips';

describe('positions fractionnaires', () => {
  it('se glisse exactement entre deux voisines', () => {
    expect(positionEntre(10, 20)).toBe(15);
    expect(positionEntre(15, 20)).toBe(17.5);
  });

  it('gère les extrémités de la journée', () => {
    expect(positionEntre(null, 10)).toBe(0);
    expect(positionEntre(40, null)).toBe(50);
    expect(positionEntre(null, null)).toBe(10);
  });

  it('ne renumérote jamais les voisines : une seule ligne change', () => {
    // Vingt insertions successives au même endroit restent ordonnées.
    let avant = 10;
    const apres = 20;
    for (let i = 0; i < 20; i += 1) {
      const nouvelle = positionEntre(avant, apres);
      expect(nouvelle).toBeGreaterThan(avant);
      expect(nouvelle).toBeLessThan(apres);
      avant = nouvelle;
    }
  });
});

describe('insertion à la bonne heure', () => {
  const journee = [
    { position: 10, startTime: '09:30' },
    { position: 20, startTime: '12:30' },
    { position: 30, startTime: '16:30' },
    { position: 40, startTime: '20:00' },
  ];

  it('glisse un lieu du matin avant celui de l’après-midi', () => {
    const position = positionPourHeure(journee, '10:30');
    expect(position).toBeGreaterThan(10);
    expect(position).toBeLessThan(20);
  });

  it('laisse en fin de journée ce qui vient après tout le reste', () => {
    expect(positionPourHeure(journee, '23:00')).toBeUndefined();
  });

  it('place en tête ce qui précède le premier créneau', () => {
    expect(positionPourHeure(journee, '07:00')).toBeLessThan(10);
  });

  it('n’impose rien quand aucune heure n’est donnée', () => {
    expect(positionPourHeure(journee, null)).toBeUndefined();
  });

  it('ignore les créneaux sans heure plutôt que de s’y comparer', () => {
    const melange = [
      { position: 10, startTime: null },
      { position: 20, startTime: '18:00' },
    ];
    const position = positionPourHeure(melange, '09:00');
    expect(position).toBeGreaterThan(10);
    expect(position).toBeLessThan(20);
  });
});

/** Un plan de n jours, où chaque journée se reconnaît à son résumé. */
function plan(jours: number): Itinerary {
  return {
    days: Array.from({ length: jours }, (_, index) => ({
      dayIndex: index + 1,
      summary: `Plan ${jours} jours, jour ${index + 1}`,
      slots: [
        {
          position: 10,
          kind: index + 1 === jours ? ('checkout' as const) : ('activity' as const),
          title: index + 1 === jours ? 'Libérer l’hébergement' : 'Musées et monuments',
          startTime: '11:30',
          budgetCents: 0,
          reason: '',
        },
      ],
    })),
    totalBudgetCents: 0,
    everyoneServed: true,
    axes: [],
  };
}

describe('autant de jours que le voyage', () => {
  it('ne demande rien quand le compte y est, ou sans programme', () => {
    expect(ajustementDesJours([1, 2, 3, 4], 4)).toBeNull();
    expect(ajustementDesJours([], 5)).toBeNull();
    expect(ajustementDesJours([1], 1)).toBeNull();
  });

  it('glisse les jours manquants avant celui du départ', () => {
    expect(ajustementDesJours([1, 2, 3, 4], 6)).toEqual({ ajouter: [4, 5], retirer: [], dernier: { de: 4, vers: 6 } });
  });

  it('retire ceux d’avant le départ, qui garde son contenu', () => {
    expect(ajustementDesJours([1, 2, 3, 4, 5, 6], 4)).toEqual({ ajouter: [], retirer: [4, 5], dernier: { de: 6, vers: 4 } });
  });

  it('une seule journée n’a ni arrivée ni départ à préserver', () => {
    expect(ajustementDesJours([1], 3)).toEqual({ ajouter: [2, 3], retirer: [], dernier: null });
    expect(ajustementDesJours([1, 2, 3], 1)).toEqual({ ajouter: [], retirer: [2, 3], dernier: null });
  });

  it('coupé au milieu, finit le travail au lieu de le doubler', () => {
    // Le départ avait changé de rang, les jours n'avaient pas suivi.
    expect(ajustementDesJours([1, 2, 3, 6], 6)).toEqual({ ajouter: [4, 5], retirer: [], dernier: null });
    // Les jours étaient retirés, le départ n'avait pas changé de rang.
    expect(ajustementDesJours([1, 2, 3, 6], 4)).toEqual({ ajouter: [], retirer: [], dernier: { de: 6, vers: 4 } });
  });

  it('garde ce que le groupe a écrit, à l’aller comme au retour', async () => {
    localStorage.clear();
    const programme = getItinerary();
    await programme.materialise('v1', plan(4));
    const resumes = async () => (await programme.load('v1'))!.map((jour) => `${jour.dayIndex} ${jour.summary}`);
    const premier = (await programme.load('v1'))![0]!;
    await programme.addItem(premier.id, { title: 'Chez Rosa', startTime: '20:00', costCents: 0, notes: null });

    await programme.ajusterLesJours('v1', plan(6));
    expect(await resumes()).toEqual([
      '1 Plan 4 jours, jour 1',
      '2 Plan 4 jours, jour 2',
      '3 Plan 4 jours, jour 3',
      '4 Plan 6 jours, jour 4',
      '5 Plan 6 jours, jour 5',
      '6 Plan 4 jours, jour 4',
    ]);
    const allonge = (await programme.load('v1'))!;
    expect(allonge[0]!.items.map((item) => item.title)).toContain('Chez Rosa');
    expect(allonge.at(-1)!.items[0]!.kind).toBe('checkout');
    expect(new Set(allonge.map((jour) => jour.id)).size).toBe(6);

    await programme.ajusterLesJours('v1', plan(3));
    expect(await resumes()).toEqual(['1 Plan 4 jours, jour 1', '2 Plan 4 jours, jour 2', '3 Plan 4 jours, jour 4']);
    expect((await programme.load('v1'))![0]!.items.map((item) => item.title)).toContain('Chez Rosa');
  });
});

describe('la date de chaque journée', () => {
  const PLAN: Itinerary = {
    days: plan(3).days.map((jour) => ({ ...jour, date: `2027-07-${11 + jour.dayIndex}` })),
    totalBudgetCents: 0,
    everyoneServed: true,
    axes: [],
  };
  const datesDuProgramme = async () => (await getItinerary().load('v1'))?.map((jour) => jour.date);

  beforeEach(async () => {
    localStorage.clear();
    useTripDraft.getState().reset();
    const brouillon = {
      ...useTripDraft.getState(),
      origin: { name: 'Paris', lat: 48.8566, lng: 2.3522 },
      dateMode: 'exact',
      startDate: '2027-07-12',
      endDate: '2027-07-14',
      durationDays: 3,
    };
    localStorage.setItem(
      'tripora.local-trips',
      JSON.stringify([{ id: 'v1', title: 'Rome', createdAt: '2026-09-08T10:00:00.000Z', draft: brouillon }]),
    );
    await getItinerary().materialise('v1', PLAN);
  });

  it('suit le départ du voyage quand on le décale', async () => {
    expect(await datesDuProgramme()).toEqual(['2027-07-12', '2027-07-13', '2027-07-14']);
    await depotLocal.update('v1', { dates: { dateMode: 'exact', startDate: '2027-08-30', endDate: '2027-09-01' } });
    expect(await datesDuProgramme()).toEqual(['2027-08-30', '2027-08-31', '2027-09-01']);
  });

  it('s’efface quand le départ n’est plus fixé au jour près', async () => {
    await depotLocal.update('v1', { dates: { dateMode: 'month', month: 7 } });
    expect(await datesDuProgramme()).toEqual([null, null, null]);
  });
});
