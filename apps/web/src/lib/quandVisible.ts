import { useEffect, useState } from 'react';

/**
 * Vrai dès que l'élément approche de l'écran, et pour toujours ensuite.
 *
 * Pour ce qui coûte du réseau sans servir le premier coup d'œil : les photos
 * de la vitrine, la démonstration de l'accueil et le carnet qu'elle charge.
 * Une visite qui ne descend pas jusque-là ne les paie pas. La marge les fait
 * partir un peu avant d'être à l'écran, pour qu'ils y soient à l'arrivée.
 *
 * Renvoie une référence à poser sur l'élément (`ref={…}`) et l'état. Sans
 * `IntersectionObserver` (vieux navigateur, rendu sans fenêtre), l'élément
 * compte comme visible : mieux vaut un octet de trop qu'une section vide.
 */
export function useQuandVisible<T extends Element>(marge = '600px'): [(element: T | null) => void, boolean] {
  const [element, setElement] = useState<T | null>(null);
  const [vu, setVu] = useState(false);
  const sansObservateur = typeof IntersectionObserver === 'undefined';

  useEffect(() => {
    if (vu || !element || sansObservateur) return;
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((entree) => entree.isIntersecting)) {
          setVu(true);
          observateur.disconnect();
        }
      },
      { rootMargin: marge },
    );
    observateur.observe(element);
    return () => observateur.disconnect();
  }, [element, marge, sansObservateur, vu]);

  return [setElement, vu || sansObservateur];
}
