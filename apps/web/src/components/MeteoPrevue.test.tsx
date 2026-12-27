import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, expect, it, vi } from 'vitest';
import { findDestination, type TripConstraints } from '@tripora/core';
import { MeteoPrevue } from './MeteoPrevue';

vi.mock('@/lib/weather', () => ({
  cleMeteo: () => ['meteo-test'],
  chargerMeteo: async () => ({
    statut: 'ok',
    perime: false,
    jours: [
      { date: '2027-03-01', maxC: 21, minC: 12, rainMm: 0.4, windKmh: 18, code: 1 },
      { date: '2027-03-02', maxC: 17, minC: 11, rainMm: 12, windKmh: 40, code: 63 },
      { date: '2027-03-03', maxC: 19, minC: 10, rainMm: 0, windKmh: 10, code: 0 },
    ],
  }),
}));
vi.mock('@/lib/climate', () => ({ chargerNormales: async () => ({}) }));

function rendre(constraints: Partial<TripConstraints>) {
  const client = new QueryClient();
  return render(
    <QueryClientProvider client={client}>
      <MeteoPrevue
        destination={findDestination('lisbonne')!}
        constraints={{
          participants: 2, origin: { name: 'Paris', lat: 48.85, lng: 2.35 }, durationDays: 2, dateMode: 'exact',
          budgetMode: 'max_per_person', budgetPerPersonCents: null, comfortLevel: 'mid', groupType: 'couple',
          ...constraints,
        } as TripConstraints}
      />
    </QueryClientProvider>,
  );
}

describe('la météo sur place', () => {
  it('donne les jours du séjour : températures, pluie et vent', async () => {
    rendre({ startDate: '2027-03-01', endDate: '2027-03-02' });
    expect(await screen.findByText('Pendant votre séjour')).toBeInTheDocument();
    expect(screen.getByText('12 mm')).toBeInTheDocument();
    expect(screen.getByText('40 km/h')).toBeInTheDocument();
    // Le 3 mars n'est pas du séjour.
    expect(screen.queryByText('10 km/h')).not.toBeInTheDocument();
  });

  it('hors de la prévision : les normales du mois, puis les prochains jours sur place', async () => {
    rendre({ dateMode: 'month', month: 7, durationDays: 7 });
    expect(await screen.findByText('Ces jours-ci à Lisbonne')).toBeInTheDocument();
    expect(screen.getByText('En juillet, d’habitude')).toBeInTheDocument();
    // Lisbonne est au bord de l'Atlantique : la mer, fraîche même en juillet.
    expect((await screen.findByText('Mer')).parentElement).toHaveTextContent(/18\s°C/u);
  });
});
