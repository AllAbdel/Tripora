import { Download, Smartphone } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * L'application Android en téléchargement direct, et où en est l'iPhone.
 *
 * Sur le site seulement : dans l'application, ce serait proposer de
 * s'installer soi-même. L'accueil ne l'affiche donc que hors de Capacitor.
 *
 * L'adresse reste sur le domaine du site. L'hébergeur la redirige vers le
 * dernier APK publié par l'intégration continue (`mobile.yml`), reconstruit et
 * signé à chaque mise à jour du site : le fichier n'est jamais en retard sur
 * lui, et le dépôt ne transporte pas quinze mégaoctets de binaire de plus à
 * chaque version. La redirection est déclarée deux fois, une par hébergeur
 * (`public/_redirects`, `vercel.json`), et le service worker la laisse passer
 * (`navigateFallbackDenylist`) : sans quoi il répondrait par l'application
 * au lieu du fichier.
 *
 * L'iPhone n'a pas encore son application : il faut un compte développeur
 * Apple pour la publier. Le dire plutôt que cacher la case — la question
 * viendrait quand même.
 */
const ADRESSE_DE_L_APK = '/telechargement/tripora.apk';

export function TelechargerLApplication({ className }: { className?: string }) {
  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex flex-wrap gap-2.5">
        <a
          href={ADRESSE_DE_L_APK}
          download="tripora.apk"
          className="pressable surface-raised filet inline-flex min-h-12 items-center gap-3 rounded-[var(--radius-card)]
                     border px-4 py-2 shadow-[var(--shadow-card)]"
        >
          <Download className="text-brand-600 dark:text-brand-300 size-5 shrink-0" aria-hidden />
          <span className="text-start leading-tight">
            <span className="text-muted block text-[0.7rem] font-semibold">Application Android</span>
            <span className="block font-semibold">Télécharger l’APK</span>
          </span>
        </a>
        <p
          className="text-muted inline-flex min-h-12 items-center gap-3 rounded-[var(--radius-card)] border border-dashed
                     border-[color:var(--border-fort)] px-4 py-2"
        >
          <Smartphone className="size-5 shrink-0" aria-hidden />
          <span className="leading-tight">
            <span className="block text-[0.7rem] font-semibold">Application iPhone</span>
            <span className="block font-semibold">Pas encore disponible</span>
          </span>
        </p>
      </div>
      <p className="text-muted text-xs">
        Android vous demandera d’autoriser l’installation depuis votre navigateur.
      </p>
    </div>
  );
}
