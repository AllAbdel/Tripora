import { useState } from 'react';
import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { climateFor, formatTemperature, paysAPreciser, type Destination } from '@tripora/core';
import { chargerCouverture } from '@/lib/cover';
import { vignette } from '@/lib/illustrations';
import { estNatif } from '@/lib/natif';
import { niveauDePrix } from '@/lib/vitrine';
import { cheminDuSommaire, langueDesPages } from '@/seo/mois';
import { useLangueActive } from '@/stores/langue';

/**
 * Une destination de la vitrine, en photo : la même carte que celle des pages
 * publiques (`carteDeDestination` dans `seo/pagesPubliques.ts`).
 *
 * Sur le site, la photo est servie par Tripora (`/photos/`, voir
 * `seo/photos.ts`) : demandée à Wikimedia au moment de la visite, elle
 * manquait une fois sur deux dès que Wikimedia freinait. Son crédit est sur la
 * page de la destination et sur « Crédits photos ». L'application mobile
 * n'embarque ni ces photos ni ces pages : elle garde la photo de couverture
 * des voyages, et la carte mène à la création d'un voyage.
 */
export function CarteDeVitrine({
  destination,
  mois,
  charger,
}: {
  destination: Destination;
  /** De 1 à 12 : le mois dont on donne la chaleur. */
  mois: number;
  charger: boolean;
}) {
  const langue = useLangueActive();
  const couverture = useQuery({
    // La clé de la carte de voyage : une photo déjà vue n'est pas redemandée.
    queryKey: ['couverture', destination.id],
    queryFn: () => chargerCouverture(destination),
    enabled: estNatif && charger,
    staleTime: Infinity,
    gcTime: 24 * 60 * 60 * 1000,
    retry: false,
  });
  const [echouee, setEchouee] = useState(false);
  const photo = estNatif
    ? couverture.data && vignette(couverture.data.url, 500)
    : `/photos/480/${destination.id}.webp`;
  const climat = climateFor(destination.id, mois);
  const prix = niveauDePrix(destination);
  const pays = paysAPreciser(destination);
  const lien = 'after:absolute after:inset-0 after:rounded-[1.125rem] group-hover:underline underline-offset-4';

  return (
    <article className="group relative">
      <div className="aspect-square overflow-hidden rounded-[1.125rem] bg-linear-145 from-brand-400 to-brand-700 sm:aspect-[4/3]">
        {photo && !echouee && (
          <img
            src={photo}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            onError={() => setEchouee(true)}
            className="size-full object-cover transition-transform duration-500 ease-[var(--ease-pose)] group-hover:scale-[1.04]"
          />
        )}
      </div>
      <h3 className="mt-3 text-[1.1rem] leading-tight font-bold tracking-tight">
        {estNatif ? (
          <Link to={`/voyages/nouveau?destination=${destination.id}`} className={lien}>
            {destination.name}
          </Link>
        ) : (
          <a href={`${cheminDuSommaire(langueDesPages(langue))}/${destination.id}`} className={lien}>
            {destination.name}
          </a>
        )}
      </h3>
      <p className="text-muted mt-0.5 flex flex-wrap gap-x-1.5 text-[0.95rem]">
        {pays && (
          <>
            <span>{pays}</span>
            <span aria-hidden>·</span>
          </>
        )}
        {climat && (
          <>
            <span className="chiffres">{formatTemperature(climat.avgHighC)}</span>
            <span aria-hidden>·</span>
          </>
        )}
        <span role="img" aria-label={`Budget sur place : ${prix.length} sur 3`}>
          {prix}
        </span>
      </p>
    </article>
  );
}
