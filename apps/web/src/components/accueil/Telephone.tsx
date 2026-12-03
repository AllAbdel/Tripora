import { cn } from '@/lib/cn';

/**
 * Un téléphone dessiné, pour montrer l'application en marche sur l'accueil.
 *
 * Des dimensions fixes : la démonstration arrive après le reste de la page
 * (elle charge le carnet), et le cadre vide qui l'attend doit occuper
 * exactement sa place, sans rien pousser quand elle s'installe.
 */
export function Telephone({ attente = false, children }: { attente?: boolean; children?: React.ReactNode }) {
  return (
    <div
      className="mx-auto w-full max-w-[20rem] rounded-[2.75rem] bg-[#1a1713] p-2.5
                 shadow-[0_32px_64px_-32px_rgb(26_23_19/0.6)] ring-1 ring-black/10 dark:ring-white/10"
    >
      <div
        className={cn(
          'relative flex h-[36rem] flex-col overflow-hidden rounded-[2.25rem] bg-neutral-900 text-white',
          attente && 'squelette',
        )}
      >
        {children}
      </div>
    </div>
  );
}
