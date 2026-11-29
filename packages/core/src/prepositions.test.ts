import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from './catalog/destinations.js';
import { ORIGINS } from './catalog/origins.js';
import { aLieu, deLieu, nomDuLieu } from './prepositions.js';

describe('« de » et « à » devant un lieu', () => {
  it('élide devant une voyelle, pas devant le h', () => {
    expect(deLieu('Alger')).toBe('d’Alger');
    expect(deLieu('Oslo')).toBe('d’Oslo');
    expect(deLieu('Édimbourg')).toBe('d’Édimbourg');
    expect(deLieu('Paris')).toBe('de Paris');
    expect(deLieu('Hambourg')).toBe('de Hambourg');
    expect(deLieu('York')).toBe('de York');
  });

  it('contracte l’article : du Caire, au Cap, des Sundarbans', () => {
    expect(deLieu('Le Cap')).toBe('du Cap');
    expect(aLieu('Le Cap')).toBe('au Cap');
    expect(deLieu('Les Sundarbans')).toBe('des Sundarbans');
    expect(aLieu('Les Sundarbans')).toBe('aux Sundarbans');
    expect(deLieu('La Havane')).toBe('de La Havane');
    expect(aLieu('La Havane')).toBe('à La Havane');
  });

  it('donne leur article aux îles, aux lacs, aux régions', () => {
    expect(aLieu('Île Maurice')).toBe('à l’île Maurice');
    expect(deLieu('Îles Lofoten')).toBe('des îles Lofoten');
    expect(aLieu('Lac de Côme')).toBe('au lac de Côme');
    expect(aLieu('Maldives')).toBe('aux Maldives');
    expect(aLieu('Crète — Héraklion')).toBe('en Crète — Héraklion');
    expect(aLieu('Costa Rica')).toBe('au Costa Rica');
    expect(deLieu('Açores')).toBe('des Açores');
  });

  it('part de tout un pays avec le bon article', () => {
    expect(deLieu('Maroc (tous les aéroports)')).toBe('du Maroc (tous les aéroports)');
    expect(deLieu('États-Unis (tous les aéroports)')).toBe('des États-Unis (tous les aéroports)');
    expect(deLieu('Algérie (tous les aéroports)')).toBe('d’Algérie (tous les aéroports)');
    expect(deLieu('France (tous les aéroports)')).toBe('de France (tous les aéroports)');
    for (const pays of ['Maroc', 'États-Unis', 'Algérie', 'France', 'Pays-Bas', 'Royaume-Uni']) {
      const nom = `${pays} (tous les aéroports)`;
      expect(nomDuLieu(deLieu(nom))).toBe(nom);
    }
  });

  it('ne laisse aucune faute sur les noms du carnet et des départs', () => {
    const noms = new Set([...DESTINATIONS.map((d) => d.name), ...ORIGINS.map((o) => o.name)]);
    for (const nom of noms) {
      const de = deLieu(nom);
      const a = aLieu(nom);
      expect(de, nom).not.toMatch(/^de (?:Le|Les) /u);
      expect(a, nom).not.toMatch(/^à (?:Le|Les) /u);
      // « de Alger » : l'élision oubliée, la faute que ce module corrige.
      expect(de, nom).not.toMatch(/^de [aeiouàâäéèêëîïôöûüùœæ]/iu);
    }
  });

  it('retrouve le nom derrière sa préposition, pour la traduction', () => {
    const noms = new Set([...DESTINATIONS.map((d) => d.name), ...ORIGINS.map((o) => o.name), 'Villa de Leyva']);
    for (const nom of noms) {
      expect(nomDuLieu(deLieu(nom)), nom).toBe(nom);
      expect(nomDuLieu(aLieu(nom)), nom).toBe(nom);
    }
    expect(nomDuLieu('ailleurs')).toBe('ailleurs');
  });
});
