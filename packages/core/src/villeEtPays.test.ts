import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from './index.js';
import { paysAPreciser, villeEtPays } from './villeEtPays.js';

describe('une ville et son pays', () => {
  it('écrit les deux quand ils diffèrent', () => {
    expect(villeEtPays({ name: 'Lisbonne', country: 'Portugal' })).toBe('Lisbonne, Portugal');
    expect(paysAPreciser({ name: 'Lisbonne', country: 'Portugal' })).toBe('Portugal');
  });

  it('ne se répète pas quand la destination est le pays', () => {
    expect(villeEtPays({ name: 'Singapour', country: 'Singapour' })).toBe('Singapour');
    expect(paysAPreciser({ name: 'Singapour', country: 'Singapour' })).toBeNull();
  });

  it('se passe d’un pays inconnu', () => {
    expect(villeEtPays({ name: 'Ushuaïa' })).toBe('Ushuaïa');
  });

  it('aucune destination du catalogue ne s’écrit deux fois', () => {
    for (const destination of DESTINATIONS) {
      const [ville, pays] = villeEtPays(destination).split(', ');
      expect(pays, destination.id).not.toBe(ville);
    }
  });
});
