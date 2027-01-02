import { beforeEach, describe, expect, it } from 'vitest';
import {
  datesCompletes,
  datesDuBrouillon,
  erreurDeDates,
  isStepComplete,
  suggestTitle,
  toConstraints,
  toMemberPreference,
  useTripDraft,
  type TripDraft,
} from './tripDraft';

const PARIS = { name: 'Paris', lat: 48.8566, lng: 2.3522 };

function draft(overrides: Partial<TripDraft> = {}): TripDraft {
  useTripDraft.getState().reset();
  return { ...useTripDraft.getState(), ...overrides };
}

beforeEach(() => useTripDraft.getState().reset());

describe('validation des étapes', () => {
  it('exige une ville de départ, parce que le calcul a besoin de coordonnées', () => {
    expect(isStepComplete('depart', draft())).toBe(false);
    expect(isStepComplete('depart', draft({ origin: PARIS }))).toBe(true);
  });

  it('accepte « surprends-nous » comme une réponse à part entière', () => {
    expect(isStepComplete('destination', draft({ destinationMode: 'suggest' }))).toBe(true);
    expect(
      isStepComplete('destination', draft({ destinationMode: 'fixed', destinationIds: [] })),
    ).toBe(false);
    expect(
      isStepComplete('destination', draft({ destinationMode: 'fixed', destinationIds: ['rome'] })),
    ).toBe(true);
  });

  it('adapte ce qu’elle exige au mode de dates choisi', () => {
    expect(isStepComplete('dates', draft({ dateMode: 'month', month: null }))).toBe(false);
    expect(isStepComplete('dates', draft({ dateMode: 'month', month: 6 }))).toBe(true);
    expect(isStepComplete('dates', draft({ dateMode: 'weekend' }))).toBe(true);
    expect(
      isStepComplete('dates', draft({ dateMode: 'exact', startDate: '2026-10-01' })),
    ).toBe(false);
    expect(
      isStepComplete(
        'dates',
        draft({ dateMode: 'exact', startDate: '2026-10-01', endDate: '2026-10-05' }),
      ),
    ).toBe(true);
  });

  it('n’exige pas de montant quand on veut « le moins cher possible »', () => {
    expect(isStepComplete('budget', draft({ budgetMode: 'cheapest' }))).toBe(true);
    expect(
      isStepComplete('budget', draft({ budgetMode: 'max_per_person', budgetPerPersonCents: null })),
    ).toBe(false);
  });

  it('distingue « pas encore répondu » de « non merci »', () => {
    // Aucun axe touché : on ne peut rien optimiser.
    expect(isStepComplete('envies', draft())).toBe(false);
    // Répondre « non merci » partout ne suffit pas non plus.
    expect(isStepComplete('envies', draft({ weights: { culture: 0, food: 0 } }))).toBe(false);
    expect(isStepComplete('envies', draft({ weights: { food: 1 } }))).toBe(true);
  });
});

describe('les dates saisies', () => {
  const exactes = (startDate: string | null, endDate: string | null) =>
    draft({ dateMode: 'exact', startDate, endDate });

  it('refuse un retour avant le départ, et le dit', () => {
    expect(erreurDeDates(exactes('2027-07-19', '2027-07-12'))).toBe('La fin ne peut pas précéder le début.');
    expect(datesCompletes(exactes('2027-07-19', '2027-07-12'))).toBe(false);
    const fenetre = draft({ dateMode: 'window', windowStart: '2027-09-01', windowEnd: '2027-06-01' });
    expect(erreurDeDates(fenetre)).toBe('La fin ne peut pas précéder le début.');
    expect(datesCompletes(fenetre)).toBe(false);
  });

  it('refuse un voyage plus long que ce que la base accepte', () => {
    expect(datesCompletes(exactes('2027-01-01', '2027-03-31'))).toBe(true);
    expect(erreurDeDates(exactes('2027-01-01', '2027-04-01'))).toBe('Un voyage dure 90 jours au plus.');
    // Une fenêtre, elle, peut couvrir toute l'année.
    expect(datesCompletes(draft({ dateMode: 'window', windowStart: '2027-01-01', windowEnd: '2027-12-31' }))).toBe(true);
  });

  it('attend la fin d’une année en train de s’écrire, sans crier à l’erreur', () => {
    expect(erreurDeDates(exactes('0002-07-12', '2027-07-19'))).toBeNull();
    expect(datesCompletes(exactes('0202-07-12', '2027-07-19'))).toBe(false);
    expect(datesCompletes(exactes('2027-07-12', '2027-07-19'))).toBe(true);
  });

  it('une journée compte : partir et rentrer le même jour', () => {
    expect(datesCompletes(exactes('2027-07-12', '2027-07-12'))).toBe(true);
  });

  it('n’emporte que celles du mode choisi', () => {
    // « Février » à l'accueil, puis des dates de juillet.
    const voyage = draft({ dateMode: 'exact', month: 2, startDate: '2027-07-12', endDate: '2027-07-19' });
    expect(datesDuBrouillon(voyage)).toEqual({ dateMode: 'exact', startDate: '2027-07-12', endDate: '2027-07-19' });
    expect(toConstraints({ ...voyage, origin: PARIS })?.month).toBeUndefined();
    // Et l'on change d'avis : le mois revient, les dates s'effacent.
    expect(datesDuBrouillon({ ...voyage, dateMode: 'month' })).toEqual({ dateMode: 'month', month: 2 });
  });
});

describe('conversion vers le moteur', () => {
  it('refuse de produire des contraintes sans point de départ', () => {
    expect(toConstraints(draft())).toBeNull();
  });

  it('n’invente pas de dates absentes', () => {
    const constraints = toConstraints(draft({ origin: PARIS, dateMode: 'month', month: 10 }));
    expect(constraints?.month).toBe(10);
    expect(constraints?.startDate).toBeUndefined();
    expect(constraints?.windowStart).toBeUndefined();
  });

  it('complète les huit axes à zéro pour le moteur, sans perdre les réponses', () => {
    const preference = toMemberPreference(draft({ weights: { food: 1, nightlife: 2 / 3 } }), 'u1');
    expect(preference.weights.food).toBe(1);
    expect(preference.weights.nightlife).toBeCloseTo(2 / 3, 5);
    expect(preference.weights.culture).toBe(0);
    expect(Object.keys(preference.weights)).toHaveLength(8);
  });
});

describe('titre proposé', () => {
  it('utilise la destination quand elle est connue', () => {
    expect(suggestTitle(draft({ participants: 5 }), 'Budapest')).toBe('Budapest à 5');
  });

  it('se rabat sur la durée et le mois', () => {
    expect(suggestTitle(draft({ durationDays: 4, month: 10 }))).toBe('4 jours en octobre');
  });

  it('respecte un titre saisi à la main', () => {
    expect(suggestTitle(draft({ title: '  Le grand départ ' }), 'Rome')).toBe('Le grand départ');
  });
});
