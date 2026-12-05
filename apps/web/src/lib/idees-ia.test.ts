import { afterEach, describe, expect, it, vi } from 'vitest';

/**
 * Les idées de l'IA, côté écran : ce qu'on croit de la réponse du serveur.
 *
 * Le serveur a déjà vérifié chaque lieu sur Wikipédia ; l'écran relit quand
 * même tout, et laisse de côté ce qui ne tiendrait pas — une adresse qui ne
 * mène pas à Wikipédia, une position impossible, un texte vide.
 */

const invoke = vi.hoisted(() => vi.fn());
vi.mock('./supabase', () => ({ supabase: { functions: { invoke } } }));

const { demanderDesIdees, lireUneIdee } = await import('./ai');

const BONNE = {
  nom: 'LX Factory',
  axe: 'shopping',
  pourquoi: 'Une ancienne usine reconvertie en rue de boutiques, de cafés et de librairies.',
  wikipedia: 'en:LX Factory',
  url: 'https://en.wikipedia.org/wiki/LX_Factory',
  description: 'Creative hub in Lisbon',
  lat: 38.7036,
  lng: -9.1784,
  distanceKm: 3.8,
};

afterEach(() => invoke.mockReset());

describe('lire une idée de l’IA', () => {
  it('garde une idée bien formée, telle quelle', () => {
    expect(lireUneIdee(BONNE)).toEqual(BONNE);
  });

  it('refuse un lien qui ne mène pas à Wikipédia', () => {
    expect(lireUneIdee({ ...BONNE, url: 'https://exemple.com/wiki/LX' })).toBeNull();
    expect(lireUneIdee({ ...BONNE, url: 'javascript:alert(1)' })).toBeNull();
    expect(lireUneIdee({ ...BONNE, url: 'http://en.wikipedia.org/wiki/LX_Factory' })).toBeNull();
  });

  it('refuse une position impossible ou une distance absurde', () => {
    expect(lireUneIdee({ ...BONNE, lat: 123 })).toBeNull();
    expect(lireUneIdee({ ...BONNE, lng: 'nord' })).toBeNull();
    expect(lireUneIdee({ ...BONNE, distanceKm: 900 })).toBeNull();
  });

  it('refuse un texte vide, et ramène une envie inconnue à la culture', () => {
    expect(lireUneIdee({ ...BONNE, pourquoi: ' ' })).toBeNull();
    expect(lireUneIdee({ ...BONNE, axe: 'hipster' })?.axe).toBe('culture');
  });
});

describe('demander des idées à l’IA', () => {
  it('envoie la destination, la langue et le carnet, et compte les idées écartées', async () => {
    invoke.mockResolvedValue({
      data: {
        configured: true,
        idees: [BONNE, { ...BONNE, url: 'https://ailleurs.example/x' }],
        ecartees: { inexistantes: 2, ambigues: 0, sansPosition: 1, tropLoin: 1, doublons: 0 },
        provider: 'mistral',
      },
      error: null,
    });
    const etat = await demanderDesIdees('lisbonne', 'fr', ['Tour de Belém', 'en:Belém Tower']);
    expect(invoke).toHaveBeenCalledWith('ai', {
      body: { task: 'idees', input: { destinationId: 'lisbonne', langue: 'fr', deja: ['Tour de Belém', 'en:Belém Tower'] } },
    });
    expect(etat).toEqual({ statut: 'ok', idees: [BONNE], ecartees: 4, fournisseur: 'mistral' });
  });

  it('dit le quota, l’indisponibilité et le silence du serveur, sans les confondre', async () => {
    invoke.mockResolvedValueOnce({ data: { configured: true, quotaExceeded: true, limit: 40 }, error: null });
    expect(await demanderDesIdees('lisbonne', 'fr', [])).toEqual({ statut: 'quota', limite: 40 });

    invoke.mockResolvedValueOnce({ data: { configured: true, unavailable: true }, error: null });
    expect(await demanderDesIdees('lisbonne', 'fr', [])).toEqual({ statut: 'indisponible' });

    invoke.mockResolvedValueOnce({ data: null, error: new Error('réseau') });
    expect(await demanderDesIdees('lisbonne', 'fr', [])).toEqual({ statut: 'injoignable' });

    invoke.mockResolvedValueOnce({ data: { configured: false }, error: null });
    expect(await demanderDesIdees('lisbonne', 'fr', [])).toEqual({ statut: 'non-configure' });
  });

  it('n’envoie pas plus de soixante titres', async () => {
    invoke.mockResolvedValue({ data: { configured: true, idees: [], ecartees: {} }, error: null });
    await demanderDesIdees('lisbonne', 'fr', Array.from({ length: 90 }, (_, i) => `Lieu ${i}`));
    expect(invoke.mock.calls[0]![1].body.input.deja).toHaveLength(60);
  });
});
