import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { findDestination } from '@tripora/core';
import type { DatesDuVoyage } from '@tripora/core/saisons';
import { LieuxSuggeres } from './LieuxSuggeres';

// Le carnet seul : ni OpenStreetMap ni Wikimedia pendant un test.
vi.mock('@/lib/places', async () => {
  const { poisDeLaDestination } = await import('@tripora/core/activites');
  return {
    requeteDesLieux: (destination: { id: string }) => ({
      queryKey: ['lieux', destination.id],
      queryFn: async () => ({ liste: poisDeLaDestination(destination.id), enAttente: false }),
    }),
  };
});
vi.mock('@/lib/illustrations', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/illustrations')>()),
  chargerIllustrations: async () => ({}),
}));

async function propositions(dates: DatesDuVoyage | null): Promise<HTMLElement[]> {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <LieuxSuggeres
        destination={findDestination('kiruna')!}
        members={[]}
        dates={dates}
        onChoisir={() => {}}
      />
    </QueryClientProvider>,
  );
  return within(await screen.findByRole('list')).getAllByRole('button');
}

const horsSaison = (lieu: HTMLElement) => within(lieu).queryByText('Hors saison à vos dates') !== null;

describe('les lieux proposés pour une journée', () => {
  it('met en dernier ce qui ne se fait pas ce jour-là, et le dit', async () => {
    const lieux = await propositions({ jours: ['2028-07-12'], fixes: true });

    const marques = lieux.map(horsSaison);
    expect(marques).toContain(true);
    expect(marques).toContain(false);
    // Une fois la première idée hors saison passée, il n'y a plus qu'elles.
    expect(marques.slice(marques.indexOf(true))).not.toContain(false);

    const aurores = lieux.find((lieu) => lieu.textContent?.includes('aurores'))!;
    expect(horsSaison(aurores)).toBe(true);
    expect(aurores).toHaveTextContent('Septembre – mars');
  });

  it('ne marque rien tant que le voyage n’a pas de dates', async () => {
    const lieux = await propositions(null);
    expect(lieux.some(horsSaison)).toBe(false);
  });
});
