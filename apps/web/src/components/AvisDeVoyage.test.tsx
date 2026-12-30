import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { findDestination } from '@tripora/core';
import { useLangue } from '@/stores/langue';
import { AvisDeVoyage } from './AvisDeVoyage';

const villes = (...ids: string[]) => ids.map((id) => findDestination(id)!);

describe('l’avis officiel sur un voyage', () => {
  afterEach(() => useLangue.setState({ preference: 'systeme' }));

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

  it('se tait partout ailleurs, et tant que rien n’est choisi', () => {
    const { container, rerender } = render(<AvisDeVoyage destinations={villes('rome', 'mexico')} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<AvisDeVoyage destinations={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
