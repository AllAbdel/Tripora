import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { findDestination, type AvisEnDirect } from '@tripora/core';
import { queryClient } from '@/lib/cache';
import { useLangue } from '@/stores/langue';
import { AvisDeVoyage } from './AvisDeVoyage';

const villes = (...ids: string[]) => ids.map((id) => findDestination(id)!);

/** Ce que la fonction `avis` aurait rendu ce matin. */
const releve = (pays: AvisEnDirect['pays']) =>
  queryClient.setQueryData<AvisEnDirect>(['avis', 'gov-uk'], { releve: '2027-01-02', pays });

describe('l’avis officiel sur un voyage', () => {
  afterEach(() => {
    useLangue.setState({ preference: 'systeme' });
    queryClient.clear();
  });

  it('prévient quand le pays est déconseillé en entier, et mène à la page officielle', () => {
    useLangue.setState({ preference: 'fr' });
    render(<AvisDeVoyage destinations={villes('la-havane')} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cuba : voyage formellement déconseillé');
    expect(screen.getByRole('status')).toHaveTextContent('avis du 28 décembre 2026');
    expect(screen.getByRole('link', { name: 'Lire l’avis officiel' })).toHaveAttribute(
      'href',
      'https://www.diplomatie.gouv.fr/fr/information-par-pays/cuba/dernieres-minutes-et-alertes',
    );
  });

  it('mène à la page britannique dans les autres langues', () => {
    useLangue.setState({ preference: 'de' });
    render(<AvisDeVoyage destinations={villes('varadero')} />);
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://www.gov.uk/foreign-travel-advice/cuba');
  });

  it('ne le dit qu’une fois pour plusieurs villes du même pays', () => {
    render(<AvisDeVoyage destinations={villes('la-havane', 'varadero', 'cancun')} />);
    expect(screen.getAllByRole('status')).toHaveLength(1);
  });

  it('dit « sauf raison impérative », et quels pays l’écrivent', () => {
    useLangue.setState({ preference: 'fr' });
    render(<AvisDeVoyage destinations={villes('koweit')} />);
    const bandeau = screen.getByRole('status');
    expect(bandeau).toHaveTextContent('Koweït : voyage déconseillé');
    expect(bandeau).toHaveTextContent(
      'La France et le Canada déconseillent tout voyage dans ce pays, sauf raison impérative (avis du 1er décembre 2026).',
    );
  });

  it('parle de la région quand le reste du pays n’est pas visé', () => {
    render(<AvisDeVoyage destinations={villes('mascate', 'salalah')} />);
    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent('Salalah : voyage déconseillé');
    expect(screen.getByRole('status')).toHaveTextContent('dans cette région');
  });

  it('prévient d’un pays déconseillé depuis ce matin, avant toute mise à jour de Tripora', () => {
    releve({ TH: { adresse: 'thailand', niveau: 'tout', zones: [], jour: '2027-01-02' } });
    render(<AvisDeVoyage destinations={villes('bangkok')} />);
    expect(screen.getByRole('status')).toHaveTextContent('Thaïlande : voyage formellement déconseillé');
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://www.gov.uk/foreign-travel-advice/thailand');
  });

  it('laisse aux infos pratiques un pays dont une partie seulement est déconseillée', () => {
    releve({ TH: { adresse: 'thailand', niveau: 'zones', zones: ['south'], jour: '2027-01-02' } });
    const { container } = render(<AvisDeVoyage destinations={villes('bangkok')} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('se tait partout ailleurs, et tant que rien n’est choisi', () => {
    const { container, rerender } = render(<AvisDeVoyage destinations={villes('rome', 'mexico')} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<AvisDeVoyage destinations={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
