import { afterEach, describe, expect, it, vi } from 'vitest';
import { findDestination, type AvisEnDirect } from '@tripora/core';

/**
 * Le relevé des avis officiels côté écran : ce qu'on croit de la réponse du
 * serveur, et les destinations qu'il suspend.
 */

const invoke = vi.hoisted(() => vi.fn());
vi.mock('./supabase', () => ({ supabase: { functions: { invoke } } }));

const { chargerLesAvis, destinationsSuspendues, lireLeReleve } = await import('./avis');

const REPONSE = {
  releve: '2027-01-02T07:10:00.000Z',
  pays: {
    cuba: { niveau: 'tout', zones: ['whole-country'], jour: '2026-12-28' },
    thailand: { niveau: 'zones', zones: ['south', 'cambodia-border'], jour: '2026-12-18' },
  },
};

afterEach(() => invoke.mockReset());

describe('lire le relevé des avis', () => {
  it('garde un relevé bien formé', () => {
    expect(lireLeReleve(REPONSE)).toEqual(REPONSE);
  });

  it('refuse tout dès qu’une ligne surprend : ce pays passerait pour sûr', () => {
    const avec = (cuba: unknown) => ({ ...REPONSE, pays: { ...REPONSE.pays, cuba } });
    expect(lireLeReleve(avec({ niveau: 'rouge', zones: [], jour: '2026-12-28' }))).toBeNull();
    expect(lireLeReleve(avec({ niveau: 'tout', zones: 'tout', jour: '2026-12-28' }))).toBeNull();
    expect(lireLeReleve(avec({ niveau: 'tout', zones: [], jour: 'hier' }))).toBeNull();
    expect(lireLeReleve(avec(null))).toBeNull();
  });

  it('refuse une réponse vide ou une erreur', () => {
    for (const brut of [undefined, null, {}, { error: 'indisponible' }, { releve: '2027-01-02' }, 'non']) {
      expect(lireLeReleve(brut)).toBeNull();
    }
  });
});

describe('charger les avis', () => {
  it('range le relevé par code de pays', async () => {
    invoke.mockResolvedValue({ data: REPONSE, error: null });
    const avis = await chargerLesAvis();
    expect(invoke).toHaveBeenCalledWith('avis', { body: {} });
    expect(avis.releve).toBe('2027-01-02');
    expect(avis.pays.CU).toMatchObject({ adresse: 'cuba', niveau: 'tout' });
    expect(avis.pays.TH).toMatchObject({ adresse: 'thailand', niveau: 'zones' });
    expect(avis.pays.IT).toBeUndefined();
  });

  it('échoue plutôt que de rendre un relevé vide : le précédent reste affiché', async () => {
    invoke.mockResolvedValue({ data: null, error: new Error('503') });
    await expect(chargerLesAvis()).rejects.toThrow();
    invoke.mockResolvedValue({ data: { releve: '2027-01-02', pays: 'aucun' }, error: null });
    await expect(chargerLesAvis()).rejects.toThrow();
  });
});

describe('les destinations suspendues', () => {
  const direct: AvisEnDirect = {
    releve: '2027-01-02',
    pays: {
      TH: { adresse: 'thailand', niveau: 'imperatif', zones: [], jour: '2027-01-02' },
      MX: { adresse: 'mexico', niveau: 'zones', zones: ['sinaloa'], jour: '2027-01-02' },
    },
  };

  it('sont celles d’un pays déconseillé en entier depuis le relevé', () => {
    const suspendues = destinationsSuspendues(direct);
    expect(suspendues).toContain('bangkok');
    expect(suspendues).toContain('la-havane');
    expect(suspendues).not.toContain('cancun');
    expect(suspendues.every((id) => findDestination(id))).toBe(true);
  });

  it('ne sont jamais déduites sans relevé', () => {
    expect(destinationsSuspendues(null)).toEqual([]);
  });
});
