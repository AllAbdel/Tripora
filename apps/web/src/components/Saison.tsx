import { CalendarRange } from 'lucide-react';
import { arretAnnonce, direLArret, direLaSaison, type DatesDuVoyage, type LieuDeSaison } from '@tripora/core/saisons';
import { cn } from '@/lib/cn';

/**
 * Quand une idée est possible : ses mois, ou l'arrêt annoncé s'il y en a un.
 *
 * Rien du tout quand elle vaut toute l'année. C'est le cas de neuf idées sur
 * dix : le dire partout ne signalerait plus les autres.
 */
export function Saison({
  lieu,
  dates,
  className,
  tailleDeLIcone = 'size-4',
}: {
  lieu: LieuDeSaison;
  /** Les dates du voyage : un arrêt n'est annoncé que s'il le touche. */
  dates: DatesDuVoyage | null;
  className?: string;
  tailleDeLIcone?: string;
}) {
  const arret = arretAnnonce(lieu, dates);
  const quand = arret ? direLArret(arret) : direLaSaison(lieu);
  if (!quand) return null;

  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <CalendarRange className={cn(tailleDeLIcone, 'shrink-0')} aria-hidden />
      <span>
        {/* L'icône dit « saison » à qui la voit. */}
        <span className={arret ? undefined : 'sr-only'}>{arret ? 'Arrêt annoncé :' : 'Saison :'}</span>{' '}
        {/* Des mois et des dates, déjà écrits dans la langue de la personne. */}
        <span translate="no">{quand}</span>
      </span>
    </span>
  );
}
