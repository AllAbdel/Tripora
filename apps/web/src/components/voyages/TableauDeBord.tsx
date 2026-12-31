import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CalendarDays, Star, Ticket, Trash2, Users } from 'lucide-react';
import { MONTHS_FR, moisOuPartir, paysAPreciser } from '@tripora/core';
import { Drapeau } from '@/components/Drapeau';
import { cn } from '@/lib/cn';
import { estNatif } from '@/lib/natif';
import { compteARebours, datesCourtes, estPasse, etatDuVoyage, voyageEnVedette } from '@/lib/resumeDuVoyage';
import type { TripSummary } from '@/lib/trips';
import { usePhotoDuVoyage } from '@/lib/usePhotoDuVoyage';
import { destinationsDuMois } from '@/lib/vitrine';
import { useAvisEnDirect } from '@/lib/avis';

interface Gestes {
  epingles: ReadonlySet<string>;
  onEpingler: (trip: TripSummary) => void;
  onSupprimer: (trip: TripSummary) => void;
}

/**
 * Mes trips, sur un ordinateur.
 *
 * La liste du téléphone, posée telle quelle sur un écran large, laissait les
 * deux tiers de la page vides et traitait pareil le voyage de la semaine
 * prochaine et celui d'il y a deux ans. Ici, le prochain départ d'abord, en
 * grand, avec les écrans qu'on ouvre le plus ; puis les autres, puis les
 * souvenirs. À la souris on ne glisse pas une carte : épingler et supprimer
 * sont des boutons, au même endroit sur chacune.
 */
export function TableauDeBord({ trips, ...gestes }: { trips: readonly TripSummary[] } & Gestes) {
  const vedette = voyageEnVedette(trips);
  const autres = trips.filter((trip) => trip !== vedette && !estPasse(trip));
  const passes = trips.filter((trip) => trip !== vedette && estPasse(trip));

  return (
    <div className="space-y-12">
      <div className={cn('grid items-stretch gap-6', vedette && 'xl:grid-cols-[minmax(0,1fr)_19rem]')}>
        {vedette && <Vedette trip={vedette} {...gestes} />}
        <IdeesDuMois enLigne={!vedette} />
      </div>
      {autres.length > 0 && (
        <Rangee titre={vedette ? 'Mes autres trips' : 'Mes trips'} trips={autres} {...gestes} />
      )}
      {passes.length > 0 && <Rangee titre="Déjà vécus" trips={passes} {...gestes} />}
    </div>
  );
}

