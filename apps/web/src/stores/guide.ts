import { create } from 'zustand';

/**
 * Le guide de démarrage, seulement quand on le demande.
 *
 * Deux temps (`components/guide/`) :
 * 1. **l'accueil**, en grand : Plumio se présente, de face ;
 * 2. **la visite**, sur les vraies pages : il montre comment créer un voyage,
 *    pas à pas, et c'est la personne qui appuie et qui remplit. Rien n'est
 *    créé à sa place.
 *
 * Il ne s'ouvre jamais de lui-même. Une fenêtre qui saute au visage dès le
 * premier lancement gênait plus qu'elle n'aidait : on le lance depuis le
 * profil (« Découvrir Tripora avec Plumio ») ou, sur le site, depuis le lien
 * « Guide » du pied de page. Rien à retenir d'une visite à l'autre, donc :
 * l'ancienne clé `tripora.guide-vu` peut traîner dans un navigateur, plus
 * personne ne la lit.
 */

/** Où en est le guide : rien, l'accueil de Plumio, ou la visite. */
export type PhaseDuGuide = 'accueil' | 'visite' | null;

interface EtatDuGuide {
  phase: PhaseDuGuide;
  /** Ouvre le guide depuis le début, par l'accueil de Plumio. */
  ouvrir: () => void;
  /** « C'est parti » : de l'accueil à la visite. */
  commencerLaVisite: () => void;
  /** Passé, terminé ou abandonné. */
  fermer: () => void;
}

export const useGuide = create<EtatDuGuide>((set) => ({
  phase: null,
  ouvrir: () => set({ phase: 'accueil' }),
  commencerLaVisite: () => set({ phase: 'visite' }),
  fermer: () => set({ phase: null }),
}));
