import { beforeAll, describe, expect, it } from 'vitest';
import { chargerLeDictionnaire, traduireTexte } from './traductionAuRendu';

/** Les phrases composées des langues qui passent par `motifsComposes.ts`. */
beforeAll(async () => {
  for (const langue of ['es', 'de', 'it', 'pt'] as const) expect(await chargerLeDictionnaire(langue)).toBe(true);
});

describe('les phrases composées', () => {
  it('accordent les nombres et traduisent mois et lieux', () => {
    expect(traduireTexte('es', '12 jours en juillet')).toBe('12 días en julio');
    expect(traduireTexte('es', '1 jour')).toBe('1 día');
    expect(traduireTexte('de', 'Départ de Paris')).toBe('Abfahrt ab Paris');
    expect(traduireTexte('it', 'Vous partez à Bali, à 12.373 km de Paris')).toBe('Parti per Bali, a 12.373 km da Parigi');
    expect(traduireTexte('pt', '· Bali · 12 jours à 4 personnes')).toBe('· Bali · 12 dias para 4 pessoas');
  });

  it('expliquent le classement morceau par morceau', () => {
    expect(traduireTexte('de', 'Elle devance le lot sur budget : 92/100 contre 88 en moyenne.')).toBe(
      'Vor den anderen bei Budget: 92/100 gegenüber 88 im Durchschnitt.',
    );
  });

  it('laissent le français entier plutôt qu’une moitié de phrase', () => {
    expect(traduireTexte('es', '3 choses que personne n’a traduites')).toBeNull();
    expect(traduireTexte('es', 'Une phrase inconnue.')).toBeNull();
  });
});
