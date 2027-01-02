import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ApplicationUtile, Place } from '@tripora/core';
import TripApps from './TripApps';

const fiche = (id: string, name: string, autres: Partial<ApplicationUtile>): ApplicationUtile => ({
  id,
  name,
  category: 'transport_local',
  tagline: `${name}, en une ligne.`,
  why: 'Une raison.',
  caveat: null,
  iosUrl: null,
  androidUrl: null,
  webUrl: 'https://exemple.test',
  referralUrl: null,
  referralNote: null,
  countryCodes: [],
  destinationIds: [],
  priority: 50,
  ...autres,
});

vi.mock('@/lib/apps', () => ({
  getApps: () => ({
    listPublished: async () => [
      fiche('uber', 'Uber', { priority: 90 }),
      fiche('bitaksi', 'BiTaksi', { countryCodes: ['TR'] }),
      fiche('google-translate', 'Google Traduction', { category: 'langue' }),
      fiche('grab', 'Grab', { countryCodes: ['TH'] }),
      fiche('wise', 'Wise', { category: 'argent', priority: 85 }),
      fiche('boursobank', 'BoursoBank', { category: 'argent', priority: 45, originCountryCodes: ['FR'] }),
    ],
    listMine: async () => [],
    amIAdmin: async () => false,
  }),
}));

const PARIS: Place = { name: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522 };
const BERLIN: Place = { name: 'Berlin', country: 'Allemagne', lat: 52.52, lng: 13.405 };
let depart = PARIS;
beforeEach(() => {
  depart = PARIS;
});

vi.mock('@/lib/trips', () => ({
  cleVoyage: (id: string) => ['voyage', id],
  getTripRepository: () => ({
    get: async () => ({ lockedDestinationId: 'istanbul', constraints: { origin: depart } }),
  }),
}));

const afficher = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter initialEntries={['/voyages/v1/applications']}>
        <Routes>
          <Route path="/voyages/:id/applications" element={<TripApps />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );

describe('les applications utiles d’un voyage', () => {
  it('annonce chaque rubrique par ses noms, le plus local d’abord, et garde les fiches fermées', async () => {
    afficher();

    const titre = await screen.findByRole('heading', { level: 2, name: 'Se déplacer sur place' });
    const resume = titre.closest('summary')!;
    expect(resume).toHaveTextContent('BiTaksi · Uber');
    expect(resume).not.toHaveTextContent('Grab');

    const volet = resume.closest('details')!;
    const detail = within(volet).getByText('BiTaksi, en une ligne.');
    expect(detail).not.toBeVisible();
    volet.open = true;
    expect(detail).toBeVisible();
  });

  it('laisse un nom d’application tel quel, sauf celui que son éditeur traduit', async () => {
    afficher();

    for (const nom of await screen.findAllByText('Uber')) expect(nom).toHaveAttribute('translate', 'no');
    for (const nom of screen.getAllByText('Google Traduction')) expect(nom).not.toHaveAttribute('translate');
  });

  it('ne propose une banque française qu’au départ de la France', async () => {
    const payer = async () => (await screen.findByRole('heading', { level: 2, name: 'Payer et changer' })).closest('summary');
    const { unmount } = afficher();
    expect(await payer()).toHaveTextContent('Wise · BoursoBank');
    unmount();

    depart = BERLIN;
    afficher();
    expect(await payer()).not.toHaveTextContent('BoursoBank');
  });
});
