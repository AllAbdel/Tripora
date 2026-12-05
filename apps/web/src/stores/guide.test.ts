import { beforeEach, describe, expect, it } from 'vitest';
import { useGuide } from './guide';

beforeEach(() => {
  localStorage.clear();
  useGuide.setState({ phase: null });
});

describe('le guide : l’accueil de Plumio, puis la visite', () => {
  it('reste fermé tant qu’on ne le demande pas', () => {
    expect(useGuide.getState().phase).toBeNull();
  });

  it('s’ouvre par l’accueil, passe à la visite, puis se ferme', () => {
    useGuide.getState().ouvrir();
    expect(useGuide.getState().phase).toBe('accueil');
    useGuide.getState().commencerLaVisite();
    expect(useGuide.getState().phase).toBe('visite');
    useGuide.getState().fermer();
    expect(useGuide.getState().phase).toBeNull();
  });

  it('ne retient rien sur l’appareil : relancé, il repart du début', () => {
    useGuide.getState().ouvrir();
    useGuide.getState().fermer();
    expect(localStorage.length).toBe(0);
    useGuide.getState().ouvrir();
    expect(useGuide.getState().phase).toBe('accueil');
  });
});
