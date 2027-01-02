import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { DatesSaisies } from '@/stores/tripDraft';
import { ChoixDesDates } from './ChoixDesDates';

// Les ponts et les vacances ont leur test, et leurs appels réseau.
vi.mock('@/components/OccasionsDePartir', () => ({ CePendant: () => null, OccasionsDePartir: () => null }));

const DEPART: DatesSaisies = {
  dateMode: 'exact',
  startDate: '2027-07-12',
  endDate: '2027-07-19',
  windowStart: null,
  windowEnd: null,
  month: 2,
  durationDays: 8,
};

/** Le choix, tenu par un parent comme à l'écran, et sa dernière valeur. */
function poser(depart: Partial<DatesSaisies> = {}) {
  const suivi = { valeur: { ...DEPART, ...depart } };
  function Parent() {
    const [valeur, setValeur] = useState(suivi.valeur);
    return (
      <ChoixDesDates
        valeur={valeur}
        onChange={(change) => {
          suivi.valeur = { ...valeur, ...change };
          setValeur(suivi.valeur);
        }}
        origin={null}
      />
    );
  }
  render(<Parent />);
  return suivi;
}

const ecrire = (champ: string, date: string) => fireEvent.change(screen.getByLabelText(champ), { target: { value: date } });

describe('choisir ses dates', () => {
  it('déplacer le départ emmène le retour, dans un sens comme dans l’autre', () => {
    const suivi = poser();
    ecrire('Date de départ', '2027-08-02');
    expect(suivi.valeur).toMatchObject({ startDate: '2027-08-02', endDate: '2027-08-09', durationDays: 8 });
    ecrire('Date de départ', '2027-02-01');
    expect(suivi.valeur).toMatchObject({ startDate: '2027-02-01', endDate: '2027-02-08', durationDays: 8 });
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('changer le retour change la durée', () => {
    const suivi = poser();
    ecrire('Date de retour', '2027-07-16');
    expect(suivi.valeur).toMatchObject({ startDate: '2027-07-12', endDate: '2027-07-16', durationDays: 5 });
    expect(screen.getByText('5 jours')).toBeInTheDocument();
  });

  it('une année tapée chiffre à chiffre ne perd rien en route', () => {
    const suivi = poser();
    for (const annee of ['0002', '0020', '0202']) {
      ecrire('Date de départ', `${annee}-07-12`);
      expect(screen.queryByRole('alert')).toBeNull();
    }
    ecrire('Date de départ', '2028-07-12');
    expect(suivi.valeur).toMatchObject({ startDate: '2028-07-12', endDate: '2028-07-19', durationDays: 8 });
  });

  it('dit quand le retour précède le départ, sans toucher à la durée', () => {
    const suivi = poser();
    ecrire('Date de retour', '2027-07-01');
    expect(screen.getByRole('alert')).toHaveTextContent('La fin ne peut pas précéder le début.');
    expect(suivi.valeur.durationDays).toBe(8);
  });

  it('une date effacée puis remise ne perd pas l’autre', () => {
    const suivi = poser();
    ecrire('Date de départ', '');
    expect(suivi.valeur).toMatchObject({ startDate: null, endDate: '2027-07-19' });
    ecrire('Date de départ', '2027-07-15');
    expect(suivi.valeur).toMatchObject({ startDate: '2027-07-15', endDate: '2027-07-19', durationDays: 5 });
  });

  it('changer de façon de dire quand ne perd pas ce qui était saisi', async () => {
    const suivi = poser();
    await userEvent.click(screen.getByRole('radio', { name: /Un mois/ }));
    expect(screen.getByRole('button', { name: 'février' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('radio', { name: /Des dates précises/ }));
    expect(suivi.valeur).toMatchObject({ dateMode: 'exact', startDate: '2027-07-12', endDate: '2027-07-19' });
  });

  it('revenir aux dates précises retrouve leur durée, pas celle essayée entre-temps', async () => {
    const suivi = poser();
    await userEvent.click(screen.getByRole('radio', { name: /Un week-end/ }));
    expect(suivi.valeur.durationDays).toBe(3);
    await userEvent.click(screen.getByRole('radio', { name: /Des dates précises/ }));
    expect(suivi.valeur.durationDays).toBe(8);
  });
});
