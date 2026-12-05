import { lazy, Suspense } from 'react';
import { useGuide } from '@/stores/guide';

// Ouverts à la demande seulement : ils n'ont rien à faire dans le paquet principal.
const AccueilDePlumio = lazy(() => import('./AccueilDePlumio'));
const VisiteGuidee = lazy(() => import('./VisiteGuidee'));

/**
 * Le guide de Plumio, quand on l'a demandé — jamais de lui-même.
 *
 * Il s'ouvrait autrefois au premier lancement, puis à la première arrivée
 * dans ses voyages : c'était une fenêtre de plus entre la personne et ce
 * qu'elle venait faire. On le lance désormais depuis le profil, ou depuis le
 * lien « Guide » du pied de page sur le site (`stores/guide.ts`).
 *
 * Deux temps : l'accueil (`AccueilDePlumio`), puis la visite
 * (`VisiteGuidee`), qui montre comment créer un voyage.
 */
export function GuideDePlumio() {
  const phase = useGuide((etat) => etat.phase);
  const commencerLaVisite = useGuide((etat) => etat.commencerLaVisite);
  const fermer = useGuide((etat) => etat.fermer);

  if (!phase) return null;
  return (
    <Suspense fallback={null}>
      {phase === 'accueil' ? (
        <AccueilDePlumio surCommencer={commencerLaVisite} surPasser={fermer} />
      ) : (
        <VisiteGuidee surFermer={fermer} />
      )}
    </Suspense>
  );
}
