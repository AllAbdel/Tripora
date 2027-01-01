import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Clock, Heart, RotateCcw, X } from 'lucide-react';
import { AXIS_LABELS_FR, findDestination, formatCents, type PreferenceAxis } from '@tripora/core';
import { activitesDe, type Activite, type MomentDeLaJournee } from '@tripora/core/activites';
import { CarteQuiGlisse, type CarteQuiGlisseRef, type Decision } from '@/components/decouvrir/CarteQuiGlisse';
import { Telephone } from '@/components/accueil/Telephone';
import { DUREE_LONGUE } from '@/lib/cache';
import { CLE_DES_ILLUSTRATIONS, chargerIllustrations, usePhoto, vignette, type Illustration } from '@/lib/illustrations';
import { formatDuree } from '@/lib/duree';
import { cn } from '@/lib/cn';

/**
 * L'écran « Découvrir », en vrai, sur l'accueil.
 *
 * Une vidéo de démonstration montre une application ; celle-ci se laisse
 * essayer. Quatre activités de Lisbonne, tirées du carnet comme dans un
 * voyage : on les glisse (ou on utilise les boutons), et à la fin, celles
 * qu'on a gardées se rangent au moment de la journée où le programme les
 * mettrait. Rien n'est envoyé nulle part : c'est un état local, oublié en
 * quittant la page.
 *
 * Les photos sont celles de l'écran du voyage — même requête, même cache, et
 * même règle : une image sans licence connue ne s'affiche pas. Les noms et les
 * résumés se traduisent comme ailleurs, par le carnet de la langue active.
 */

const DESTINATION = 'lisbonne';
/** Une journée de palais, un soir de fado, un matin sucré, l'après-midi à l'Alfama. */
const PAQUET = ['sintra', 'fado', 'pasteis', 'alfama'].map((id) => `${DESTINATION}/${id}`);

const ORDRE_DES_MOMENTS: readonly MomentDeLaJournee[] = ['matin', 'apres-midi', 'soir', 'journee'];
const MOMENTS: Record<MomentDeLaJournee, string> = {
  matin: 'Le matin',
  'apres-midi': 'L’après-midi',
  soir: 'Le soir',
  journee: 'À la journée',
};

/** Le fond d'une carte sans photo : les couleurs de l'écran Découvrir. */
const FONDS: Record<PreferenceAxis, string> = {
  culture: 'from-amber-700 to-rose-900',
  nature: 'from-emerald-600 to-teal-900',
  food: 'from-orange-600 to-red-900',
  nightlife: 'from-fuchsia-700 to-indigo-950',
  relax: 'from-sky-500 to-cyan-900',
  adventure: 'from-lime-600 to-emerald-950',
  shopping: 'from-pink-600 to-purple-900',
  offbeat: 'from-violet-600 to-slate-900',
};

function prix(cents: number): string {
  return cents === 0 ? 'Gratuit' : formatCents(cents, 'EUR', { hideCentimes: true });
}

export default function DemoDecouvrir() {
  const ville = findDestination(DESTINATION);
  const toutes = useMemo(() => activitesDe(DESTINATION), []);
  const paquet = useMemo(
    () => PAQUET.map((id) => toutes.find((activite) => activite.id === id)).filter((a): a is Activite => Boolean(a)),
    [toutes],
  );
  // La requête de l'écran Découvrir, sur toute la ville : la même clé doit
  // garder la même réponse, sans quoi un voyage à Lisbonne hériterait d'un
  // cache à quatre photos.
  const images = useQuery({
    queryKey: [CLE_DES_ILLUSTRATIONS, DESTINATION],
    queryFn: () => chargerIllustrations(toutes),
    staleTime: DUREE_LONGUE,
    gcTime: DUREE_LONGUE,
  });

  const [rang, setRang] = useState(0);
  const [gardees, setGardees] = useState<readonly string[]>([]);
  const carte = useRef<CarteQuiGlisseRef | null>(null);
  const courante = paquet[rang];
  const suivante = paquet[rang + 1];

  function decider(decision: Decision) {
    if (!courante) return;
    if (decision === 'envie') setGardees((avant) => [...avant, courante.id]);
    setRang((avant) => avant + 1);
  }

  function revenir() {
    const precedente = paquet[rang - 1];
    if (!precedente) return;
    setGardees((avant) => avant.filter((id) => id !== precedente.id));
    setRang((avant) => avant - 1);
  }

  function recommencer() {
    setGardees([]);
    setRang(0);
  }

  return (
    <Telephone>
      <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-white/55 uppercase">Découvrir</p>
          <p className="titre truncate text-xl leading-tight">{ville?.name}</p>
        </div>
        <span className="chiffres shrink-0 text-xs text-white/60" aria-live="polite">
          {Math.min(rang, paquet.length)}/{paquet.length}
        </span>
      </div>

      {courante ? (
        <>
          <div className="relative mx-3 flex-1">
            {suivante && (
              <div aria-hidden className="absolute inset-0 scale-[0.95] opacity-60">
                <Face activite={suivante} illustration={images.data?.[suivante.id]} />
              </div>
            )}
            <div className="absolute inset-0">
              <CarteQuiGlisse
                key={courante.id}
                ref={carte}
                etiquette={courante.nom}
                peutRevenir={rang > 0}
                surDecision={decider}
                surRetour={revenir}
              >
                <Face activite={courante} illustration={images.data?.[courante.id]} />
              </CarteQuiGlisse>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 px-4 pt-3 pb-5">
            <BoutonRond
              libelle="Revenir à la précédente"
              onClick={revenir}
              disabled={rang === 0}
              className="size-11 border-white/30 text-white/80"
            >
              <RotateCcw className="size-4" aria-hidden />
            </BoutonRond>
            <BoutonRond
              libelle="Pas pour moi"
              onClick={() => carte.current?.lancer('sans-moi')}
              className="size-14 border-rose-400 text-rose-300"
            >
              <X className="size-7" aria-hidden />
            </BoutonRond>
            <BoutonRond
              libelle="J’y vais"
              onClick={() => carte.current?.lancer('envie')}
              className="size-14 border-emerald-400 bg-emerald-400/10 text-emerald-300"
            >
              <Heart className="size-7 fill-current" aria-hidden />
            </BoutonRond>
          </div>
        </>
      ) : (
        <Selection
          gardees={paquet.filter((activite) => gardees.includes(activite.id))}
          surRecommencer={recommencer}
        />
      )}
    </Telephone>
  );
}

