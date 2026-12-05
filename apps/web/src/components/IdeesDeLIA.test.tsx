import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { EtatDesIdees } from '@/lib/ai';

/**
 * « Plus d'idées avec l'IA », avec un compte : le bouton, les idées vérifiées,
 * l'épingle pour le groupe. Le mode local des tests de bout en bout n'a pas de
 * serveur — il n'y voit que l'invitation à se connecter — d'où ce test.
 */

const ia = vi.hoisted(() => ({ demanderDesIdees: vi.fn() }));
const discussion = vi.hoisted(() => ({ addPin: vi.fn() }));
const auth = vi.hoisted(() => ({ identity: { id: 'u1', mode: 'supabase' } as { id: string; mode: string } | null }));

vi.mock('@/lib/ai', async (original) => ({ ...(await original<typeof import('@/lib/ai')>()), ...ia }));
vi.mock('@/lib/discussion', () => ({ getDiscussion: () => discussion }));
vi.mock('@/lib/auth-context', () => ({ useAuth: () => auth }));
// La langue de l'interface part avec la demande : l'IA écrit dans celle-là.
vi.mock('@/stores/langue', () => ({ useLangueActive: () => 'fr' }));

const { IdeesDeLIA } = await import('./IdeesDeLIA');

const IDEES: EtatDesIdees = {
  statut: 'ok',
  ecartees: 3,
  fournisseur: 'mistral',
  idees: [
    {
      nom: 'LX Factory',
      axe: 'shopping',
      pourquoi: 'Une ancienne usine reconvertie en rue de boutiques, de cafés et de librairies.',
      wikipedia: 'en:LX Factory',
      url: 'https://en.wikipedia.org/wiki/LX_Factory',
      description: 'Creative hub in Lisbon',
      lat: 38.7036,
      lng: -9.1784,
      distanceKm: 3.8,
    },
  ],
};

function afficher(client = new QueryClient({ defaultOptions: { queries: { retry: false } } })) {
  return render(
    <QueryClientProvider client={client}>
      <IdeesDeLIA tripId="v1" destinationId="lisbonne" deja={['Tour de Belém', 'en:Belém Tower']} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  ia.demanderDesIdees.mockReset();
  discussion.addPin.mockReset();
  auth.identity = { id: 'u1', mode: 'supabase' };
});

describe('les idées de l’IA, avec un compte', () => {
  it('ne demande rien tant qu’on n’appuie pas, puis montre les idées vérifiées', async () => {
    ia.demanderDesIdees.mockResolvedValue(IDEES);
    afficher();
    expect(ia.demanderDesIdees).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /Demander des idées à l’IA/ }));
    expect(await screen.findByRole('heading', { name: 'LX Factory' })).toBeTruthy();
    expect(ia.demanderDesIdees).toHaveBeenCalledWith('lisbonne', 'fr', ['Tour de Belém', 'en:Belém Tower']);

    // Les faits viennent de Wikipédia, la phrase de l'IA, et l'écran le dit.
    expect(screen.getByText('Creative hub in Lisbon')).toBeTruthy();
    expect(screen.getByText('Suggestion de l’IA, vérifiée sur Wikipédia')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Voir sur Wikipédia/ }).getAttribute('href')).toBe(
      'https://en.wikipedia.org/wiki/LX_Factory',
    );
    expect(screen.getByText('Écartées par la vérification : 3')).toBeTruthy();
  });

  it('épingle une idée pour le groupe, avec sa position et sa source', async () => {
    ia.demanderDesIdees.mockResolvedValue(IDEES);
    discussion.addPin.mockResolvedValue({ id: 'p1' });
    afficher();
    fireEvent.click(screen.getByRole('button', { name: /Demander des idées à l’IA/ }));
    fireEvent.click(await screen.findByRole('button', { name: /Épingler pour le groupe/ }));
    await waitFor(() => expect(screen.getByRole('button', { name: /Épinglé pour le groupe/ })).toBeTruthy());
    expect(discussion.addPin).toHaveBeenCalledWith('v1', {
      label: 'LX Factory',
      lat: 38.7036,
      lng: -9.1784,
      url: 'https://en.wikipedia.org/wiki/LX_Factory',
      note: 'Idée de l’IA, vérifiée sur Wikipédia',
    });
  });

  it('dit franchement quand rien n’a passé la vérification', async () => {
    ia.demanderDesIdees.mockResolvedValue({ statut: 'ok', idees: [], ecartees: 6 });
    afficher();
    fireEvent.click(screen.getByRole('button', { name: /Demander des idées à l’IA/ }));
    expect(await screen.findByText(/mieux vaut rien qu’un lieu inventé/)).toBeTruthy();
  });

  it('déjà demandées, elles reviennent sans nouvel appui ni nouvel appel', async () => {
    // La section disparaît le temps d'un filtre, puis revient : les idées sont
    // encore là, dans le cache, et l'IA n'est pas rappelée.
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    client.setQueryData(['idees-ia', 'lisbonne', 'fr'], IDEES);
    afficher(client);
    expect(await screen.findByRole('heading', { name: 'LX Factory' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Demander des idées à l’IA/ })).toBeNull();
    expect(ia.demanderDesIdees).not.toHaveBeenCalled();
  });

  it('sans compte, invite à se connecter au lieu d’appeler', () => {
    auth.identity = { id: 'moi', mode: 'local' };
    afficher();
    expect(screen.getByText('Connectez-vous pour demander des idées à l’IA.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Demander des idées/ })).toBeNull();
  });
});
