import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLangue } from '@/stores/langue';
import { useTripDraft } from '@/stores/tripDraft';
import { resumeDuBrouillon } from '@/lib/resumeDuBrouillon';

// Pas de carte du monde dans ce test : seul le catalogue répond.
vi.mock('@/lib/geocode', () => ({ chercherVilles: async () => [], retenirVille: async () => {} }));
// Sans compte : les pistes de l'IA se contentent d'inviter à se connecter.
vi.mock('@/lib/auth-context', () => ({ useAuth: () => ({ identity: { id: 'moi', mode: 'local' } }) }));

const { StepDestination } = await import('./StepDestination');

beforeEach(() => {
  useTripDraft.getState().reset();
  useLangue.setState({ preference: 'fr' });
});

describe('« Surprends-nous », mais par où ?', () => {
  it('cherche partout par défaut, ou sur les continents choisis', async () => {
    render(<StepDestination />);
    expect(screen.getByRole('button', { name: 'Partout' })).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(screen.getByRole('button', { name: 'Asie' }));
    await userEvent.click(screen.getByRole('button', { name: 'Afrique' }));
    expect(useTripDraft.getState().regions).toEqual(['afrique', 'asie']);
    expect(screen.getByRole('button', { name: 'Partout' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText(/ne cherche que là, même loin/u)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Partout' }));
    expect(useTripDraft.getState().regions).toEqual([]);
  });

  it('les continents disparaissent quand on sait déjà où aller', async () => {
    render(<StepDestination />);
    await userEvent.click(screen.getByRole('radio', { name: /On sait déjà où aller/u }));
    expect(screen.queryByRole('button', { name: 'Partout' })).not.toBeInTheDocument();
  });

  it('le résumé du trip reprend les continents choisis', () => {
    useTripDraft.getState().patch({ regions: ['afrique', 'asie'] });
    const destination = resumeDuBrouillon(useTripDraft.getState()).find(
      (ligne) => ligne.terme === 'Destination',
    );
    expect(destination?.valeur).toBe('Tripora vous propose des destinations (Afrique, Asie)');
  });
});

describe('« On sait déjà où aller »', () => {
  it('taper le nom entier d’une ville la choisit : plus besoin de toucher la pastille', async () => {
    render(<StepDestination />);
    await userEvent.click(screen.getByRole('radio', { name: /On sait déjà où aller/u }));
    // Sans accent, comme on le tape au téléphone.
    await userEvent.type(screen.getByRole('textbox', { name: 'Chercher une destination' }), 'Bogota');
    expect(useTripDraft.getState().destinationMode).toBe('fixed');
    expect(useTripDraft.getState().destinationIds).toEqual(['bogota']);
    expect(screen.getByText('1 destination choisie')).toBeInTheDocument();
  });

  it('un début de nom ne choisit rien, et une ville retirée n’est pas reprise d’office', async () => {
    render(<StepDestination />);
    await userEvent.click(screen.getByRole('radio', { name: /On sait déjà où aller/u }));
    const champ = screen.getByRole('textbox', { name: 'Chercher une destination' });
    await userEvent.type(champ, 'Bogo');
    expect(useTripDraft.getState().destinationIds).toEqual([]);
    await userEvent.type(champ, 'ta');
    expect(useTripDraft.getState().destinationIds).toEqual(['bogota']);
    // On la retire : elle reste retirée tant qu'on ne retape pas.
    await userEvent.click(screen.getAllByRole('button', { name: 'Bogotá' })[0]!);
    expect(useTripDraft.getState().destinationIds).toEqual([]);
  });

  it('distingue un pays de ses villes, et une ville du pays qui lui ressemble', async () => {
    render(<StepDestination />);
    await userEvent.click(screen.getByRole('radio', { name: /On sait déjà où aller/u }));
    const champ = screen.getByRole('textbox', { name: 'Chercher une destination' });

    // Un pays : son nom, sa nature, puis ses villes à choisir.
    await userEvent.type(champ, 'portugal');
    expect(screen.getByRole('heading', { name: /Portugal\s*Pays/u })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /^Porto/u }));
    expect(useTripDraft.getState().destinationIds).toEqual(['porto']);

    // Une ville : elle d'abord, avec son pays pour ne pas s'y tromper.
    await userEvent.clear(champ);
    await userEvent.type(champ, 'mexico');
    const titres = screen.getAllByRole('heading', { level: 3 }).map((titre) => titre.textContent);
    expect(titres[0]).toBe('Villes');
    expect(titres[1]).toMatch(/^Mexique/u);
  });

  it('plusieurs pays possibles : on précise d’un toucher', async () => {
    render(<StepDestination />);
    await userEvent.click(screen.getByRole('radio', { name: /On sait déjà où aller/u }));
    const champ = screen.getByRole('textbox', { name: 'Chercher une destination' });
    await userEvent.type(champ, 'rou');
    await userEvent.click(screen.getByRole('button', { name: /Roumanie/u }));
    expect(champ).toHaveValue('Roumanie');
    expect(screen.getByRole('heading', { name: /Roumanie\s*Pays/u })).toBeInTheDocument();
  });

  it('une faute de frappe propose le nom voisin', async () => {
    render(<StepDestination />);
    await userEvent.click(screen.getByRole('radio', { name: /On sait déjà où aller/u }));
    await userEvent.type(screen.getByRole('textbox', { name: 'Chercher une destination' }), 'Barcelonne');
    expect(screen.getByText(/Vouliez-vous dire/u)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Barcelone/u })).toBeInTheDocument();
    expect(useTripDraft.getState().destinationIds).toEqual([]);
  });

  it('sans idée, propose les pistes de l’IA — ici, sans compte, l’invitation à se connecter', async () => {
    render(<StepDestination />);
    await userEvent.click(screen.getByRole('radio', { name: /On sait déjà où aller/u }));
    expect(screen.getByRole('heading', { name: 'Pas encore d’idée ?' })).toBeInTheDocument();
    expect(screen.getByText('Connectez-vous pour demander des pistes à l’IA.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Demander des pistes/u })).not.toBeInTheDocument();
  });
});
