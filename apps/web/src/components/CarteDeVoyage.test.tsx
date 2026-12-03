import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { TripSummary } from '@/lib/trips';
import { CarteDeVoyage } from './CarteDeVoyage';

const charger = vi.hoisted(() => vi.fn());
vi.mock('@/lib/cover', async (original) => ({
  ...(await original<typeof import('@/lib/cover')>()),
  chargerCouverture: charger,
}));

const VOYAGE: TripSummary = {
  id: 'v1',
  title: 'Lisbonne entre potes',
  status: 'planned',
  participants: 4,
  destinationName: 'Lisbonne',
  destinationCountryCode: 'PT',
  coverImageUrl: null,
  createdAt: '2026-12-01T10:00:00.000Z',
  localOnly: true,
  destinationId: 'lisbonne',
};

function afficher(trip: TripSummary) {
  const client = new QueryClient();
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <CarteDeVoyage trip={trip} epingle={false} />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('la carte d’un voyage', () => {
  it('porte la photo de la destination retenue, réduite, avec son crédit', async () => {
    charger.mockResolvedValue({
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Lisboa.jpg/1200px-Lisboa.jpg',
      auteur: 'Jean Dupont',
      licence: 'CC BY-SA 4.0',
      pageDuFichier: 'https://commons.wikimedia.org/wiki/File:Lisboa.jpg',
      article: 'Lisbonne',
    });
    const { container } = afficher(VOYAGE);
    expect(await screen.findByText('Photo : Jean Dupont · CC BY-SA 4.0')).toBeInTheDocument();
    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Lisboa.jpg/960px-Lisboa.jpg',
    );
    expect(charger).toHaveBeenCalledWith(expect.objectContaining({ id: 'lisbonne' }));
  });

  it('sans destination retenue, ne demande rien et compose le nom', () => {
    charger.mockClear();
    const { container } = afficher({ ...VOYAGE, destinationId: null, destinationName: null, status: 'draft' });
    expect(container.querySelector('img')).toBeNull();
    expect(charger).not.toHaveBeenCalled();
  });
});
