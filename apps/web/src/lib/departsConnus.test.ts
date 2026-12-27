import { describe, expect, it } from 'vitest';
import { DEPARTS_CONNUS, departsConnus } from './departsConnus';

describe('les villes de départ montrées d’office', () => {
  it('sont toutes dans le catalogue, dans chaque langue', () => {
    for (const [langue, noms] of Object.entries(DEPARTS_CONNUS)) {
      const trouvees = departsConnus(langue as keyof typeof DEPARTS_CONNUS).map((ville) => ville.name);
      expect(trouvees, langue).toEqual([...noms]);
    }
  });
});
