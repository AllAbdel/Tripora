import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { depotLocal } from '@/lib/trips';
import { useTripDraft, type TripDraft } from '@/stores/tripDraft';
import TripEdit from './TripEdit';

vi.mock('@/lib/trips', async (importOriginal) => {
  const lib = await importOriginal<typeof import('@/lib/trips')>();
  return { ...lib, getTripRepository: () => lib.depotLocal, cleVoyage: (id: string) => ['trip', 'local', id] };
});
// Les ponts et les vacances ont leur test, et leurs appels réseau.
vi.mock('@/components/OccasionsDePartir', () => ({ CePendant: () => null, OccasionsDePartir: () => null }));

/** « Février » choisi à l'accueil, puis des dates de juillet : le cas qui perdait les dates. */
const JUILLET: Partial<TripDraft> = {
  dateMode: 'exact',
  month: 2,
  startDate: '2027-07-12',
  endDate: '2027-07-19',
  durationDays: 8,
};

function ouvrir(dates: Partial<TripDraft>) {
  useTripDraft.getState().reset();
  const draft = {
    ...useTripDraft.getState(),
    origin: { name: 'Paris', lat: 48.8566, lng: 2.3522 },
    budgetMode: 'cheapest',
    ...dates,
  };
  localStorage.setItem(
    'tripora.local-trips',
    JSON.stringify([{ id: 'v1', title: 'Rome à 4', createdAt: '2026-09-08T10:00:00.000Z', draft }]),
  );
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <MemoryRouter initialEntries={['/voyages/v1/modifier']}>
        <Routes>
          <Route path="/voyages/:id/modifier" element={<TripEdit />} />
          <Route path="/voyages/:id" element={<p>Écran du voyage</p>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

const enregistrer = async () => {
  await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
  await screen.findByText('Écran du voyage');
  return (await depotLocal.get('v1'))!;
};

describe('modifier un voyage', () => {
  beforeEach(() => localStorage.clear());

  it('corriger le titre ne touche pas aux dates', async () => {
    ouvrir(JUILLET);
    const titre = await screen.findByLabelText('Titre');
    await userEvent.clear(titre);
    await userEvent.type(titre, 'Rome, enfin');
    const voyage = await enregistrer();
    expect(voyage.summary.title).toBe('Rome, enfin');
    expect(voyage.constraints).toMatchObject({
      dateMode: 'exact',
      startDate: '2027-07-12',
      endDate: '2027-07-19',
      durationDays: 8,
    });
  });

  it('les dates se lisent sans rien ouvrir, et se changent', async () => {
    ouvrir(JUILLET);
    expect(await screen.findByText(/12 juillet au 19 juillet/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Modifier les dates' }));
    fireEvent.change(screen.getByLabelText('Date de départ'), { target: { value: '2027-08-02' } });
    const voyage = await enregistrer();
    expect(voyage.constraints).toMatchObject({
      dateMode: 'exact',
      startDate: '2027-08-02',
      endDate: '2027-08-09',
      durationDays: 8,
    });
  });

  it('passer à « un mois » efface les dates précises', async () => {
    ouvrir({ ...JUILLET, month: null });
    await userEvent.click(await screen.findByRole('button', { name: 'Modifier les dates' }));
    await userEvent.click(screen.getByRole('radio', { name: /Un mois/ }));
    // Sans mois, rien à enregistrer.
    expect(screen.getByRole('button', { name: 'Enregistrer' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'mai' }));
    const voyage = await enregistrer();
    expect(voyage.constraints).toMatchObject({ dateMode: 'month', month: 5 });
    expect(voyage.constraints.startDate).toBeUndefined();
  });

  it('un retour avant le départ ne s’enregistre pas', async () => {
    ouvrir(JUILLET);
    await userEvent.click(await screen.findByRole('button', { name: 'Modifier les dates' }));
    fireEvent.change(screen.getByLabelText('Date de retour'), { target: { value: '2027-07-01' } });
    expect(screen.getByRole('alert')).toHaveTextContent('La fin ne peut pas précéder le début.');
    expect(screen.getByRole('button', { name: 'Enregistrer' })).toBeDisabled();
  });

  it('un vieux voyage au mois manquant peut quand même changer de titre', async () => {
    ouvrir({ dateMode: 'month', month: null });
    const titre = await screen.findByLabelText('Titre');
    await userEvent.type(titre, ' !');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Enregistrer' })).toBeEnabled());
    expect((await enregistrer()).summary.title).toBe('Rome à 4 !');
  });
});
