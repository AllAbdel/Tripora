import { afterEach, describe, expect, it, vi } from 'vitest';
import { makeDiscovered } from '@tripora/core';

/**
 * Les pistes de l'IA côté écran : ce qu'on croit de la réponse du serveur, et
 * ce qu'une piste devient — la destination du catalogue qui est là, ou une
 * ville de la carte du monde au bon endroit.
 */

const invoke = vi.hoisted(() => vi.fn());
vi.mock('./supabase', () => ({ supabase: { functions: { invoke } } }));

const { demanderDesPistes, lireUnePiste } = await import('./ai');
const { destinationDuCatalogue, pisteDeconseillee, villeAuBonEndroit } = await import('./pistes');

const BONNE = {
  nom: 'Ella',
  pays: 'Sri Lanka',
  pourquoi: 'Des collines de thé, des randonnées faciles et un train de montagne parmi les plus beaux du monde.',
  wikipedia: 'en:Ella, Sri Lanka',
  url: 'https://en.wikipedia.org/wiki/Ella,_Sri_Lanka',
  description: 'Town in Uva Province, Sri Lanka',
  lat: 6.8753,
  lng: 81.0383,
  distanceKm: 8600,
};

afterEach(() => invoke.mockReset());

describe('lire une piste de l’IA', () => {
  it('garde une piste bien formée, telle quelle', () => {
    expect(lireUnePiste(BONNE)).toEqual(BONNE);
  });

  it('accepte une piste sans distance quand le départ n’était pas connu', () => {
    expect(lireUnePiste({ ...BONNE, distanceKm: null })?.distanceKm).toBeNull();
  });

  it('refuse un lien hors de Wikipédia, une position impossible ou un texte vide', () => {
    expect(lireUnePiste({ ...BONNE, url: 'https://exemple.com/wiki/Ella' })).toBeNull();
    expect(lireUnePiste({ ...BONNE, lat: 95 })).toBeNull();
    expect(lireUnePiste({ ...BONNE, distanceKm: -3 })).toBeNull();
    expect(lireUnePiste({ ...BONNE, pourquoi: '' })).toBeNull();
  });
});

describe('demander des pistes à l’IA', () => {
  it('envoie le départ, le groupe, l’envie et les pistes déjà vues, et compte les écartées', async () => {
    invoke.mockResolvedValue({
      data: {
        configured: true,
        pistes: [BONNE, { ...BONNE, url: 'javascript:alert(1)' }],
        ecartees: { inexistantes: 1, ambigues: 0, sansPosition: 0, pays: 2, doublons: 0 },
        provider: 'mistral',
      },
      error: null,
    });
    const etat = await demanderDesPistes({
      langue: 'fr',
      depart: { nom: 'Paris', lat: 48.8566, lng: 2.3522 },
      envie: 'thé et montagnes',
      groupe: 'friends',
      participants: 4,
      deja: ['Kandy'],
    });
    expect(invoke).toHaveBeenCalledWith('ai', {
      body: {
        task: 'pistes',
        input: {
          langue: 'fr',
          depart: { nom: 'Paris', lat: 48.8566, lng: 2.3522 },
          envie: 'thé et montagnes',
          groupe: 'friends',
          participants: 4,
          deja: ['Kandy'],
        },
      },
    });
    expect(etat).toEqual({ statut: 'ok', pistes: [BONNE], ecartees: 3, fournisseur: 'mistral' });
  });

  it('dit le quota et le silence du serveur, sans les confondre', async () => {
    const demande = { langue: 'fr', depart: null, envie: '', groupe: 'friends', participants: 2, deja: [] };
    invoke.mockResolvedValueOnce({ data: { configured: true, quotaExceeded: true, limit: 40 }, error: null });
    expect(await demanderDesPistes(demande)).toEqual({ statut: 'quota', limite: 40 });
    invoke.mockResolvedValueOnce({ data: null, error: new Error('réseau') });
    expect(await demanderDesPistes(demande)).toEqual({ statut: 'injoignable' });
  });
});

describe('ce qu’une piste devient', () => {
  it('près d’une destination du catalogue, c’est elle', () => {
    expect(destinationDuCatalogue({ lat: 38.71, lng: -9.14 })?.id).toBe('lisbonne');
  });

  it('loin de tout le catalogue, rien', () => {
    // Le milieu de l'Atlantique sud.
    expect(destinationDuCatalogue({ lat: -30, lng: -20 })).toBeNull();
  });

  it('sur la carte du monde, la ville au bon endroit, pas son homonyme', () => {
    const loin = makeDiscovered({ id: 'a', name: 'Valencia', country: 'Venezuela', countryCode: 'VE', lat: 10.16, lng: -68.0 });
    const bonne = makeDiscovered({ id: 'b', name: 'Valencia', country: 'Espagne', countryCode: 'ES', lat: 39.47, lng: -0.38 });
    expect(villeAuBonEndroit({ lat: 39.46, lng: -0.37 }, [loin, bonne])?.id).toBe('b');
    expect(villeAuBonEndroit({ lat: 45, lng: 5 }, [loin, bonne])).toBeNull();
  });
});

describe('une piste où l’on ne va pas', () => {
  const piste = (pays: string, lat: number, lng: number) => ({ pays, lat, lng });
  const TRINIDAD = [21.8022, -79.9847] as const;

  it('se reconnaît au nom du pays, écrit dans la langue de l’écran', () => {
    expect(pisteDeconseillee(piste('Cuba', ...TRINIDAD), null, 'fr')).toBe(true);
    expect(pisteDeconseillee(piste('arabie saoudite', 24.69, 46.72), null, 'fr')).toBe(true);
    expect(pisteDeconseillee(piste('Saudi-Arabien', 24.69, 46.72), null, 'de')).toBe(true);
    expect(pisteDeconseillee(piste('クウェート', 29.38, 47.99), null, 'ja')).toBe(true);
  });

  it('ou à la destination du catalogue qui est là, si le pays est écrit autrement', () => {
    expect(pisteDeconseillee(piste('République de Cuba', 23.1136, -82.3666), null, 'fr')).toBe(true);
    // Salalah est déconseillée, Mascate non : même pays.
    expect(pisteDeconseillee(piste('Oman', 17.0194, 54.0897), null, 'fr')).toBe(true);
    expect(pisteDeconseillee(piste('Oman', 23.588, 58.3829), null, 'fr')).toBe(false);
  });

  it('suit le relevé du jour', () => {
    const thaïlande = piste('Thaïlande', 18.7883, 98.9853);
    expect(pisteDeconseillee(thaïlande, null, 'fr')).toBe(false);
    const releve = (niveau: 'imperatif' | 'zones') => ({
      releve: '2027-01-02',
      pays: { TH: { adresse: 'thailand', niveau, zones: [], jour: '2027-01-02' } },
    });
    expect(pisteDeconseillee(thaïlande, releve('imperatif'), 'fr')).toBe(true);
    expect(pisteDeconseillee(thaïlande, releve('zones'), 'fr')).toBe(false);
  });

  it('laisse passer les autres', () => {
    expect(pisteDeconseillee(BONNE, null, 'fr')).toBe(false);
  });
});
