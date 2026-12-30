import { act, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router';
import { findDestination, type AvisEnDirect } from '@tripora/core';
import { queryClient } from '@/lib/cache';
import { useLangue } from '@/stores/langue';
import { InfosPratiques } from './InfosPratiques';
import { usePasseports } from '@/stores/passeports';

describe('les infos pratiques d’une destination', () => {
  afterEach(() => usePasseports.setState({ passeports: [], expirations: {} }));

  it('à Londres depuis la France : adaptateur, 999, à gauche', () => {
    render(<MemoryRouter><InfosPratiques destination={findDestination('londres')!} paysDeDepart="France" /></MemoryRouter>);
    expect(screen.getByText('Adaptateur nécessaire.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '999' })).toHaveAttribute('href', 'tel:999');
    expect(screen.getByText('On roule à gauche.')).toBeInTheDocument();
    expect(screen.getByText(/GBP/u)).toBeInTheDocument();
  });

  it('à Tokyo : le courant faible est signalé', () => {
    render(<MemoryRouter><InfosPratiques destination={findDestination('tokyo')!} paysDeDepart="France" /></MemoryRouter>);
    expect(screen.getByText(/Courant faible/u)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Police 110' })).toHaveAttribute('href', 'tel:110');
  });

  it('en Allemagne : pas d’adaptateur', () => {
    render(<MemoryRouter><InfosPratiques destination={findDestination('berlin')!} paysDeDepart="France" /></MemoryRouter>);
    expect(screen.getByText('Pas besoin d’adaptateur.')).toBeInTheDocument();
    expect(screen.getByText('On roule à droite.')).toBeInTheDocument();
  });

  it('sans pays de départ connu, ne tranche pas sur l’adaptateur', () => {
    render(<MemoryRouter><InfosPratiques destination={findDestination('londres')!} paysDeDepart={undefined} /></MemoryRouter>);
    expect(screen.queryByText('Adaptateur nécessaire.')).not.toBeInTheDocument();
    expect(screen.getByText(/Prises de type G/u)).toBeInTheDocument();
  });

  it('le visa, chargé à la demande : une ESTA pour un Français à New York', async () => {
    render(<MemoryRouter><InfosPratiques destination={findDestination('new-york')!} paysDeDepart="France" /></MemoryRouter>);
    expect(await screen.findByText(/Autorisation électronique à demander en ligne/u)).toBeInTheDocument();
    expect(screen.getByText(/d’après Passport Index/u)).toBeInTheDocument();
  });

  it('sans visa dans l’espace Schengen, et rien dans son propre pays', async () => {
    const { unmount } = render(<MemoryRouter><InfosPratiques destination={findDestination('berlin')!} paysDeDepart="France" /></MemoryRouter>);
    expect(await screen.findByText('Sans visa.')).toBeInTheDocument();
    unmount();
    render(<MemoryRouter><InfosPratiques destination={findDestination('bordeaux')!} paysDeDepart="France" /></MemoryRouter>);
    // Laisser au module le temps de se charger avant de conclure à l'absence.
    await import('@tripora/core/visas');
    await new Promise((fin) => setTimeout(fin, 0));
    expect(screen.queryByText('Visa')).not.toBeInTheDocument();
  });

  it('sans passeport déclaré, invite à le donner', async () => {
    render(<MemoryRouter><InfosPratiques destination={findDestination('new-york')!} paysDeDepart="France" /></MemoryRouter>);
    expect(await screen.findByText(/Pour un passeport du pays de départ/u)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Indiquer mon passeport' })).toHaveAttribute('href', '/profil#passeports');
  });

  it('avec le passeport déclaré : un Algérien parti de Paris a besoin d’un visa pour Londres', async () => {
    usePasseports.setState({ passeports: ['DZ'] });
    render(<MemoryRouter><InfosPratiques destination={findDestination('londres')!} paysDeDepart="France" /></MemoryRouter>);
    expect(await screen.findByText('Attention :')).toBeInTheDocument();
    expect(screen.getByText(/Avec votre passeport \(Algérie\)/u)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Indiquer mon passeport' })).not.toBeInTheDocument();
  });

  it('avec deux passeports, retient le plus simple', async () => {
    usePasseports.setState({ passeports: ['DZ', 'FR'] });
    render(<MemoryRouter><InfosPratiques destination={findDestination('berlin')!} paysDeDepart="Algérie" /></MemoryRouter>);
    expect(await screen.findByText('Sans visa.')).toBeInTheDocument();
    expect(screen.getByText(/Avec votre passeport \(France\)/u)).toBeInTheDocument();
  });

  it('prévient d’un passeport qui expire moins de six mois après le retour', async () => {
    usePasseports.setState({ passeports: ['DZ'], expirations: { DZ: '2027-01-15' } });
    render(
      <MemoryRouter>
        <InfosPratiques destination={findDestination('londres')!} paysDeDepart="France" retour="2026-12-20" />
      </MemoryRouter>,
    );
    expect(
      await screen.findByText(/Votre passeport \(Algérie\) expire le 15 janvier 2027 : beaucoup de pays exigent six mois/u),
    ).toBeInTheDocument();
  });

  it('dit qu’un passeport expire avant la fin du voyage, ou qu’il est bon', async () => {
    usePasseports.setState({ passeports: ['DZ'], expirations: { DZ: '2026-12-01' } });
    const { unmount } = render(
      <MemoryRouter>
        <InfosPratiques destination={findDestination('londres')!} paysDeDepart="France" retour="2026-12-20" />
      </MemoryRouter>,
    );
    expect(await screen.findByText(/avant la fin du voyage : renouvelez-le/u)).toBeInTheDocument();
    unmount();

    usePasseports.setState({ passeports: ['DZ'], expirations: { DZ: '2030-01-01' } });
    render(
      <MemoryRouter>
        <InfosPratiques destination={findDestination('londres')!} paysDeDepart="France" retour="2026-12-20" />
      </MemoryRouter>,
    );
    expect(await screen.findByText(/reste valable plus de six mois après le retour/u)).toBeInTheDocument();
  });
});

describe('les zones déconseillées d’un pays', () => {
  afterEach(() => {
    useLangue.setState({ preference: 'systeme' });
    queryClient.clear();
  });

  const afficher = (id: string, paysDeDepart = 'France') =>
    render(<MemoryRouter><InfosPratiques destination={findDestination(id)!} paysDeDepart={paysDeDepart} /></MemoryRouter>);
  /** Laisser aux résumés le temps de se charger avant de conclure à l'absence. */
  const charges = async () => {
    await act(async () => {
      await import('@tripora/core/avis');
      await new Promise((fin) => setTimeout(fin, 0));
    });
  };

  it('se lisent avant de choisir ses étapes, avec leur source et leur date', async () => {
    useLangue.setState({ preference: 'fr' });
    afficher('bangkok');
    const ligne = within((await screen.findByText('Zones déconseillées')).parentElement!);
    expect(ligne.getByText(/l’extrême sud : Pattani, Yala, Narathiwat/u)).toBeInTheDocument();
    expect(ligne.getByRole('link', { name: 'D’après le Royaume-Uni' })).toHaveAttribute(
      'href',
      'https://www.gov.uk/foreign-travel-advice/thailand',
    );
    expect(ligne.getByText(/· relevé le \d+/u)).toBeInTheDocument();
    // En français, la page complète est celle de France Diplomatie.
    expect(screen.getByRole('link', { name: /Conseils aux voyageurs/u })).toHaveAttribute(
      'href',
      'https://www.diplomatie.gouv.fr/fr/information-par-pays/thailande/conseils-aux-voyageurs-securite',
    );
  });

  it('viennent de la France quand elle seule les écrit', async () => {
    afficher('mascate');
    expect(await screen.findByRole('link', { name: 'D’après la France' })).toBeInTheDocument();
    expect(screen.getByText(/Salalah, Duqm, la péninsule de Musandam/u)).toBeInTheDocument();
  });

  it('se taisent quand rien n’est déconseillé, chez soi, ou quand tout le pays l’est', async () => {
    for (const [ville, depart] of [['rome', 'France'], ['bangkok', 'Thaïlande'], ['la-havane', 'France']] as const) {
      const { unmount } = afficher(ville, depart);
      await charges();
      expect(screen.queryByText('Zones déconseillées'), ville).not.toBeInTheDocument();
      unmount();
    }
  });

  it('renvoient à l’avis officiel quand la liste a changé depuis notre lecture', async () => {
    queryClient.setQueryData<AvisEnDirect>(['avis', 'gov-uk'], {
      releve: '2099-01-02',
      pays: { TH: { adresse: 'thailand', niveau: 'zones', zones: ['nouvelle-zone'], jour: '2099-01-01' } },
    });
    afficher('bangkok');
    expect(await screen.findByText(/Une partie du pays : lisez l’avis officiel/u)).toBeInTheDocument();
    expect(screen.queryByText(/Pattani/u)).not.toBeInTheDocument();
  });
});
