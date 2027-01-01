import { describe, expect, it } from 'vitest';
import { BAIGNADES, SEUIL_DE_PLAGE_C } from '@tripora/core/saisons';
import { climatDe } from './pagesPubliques';

/** « 5-10 » : les mois, le premier et le dernier compris, qui peuvent enjamber le nouvel an. */
function moisDe(saison: string): number[] {
  const [premier, dernier] = saison.split('-').map(Number);
  const combien = ((dernier! - premier! + 12) % 12) + 1;
  return Array.from({ length: combien }, (_, i) => ((premier! - 1 + i) % 12) + 1).sort((a, b) => a - b);
}

describe('la saison des plages', () => {
  // La table est écrite à la main pour rester légère dans l'application : ce
  // test la tient d'accord avec les relevés de climat du site.
  it.each(Object.entries(BAIGNADES))('%s suit la chaleur de ses après-midi', (id, saison) => {
    const chauds = climatDe(id.split('/')[0]!).flatMap(({ avgHighC }, i) =>
      avgHighC >= SEUIL_DE_PLAGE_C ? [i + 1] : [],
    );
    expect(moisDe(saison)).toEqual(chauds);
  });
});
