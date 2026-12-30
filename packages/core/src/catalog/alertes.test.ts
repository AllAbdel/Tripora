import { describe, expect, it } from 'vitest';
import {
  alertesAAfficher,
  alerteDeVoyage,
  alerteDuPays,
  PAYS_DECONSEILLES,
  peutSeProposer,
  phraseDAlerte,
  VILLES_DECONSEILLEES,
  type AvisEnDirect,
} from './alertes.js';
import { selectCandidates } from './candidates.js';
import { DESTINATIONS, findDestination } from './destinations.js';
import type { TripConstraints } from '../types.js';

/** Le relevé du jour, où seuls comptent les pays nommés. */
const direct = (pays: AvisEnDirect['pays']): AvisEnDirect => ({ releve: '2027-01-15', pays });
const avis = (niveau: 'tout' | 'imperatif' | 'zones', adresse: string) =>
  ({ adresse, niveau, zones: [], jour: '2027-01-14' }) as const;

describe('les destinations déconseillées', () => {
  it('ne liste que des pays et des villes du catalogue, avec une date et deux pages officielles', () => {
    const codes = new Set(DESTINATIONS.map((destination) => destination.countryCode));
    for (const code of Object.keys(PAYS_DECONSEILLES)) expect(codes, code).toContain(code);
    for (const id of Object.keys(VILLES_DECONSEILLEES)) expect(findDestination(id), id).toBeDefined();

    for (const [cle, { jour, selon, avis: pages }] of [
      ...Object.entries(PAYS_DECONSEILLES),
      ...Object.entries(VILLES_DECONSEILLEES),
    ]) {
      expect(jour, cle).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
      expect(pages.fr, cle).toMatch(/^https:\/\/www\.diplomatie\.gouv\.fr\/fr\//u);
      expect(pages.en, cle).toMatch(/^https:\/\/(www\.gov\.uk|travel\.gc\.ca|www\.diplomatie\.gouv\.fr)\//u);
      // La règle : la France, ou deux ministères.
      expect(selon.includes('FR') || selon.length > 1, cle).toBe(true);
    }
  });

  it('répond par le pays, quelle que soit la casse, sinon par la ville', () => {
    expect(alerteDuPays('cu')?.jour).toBe('2026-12-28');
    expect(alerteDuPays('FR')).toBeUndefined();
    expect(peutSeProposer(findDestination('la-havane')!)).toBe(false);
    expect(peutSeProposer(findDestination('alula')!)).toBe(false);
    expect(peutSeProposer(findDestination('carthagene')!)).toBe(true);
    // Salalah, mais pas Mascate.
    expect(alerteDeVoyage(findDestination('salalah')!)?.selon).toEqual(['FR']);
    expect(peutSeProposer(findDestination('mascate')!)).toBe(true);
  });

  it('ne propose jamais ces pays à un groupe', () => {
    // En janvier, La Havane, Varadero et Trinidad sont en pleine saison, et à
    // moins d'une heure de vol de Cancún : sans l'alerte, elles seraient en tête.
    const cancun = findDestination('cancun')!;
    const contraintes: TripConstraints = {
      participants: 4,
      origin: { name: 'Cancún', lat: cancun.lat, lng: cancun.lng, iata: ['CUN'] },
      durationDays: 7,
      dateMode: 'month',
      month: 1,
      budgetMode: 'max_per_person',
      budgetPerPersonCents: null,
      comfortLevel: 'mid',
      groupType: 'friends',
    };
    const propositions = selectCandidates(contraintes, { limit: DESTINATIONS.length });
    expect(propositions.length).toBeGreaterThan(5);
    expect(propositions.filter((destination) => !peutSeProposer(destination))).toEqual([]);
    // Les destinations restent au catalogue : un voyage déjà créé s'ouvre toujours.
    expect(findDestination('varadero')).toBeDefined();
  });
});

describe('le relevé du jour', () => {
  it('suspend un pays qui vient d’être déconseillé en entier', () => {
    const thailande = direct({ TH: avis('imperatif', 'thailand') });
    expect(peutSeProposer(findDestination('bangkok')!, thailande)).toBe(false);
    expect(alerteDuPays('TH', thailande)).toEqual({
      niveau: 'imperatif',
      selon: ['GB'],
      jour: '2027-01-14',
      avis: {
        fr: 'https://www.gov.uk/foreign-travel-advice/thailand',
        en: 'https://www.gov.uk/foreign-travel-advice/thailand',
      },
    });
  });

  it('ne suspend rien pour quelques zones', () => {
    expect(peutSeProposer(findDestination('bangkok')!, direct({ TH: avis('zones', 'thailand') }))).toBe(true);
  });

  it('durcit une alerte inscrite, et ne la lève jamais', () => {
    expect(alerteDuPays('SA', direct({ SA: avis('tout', 'saudi-arabia') }))?.niveau).toBe('tout');
    expect(alerteDuPays('SA', direct({ SA: avis('imperatif', 'saudi-arabia') }))).toBe(PAYS_DECONSEILLES.SA);
    expect(alerteDuPays('CU', direct({ CU: avis('imperatif', 'cuba') }))).toBe(PAYS_DECONSEILLES.CU);
    // Le Royaume-Uni lève le sien : la France n'a rien dit, on attend.
    expect(alerteDuPays('CU', direct({}))).toBe(PAYS_DECONSEILLES.CU);
  });
});

describe('les mots de l’alerte', () => {
  const villes = (...ids: string[]) => ids.map((id) => findDestination(id)!);

  it('n’affiche un pays qu’une fois, et nomme la ville quand seule sa région est visée', () => {
    const alertes = alertesAAfficher(villes('la-havane', 'varadero', 'cancun', 'salalah', 'mascate', 'koweit'));
    expect(alertes.map(({ cle, titre, region }) => [cle, titre, region])).toEqual([
      ['CU', 'Cuba : voyage formellement déconseillé', false],
      ['salalah', 'Salalah : voyage déconseillé', true],
      ['KW', 'Koweït : voyage déconseillé', false],
    ]);
  });

  it('dit qui déconseille, quoi et où', () => {
    expect(phraseDAlerte({ niveau: 'tout', selon: ['FR', 'GB'] }, '28 décembre 2026')).toBe(
      'La France et le Royaume-Uni déconseillent tout voyage dans ce pays (avis du 28 décembre 2026).',
    );
    expect(phraseDAlerte({ niveau: 'imperatif', selon: ['FR', 'CA'] }, '1 décembre 2026')).toBe(
      'La France et le Canada déconseillent tout voyage dans ce pays, sauf raison impérative (avis du 1 décembre 2026).',
    );
    expect(phraseDAlerte({ niveau: 'imperatif', selon: ['FR'] }, '17 juillet 2026', true)).toBe(
      'La France déconseille tout voyage dans cette région, sauf raison impérative (avis du 17 juillet 2026).',
    );
    expect(phraseDAlerte({ niveau: 'tout', selon: ['GB'] }, '14 janvier 2027')).toBe(
      'Le Royaume-Uni déconseille tout voyage dans ce pays (avis du 14 janvier 2027).',
    );
  });
});
