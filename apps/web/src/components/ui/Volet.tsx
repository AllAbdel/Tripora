import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';

/**
 * Une carte qui se déplie : le titre et l'essentiel d'abord, le détail à la
 * demande. Un aperçu de voyage empile une dizaine de cartes ; celles qu'on ne
 * consulte qu'une fois n'ont pas à prendre un écran chacune.
 *
 * `<details>` fait le travail — clavier, lecteur d'écran, état — sans JavaScript.
 */
export function Volet({
  icone,
  titre,
  apercu,
  children,
}: {
  icone: ReactNode;
  titre: string;
  /** L'essentiel en une ligne, lisible sans rien ouvrir. */
  apercu?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card>
      <details className="group">
        <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-[var(--radius-card)] px-5 py-4 [&::-webkit-details-marker]:hidden">
          {icone}
          <span className="min-w-0 flex-1">
            <h2 className="leading-snug font-semibold">{titre}</h2>
            {apercu && <span className="text-muted mt-0.5 block text-sm leading-snug">{apercu}</span>}
          </span>
          <ChevronDown
            className="text-muted size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
            aria-hidden
          />
        </summary>
        <div className="space-y-4 px-5 pb-5">{children}</div>
      </details>
    </Card>
  );
}
