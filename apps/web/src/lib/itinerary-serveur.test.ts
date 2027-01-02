import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Itinerary } from '@tripora/core';
import { getItinerary } from './itinerary';

/**
 * Le programme d'un vrai compte : les mêmes règles que sur l'appareil, mais en
 * plusieurs écritures, et sous une contrainte de plus : la base refuse deux
 * journées au même rang, même le temps d'un échange.
 */

const base = vi.hoisted(() => ({
  voyage: { date_mode: 'exact', start_date: '2027-07-12' as string | null },
  jours: [] as { id: string; day_index: number }[],
  items: [] as { day_id: string; title: string }[],
  journal: [] as string[],
}));

vi.mock('./supabase', () => {
  /** Une requête qui s'exécute quand on l'attend, sur les tableaux ci-dessus. */
  const requete = (table: string) => {
    let action = 'lire';
    let charge: unknown;
    let cible: (jour: { id: string }) => boolean = () => true;
    const executer = () => {
      if (table === 'itineraries') {
        return { data: { id: 'p1', trips: base.voyage, itinerary_days: base.jours }, error: null };
      }
      if (table === 'itinerary_items') {
        if (action === 'inserer') base.items.push(...(charge as typeof base.items));
        return { data: [], error: null };
      }
      if (action === 'retirer') {
        base.journal.push(`retirer ${base.jours.filter(cible).map((jour) => jour.day_index).join(',')}`);
        base.jours = base.jours.filter((jour) => !cible(jour));
      }
      if (action === 'changer') {
        const { day_index: vers } = charge as { day_index: number };
        base.journal.push(`changer ${base.jours.find(cible)!.day_index} en ${vers}`);
        base.jours = base.jours.map((jour) => (cible(jour) ? { ...jour, day_index: vers } : jour));
      }
      if (action === 'inserer') {
        const lignes = (charge as { day_index: number }[]).map((ligne) => ({ ...ligne, id: `n${ligne.day_index}` }));
        base.journal.push(`ajouter ${lignes.map((ligne) => ligne.day_index).join(',')}`);
        base.jours = [...base.jours, ...lignes];
      }
      const rangs = base.jours.map((jour) => jour.day_index);
      if (new Set(rangs).size !== rangs.length) return { data: null, error: new Error('deux journées au même rang') };
      return { data: [...base.jours].sort((a, b) => a.day_index - b.day_index), error: null };
    };
    const chaine = {
      select: () => chaine,
      order: () => chaine,
      limit: () => chaine,
      eq: (champ: string, valeur: string) => {
        if (champ === 'id') cible = (jour) => jour.id === valeur;
        return chaine;
      },
      in: (_champ: string, valeurs: string[]) => {
        cible = (jour) => valeurs.includes(jour.id);
        return chaine;
      },
      insert: (lignes: unknown) => ((action = 'inserer'), (charge = lignes), chaine),
      update: (ligne: unknown) => ((action = 'changer'), (charge = ligne), chaine),
      delete: () => ((action = 'retirer'), chaine),
      maybeSingle: () => Promise.resolve(executer()),
      then: (suite: (reponse: unknown) => unknown) => Promise.resolve(executer()).then(suite),
    };
    return chaine;
  };
  return { supabase: { from: requete, auth: { getUser: async () => ({ data: { user: { id: 'moi' } } }) } } };
});

const plan = (jours: number): Itinerary => ({
  days: Array.from({ length: jours }, (_, index) => ({
    dayIndex: index + 1,
    summary: '',
    slots: [{ position: 10, kind: 'meal', title: `Dîner du jour ${index + 1}`, startTime: '20:00', budgetCents: 0, reason: '' }],
  })),
  totalBudgetCents: 0,
  everyoneServed: true,
  axes: [],
});

describe('le programme d’un vrai compte', () => {
  beforeEach(() => {
    base.voyage = { date_mode: 'exact', start_date: '2027-07-12' };
    base.jours = [1, 2, 3, 4].map((rang) => ({ id: `j${rang}`, day_index: rang }));
    base.items = [];
    base.journal = [];
  });

  it('allongé, libère le rang du départ avant d’y mettre un jour', async () => {
    await getItinerary().ajusterLesJours('v1', plan(6));
    expect(base.journal).toEqual(['changer 4 en 6', 'ajouter 4,5']);
    expect(base.jours.find((jour) => jour.id === 'j4')?.day_index).toBe(6);
    // Seuls les jours ajoutés reçoivent leurs créneaux.
    expect(base.items.map((item) => [item.day_id, item.title])).toEqual([
      ['n4', 'Dîner du jour 4'],
      ['n5', 'Dîner du jour 5'],
    ]);
  });

  it('raccourci, retire les jours avant de rapprocher le départ', async () => {
    await getItinerary().ajusterLesJours('v1', plan(2));
    expect(base.journal).toEqual(['retirer 2,3', 'changer 4 en 2']);
    expect(base.items).toEqual([]);
  });

  it('au bon compte, n’écrit rien', async () => {
    await getItinerary().ajusterLesJours('v1', plan(4));
    expect(base.journal).toEqual([]);
  });

  it('se date d’après le voyage, pas d’après ce qui fut écrit avec lui', async () => {
    const dates = async () => (await getItinerary().load('v1'))!.map((jour) => jour.date);
    expect(await dates()).toEqual(['2027-07-12', '2027-07-13', '2027-07-14', '2027-07-15']);
    base.voyage = { date_mode: 'month', start_date: '2027-07-12' };
    expect(await dates()).toEqual([null, null, null, null]);
  });
});
