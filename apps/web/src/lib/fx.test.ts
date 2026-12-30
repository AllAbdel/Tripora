import { afterEach, describe, expect, it, vi } from 'vitest';
import type { FxRates } from '@tripora/core';

const invoke = vi.hoisted(() => vi.fn());
vi.mock('./supabase', () => ({ supabase: { functions: { invoke } } }));

const { chargerTaux, devisesProposees } = await import('./fx');

const TAUX: FxRates = {
  base: 'EUR',
  date: '2026-09-04',
  // Relevé réel du 4 septembre 2026, réduit à ce dont les tests ont besoin.
  rates: { PLN: 4.3148, CHF: 0.9382, HUF: 394.28, USD: 1.1642 },
};

afterEach(() => invoke.mockReset());

describe('les taux du jour', () => {
  it('deux écrans qui les demandent ensemble partagent un seul appel', async () => {
    invoke.mockResolvedValue({ data: { base: 'EUR', date: '2026-09-04', rates: { USD: 1.16 } }, error: null });
    const [reglages, budget] = await Promise.all([chargerTaux(), chargerTaux()]);
    expect(invoke).toHaveBeenCalledTimes(1);
    expect(budget).toEqual(reglages);
    expect(budget).toMatchObject({ statut: 'ok', taux: { rates: { USD: 1.16 } } });
  });

  it('un échec ne se garde pas : la demande suivante repart', async () => {
    invoke.mockRejectedValueOnce(new Error('hors ligne'));
    expect(await chargerTaux()).toEqual({ statut: 'indisponible' });
    invoke.mockResolvedValueOnce({ data: { date: '2026-09-04', rates: { USD: 1.16, XXX: 0 } }, error: null });
    // Un taux nul diviserait par zéro : il ne passe pas.
    expect(await chargerTaux()).toMatchObject({ statut: 'ok', taux: { rates: { USD: 1.16 } } });
  });
});

describe('devises proposées à la saisie', () => {
  it('met la monnaie du pays en tête', () => {
    const codes = devisesProposees(TAUX, 'PLN').map((devise) => devise.code);
    expect(codes[0]).toBe('PLN');
    expect(codes[1]).toBe('EUR');
  });

  it('garde l’euro en tête quand on voyage dans la zone euro', () => {
    expect(devisesProposees(TAUX, 'EUR')[0]?.code).toBe('EUR');
  });

  it('ne propose que ce que la BCE publie ce jour-là', () => {
    const codes = devisesProposees(TAUX, undefined).map((devise) => devise.code);
    expect(codes.sort()).toEqual(['CHF', 'EUR', 'HUF', 'PLN', 'USD']);
  });

  it('ignore une monnaie locale que la BCE ne publie pas', () => {
    // Marrakech : pas de dirham dans les taux de référence, donc pas de
    // conversion — et surtout pas une entrée qui ferait croire le contraire.
    const codes = devisesProposees(TAUX, 'MAD').map((devise) => devise.code);
    expect(codes).not.toContain('MAD');
    expect(codes[0]).toBe('EUR');
  });

  it('se rabat sur l’euro seul quand les taux manquent', () => {
    expect(devisesProposees(null, 'PLN')).toEqual([
      { code: 'EUR', name: 'euro', symbol: '€' },
    ]);
  });

  it('ne propose jamais deux fois la même devise', () => {
    const codes = devisesProposees(TAUX, 'PLN').map((devise) => devise.code);
    expect(new Set(codes).size).toBe(codes.length);
  });
});
