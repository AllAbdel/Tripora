import { useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { makeDiscovered, type Destination } from '@tripora/core';
import type { EtatDesPistes, PisteDeLIA } from '@/lib/ai';

/**
 * « Pas encore d'idée ? » avec un compte : la demande, les pistes vérifiées, et
 * ce qu'une piste devient une fois choisie — la destination du catalogue qui
 * est là, ou une ville de la carte du monde, sans note inventée.
 */

const ia = vi.hoisted(() => ({ demanderDesPistes: vi.fn() }));
const carte = vi.hoisted(() => ({ chercherVilles: vi.fn() }));
const auth = vi.hoisted(() => ({ identity: { id: 'u1', mode: 'supabase' } as { id: string; mode: string } | null }));

vi.mock('@/lib/ai', async (original) => ({ ...(await original<typeof import('@/lib/ai')>()), ...ia }));
vi.mock('@/lib/geocode', () => ({ ...carte, retenirVille: async () => {} }));
vi.mock('@/lib/auth-context', () => ({ useAuth: () => auth }));
vi.mock('@/stores/langue', () => ({ useLangueActive: () => 'fr' }));

const { PistesDeLIA } = await import('./PistesDeLIA');

const piste = (nom: string, lat: number, lng: number, pays = 'Sri Lanka'): PisteDeLIA => ({
  nom,
  pays,
  pourquoi: 'Une phrase de l’IA qui dit pourquoi cette destination irait au groupe.',
  wikipedia: `en:${nom}`,
  url: `https://en.wikipedia.org/wiki/${encodeURIComponent(nom.replace(/ /gu, '_'))}`,
  description: 'Town in Sri Lanka',
  lat,
  lng,
  distanceKm: 8600,
});

const ELLA = piste('Ella', 6.8753, 81.0383);
const VILLA_DE_LEYVA = piste('Villa de Leyva', 5.6331, -73.5243, 'Colombie');

function reponse(pistes: PisteDeLIA[], ecartees = 0): EtatDesPistes {
  return { statut: 'ok', pistes, ecartees, fournisseur: 'mistral' };
}

const choisir = vi.fn<(destination: Destination) => void>();
const introuvable = vi.fn<(nom: string) => void>();

/** L'écran autour : il garde ce qui est choisi, comme le brouillon du voyage. */
function Autour() {
  const [choisies, setChoisies] = useState<string[]>([]);
  return (
    <PistesDeLIA
      origine={{ name: 'Paris', lat: 48.8566, lng: 2.3522 }}
      groupe="friends"
      participants={4}
      choisies={choisies}
      onChoisir={(destination) => {
        choisir(destination);
        setChoisies((avant) => [...avant, destination.id]);
      }}
      onIntrouvable={introuvable}
    />
  );
}

beforeEach(() => {
  ia.demanderDesPistes.mockReset();
  carte.chercherVilles.mockReset();
  choisir.mockReset();
  introuvable.mockReset();
  auth.identity = { id: 'u1', mode: 'supabase' };
});

describe('les pistes de l’IA, avec un compte', () => {
  it('envoie le départ, le groupe et l’envie, puis montre les pistes vérifiées', async () => {
    ia.demanderDesPistes.mockResolvedValue(reponse([ELLA, VILLA_DE_LEYVA], 2));
    render(<Autour />);
    expect(ia.demanderDesPistes).not.toHaveBeenCalled();

    fireEvent.change(screen.getByRole('textbox', { name: 'Ce qui vous ferait envie' }), {
      target: { value: 'des montagnes et du thé' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Demander des pistes à l’IA/u }));

    expect(await screen.findByRole('heading', { name: 'Ella' })).toBeTruthy();
    expect(ia.demanderDesPistes).toHaveBeenCalledWith({
      langue: 'fr',
      // Arrondi au dixième : la ville, jamais une position précise.
      depart: { nom: 'Paris', lat: 48.9, lng: 2.4 },
      envie: 'des montagnes et du thé',
      groupe: 'friends',
      participants: 4,
      deja: [],
    });
    // Ella est au catalogue (lot de décembre) ; Villa de Leyva n'y est pas.
    expect(screen.getByText('Au catalogue Tripora')).toBeTruthy();
    expect(screen.getByText('Hors catalogue')).toBeTruthy();
    expect(screen.getByText('Écartées par la vérification : 2')).toBeTruthy();
    expect(screen.getAllByText('Suggestion de l’IA, vérifiée sur Wikipédia')).toHaveLength(2);
  });

  it('une piste au catalogue devient cette destination-là, avec ses notes', async () => {
    ia.demanderDesPistes.mockResolvedValue(reponse([ELLA]));
    render(<Autour />);
    fireEvent.click(screen.getByRole('button', { name: /Demander des pistes à l’IA/u }));
    fireEvent.click(await screen.findByRole('button', { name: 'Choisir cette destination' }));

    await waitFor(() => expect(choisir).toHaveBeenCalledTimes(1));
    expect(choisir.mock.calls[0]![0].id).toBe('ella');
    expect(carte.chercherVilles).not.toHaveBeenCalled();
    expect(await screen.findByRole('button', { name: 'Choisie' })).toBeDisabled();
  });

  it('tait une piste où les autorités déconseillent d’aller, et dit combien', async () => {
    const trinidad = piste('Trinidad', 21.8022, -79.9847, 'Cuba');
    ia.demanderDesPistes.mockResolvedValue(reponse([ELLA, trinidad]));
    render(<Autour />);
    fireEvent.click(screen.getByRole('button', { name: /Demander des pistes à l’IA/u }));

    expect(await screen.findByRole('heading', { name: 'Ella' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Trinidad' })).toBeNull();
    expect(screen.getByText('Écartées, voyage déconseillé par les autorités : 1')).toBeTruthy();
    // La vérification n'a rien écarté : sa ligne n'a pas lieu d'être.
    expect(screen.queryByText(/Écartées par la vérification/u)).toBeNull();
  });

  it('hors catalogue, la carte du monde confirme la ville avant de la choisir', async () => {
    ia.demanderDesPistes.mockResolvedValue(reponse([VILLA_DE_LEYVA]));
    const loin = makeDiscovered({ id: 'villa-de-leyva-bolivie', name: 'Villa de Leyva', country: 'Bolivie', countryCode: 'BO', lat: -16.5, lng: -68.1 });
    const bonne = makeDiscovered({ id: 'villa-de-leyva', name: 'Villa de Leyva', country: 'Colombie', countryCode: 'CO', lat: 5.63, lng: -73.52 });
    carte.chercherVilles.mockResolvedValue([loin, bonne]);
    render(<Autour />);
    fireEvent.click(screen.getByRole('button', { name: /Demander des pistes à l’IA/u }));
    fireEvent.click(await screen.findByRole('button', { name: 'Choisir cette destination' }));

    await waitFor(() => expect(choisir).toHaveBeenCalledTimes(1));
    expect(carte.chercherVilles).toHaveBeenCalledWith('Villa de Leyva');
    // Pas l'homonyme à l'autre bout du continent : celle qui est à l'endroit de la piste.
    expect(choisir.mock.calls[0]![0].id).toBe('villa-de-leyva');
  });

  it('introuvable sur la carte : l’écran la fait chercher à la main, sans rien choisir', async () => {
    ia.demanderDesPistes.mockResolvedValue(reponse([VILLA_DE_LEYVA]));
    carte.chercherVilles.mockResolvedValue([]);
    render(<Autour />);
    fireEvent.click(screen.getByRole('button', { name: /Demander des pistes à l’IA/u }));
    fireEvent.click(await screen.findByRole('button', { name: 'Choisir cette destination' }));

    expect(await screen.findByText(/Introuvable sur la carte du monde/u)).toBeTruthy();
    expect(introuvable).toHaveBeenCalledWith('Villa de Leyva');
    expect(choisir).not.toHaveBeenCalled();
  });

  it('« D’autres pistes » ne repropose pas celles déjà vues', async () => {
    ia.demanderDesPistes.mockResolvedValueOnce(reponse([ELLA])).mockResolvedValueOnce(reponse([VILLA_DE_LEYVA]));
    render(<Autour />);
    fireEvent.click(screen.getByRole('button', { name: /Demander des pistes à l’IA/u }));
    fireEvent.click(await screen.findByRole('button', { name: /D’autres pistes/u }));
    expect(await screen.findByRole('heading', { name: 'Villa de Leyva' })).toBeTruthy();
    expect(ia.demanderDesPistes.mock.calls[1]![0].deja).toEqual(['Ella']);
  });

  it('dit franchement quand rien n’a passé la vérification', async () => {
    ia.demanderDesPistes.mockResolvedValue(reponse([], 6));
    render(<Autour />);
    fireEvent.click(screen.getByRole('button', { name: /Demander des pistes à l’IA/u }));
    expect(await screen.findByText(/mieux vaut rien qu’une destination inventée/u)).toBeTruthy();
  });

  it('sans compte, invite à se connecter au lieu d’appeler', () => {
    auth.identity = { id: 'moi', mode: 'local' };
    render(<Autour />);
    expect(screen.getByText('Connectez-vous pour demander des pistes à l’IA.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Demander des pistes/u })).toBeNull();
  });
});
