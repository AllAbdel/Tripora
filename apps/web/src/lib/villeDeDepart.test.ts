import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Destination } from '@tripora/core';
import { chercherVilles } from './geocode';
import { trouverLeDepart } from './villeDeDepart';

vi.mock('./geocode', () => ({ chercherVilles: vi.fn(async () => []) }));

describe('la ville de départ tapée sur l’accueil', () => {
  beforeEach(() => vi.mocked(chercherVilles).mockClear());

  it('se trouve dans la liste, sans réseau', async () => {
    expect((await trouverLeDepart('  lyon '))?.name).toBe('Lyon');
    expect(chercherVilles).not.toHaveBeenCalled();
  });

  it('se cherche sur la carte sinon, avec les aéroports qui la desservent', async () => {
    vi.mocked(chercherVilles).mockResolvedValueOnce([
      { id: 'x', name: 'Villefranche-du-Test', country: 'France', lat: 45.99, lng: 4.72 } as Destination,
    ]);
    const depart = await trouverLeDepart('Villefranche-du-Test');
    expect(depart?.name).toBe('Villefranche-du-Test');
    expect(depart?.iata?.length).toBeGreaterThan(0);
  });

  it('reste vide quand rien n’est tapé ou trouvé', async () => {
    expect(await trouverLeDepart('  ')).toBeNull();
    expect(await trouverLeDepart('zzzzqqq')).toBeNull();
  });
});