function Face({ activite, illustration }: { activite: Activite; illustration: Illustration | undefined }) {
  const { montrable, surErreur } = usePhoto(illustration);

  return (
    <article className="relative h-full w-full overflow-hidden rounded-3xl bg-neutral-800 shadow-2xl">
      {montrable && illustration ? (
        <img
          src={vignette(illustration.url, 500)}
          alt=""
          draggable={false}
          onError={surErreur}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className={cn('absolute inset-0 bg-gradient-to-br', FONDS[activite.axis])} />
      )}

      <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/50 to-transparent p-3 pb-8">
        <span className="rounded-full bg-black/40 px-2.5 py-1 text-[0.7rem] font-semibold backdrop-blur">
          {AXIS_LABELS_FR[activite.axis]}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 space-y-2 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-20">
        <h3 className="titre text-2xl leading-tight">{activite.nom}</h3>
        <p className="line-clamp-3 text-sm leading-snug text-white/90">{activite.resume}</p>
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <Puce>
            <Clock className="size-3" aria-hidden />
            {formatDuree(activite.dureeHeures)}
          </Puce>
          <Puce>{prix(activite.prixCents)}</Puce>
          <Puce>{MOMENTS[activite.moment]}</Puce>
        </div>
        {montrable && illustration && (
          <p className="truncate text-[0.6rem] text-white/60">
            Photo : {illustration.auteur ?? 'Wikimedia Commons'} · {illustration.licence}
          </p>
        )}
      </div>
    </article>
  );
}

/**
 * La fin du paquet : ce qu'on a gardé, rangé au moment de la journée où le
 * programme le placerait. C'est la promesse de l'application, tenue en petit.
 */
function Selection({
  gardees,
  surRecommencer,
}: {
  gardees: readonly Activite[];
  surRecommencer: () => void;
}) {
  const rangees = [...gardees].sort(
    (a, b) => ORDRE_DES_MOMENTS.indexOf(a.moment) - ORDRE_DES_MOMENTS.indexOf(b.moment),
  );
  const total = gardees.reduce((somme, activite) => somme + activite.prixCents, 0);

  return (
    <div className="animate-rise flex flex-1 flex-col px-5 pb-5">
      <p className="titre text-2xl leading-tight">Votre sélection</p>
      {rangees.length === 0 ? (
        <p className="mt-3 text-sm leading-relaxed text-white/75">
          Rien ne vous a tenté ? Le carnet compte plus de 4 000 autres activités, dans plus de
          600 destinations.
        </p>
      ) : (
        <>
          <p className="mt-1 text-sm text-white/65">Chaque activité à son moment de la journée.</p>
          <ol className="mt-4 space-y-2.5">
            {rangees.map((activite) => (
              <li key={activite.id} className="rounded-2xl bg-white/[0.07] px-3.5 py-3">
                <span className="block text-[0.65rem] font-semibold tracking-[0.12em] text-emerald-300 uppercase">
                  {MOMENTS[activite.moment]}
                </span>
                <span className="mt-0.5 block font-semibold leading-snug">{activite.nom}</span>
                <span className="chiffres mt-0.5 block text-xs text-white/60">
                  {/* Deux morceaux : « Gratuit » se traduit seul, la durée est déjà dans la langue. */}
                  <span>{formatDuree(activite.dureeHeures)}</span> · <span>{prix(activite.prixCents)}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-3 flex items-baseline justify-between text-sm text-white/70">
            <span>Par personne</span>
            <span className="chiffres font-semibold text-white">{prix(total)}</span>
          </p>
        </>
      )}

      <div className="mt-auto space-y-2 pt-4">
        <Link
          to={`/voyages/nouveau?destination=${DESTINATION}`}
          className="pressable flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-white px-4
                     font-semibold text-neutral-900"
        >
          Créer ce voyage
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <button
          type="button"
          onClick={surRecommencer}
          className="pressable flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl text-sm
                     font-semibold text-white/80"
        >
          <RotateCcw className="size-4" aria-hidden />
          Recommencer
        </button>
      </div>
    </div>
  );
}

function Puce({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 backdrop-blur">{children}</span>
  );
}

function BoutonRond({
  libelle,
  onClick,
  disabled,
  className,
  children,
}: {
  libelle: string;
  onClick: () => void;
  disabled?: boolean;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={libelle}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'pressable grid shrink-0 place-items-center rounded-full border-2 transition-opacity disabled:opacity-30',
        className,
      )}
    >
      {children}
    </button>
  );
}
