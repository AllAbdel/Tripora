import { describe, expect, it } from 'vitest';
import { dateDeLaJournee, joursDuSejour, moisOuPartir, monthNameFr, sansDatesPerimees, targetMonth } from './dates.js';
import type { TripConstraints } from './types.js';

function constraints(overrides: Partial<TripConstraints> = {}): TripConstraints {
  return {
    participants: 2,
    origin: { name: 'Paris', lat: 48.8566, lng: 2.3522 },
    durationDays: 4,
    dateMode: 'month',
    budgetMode: 'max_per_person',
    budgetPerPersonCents: 50_000,
    comfortLevel: 'budget',
    groupType: 'friends',
    ...overrides,
  };
}

describe('dates d’un voyage, sans les restes des autres modes', () => {
  const tout = {
    startDate: '2027-07-12',
    endDate: '2027-07-19',
    windowStart: '2027-06-01',
    windowEnd: '2027-09-30',
    month: 2,
  };

  it('ne garde que celles du mode choisi', () => {
    // « Février » choisi à l'accueil, puis des dates de juillet.
    expect(sansDatesPerimees({ dateMode: 'exact', ...tout })).toEqual({
      dateMode: 'exact',
      startDate: '2027-07-12',
      endDate: '2027-07-19',
    });
    expect(sansDatesPerimees({ dateMode: 'window', ...tout })).toEqual({
      dateMode: 'window',
      windowStart: '2027-06-01',
      windowEnd: '2027-09-30',
    });
    expect(sansDatesPerimees({ dateMode: 'month', ...tout })).toEqual({ dateMode: 'month', month: 2 });
    // « Un week-end en février » se dit.
    expect(sansDatesPerimees({ dateMode: 'weekend', ...tout })).toEqual({ dateMode: 'weekend', month: 2 });
  });

  it('laisse le reste du voyage tel quel, et n’invente rien', () => {
    const voyage = constraints({ dateMode: 'month', month: 7 });
    expect(sansDatesPerimees(voyage)).toEqual(voyage);
    expect(sansDatesPerimees(constraints({ dateMode: 'exact', ...tout })).durationDays).toBe(4);
  });

  it('compte les jours du départ au retour, compris', () => {
    expect(joursDuSejour('2027-07-12', '2027-07-19')).toBe(8);
    expect(joursDuSejour('2027-07-12', '2027-07-12')).toBe(1);
    // Le passage à l'heure d'été n'enlève pas un jour.
    expect(joursDuSejour('2027-03-27', '2027-03-29')).toBe(3);
    expect(joursDuSejour('2027-07-19', '2027-07-12')).toBe(0);
    expect(joursDuSejour('', '2027-07-12')).toBe(0);
  });

  it('date chaque journée du programme, tant que le départ est fixé au jour près', () => {
    expect(dateDeLaJournee({ dateMode: 'exact', startDate: '2027-12-30' }, 1)).toBe('2027-12-30');
    expect(dateDeLaJournee({ dateMode: 'exact', startDate: '2027-12-30' }, 4)).toBe('2028-01-02');
    expect(dateDeLaJournee({ dateMode: 'exact' }, 1)).toBeUndefined();
    // Un départ resté d'un essai précédent ne date pas un voyage « en juillet ».
    expect(dateDeLaJournee({ dateMode: 'month', startDate: '2027-12-30' }, 1)).toBeUndefined();
  });
});

describe('mois dont on parle à qui se demande où partir', () => {
  it('ce mois-ci pendant la première quinzaine, le suivant ensuite', () => {
    expect(moisOuPartir(new Date(2026, 6, 1))).toBe(7);
    expect(moisOuPartir(new Date(2026, 6, 15))).toBe(7);
    expect(moisOuPartir(new Date(2026, 6, 16))).toBe(8);
  });

  it('le 30 décembre, janvier', () => {
    expect(moisOuPartir(new Date(2026, 11, 30))).toBe(1);
  });
});

describe('mois visé par un voyage', () => {
  it('prend le mois demandé en priorité', () => {
    expect(targetMonth(constraints({ month: 7, startDate: '2026-11-02' }))).toBe(7);
  });

  it('suit les dates posées, pas un mois choisi avant elles', () => {
    expect(targetMonth(constraints({ dateMode: 'exact', month: 5, startDate: '2027-01-20' }))).toBe(1);
    expect(targetMonth(constraints({ dateMode: 'window', month: 5, windowStart: '2027-03-15' }))).toBe(3);
    // Des dates restées d'un essai précédent ne déplacent pas le mois.
    expect(targetMonth(constraints({ dateMode: 'month', month: 5, startDate: '2027-01-20' }))).toBe(5);
  });

  it('déduit le mois de la date de départ', () => {
    expect(targetMonth(constraints({ startDate: '2026-11-02' }))).toBe(11);
  });

  it('se rabat sur le début de la fenêtre quand rien n’est fixé', () => {
    expect(targetMonth(constraints({ dateMode: 'window', windowStart: '2027-03-15' }))).toBe(3);
  });

  it('ne devine rien quand la période est ouverte', () => {
    expect(targetMonth(constraints({ dateMode: 'window' }))).toBeUndefined();
  });

  it('ignore une date illisible plutôt que de renvoyer un mois faux', () => {
    expect(targetMonth(constraints({ startDate: 'bientôt' }))).toBeUndefined();
  });

  it('lit la date en UTC, sans décalage de fuseau', () => {
    // Un 1er du mois à minuit ne doit pas basculer sur le mois précédent selon
    // l'endroit d'où l'on ouvre l'app.
    expect(targetMonth(constraints({ startDate: '2026-08-01' }))).toBe(8);
  });

  it('nomme les mois, et rien d’autre', () => {
    expect(monthNameFr(1)).toBe('janvier');
    expect(monthNameFr(12)).toBe('décembre');
    expect(monthNameFr(undefined)).toBe('');
    expect(monthNameFr(13)).toBe('');
  });
});
