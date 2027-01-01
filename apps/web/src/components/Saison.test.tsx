import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ARRETS, direLArret, type DatesDuVoyage } from '@tripora/core/saisons';
import { Saison } from './Saison';

const surPlace = (...jours: string[]): DatesDuVoyage => ({ jours, fixes: true });

describe('la saison d’une idée', () => {
  it('donne ses mois, et se tait quand elle vaut toute l’année', () => {
    const { container, rerender } = render(<Saison lieu={{ id: 'kiruna/aurores' }} dates={null} />);
    expect(container).toHaveTextContent('Saison : Septembre – mars');
    // Des mois déjà écrits dans la langue de la personne : rien à traduire.
    expect(container.querySelector('[translate="no"]')).toHaveTextContent('Septembre – mars');

    rerender(<Saison lieu={{ id: 'paris/louvre' }} dates={null} />);
    expect(container).toBeEmptyDOMElement();
  });

  // La table se vide à mesure que les chantiers finissent.
  it.skipIf(Object.keys(ARRETS).length === 0)('annonce un arrêt à qui part pendant qu’il dure', () => {
    const [id, [arret]] = Object.entries(ARRETS)[0]!;
    const { container, rerender } = render(<Saison lieu={{ id }} dates={surPlace(arret![0])} />);
    expect(container.textContent).toContain(`Arrêt annoncé : ${direLArret(arret!)}`);

    rerender(<Saison lieu={{ id }} dates={surPlace('2035-07-10')} />);
    expect(container).not.toHaveTextContent('Arrêt annoncé');
  });
});
