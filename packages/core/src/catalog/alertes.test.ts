import { describe, expect, it } from 'vitest';
import { alerteDeVoyage, PAYS_DECONSEILLES, peutSeProposer } from './alertes.js';
import { selectCandidates } from './candidates.js';
import { DESTINATIONS, findDestination } from './destinations.js';
import type { TripConstraints } from '../types.js';

describe('les pays déconseillés en entier', () => {
  it('ne liste que des pays du catalogue, avec une date et deux pages officielles', () => {
    const codes = new Set(DESTINATIONS.map((destination) => destination.countryCode));
    for (const [code, { depuis, avis }] of Object.entries(PAYS_DECONSEILLES)) {
      expect(codes, code).toContain(code);
      expect(depuis, code).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
      expect(avis.fr, code).toMatch(/^https:\/\/www\.diplomatie\.gouv\.fr\/fr\//u);
      expect(avis.en, code).toMatch(/^https:\/\/www\.gov\.uk\/foreign-travel-advice\//u);
    }
  });

  it('répond par le code du pays, quelle que soit la casse', () => {
    expect(alerteDeVoyage('cu')?.depuis).toBe('2026-12-28');
    expect(alerteDeVoyage('FR')).toBeUndefined();
    expect(peutSeProposer(findDestination('la-havane')!)).toBe(false);
    expect(peutSeProposer(findDestination('carthagene')!)).toBe(true);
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
