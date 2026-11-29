import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { findDestination, type DestinationScore } from '@tripora/core';
import { ProposalCard } from './ProposalCard';
import { usePasseports } from '@/stores/passeports';

const PARIS = { name: 'Paris', lat: 48.8566, lng: 2.3522 };

function note(destinationId: string): DestinationScore {
  return {
    destinationId,
    total: 72,
    factors: [],
    cost: {
      transportCents: 45_000,
      accommodationCents: 30_000,
      foodCents: 12_000,
      activitiesCents: 6_000,
      localTransportCents: 2_000,
      miscCents: 1_000,
      totalCents: 96_000,
      source: 'estimated',
      transportSource: 'estimated',
    },
    memberSatisfaction: [],
    summary: 'Une ville qui tient dans le budget.',
  };
}

function carte(destinationId: string) {
  return (
    <ProposalCard
      rank={1}
      destination={findDestination(destinationId)!}
      score={note(destinationId)}
      transport={[]}
      participants={2}
      membres={[]}
      depart={PARIS}
      paysDeDepart="France"
    />
  );
}

describe('la carte d’une proposition', () => {
  afterEach(() => usePasseports.setState({ passeports: [] }));

  it('prévient d’une démarche avant le départ : l’ESTA pour New York', async () => {
    render(carte('new-york'));
    expect(await screen.findByText('Autorisation électronique à demander')).toBeInTheDocument();
    // Sans passeport déclaré, la carte dit pour qui elle répond.
    expect(screen.getByText('Pour un passeport du pays de départ.')).toBeInTheDocument();
  });

  it('se tait quand il n’y a rien à faire : un Français à Berlin', async () => {
    render(carte('berlin'));
    // Laisser au tableau des visas le temps de se charger avant de conclure.
    await import('@tripora/core/visas');
    await new Promise((fin) => setTimeout(fin, 0));
    expect(screen.queryByText(/à demander|refusée/u)).not.toBeInTheDocument();
  });

  it('répond pour le passeport déclaré : un Algérien a besoin d’un visa pour Berlin', async () => {
    usePasseports.setState({ passeports: ['DZ'] });
    render(carte('berlin'));
    expect(await screen.findByText('Visa à demander au consulat')).toBeInTheDocument();
    expect(screen.queryByText('Pour un passeport du pays de départ.')).not.toBeInTheDocument();
  });
});
