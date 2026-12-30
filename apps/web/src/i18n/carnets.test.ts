import { describe, expect, it } from 'vitest';
import { ACTIVITES } from '@tripora/core/activites';
import { normaliser } from './moteur';

/**
 * Les carnets des autres langues que l'anglais (`carnet-<code>.ts`), sur le
 * modèle de `carnet-en.test.ts` : chaque fichier présent doit couvrir tout le
 * catalogue, et rien que lui.
 */
const CARNETS = import.meta.glob<{
  NOMS_ET_RESUMES: Readonly<Record<string, readonly [string, string]>>;
  phrasesDuCarnet: () => Record<string, string>;
}>(['./carnet-*.ts', '!./carnet-en.ts', '!./*.test.ts'], { eager: true });

const connues = new Set(ACTIVITES.map((activite) => activite.id));

describe.each(Object.entries(CARNETS))('le carnet %s', (_, carnet) => {
  it('ne traduit que des activités qui existent', () => {
    expect(Object.keys(carnet.NOMS_ET_RESUMES).filter((id) => !connues.has(id))).toEqual([]);
  });

  it('traduit toutes les activités du catalogue', () => {
    expect(ACTIVITES.filter((activite) => !carnet.NOMS_ET_RESUMES[activite.id]).map((a) => a.id)).toEqual([]);
  });

  it('rattache chaque traduction au français du catalogue, sans champ vide', () => {
    const phrases = carnet.phrasesDuCarnet();
    const batur = ACTIVITES.find((activite) => activite.id === 'bali/batur')!;
    expect(phrases[batur.nom]).toBe(carnet.NOMS_ET_RESUMES['bali/batur']![0]);
    for (const [id, [nom, resume]] of Object.entries(carnet.NOMS_ET_RESUMES)) {
      expect(nom.trim(), id).not.toBe('');
      expect(resume.trim(), id).not.toBe('');
      expect(`${nom}${resume}`, id).not.toMatch(/["«»]/u);
    }
  });

  it('rend à chaque activité sa propre traduction', () => {
    // L'application traduit par phrase française : deux lieux au même nom se
    // partagent une traduction, et le Kunsthaus de Zurich devenait celui de
    // Graz en japonais. Un même nom n'est permis que pour une même traduction.
    const phrases = carnet.phrasesDuCarnet();
    const confondues = ACTIVITES.filter(({ id, nom, resume }) => {
      const [nomTraduit, resumeTraduit] = carnet.NOMS_ET_RESUMES[id]!;
      return phrases[normaliser(nom)] !== nomTraduit || phrases[normaliser(resume)] !== resumeTraduit;
    });
    expect(confondues.map((activite) => activite.id)).toEqual([]);
  });
});

it('l’espagnol a son carnet', () => {
  expect(Object.keys(CARNETS)).toContain('./carnet-es.ts');
});
