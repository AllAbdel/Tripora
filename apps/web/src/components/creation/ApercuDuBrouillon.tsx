import { useState } from 'react';
import { Check, Pencil } from 'lucide-react';
import { findDestination } from '@tripora/core';
import { cn } from '@/lib/cn';
import { estNatif } from '@/lib/natif';
import { resumeDuBrouillon } from '@/lib/resumeDuBrouillon';
import { isStepComplete, STEPS, suggestTitle, useTripDraft, type StepId } from '@/stores/tripDraft';

/**
 * Le voyage qui prend forme, à droite des questions, sur un ordinateur.
 *
 * L'assistant était une colonne de téléphone au milieu d'un écran large, et
 * ses réponses disparaissaient l'une après l'autre. Elles s'affichent ici au
 * fur et à mesure, sur la photo de la ville choisie, et un clic sur l'une y
 * ramène : plus besoin de reculer question par question.
 *
 * Ce qui n'a pas encore été demandé reste vide. Le brouillon a des valeurs par
 * défaut (quatre amis, quatre jours) : les montrer d'avance ferait dire à
 * quelqu'un ce qu'il n'a pas dit.
 */
export function ApercuDuBrouillon({
  courante,
  atteinte,
  onRevenir,
}: {
  /** La question affichée, ou `null` une fois toutes répondues. */
  courante: StepId | null;
  /** Le rang de la question la plus avancée qu'on ait ouverte. */
  atteinte: number;
  onRevenir: (etape: StepId) => void;
}) {
  const draft = useTripDraft();
  const destination =
    draft.destinationMode === 'fixed' && draft.destinationIds[0] ? findDestination(draft.destinationIds[0]) : undefined;
  const lignes = resumeDuBrouillon(draft);
  const titre =
    atteinte > STEPS.indexOf('destination') || destination ? suggestTitle(draft, destination?.name) : null;

  return (
    <aside
      aria-label="Votre voyage jusqu’ici"
      className="sticky top-0 isolate flex h-dvh flex-col justify-end gap-6 overflow-hidden bg-linear-160 from-brand-700
                 to-[#0b1a30] p-8 text-white"
    >
      {!estNatif && <Fond key={destination?.id ?? ''} id={destination?.id} />}
      <div>
        <p className="text-sm font-semibold text-white/85">Votre voyage</p>
        <p className="titre-lieu mt-2 text-4xl leading-[1.05] text-balance">{titre ?? 'Il prend forme ici'}</p>
      </div>
      <ol className="rounded-[1.125rem] bg-[rgb(8_14_24/0.55)] p-1.5 backdrop-blur-md">
        {STEPS.map((etape, rang) => {
          const ligne = lignes.find((entree) => entree.etape === etape);
          const repondue = rang < atteinte || (rang === atteinte && etape !== courante);
          // La question en cours montre ce qu'on y coche, dès que ça suffit.
          const affichee = repondue || (etape === courante && isStepComplete(etape, draft));
          const contenu = (
            <>
              <span className="w-24 shrink-0 text-sm text-white/75">{TERMES[etape]}</span>
              <span className="min-w-0 flex-1 text-[0.95rem] leading-snug font-semibold">
                {affichee && ligne ? ligne.valeur : <span aria-hidden className="text-white/45">…</span>}
              </span>
            </>
          );
          return (
            <li key={etape}>
              {repondue || etape === courante ? (
                <button
                  type="button"
                  onClick={() => onRevenir(etape)}
                  aria-current={etape === courante ? 'step' : undefined}
                  className={cn(
                    'group flex min-h-12 w-full items-center gap-3 rounded-xl px-3.5 py-2 text-start transition-colors',
                    etape === courante ? 'bg-white/15' : 'hover:bg-white/10',
                  )}
                >
                  {contenu}
                  {etape !== courante && (
                    <>
                      <Check className="size-4 shrink-0 text-white/80 group-hover:hidden" aria-hidden />
                      <Pencil className="hidden size-4 shrink-0 group-hover:block" aria-hidden />
                    </>
                  )}
                </button>
              ) : (
                <div className="flex min-h-12 items-center gap-3 px-3.5 py-2">{contenu}</div>
              )}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

const TERMES: Record<StepId, string> = {
  groupe: 'Qui',
  depart: 'Départ',
  destination: 'Destination',
  dates: 'Quand',
  budget: 'Budget',
  envies: 'Envies',
};

/** La photo de la ville choisie, sinon celle de l'accueil. */
function Fond({ id }: { id: string | undefined }) {
  const [absente, setAbsente] = useState(false);
  return (
    <>
      <img
        src={id && !absente ? `/photos/1200/${id}.webp` : '/photos/site/accueil-960.webp'}
        alt=""
        decoding="async"
        onError={() => setAbsente(true)}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-[rgb(8_14_24/0.85)] via-[rgb(8_14_24/0.35)] to-[rgb(8_14_24/0.2)]"
      />
    </>
  );
}
