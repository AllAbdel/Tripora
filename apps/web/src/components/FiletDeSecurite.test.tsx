import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { FiletDeSecurite } from './FiletDeSecurite';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function Casse(): never {
  throw new Error('Écran cassé');
}

describe('le filet de sécurité', () => {
  it('remplace un écran qui plante par une sortie, au lieu d’une page blanche', () => {
    // React journalise l'erreur rattrapée : on la tait pour garder la sortie lisible.
    const console_ = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(
      <FiletDeSecurite>
        <Casse />
      </FiletDeSecurite>,
    );
    expect(screen.getByRole('heading', { name: 'Cet écran a rencontré un problème' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Recharger' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Revenir à mes voyages' })).toBeInTheDocument();
    console_.mockRestore();
  });

  it('laisse passer un écran qui marche', () => {
    render(
      <FiletDeSecurite>
        <p>Tout va bien</p>
      </FiletDeSecurite>,
    );
    expect(screen.getByText('Tout va bien')).toBeInTheDocument();
  });

  it('attend au lieu de s’excuser quand la page se recharge pour une nouvelle version', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.useFakeTimers();
    sessionStorage.clear();
    const recharger = vi.fn();
    vi.stubGlobal('location', { ...window.location, reload: recharger });
    function MorceauPerdu(): never {
      throw new TypeError('Failed to fetch dynamically imported module: /assets/Conditions-DfWGkcjC.js');
    }
    // Une fois la page en route, Vite rend un module vide, et React trébuche dessus.
    function ModuleVide(): never {
      throw new TypeError("Cannot read properties of undefined (reading 'default')");
    }
    const probleme = () => screen.queryAllByRole('heading', { name: 'Cet écran a rencontré un problème' });

    render(<FiletDeSecurite><MorceauPerdu /></FiletDeSecurite>);
    expect(recharger).toHaveBeenCalledTimes(1);
    render(<FiletDeSecurite><ModuleVide /></FiletDeSecurite>);
    expect(recharger).toHaveBeenCalledTimes(1);
    expect(probleme()).toHaveLength(0);
    expect(screen.getAllByLabelText('Chargement')).toHaveLength(2);

    // La page n'est jamais partie : on rend la main plutôt que de tourner sans fin.
    act(() => vi.advanceTimersByTime(10_000));
    expect(probleme()).toHaveLength(2);
  });
});
