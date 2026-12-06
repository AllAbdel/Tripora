import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, ExternalLink, MapPin, Pin, Sparkles } from 'lucide-react';
import { AXIS_LABELS_FR, formatDistance } from '@tripora/core';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { demanderDesIdees, type EtatDesIdees, type IdeeDeLIA } from '@/lib/ai';
import { useAuth } from '@/lib/auth-context';
import { DUREE_LONGUE } from '@/lib/cache';
import { getDiscussion } from '@/lib/discussion';
import { useLangueActive } from '@/stores/langue';

/**
 * « Plus d'idées avec l'IA » : au-delà du carnet, à la demande.
 *
 * Le carnet reste la base — relu, traduit, vérifié à la main. L'IA vient en
 * plus, et seulement quand on appuie : elle propose des lieux, et le serveur
 * ne garde que ceux que Wikipédia confirme (l'article existe, le lieu est à
 * moins de 80 km). Ce qui s'affiche le dit : la phrase vient de l'IA, la
 * position et la description de Wikipédia.
 *
 * Une idée qui plaît s'épingle pour le groupe : elle rejoint les épingles de
 * la discussion, et de là le programme et la carte.
 */
export function IdeesDeLIA({
  tripId,
  destinationId,
  deja,
}: {
  tripId: string;
  destinationId: string;
  /** Les noms et titres Wikipédia du carnet, pour ne pas les reproposer. */
  deja: readonly string[];
}) {
  const { identity } = useAuth();
  const langue = useLangueActive();
  const queryClient = useQueryClient();
  const cle = ['idees-ia', destinationId, langue];
  // Déjà demandées (la section a disparu le temps d'un filtre, puis revient) :
  // on les remontre sans redemander d'appuyer, et sans rappeler l'IA.
  const [demandee, setDemandee] = useState(() => queryClient.getQueryData(cle) !== undefined);

  const idees = useQuery({
    queryKey: cle,
    queryFn: () => demanderDesIdees(destinationId, langue, deja),
    enabled: demandee,
    staleTime: DUREE_LONGUE,
    gcTime: DUREE_LONGUE,
  });

  // Sans compte, pas d'IA : elle passe par le serveur, et le quota par personne.
  const sansCompte = !identity || identity.mode === 'local';

  return (
    <section aria-labelledby="idees-ia" className="space-y-3 pt-2">
      <div className="space-y-1">
        <h2 id="idees-ia" className="flex items-center gap-2 text-lg font-bold">
          <Sparkles className="text-brand-500 size-5" aria-hidden />
          Plus d’idées avec l’IA
        </h2>
        <p className="text-muted text-sm leading-relaxed">
          L’IA propose d’autres lieux. Tripora vérifie chacun sur Wikipédia — il existe, il est à
          moins de 80 km — avant de vous le montrer.
        </p>
      </div>

      {sansCompte ? (
        <p className="text-muted text-sm">Connectez-vous pour demander des idées à l’IA.</p>
      ) : !demandee || idees.isPending ? (
        <Button
          variant="secondary"
          block
          icon={<Sparkles className="size-4" aria-hidden />}
          loading={demandee && idees.isPending}
          onClick={() => setDemandee(true)}
        >
          {demandee ? 'L’IA cherche, Tripora vérifie…' : 'Demander des idées à l’IA'}
        </Button>
      ) : (
        <Resultat etat={idees.data} tripId={tripId} />
      )}
    </section>
  );
}

function Resultat({ etat, tripId }: { etat: EtatDesIdees | undefined; tripId: string }) {
  if (!etat || etat.statut === 'injoignable') {
    return <Banner tone="warning">L’IA n’a pas pu être jointe. Réessayez dans un instant.</Banner>;
  }
  if (etat.statut === 'non-configure') {
    return <Banner tone="info">Les idées de l’IA ne sont pas disponibles sur cette version de Tripora.</Banner>;
  }
  if (etat.statut === 'quota') {
    return <Banner tone="info">Vous avez utilisé toutes vos demandes à l’IA pour aujourd’hui. Elles reviennent demain.</Banner>;
  }
  if (etat.statut === 'indisponible') {
    return <Banner tone="warning">L’IA n’a rien pu proposer cette fois. Réessayez plus tard.</Banner>;
  }
  if (etat.idees.length === 0) {
    return (
      <Banner tone="info">
        Aucune idée de l’IA n’a passé la vérification : mieux vaut rien qu’un lieu inventé.
      </Banner>
    );
  }
  return (
    <div className="space-y-3">
      <ul className="animate-cascade space-y-3">
        {etat.idees.map((idee) => (
          <li key={idee.wikipedia}>
            <FicheDIdee idee={idee} tripId={tripId} />
          </li>
        ))}
      </ul>
      {etat.ecartees > 0 && (
        // Le nombre à part de la phrase : aucun accord à faire, dans aucune langue.
        <p className="text-muted text-xs leading-relaxed">
          <span className="chiffres">{`Écartées par la vérification : ${etat.ecartees}`}</span>{' '}
          <span>Introuvables sur Wikipédia, trop loin ou déjà au carnet.</span>
        </p>
      )}
    </div>
  );
}

function FicheDIdee({ idee, tripId }: { idee: IdeeDeLIA; tripId: string }) {
  const discussion = getDiscussion();
  const queryClient = useQueryClient();
  const epingler = useMutation({
    mutationFn: () =>
      discussion!.addPin(tripId, {
        label: idee.nom,
        lat: idee.lat,
        lng: idee.lng,
        url: idee.url,
        note: 'Idée de l’IA, vérifiée sur Wikipédia',
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['epingles', tripId] }),
  });

  return (
    <article className="surface-raised filet space-y-2.5 rounded-[var(--radius-card)] border p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="etiquette">{AXIS_LABELS_FR[idee.axe]}</span>
        <span className="text-muted inline-flex items-center gap-1 text-xs">
          <MapPin className="size-3.5" aria-hidden />
          <span className="chiffres">{formatDistance(idee.distanceKm)}</span>
        </span>
      </div>
      <h3 className="titre text-lg leading-tight">{idee.nom}</h3>
      <p className="text-sm leading-relaxed">{idee.pourquoi}</p>
      {idee.description && (
        // La description courte de Wikipédia, dans la langue de l'article.
        <p className="text-muted text-xs leading-relaxed" lang={idee.wikipedia.split(':')[0]} translate="no">
          {idee.description}
        </p>
      )}
      <p className="text-muted text-xs">Suggestion de l’IA, vérifiée sur Wikipédia</p>
      <div className="filet flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 text-sm">
        <a
          href={idee.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-600 dark:text-brand-300 inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-2 hover:underline"
        >
          Voir sur Wikipédia
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
        {discussion && (
          <button
            type="button"
            onClick={() => epingler.mutate()}
            disabled={epingler.isPending || epingler.isSuccess}
            className="text-brand-600 dark:text-brand-300 ms-auto inline-flex min-h-11 items-center gap-1.5 font-semibold disabled:opacity-70"
          >
            {epingler.isSuccess ? <Check className="size-4" aria-hidden /> : <Pin className="size-4" aria-hidden />}
            {epingler.isSuccess ? 'Épinglé pour le groupe' : 'Épingler pour le groupe'}
          </button>
        )}
      </div>
      {epingler.isError && (
        <Banner tone="warning">L’épingle n’a pas pu être posée. Réessayez dans un instant.</Banner>
      )}
    </article>
  );
}
