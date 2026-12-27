import { afterEach, describe, expect, it } from 'vitest';
import { direLaDuree, dureeDans, formatDuree, formatTempsDeTrajet } from './duree.js';
import { reglerLaRegion, REGION_PAR_DEFAUT } from './regional.js';

describe('dire une durée', () => {
  it('dit les heures rondes sans minutes', () => {
    expect(direLaDuree(3)).toBe('3 h');
    expect(direLaDuree(1)).toBe('1 h');
  });

  it('dit les demies en minutes', () => {
    expect(direLaDuree(1.5)).toBe('1 h 30');
    expect(direLaDuree(2.25)).toBe('2 h 15');
    expect(direLaDuree(3.75)).toBe('3 h 45');
  });

  it('passe aux jours au-delà d’une nuit sur place', () => {
    // Le trek du Rinjani dure trente-six heures : « 36 h » ne se lit pas.
    expect(direLaDuree(36)).toBe('2 jours');
    expect(direLaDuree(24)).toBe('1 jour');
    expect(direLaDuree(48)).toBe('2 jours');
  });

  it('dit une demi-heure en minutes seules', () => {
    expect(direLaDuree(0.5)).toBe('30 min');
  });

  it('ne produit jamais « 0 h » ni de minutes à rallonge', () => {
    for (let heures = 0.5; heures <= 48; heures += 0.25) {
      const dit = direLaDuree(heures);
      expect(dit, String(heures)).not.toMatch(/^0 h/u);
      expect(dit, String(heures)).not.toMatch(/\d{3,}/u);
    }
  });
});

describe('écrire une durée dans la langue de la personne', () => {
  afterEach(() => reglerLaRegion(REGION_PAR_DEFAUT));
  // `Intl` sépare le nombre de son unité par une espace insécable, selon les langues.
  const simple = (texte: string) => texte.replace(/\s/gu, ' ');

  it('garde la façon française', () => {
    expect(formatDuree(1.5)).toBe('1 h 30');
    expect(formatDuree(36)).toBe('2 jours');
  });

  it('suit chaque langue, sans « h » français', () => {
    expect(simple(dureeDans('en-US', 90))).toBe('1 hr 30 min');
    expect(simple(dureeDans('de-DE', 90))).toBe('1 Std. 30 Min.');
    expect(simple(dureeDans('ru-RU', 240))).toBe('4 ч');
    expect(simple(dureeDans('ja-JP', 90))).toBe('1 時間 30 分');
    expect(simple(dureeDans('ar', 90))).toMatch(/س .+ د$/u);
  });

  it('passe aux jours, et reste en minutes sous l’heure', () => {
    expect(simple(dureeDans('es-ES', 48 * 60))).toBe('2 días');
    expect(simple(dureeDans('en-US', 24 * 60))).toBe('1 day');
    expect(simple(dureeDans('it-IT', 45))).toBe('45 min');
  });

  it('suit le réglage en cours', () => {
    reglerLaRegion({ locale: 'de-DE' });
    expect(simple(formatDuree(4))).toBe('4 Std.');
  });

  it('garde les heures d’un long trajet, même au-delà d’un jour', () => {
    // Un aller-retour en car de trente et une heures n'est pas « 1 jour ».
    expect(formatTempsDeTrajet(31 * 60 + 5)).toBe('31 h 05');
    expect(formatTempsDeTrajet(45)).toBe('45 min');
    reglerLaRegion({ locale: 'es-ES' });
    expect(simple(formatTempsDeTrajet(31 * 60 + 5))).toBe('31 h 5 min');
  });

  it('arrondit sans jamais écrire soixante minutes', () => {
    expect(direLaDuree(1.999)).toBe('2 h');
    expect(simple(dureeDans('en-US', 119.9))).toBe('2 hr');
  });
});
