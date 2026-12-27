import { describe, expect, it } from 'vitest';
import type { TripSummary } from './trips';
import { compteARebours, estPasse, voyageEnVedette } from './resumeDuVoyage';

const AUJOURDHUI = '2026-12-27';
const voyage = (id: string, startDate: string | null = null, endDate: string | null = null): TripSummary => ({
  id, startDate, endDate,
  title: id, status: 'planned', participants: 4, destinationName: null, destinationCountryCode: null,
  coverImageUrl: null, createdAt: '2026-12-01T10:00:00.000Z', localOnly: true,
});

describe('le voyage mis en avant sur Mes trips', () => {
  it('est le prochain départ, même s’il a été créé en dernier ou épinglé ailleurs', () => {
    const trips = [voyage('sans-dates'), voyage('ete', '2027-07-01', '2027-07-10'), voyage('janvier', '2027-01-20', '2027-01-24')];
    expect(voyageEnVedette(trips, AUJOURDHUI)?.id).toBe('janvier');
  });

  it('est celui qu’on vit, tant qu’on y est', () => {
    const trips = [voyage('janvier', '2027-01-20', '2027-01-24'), voyage('noel', '2026-12-24', '2026-12-28')];
    expect(voyageEnVedette(trips, AUJOURDHUI)?.id).toBe('noel');
  });

  it('n’est jamais un voyage fini', () => {
    const passe = voyage('passe', '2026-05-01', '2026-05-04');
    expect(estPasse(passe, AUJOURDHUI)).toBe(true);
    expect(voyageEnVedette([passe], AUJOURDHUI)).toBeNull();
    expect(voyageEnVedette([passe, voyage('sans-dates')], AUJOURDHUI)?.id).toBe('sans-dates');
  });

  it('compte les jours, et se tait sans dates', () => {
    expect(compteARebours(voyage('a', '2027-01-20', '2027-01-24'), AUJOURDHUI)).toBe('Départ dans 24 jours');
    expect(compteARebours(voyage('b', '2026-12-28', '2026-12-30'), AUJOURDHUI)).toBe('Départ demain');
    expect(compteARebours(voyage('c', '2026-12-26', '2026-12-30'), AUJOURDHUI)).toBe('Jour 2 sur 5');
    expect(compteARebours(voyage('d'), AUJOURDHUI)).toBeNull();
  });
});