function Rangee({ titre, trips, ...gestes }: { titre: string; trips: readonly TripSummary[] } & Gestes) {
  return (
    <section>
      <h2 className="titre-lieu mb-5 text-2xl">{titre}</h2>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 xl:grid-cols-3">
        {trips.map((trip) => (
          <li key={trip.id}>
            <Carte trip={trip} {...gestes} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Le prochain départ : sa photo, son compte à rebours, et les écrans qu'on ouvre le plus. */
function Vedette({ trip, ...gestes }: { trip: TripSummary } & Gestes) {
  const base = `/voyages/${trip.id}`;
  const dates = datesCourtes(trip.startDate, trip.endDate);
  const raccourcis: readonly (readonly [adresse: string, texte: string])[] = [
    ...(trip.destinationId ? ([[`${base}/itineraire`, 'Programme']] as const) : []),
    [`${base}/reservations`, 'Réservations'],
    [`${base}/budget`, 'Dépenses'],
    [`${base}/discussion`, 'Discussion'],
  ];

  return (
    <article
      className="relative isolate flex min-h-96 flex-col justify-end overflow-hidden rounded-[1.5rem] bg-linear-160 from-brand-600
                 to-[#0b1a30] p-8 text-white"
    >
      <Photo trip={trip} creditEnHaut />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-[rgb(8_14_24/0.88)] via-[rgb(8_14_24/0.4)] via-55% to-[rgb(8_14_24/0.12)]"
      />
      <Actions trip={trip} surPhoto className="absolute end-4 top-4" {...gestes} />
      <p className="text-lg font-semibold">{compteARebours(trip) ?? etatDuVoyage(trip.status)}</p>
      <h2 className="titre-lieu mt-1 text-5xl leading-[1.02] text-balance" translate="no">
        {trip.title}
      </h2>
      <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-white/90">
        {trip.destinationName && (
          <span className="inline-flex items-center gap-2">
            <Drapeau code={trip.destinationCountryCode} />
            {trip.destinationName}
          </span>
        )}
        {dates && (
          <span className="chiffres inline-flex items-center gap-2">
            <CalendarDays className="size-4" aria-hidden />
            {dates}
          </span>
        )}
        <span className="inline-flex items-center gap-2">
          <Users className="size-4" aria-hidden />
          {trip.participants === 1 ? 'Vous, en solo' : `${trip.participants} personnes`}
        </span>
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Link
          to={base}
          className="pressable text-brand-700 inline-flex min-h-12 items-center gap-2 rounded-[0.875rem] bg-white px-5 font-semibold"
        >
          Ouvrir le trip
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        {raccourcis.map(([adresse, texte]) => (
          <Link
            key={adresse}
            to={adresse}
            className="inline-flex min-h-12 items-center rounded-[0.875rem] bg-white/15 px-4 font-semibold backdrop-blur-md
                       transition-colors hover:bg-white/25"
          >
            {texte}
          </Link>
        ))}
      </div>
    </article>
  );
}

function Carte({ trip, ...gestes }: { trip: TripSummary } & Gestes) {
  const dates = datesCourtes(trip.startDate, trip.endDate);
  return (
    <article className="group relative">
      <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[1.125rem] bg-linear-145 from-brand-400 to-brand-800">
        <Photo trip={trip} />
        {!trip.destinationId && (
          <span aria-hidden className="titre-lieu absolute inset-0 grid place-items-center text-3xl text-white/90">
            On part où ?
          </span>
        )}
        <span className="absolute start-3 top-3 rounded-lg bg-[rgb(8_14_24/0.6)] px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
          {estPasse(trip) ? etatDuVoyage('done') : (compteARebours(trip) ?? etatDuVoyage(trip.status))}
        </span>
      </div>
      <div className="mt-3 flex items-start gap-1">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg leading-tight font-bold tracking-tight" translate="no">
            <Link
              to={`/voyages/${trip.id}`}
              className="underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-[1.125rem]"
            >
              {trip.title}
            </Link>
          </h3>
          <p className="text-muted mt-1 flex flex-wrap gap-x-1.5 text-[0.95rem]">
            {[
              trip.destinationName,
              dates,
              trip.participants === 1 ? 'Vous, en solo' : `${trip.participants} personnes`,
            ]
              .filter((morceau): morceau is string => Boolean(morceau))
              .map((morceau, rang) => (
                <span key={morceau} className="inline-flex gap-x-1.5">
                  {rang > 0 && <span aria-hidden>·</span>}
                  <span>{morceau}</span>
                </span>
              ))}
          </p>
        </div>
        {/* Au-dessus du lien qui couvre la carte. */}
        <Actions trip={trip} className="relative z-10 -me-2" {...gestes} />
      </div>
    </article>
  );
}

function Actions({
  trip,
  epingles,
  onEpingler,
  onSupprimer,
  surPhoto = false,
  className,
}: { trip: TripSummary; surPhoto?: boolean; className?: string } & Gestes) {
  const epingle = epingles.has(trip.id);
  const bouton = cn(
    'grid size-11 place-items-center rounded-full transition-colors',
    surPhoto ? 'bg-[rgb(8_14_24/0.45)] text-white backdrop-blur-md hover:bg-[rgb(8_14_24/0.7)]' : 'text-muted hover:bg-brand-500/10',
  );
  const epinglerTexte = epingle ? `Retirer ${trip.title} des favoris` : `Épingler ${trip.title}`;
  const supprimerTexte = `Supprimer ${trip.title}`;
  return (
    <div className={cn('flex', surPhoto && 'gap-2', className)}>
      <button type="button" aria-label={epinglerTexte} title={epinglerTexte} onClick={() => onEpingler(trip)} className={bouton}>
        <Star className={cn('size-5', epingle && 'fill-current', epingle && (surPhoto ? 'text-gold-300' : 'text-gold-500'))} aria-hidden />
      </button>
      <button type="button" aria-label={supprimerTexte} title={supprimerTexte} onClick={() => onSupprimer(trip)} className={bouton}>
        <Trash2 className="size-5" aria-hidden />
      </button>
    </div>
  );
}

/** La photo du lieu et son crédit ; rien quand la destination n'est pas choisie, le fond suffit. */
function Photo({ trip, creditEnHaut = false }: { trip: TripSummary; creditEnHaut?: boolean }) {
  const photo = usePhotoDuVoyage(trip);
  const [echouee, setEchouee] = useState(false);
  if (!photo || echouee) return null;
  return (
    <>
      <img
        src={photo.url}
        alt=""
        decoding="async"
        onError={() => setEchouee(true)}
        className={cn(
          'absolute inset-0 -z-20 size-full object-cover',
          !creditEnHaut && 'transition-transform duration-500 ease-[var(--ease-pose)] group-hover:scale-[1.03]',
        )}
      />
      {!creditEnHaut && (
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-[rgb(8_14_24/0.6)] to-transparent" />
      )}
      {photo.credit && (
        <span
          translate="no"
          className={cn(
            'absolute max-w-[60%] truncate text-[0.65rem] leading-tight text-white/85 [text-shadow:0_1px_2px_rgb(0_0_0/0.7)]',
            creditEnHaut ? 'start-5 top-5' : 'end-3 bottom-2.5',
          )}
        >
          {photo.credit}
        </span>
      )}
    </>
  );
}

/** À côté du prochain départ, de quoi penser au suivant — ou rejoindre celui d'un autre. */
function IdeesDuMois({ enLigne }: { enLigne: boolean }) {
  const mois = moisOuPartir();
  const villes = destinationsDuMois(mois, 4, useAvisEnDirect());
  return (
    <aside className="flex flex-col gap-4 rounded-[1.5rem] border border-[color:var(--border-subtle)] surface-raised p-5">
      <h2 className="font-bold tracking-tight">{`Où partir en ${MONTHS_FR[mois - 1]} ?`}</h2>
      <ul className={cn('-mx-2 grid flex-1 content-start gap-0.5', enLigne ? 'grid-cols-4' : 'max-xl:grid-cols-2')}>
        {villes.map((ville) => (
          <li key={ville.id}>
            <Link
              to={`/voyages/nouveau?destination=${ville.id}`}
              className="hover:bg-brand-500/10 flex items-center gap-3 rounded-xl p-2 transition-colors"
            >
              <span className="block h-12 w-16 shrink-0 overflow-hidden rounded-[0.625rem] bg-linear-145 from-brand-400 to-brand-700">
                {!estNatif && (
                  <img
                    src={`/photos/480/${ville.id}.webp`}
                    alt=""
                    width={480}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold">{ville.name}</span>
                <span className="text-muted block truncate text-sm">{paysAPreciser(ville)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to="/rejoindre"
        className="text-brand-700 dark:text-brand-200 inline-flex min-h-11 items-center gap-2 border-t border-[color:var(--border-subtle)] pt-4
                   font-semibold underline-offset-4 hover:underline"
      >
        <Ticket className="size-5" aria-hidden />
        J’ai un code d’invitation
      </Link>
    </aside>
  );
}
