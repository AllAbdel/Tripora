import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * Compteur à deux boutons. Sur mobile, c'est nettement plus rapide qu'un champ
 * numérique : pas de clavier à ouvrir, pas de saisie à corriger.
 */
export function NumberStepper({
  value,
  onChange,
  min = 1,
  max = 30,
  label,
  aide,
  suffix,
  pas = 1,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
  /** Une ligne sous le libellé, quand le compteur a besoin d'être expliqué. */
  aide?: string;
  suffix?: string;
  /** Le saut d'un appui. Vingt caractères se comptent mal un par un. */
  pas?: number;
}) {
  const step = (delta: number) => onChange(Math.min(max, Math.max(min, value + delta * pas)));

  return (
    // Le libellé demande la place de son mot le plus long : s'il ne l'a pas
    // (« Участники » sur un petit téléphone), les boutons passent dessous.
    <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 rounded-2xl border border-[color:var(--border-subtle)] surface-raised p-3">
      <span className="min-w-0 flex-[1_1_min-content] ps-1">
        <span className="block font-medium">{label}</span>
        {aide && <span className="text-muted block text-sm">{aide}</span>}
      </span>
      <div className="flex items-center gap-1">
        <StepperButton onClick={() => step(-1)} disabled={value <= min} label={`Moins`}>
          <Minus className="size-4" aria-hidden />
        </StepperButton>
        <output
          aria-live="polite"
          className="min-w-14 text-center text-lg font-bold tabular-nums"
        >
          {/* La clé change avec la valeur : le chiffre glisse à chaque pas. */}
          <span key={value} className="chiffre-qui-change">
            {value}
          </span>
          {suffix && <span className="text-muted ms-1 text-sm font-medium">{suffix}</span>}
        </output>
        <StepperButton onClick={() => step(1)} disabled={value >= max} label={`Plus`}>
          <Plus className="size-4" aria-hidden />
        </StepperButton>
      </div>
    </div>
  );
}

function StepperButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        'grid size-11 place-items-center rounded-full border border-[color:var(--border-subtle)]',
        'transition-colors active:scale-95 disabled:opacity-40',
        !disabled && 'hover:border-brand-400 hover:text-brand-500',
      )}
    >
      {children}
    </button>
  );
}
