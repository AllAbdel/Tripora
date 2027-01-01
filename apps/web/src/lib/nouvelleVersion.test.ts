import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  estUnMorceauPerdu,
  laPageSEnVa,
  rechargerPourLaNouvelleVersion,
  surveillerLesNouvellesVersions,
} from './nouvelleVersion';

const recharger = vi.fn();

beforeEach(() => {
  sessionStorage.clear();
  recharger.mockReset();
  vi.stubGlobal('location', { ...window.location, reload: recharger });
});

afterEach(() => vi.unstubAllGlobals());

describe('une nouvelle version publiée pendant que la page était ouverte', () => {
  it('reconnaît un morceau de code introuvable, dans chaque navigateur', () => {
    // Le message relevé en production, sur /conditions.
    expect(
      estUnMorceauPerdu(new TypeError('Failed to fetch dynamically imported module: https://tripora-3rg.pages.dev/assets/Conditions-DfWGkcjC.js')),
    ).toBe(true);
    expect(estUnMorceauPerdu(new TypeError('Importing a module script failed.'))).toBe(true);
    expect(estUnMorceauPerdu(new Error('error loading dynamically imported module'))).toBe(true);
    expect(estUnMorceauPerdu(new Error('Cannot read properties of undefined'))).toBe(false);
    expect(estUnMorceauPerdu(undefined)).toBe(false);
  });

  it('recharge une fois, pas deux de suite : pas de boucle si le fichier manque vraiment', () => {
    expect(rechargerPourLaNouvelleVersion(1_000_000)).toBe(true);
    expect(recharger).toHaveBeenCalledTimes(1);
    expect(rechargerPourLaNouvelleVersion(1_030_000)).toBe(false);
    expect(recharger).toHaveBeenCalledTimes(1);
    // Une minute plus tard, une autre publication peut à nouveau recharger.
    expect(rechargerPourLaNouvelleVersion(1_070_000)).toBe(true);
    expect(recharger).toHaveBeenCalledTimes(2);
  });

  it('sait que la page s’en va dès qu’elle se recharge, et n’y croit plus après dix secondes', () => {
    expect(rechargerPourLaNouvelleVersion(2_000_000)).toBe(true);
    expect(laPageSEnVa(2_000_500)).toBe(true);
    expect(laPageSEnVa(2_010_000)).toBe(false);
  });

  it('ne recharge pas quand on est en train de partir : ce serait annuler le lien suivi', () => {
    surveillerLesNouvellesVersions();
    window.dispatchEvent(new Event('beforeunload'));
    // Les chargements annulés par le départ se signalent comme des morceaux perdus.
    expect(rechargerPourLaNouvelleVersion(Date.now() + 200)).toBe(false);
    expect(recharger).not.toHaveBeenCalled();
    // Resté sur la page (un téléchargement, par exemple) : le remède revient.
    expect(rechargerPourLaNouvelleVersion(Date.now() + 11_000)).toBe(true);
  });
});
