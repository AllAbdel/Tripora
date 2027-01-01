import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthContext } from '@/lib/auth-context';
import { authFactice } from '@/test/authFactice';
import AFaire from './AFaire';
import Decouvrir from './Decouvrir';

/** Une semaine à Kiruna, l'été puis l'hiver : ce qu'on y fait change du tout au tout. */
const ETE = ['2028-07-10', '2028-07-16'] as const;
const HIVER = ['2028-02-07', '2028-02-13'] as const;

const voyage = vi.hoisted(() => ({ dates: ['', ''] as readonly [string, string] }));
vi.mock('@/lib/trips', () => ({
  cleVoyage: (id: string) => ['voyage', id],
  getTripRepository: () => ({
    get: async () => ({
      lockedDestinationId: 'kiruna',
      members: [],
      constraints: {
        dateMode: 'exact',
        startDate: voyage.dates[0],
        endDate: voyage.dates[1],
        durationDays: 7,
      },
    }),
  }),
}));
vi.mock('@/lib/illustrations', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/illustrations')>()),
  chargerIllustrations: async () => ({}),
}));
// L'encart de l'IA a son propre test, et demande un serveur.
vi.mock('@/components/IdeesDeLIA', () => ({ IdeesDeLIA: () => null }));

function afficher(ecran: 'a-faire' | 'decouvrir', dates: readonly [string, string]) {
  voyage.dates = dates;
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AuthContext.Provider value={authFactice({})}>
        <MemoryRouter initialEntries={[`/voyages/v1/${ecran}`]}>
          <Routes>
            <Route path="/voyages/:id/a-faire" element={<AFaire />} />
            <Route path="/voyages/:id/decouvrir" element={<Decouvrir />} />
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>
    </QueryClientProvider>,
  );
}

/** « 4 idées à juger d'un geste… » : ce que « Découvrir » fera passer. */
const aJuger = (texte: string | null) => Number(/(\d+) idées? à juger/u.exec(texte ?? '')?.[1]);

beforeEach(() => localStorage.clear());

describe('les idées selon la saison du voyage', () => {
  it('range à part ce qui ne se fait pas à ces dates', async () => {
    afficher('a-faire', ETE);

    const rubrique = await screen.findByRole('region', { name: 'Hors saison à vos dates' });
    const aurores = within(rubrique).getByRole('heading', { level: 3, name: /aurores/i });
    expect(aurores.closest('article')).toHaveTextContent('Saison : Septembre – mars');

    // Le reste est au-dessus, et seul compté parmi les idées à juger.
    const fiches = screen.getAllByRole('article');
    const aPart = within(rubrique).getAllByRole('article');
    expect(aPart.length).toBeGreaterThan(0);
    expect(fiches.slice(-aPart.length)).toEqual(aPart);
    expect(aJuger(screen.getByRole('link', { name: /Découvrir en glissant/ }).textContent)).toBe(
      fiches.length - aPart.length,
    );
  });

  it('propose les aurores l’hiver, parmi les autres', async () => {
    afficher('a-faire', HIVER);

    const aurores = await screen.findByRole('heading', { level: 2, name: /aurores/i });
    expect(aurores.closest('section')).toBeNull();
  });

  it('ne fait glisser que ce qui se fait à ces dates', async () => {
    afficher('decouvrir', ETE);
    // « 0/4 » : rien de jugé encore, et ce qui reste à faire glisser.
    const compteur = await screen.findByText(/^0\/[1-9]\d*$/u);
    expect(screen.queryByText(/aurores/i)).toBeNull();

    afficher('a-faire', ETE);
    const lien = await screen.findByRole('link', { name: /Découvrir en glissant/ });
    expect(`0/${aJuger(lien.textContent)}`).toBe(compteur.textContent);
  });
});
