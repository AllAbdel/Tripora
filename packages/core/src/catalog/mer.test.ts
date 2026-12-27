import { describe, expect, it } from 'vitest';
import { findDestination } from './destinations.js';
import { destinationsAvecMer, merDuMois, moisDeBaignade, temperaturesDeLaMer } from './mer.js';

describe('la température de la mer', () => {
  it('donne douze mois vraisemblables, pour des destinations du catalogue', () => {
    expect(destinationsAvecMer().length).toBeGreaterThan(200);
    for (const id of destinationsAvecMer()) {
      expect(findDestination(id), id).toBeDefined();
      const mois = temperaturesDeLaMer(id)!;
      expect(mois, id).toHaveLength(12);
      for (const degres of mois) {
        expect(Number.isInteger(degres), id).toBe(true);
        expect(degres, id).toBeGreaterThanOrEqual(-2);
        expect(degres, id).toBeLessThanOrEqual(35);
      }
    }
  });

  it('suit les saisons de chaque hémisphère', () => {
    const moyenne = (mois: readonly number[]) => mois.reduce((total, degres) => total + degres, 0) / mois.length;
    for (const id of destinationsAvecMer()) {
      const { lat } = findDestination(id)!;
      if (Math.abs(lat) < 30) continue;
      const mois = temperaturesDeLaMer(id)!;
      const debutDAnnee = moyenne(mois.slice(0, 3));
      const finDEte = moyenne(mois.slice(6, 9));
      if (lat > 0) expect(finDEte, id).toBeGreaterThan(debutDAnnee);
      else expect(finDEte, id).toBeLessThan(debutDAnnee);
    }
  });

  it('dit juste là où l’on connaît la réponse', () => {
    // L'eau froide de l'Atlantique : la première source essayée, plus
    // grossière, annonçait 22 °C à Lisbonne en août.
    expect(merDuMois('lisbonne', 8)).toBe(19);
    expect(merDuMois('barcelone', 8)).toBe(25);
    expect(merDuMois('san-francisco', 8)).toBeLessThan(16);
    expect(moisDeBaignade('nice')).toEqual([6, 7, 8, 9, 10]);
    expect(moisDeBaignade('phuket')).toHaveLength(12);
    expect(moisDeBaignade('san-francisco')).toEqual([]);
  });

  it('se tait loin de la mer', () => {
    expect(temperaturesDeLaMer('prague')).toBeNull();
    expect(merDuMois('prague', 8)).toBeNull();
    expect(moisDeBaignade('prague')).toEqual([]);
    // Le lac Ontario n'est pas la mer.
    expect(temperaturesDeLaMer('toronto')).toBeNull();
  });
});
