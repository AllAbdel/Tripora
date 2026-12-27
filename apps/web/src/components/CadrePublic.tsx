import type { ReactNode } from 'react';
import { BarreDuSite } from '@/components/BarreDuSite';
import { PiedDePage } from '@/components/PiedDePage';
import { LienDEvitement } from '@/components/LienDEvitement';

/**
 * Le cadre des pages qu'on lit sans compte : l'accueil, les pages légales.
 *
 * La barre du site en haut, le plan du site en bas, et un fond uni entre les
 * deux (`.cadre-public`) : les halos de l'habit « verre » accompagnent
 * l'application ; sur le site, la couleur vient des photos.
 */
export function CadrePublic({
  children,
  connexion = true,
  pied = 'complet',
}: {
  children: ReactNode;
  /** L'écran de connexion n'a pas besoin du plan du site sous ses boutons. */
  pied?: 'complet' | 'discret';
  /** Le lien « Se connecter » de la barre. Inutile sur la page de connexion. */
  connexion?: boolean;
}) {
  return (
    <div className="cadre-public flex min-h-dvh flex-col">
      <LienDEvitement />
      <BarreDuSite connexion={connexion} />
      <div id="contenu" className="flex-1">
        {children}
      </div>
      <PiedDePage variante={pied} />
    </div>
  );
}
