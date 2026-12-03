import { useState } from 'react';
import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Sun } from 'lucide-react';
import { climateFor, formatTemperature, type Destination } from '@tripora/core';
import { Drapeau } from '@/components/Drapeau';
import { chargerCouverture, creditDeLaPhoto } from '@/lib/cover';
import { vignette } from '@/lib/illustrations';
import { estNatif } from '@/lib/natif';
import { niveauDePrix } from '@/lib/vitrine';
import { cn } from '@/lib/cn';

/**
 * Une destination de la vitrine, en photo.
 *
 * C'était une ligne : un drapeau, un nom, « €€ ». Exact, et sans aucun
 * pouvoir d'évocation — or c'est la section qui doit donner envie de partir à
 * qui n'a encore rien décidé. Elle montre maintenant la ville : la photo de
 * couverture que l'application utilise déjà pour les voyages (même requête,
 * même cache, gardée un an côté serveur), le nom posé dessus dans la romane,
 * et deux faits en pastilles — la chaleur du mois et le budget sur place.
 *
 * La photo ne part que lorsque la carte approche de l'écran (`charger`) : la
 * vitrine est sous la ligne de flottaison, une visite qui s'arrête au titre ne
 * la paie pas. Le crédit est écrit sur la photo, comme partout ailleurs.
 *
 * Sur le site, la carte mène à la page publique de la destination ; dans
 * l'application, qui n'embarque pas ces pages, à la création d'un voyage vers
 * elle.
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
  const couverture = useQuery({
    // La clé de la carte de voyage : une photo déjà vue n'est pas redemandée.
    queryKey: ['couverture', destination.id],
    queryFn: () => chargerCouverture(destination),
    enabled: charger,
    staleTime: Infinity,
    gcTime: 24 * 60 * 60 * 1000,
    retry: false,
  });
  const [echouee, setEchouee] = useState(false);
  const photo = couverture.data && !echouee ? couverture.data : null;
  const attente = charger && couverture.isLoading;
  const climat = climateFor(destination.id, mois);
  const prix = niveauDePrix(destination);

  const contenu = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden">
        {photo ? (
          <img
            src={vignette(photo.url, 500)}
            srcSet={`${vignette(photo.url, 500)} 500w, ${vignette(photo.url, 960)} 960w`}
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setEchouee(true)}
            className="absolute inset-0 size-full object-cover transition-transform duration-[360ms]
                       ease-[var(--ease-pose)] group-hover:scale-[1.03]"
          />
        ) : (
          <Plaque nom={destination.name} attente={attente} />
        )}

        {/* Un voile sous le texte blanc, seulement quand il y a une photo :
            le nom doit tenir sur un ciel blanc comme sur une ruelle sombre. */}
        {photo && (
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#1a1713]/90 from-0% via-[#1a1713]/45 via-45%
                       to-transparent to-75%"
          />
        )}

        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {climat ? (
            <Puce sombre={Boolean(photo)} titre="Température maximale moyenne du mois">
              <Sun className="size-3.5" aria-hidden />
              <span className="chiffres">{formatTemperature(climat.avgHighC)}</span>
            </Puce>
          ) : (
            <span />
          )}
          <Puce
            sombre={Boolean(photo)}
            titre="Budget sur place"
            etiquette={`Budget sur place : ${prix.length} sur 3`}
          >
            <span className="chiffres">{prix}</span>
          </Puce>
        </div>

        <div className={cn('absolute inset-x-4 bottom-3', !photo && 'text-[color:var(--text-strong)]')}>
          <span
            className={cn(
              'etiquette flex items-center gap-1.5',
              photo ? 'text-[#fffdf8]/90 [text-shadow:0_1px_2px_rgb(0_0_0/0.5)]' : 'text-[color:var(--text-muted)]',
            )}
          >
            <Drapeau code={destination.countryCode} pays={destination.country} className="shrink-0" />
            <span className="truncate">{destination.country}</span>
          </span>
          <h3
            className={cn(
              'titre-lieu mt-0.5 line-clamp-2 text-[1.75rem] leading-[1.05]',
              photo && 'text-[#fffdf8]',
            )}
          >
            {destination.name}
          </h3>
          {photo && (
            <p className="mt-1 truncate text-[0.6rem] leading-tight text-[#fffdf8]/70">
              {creditDeLaPhoto(photo.auteur, photo.licence)}
            </p>
          )}
        </div>
      </div>

      <div className="filet flex min-h-12 items-center justify-between gap-3 border-t px-4 py-2.5 text-sm font-semibold">
        <span className="text-brand-700 dark:text-brand-200">
          {estNatif ? 'Organiser ce voyage' : 'Voir la destination'}
        </span>
        <ArrowRight
          className="text-brand-700 dark:text-brand-200 size-4 shrink-0 transition-transform duration-[220ms]
                     ease-[var(--ease-pose)] group-hover:translate-x-0.5 rtl:rotate-180"
          aria-hidden
        />
      </div>
    </>
  );

  const classes =
    'group pressable surface-raised filet block overflow-hidden rounded-[var(--radius-card)] border shadow-[var(--shadow-card)]';

  return estNatif ? (
    <Link to={`/voyages/nouveau?destination=${destination.id}`} className={classes}>
      {contenu}
    </Link>
  ) : (
    <a href={`/destinations/${destination.id}`} className={classes}>
      {contenu}
    </a>
  );
}

function Puce({
  sombre,
  titre,
  etiquette,
  children,
}: {
  sombre: boolean;
  titre: string;
  etiquette?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      title={titre}
      aria-label={etiquette}
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        sombre
          ? 'bg-[#1a1713]/45 text-[#fffdf8] backdrop-blur-sm'
          : 'surface-raised filet border text-[color:var(--text-strong)]',
      )}
    >
      {children}
    </span>
  );
}

/**
 * Sans photo — pas encore arrivée, hors ligne, ou aucune à créditer — la face
 * ne devient pas un trou : le nom de la ville s'y compose en très grand, à
 * peine plus foncé que le papier. Pendant le chargement, l'onde du squelette
 * dit que quelque chose arrive.
 */
function Plaque({ nom, attente }: { nom: string; attente: boolean }) {
  return (
    <div
      aria-hidden
      data-decor
      className={cn(
        'absolute inset-0 grid place-items-center overflow-hidden',
        'bg-[color:var(--color-paper-100)] dark:bg-[color:var(--color-ink-700)]',
        attente && 'squelette',
      )}
    >
      {!attente && (
        <span
          className="titre-lieu -translate-y-4 scale-110 text-[4.5rem] whitespace-nowrap
                     text-[color:var(--color-paper-300)] dark:text-[color:var(--color-ink-500)]"
        >
          {nom}
        </span>
      )}
    </div>
  );
}
