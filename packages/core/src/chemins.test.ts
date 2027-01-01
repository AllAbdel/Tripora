import { describe, expect, it } from 'vitest';
import { cheminAuSol, cheminEnFerry, memeRive, terreDe } from './chemins.js';
import { LIGNES_DE_FERRY, PASSAGES, RELAIS, SANS_GARE, TERRES } from './catalog/mers.js';
import { findDestination } from './catalog/destinations.js';
import { ORIGINS } from './catalog/origins.js';
import type { Place } from './types.js';

const ville = (nom: string): Place => {
  const trouvee = ORIGINS.find((place) => place.name === nom);
  if (!trouvee) throw new Error(`« ${nom} » n'est pas une ville de départ`);
  return trouvee;
};
const lieu = (id: string) => {
  const trouvee = findDestination(id);
  if (!trouvee) throw new Error(`« ${id} » n'est pas une destination`);
  return trouvee;
};
const km = (depart: string, arrivee: string) => Math.round(cheminAuSol(ville(depart), lieu(arrivee))?.km ?? NaN);

describe('terreDe — sur quelle terre on se trouve', () => {
  it('reconnaît les îles sans pont, et elles seules', () => {
    for (const [id, terre] of [
      ['ajaccio', 'corse'], ['cagliari', 'sardaigne'], ['palerme', 'sicile'], ['majorque', 'majorque'],
      ['mykonos', 'mykonos'], ['dublin', 'irlande'], ['londres', 'grande-bretagne'], ['reykjavik', 'islande'],
      ['bali', 'bali'], ['jeju', 'jeju'], ['sapporo', 'hokkaido'], ['tokyo', 'japon'], ['koh-samui', 'koh-samui'],
    ] as const) {
      expect(terreDe(lieu(id)), id).toBe(terre);
    }
  });

  it('laisse sur le continent les îles où mène un pont, et les ports d’en face', () => {
    for (const id of ['djerba', 'bahrein', 'singapour', 'phuket', 'penang', 'key-west', 'copenhague', 'tanger', 'athenes', 'split']) {
      expect(terreDe(lieu(id)), id).toBe('continent');
    }
    expect(terreDe(lieu('skye'))).toBe('grande-bretagne');
  });
});

describe('cheminAuSol — la route, sans traverser la mer', () => {
  it('garde la ligne droite quand rien ne barre le chemin', () => {
    expect(cheminAuSol(ville('Lyon'), lieu('berlin'))).toMatchObject({ detour: false, passages: [], train: true });
  });

  it('ne trouve aucune route vers une île sans pont ni tunnel', () => {
    for (const [depart, arrivee] of [
      ['Nice', 'ajaccio'], ['Barcelone', 'majorque'], ['Athènes', 'mykonos'], ['Londres', 'dublin'], ['Paris', 'reykjavik'],
    ] as const) {
      expect(cheminAuSol(ville(depart), lieu(arrivee)), `${depart} → ${arrivee}`).toBeNull();
    }
  });

  it('ne traverse ni la Méditerranée, ni les frontières fermées', () => {
    expect(cheminAuSol(ville('Paris'), lieu('hammamet'))).toBeNull();
    expect(cheminAuSol(ville('Marseille'), lieu('alger'))).toBeNull();
    expect(cheminAuSol(ville('Fès'), lieu('oran'))).toBeNull();
  });

  it('contourne l’Adriatique, la Baltique et le golfe du Lion', () => {
    expect(km('Bari et les Pouilles', 'dubrovnik')).toBeGreaterThan(1100);
    expect(km('Stockholm', 'helsinki')).toBeGreaterThan(1300);
    expect(km('Marseille', 'barcelone')).toBeLessThan(420);
  });

  it('passe par le tunnel, le détroit et les ferries que prennent les cars', () => {
    const passages = (depart: string, arrivee: string) =>
      cheminAuSol(ville(depart), lieu(arrivee))?.passages.map(({ de, a }) => [de, a].sort().join('–'));
    expect(passages('Paris', 'londres')).toEqual(['coquelles–folkestone']);
    expect(passages('Rome', 'palerme')).toEqual(['messine–reggio']);
    expect(passages('Madrid', 'tanger')).toEqual(['algesiras–tanger']);
    expect(passages('Tokyo', 'sapporo')).toEqual(['aomori–hakodate']);
  });

  it('dit où les trains ne passent pas', () => {
    expect(cheminAuSol(ville('Paris'), lieu('londres'))?.train).toBe(true);
    expect(cheminAuSol(ville('Tokyo'), lieu('sapporo'))?.train).toBe(true);
    expect(cheminAuSol(ville('Madrid'), lieu('tanger'))?.train).toBe(false);
  });
});

describe('cheminEnFerry — la ligne qui raccourcit le plus le trajet', () => {
  it('embarque au bon port', () => {
    const ports = (depart: string, arrivee: string) => {
      const ferry = cheminEnFerry(ville(depart), lieu(arrivee));
      return ferry && `${ferry.depuis} → ${ferry.vers}`;
    };
    expect(ports('Nice', 'ajaccio')).toBe('Nice → Ajaccio');
    expect(ports('Madrid', 'ibiza')).toBe('Valence → Ibiza');
    expect(ports('Rennes', 'jersey')).toBe('Saint-Malo → Jersey');
    expect(ports('Athènes', 'mykonos')).toBe('Le Pirée → Mykonos');
    expect(ports('Helsinki', 'tallinn')).toBe('Helsinki → Tallinn');
  });

  it('ne propose rien quand le port est trop loin, ou qu’aucune ligne n’existe', () => {
    expect(cheminEnFerry(ville('Varsovie'), lieu('madere'))).toBeNull();
    expect(cheminEnFerry(ville('Lyon'), lieu('berlin'))).toBeNull();
  });
});

describe('memeRive — voisin, ou seulement proche', () => {
  it('ne prend pas Jersey pour une voisine de Cherbourg', () => {
    const cherbourg = { lat: 49.64, lng: -1.62 };
    expect(memeRive(cherbourg, lieu('jersey'))).toBe(false);
    expect(memeRive(cherbourg, ville('Caen'))).toBe(true);
  });
});

describe('les tables des mers', () => {
  it('posent chaque relais sur la terre qu’il annonce', () => {
    for (const [nom, [lat, lng, terre]] of Object.entries(RELAIS)) expect(terreDe({ lat, lng }), nom).toBe(terre);
  });

  it('ne relient par ferry que des rives qu’une route ne joint pas tout droit', () => {
    for (const [[de, latDe, lngDe], [a, latA, lngA]] of LIGNES_DE_FERRY) {
      expect(memeRive({ lat: latDe, lng: lngDe }, { lat: latA, lng: lngA }), `${de} → ${a}`).toBe(false);
    }
  });

  it('ne répètent aucune ligne, dans un sens ou dans l’autre', () => {
    const lignes = LIGNES_DE_FERRY.map((ligne) => ligne.map(([nom]) => nom).sort().join(' – '));
    expect(new Set(lignes).size).toBe(lignes.length);
  });

  it('ne citent que des terres et des destinations qui existent', () => {
    expect(new Set(TERRES.map(([nom]) => nom)).size).toBe(TERRES.length);
    for (const id of SANS_GARE) expect(findDestination(id), id).toBeDefined();
    for (const { de, a } of PASSAGES) expect(RELAIS[de] && RELAIS[a]).toBeDefined();
  });
});
