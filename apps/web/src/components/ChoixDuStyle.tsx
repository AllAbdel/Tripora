import { Check } from 'lucide-react';
import { Card, CardBody } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { useTheme, type StyleVisuel } from '@/stores/theme';

/**
 * L'habit de l'application : épuré (par défaut), carnet, ou verre (à l'essai).
 *
 * Chaque choix montre un aperçu peint avec ses propres couleurs et sa propre
 * police, quel que soit l'habit en cours : on voit ce qu'on choisit avant de
 * le choisir. Les couleurs de l'aperçu sont celles des jetons de `index.css`
 * (le papier et l'encre du carnet, les gris de l'épuré, la lumière du verre),
 * recopiées ici parce qu'elles doivent rester visibles sous un autre habit.
 */

interface Habit {
  valeur: StyleVisuel;
  nom: string;
  detail: string;
  /** Une couleur, ou un dégradé pour le verre. */
  fond: string;
  carte: string;
  /** Le bord de la carte, quand il n'est pas le trait des lignes. */
  bord?: string;
  trait: string;
  encre: string;
  police: string;
}

const HABITS: Habit[] = [
  {
    valeur: 'epure',
    nom: 'Épuré',
    detail: 'Gris neutres, une seule police. L’information d’abord.',
    fond: '#f5f5f6',
    carte: '#ffffff',
    trait: '#e6e6e9',
    encre: '#111113',
    police: "'Inter Tight', system-ui, sans-serif",
  },
  {
    valeur: 'carnet',
    nom: 'Carnet',
    detail: 'Papier crème, encre brune, titres à empattements.',
    fond: '#f4efe4',
    carte: '#fffdf8',
    trait: '#e6ddcb',
    encre: '#1a1713',
    police: "'Fraunces', Georgia, serif",
  },
  {
    valeur: 'verre',
    nom: 'Verre',
    detail: 'Plaques translucides devant un fond de lumière.',
    fond:
      'radial-gradient(90% 80% at 0% 0%, color-mix(in oklab, var(--color-brand-300) 75%, transparent), transparent 70%),' +
      ' radial-gradient(80% 80% at 100% 100%, rgb(250 196 170 / 0.85), transparent 70%), #eef1f6',
    carte: 'rgb(255 255 255 / 0.55)',
    bord: 'rgb(255 255 255 / 0.9)',
    trait: 'rgb(17 24 39 / 0.1)',
    encre: '#111113',
    police: "'Inter Tight', system-ui, sans-serif",
  },
];

export function ChoixDuStyle() {
  const { style, setStyle } = useTheme();
  return (
    <Card>
      <CardBody className="space-y-3">
        <p className="text-sm font-semibold">Style</p>
        {/* Trois aperçus côte à côte sur un écran large ; sur un téléphone, une
            ligne chacun, l'aperçu à gauche du nom : trois colonnes y
            écraseraient les descriptions. */}
        <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Style">
          {HABITS.map((habit) => {
            const actif = style === habit.valeur;
            return (
              <button
                key={habit.valeur}
                type="button"
                role="radio"
                aria-checked={actif}
                onClick={() => setStyle(habit.valeur)}
                className={cn(
                  'relative flex items-center gap-3 rounded-[var(--radius-card)] border p-2 text-start',
                  'sm:flex-col sm:items-stretch sm:gap-2',
                  'transition-[border-color,transform] active:scale-[0.98]',
                  actif ? 'border-brand-500' : 'border-[color:var(--border-subtle)]',
                )}
              >
                {/* L'aperçu : un fond, une carte, un titre et deux lignes. */}
                <span
                  aria-hidden
                  className="block w-28 shrink-0 rounded-[calc(var(--radius-card)-4px)] p-2 sm:w-auto"
                  style={{ background: habit.fond }}
                >
                  <span
                    className="block rounded-md border p-2"
                    style={{ backgroundColor: habit.carte, borderColor: habit.bord ?? habit.trait }}
                  >
                    <span
                      className="block text-base leading-none font-semibold"
                      style={{ color: habit.encre, fontFamily: habit.police }}
                    >
                      Lisbonne
                    </span>
                    <span className="mt-2 block h-1.5 w-4/5 rounded-full" style={{ backgroundColor: habit.trait }} />
                    <span className="mt-1 block h-1.5 w-3/5 rounded-full" style={{ backgroundColor: habit.trait }} />
                  </span>
                </span>
                <span className="min-w-0 px-1 sm:pb-1">
                  <span className="flex items-center gap-1.5 text-sm font-semibold">
                    {habit.nom}
                    {actif && <Check className="text-brand-600 dark:text-brand-300 size-4" aria-hidden />}
                  </span>
                  <span className="text-muted mt-0.5 block text-xs leading-snug">{habit.detail}</span>
                </span>
              </button>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
