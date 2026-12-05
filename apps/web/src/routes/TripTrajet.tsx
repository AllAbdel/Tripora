import { useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Car, ExternalLink, Loader2, LocateFixed, TrainFront } from 'lucide-react';
import {
  empreinteDuTrajet,
  estimateTransportOptions,
  estUnDepartPays,
  findDestination,
  formatDate,
  formatDistance,
  haversineKm,
  itineraireGoogleMaps,
  LIEN_OPENVAN,
  MENTION_OPENVAN,
  phraseDeComparaison,
  RELEVE_DU_CARBURANT,
  trajetEnFrance,
} from '@tripora/core';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { classesDeBouton } from '@/components/ui/classesDeBouton';
import { DetailDuTrajet } from '@/components/DetailDuTrajet';
import { TitreDePage } from '@/components/TitreDePage';
import { chargerPrixVols, moisCible } from '@/lib/flightPrices';
import { getTripRepository } from '@/lib/trips';

/**
 * Le trajet : de la ville de départ à la destination retenue.
 *
 * « Itinéraire » désignait jusqu'ici le programme des journées sur place, et
 * rien ne disait comment arriver jusque-là. Cet écran le dit, en deux temps :
 *
 * - **l'itinéraire porte à porte**, confié à Google Maps. Tripora ne trace
 *   aucune route : Google Maps connaît les horaires des trains et des bus, les
 *   bouchons et les correspondances, et le fera toujours mieux qu'une
 *   estimation. On lui passe le départ et l'arrivée en coordonnées ;
 * - **les façons d'y aller**, comparées en ordre de grandeur : les mêmes
 *   estimations que dans les propositions, et le prix de vol réellement relevé
 *   quand il y en a un. Une estimation reste dite comme telle.
 *
 * Il n'apparaît qu'une fois la destination arrêtée : avant, il n'y a pas
 * d'arrivée.
 */
export default function TripTrajet() {
  const { id } = useParams<{ id: string }>();
  const repository = getTripRepository();

  const voyage = useQuery({
    queryKey: ['trip', repository.kind, id],
    queryFn: () => repository.get(id!),
    enabled: Boolean(id),
  });

  const contraintes = voyage.data?.constraints;
  const destination = voyage.data?.lockedDestinationId
    ? findDestination(voyage.data.lockedDestinationId)
    : undefined;

  // Le prix de vol réellement relevé, s'il y en a un : il remplace
  // l'estimation sur la seule ligne « avion ».
  const prix = useQuery({
    queryKey: ['prix-du-trajet', id, destination?.id, contraintes ? moisCible(contraintes) : null],
    queryFn: () => chargerPrixVols(contraintes!, [destination!]),
    enabled: Boolean(contraintes && destination),
    staleTime: 60 * 60 * 1000,
  });

  const origine = contraintes?.origin;
  const transport = useMemo(
    () =>
      origine && destination && contraintes
        ? estimateTransportOptions(origine, destination, contraintes.participants)
        : [],
    [origine, destination, contraintes],
  );
  const empreintes = useMemo(
    () =>
      origine && destination && contraintes
        ? transport
            .map((option) =>
              empreinteDuTrajet(option.mode, origine, destination, {
                participants: contraintes.participants,
                enFrance: trajetEnFrance(origine, destination),
              }),
            )
            .filter((empreinte) => empreinte !== null)
        : [],
    [transport, origine, destination, contraintes],
  );

  if (voyage.isLoading) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Loader2 className="text-brand-500 size-6 animate-spin" aria-label="Chargement" />
      </div>
    );
  }

  if (!voyage.data || !contraintes || !origine) {
    return (
      <div className="space-y-4 px-5 pt-6">
        <Retour id={id} />
        <Banner tone="warning">Ce voyage n’existe plus, ou vous n’y avez pas accès.</Banner>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="space-y-4 px-5 pt-6">
        <Retour id={id} />
        <TitreDePage pastille="transport">Trajet</TitreDePage>
        <Banner tone="info" title="La destination n’est pas encore arrêtée">
          Le trajet se calcule une fois la destination arrêtée. Votez d’abord, puis revenez ici.
        </Banner>
        <Link to={`/voyages/${id}`}>
          <Button variant="secondary" block>
            Aller au vote
          </Button>
        </Link>
      </div>
    );
  }

  // « France (tous les aéroports) » n'est pas un point de départ pour une
  // route : Google Maps partira de la position de l'appareil.
  const paysEntier = estUnDepartPays(origine);
  const depart = paysEntier ? null : origine;
  const prixReleve = prix.data?.parDestination[destination.id];
  const comparaison = phraseDeComparaison(empreintes);

  return (
    <div className="animate-page space-y-5 px-5 pt-6 pb-28">
      <Retour id={id} />
      <TitreDePage pastille="transport">Trajet</TitreDePage>

      <Card>
        <CardBody className="space-y-3">
          <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1.5">
            <dt className="etiquette">Départ</dt>
            <dd className="font-semibold">{origine.name}</dd>
            <dt className="etiquette">Arrivée</dt>
            <dd className="titre-lieu text-lg">{destination.name}</dd>
          </dl>
          <p className="text-muted text-sm">
            <span className="chiffres">{`${formatDistance(haversineKm(origine, destination))} à vol d’oiseau`}</span>
          </p>
        </CardBody>
      </Card>

      <Card>
        <CardBody className="space-y-3">
          <h2 className="font-bold">L’itinéraire porte à porte</h2>
          <p className="text-muted text-sm leading-relaxed">
            Google Maps calcule le trajet exact, avec les horaires des trains et des bus. Tripora lui
            transmet seulement le départ et l’arrivée.
          </p>
          {paysEntier && (
            <Banner tone="info">Votre départ est un pays entier : Google Maps partira de votre position.</Banner>
          )}
          <div className="grid gap-2 sm:grid-cols-2">
            <a
              href={itineraireGoogleMaps(depart, destination, 'transit')}
              target="_blank"
              rel="noopener noreferrer"
              className={classesDeBouton({ block: true })}
            >
              <TrainFront className="size-4" aria-hidden />
              En transports en commun
              <ExternalLink className="size-3.5 opacity-80" aria-hidden />
            </a>
            <a
              href={itineraireGoogleMaps(depart, destination, 'driving')}
              target="_blank"
              rel="noopener noreferrer"
              className={classesDeBouton({ variant: 'secondary', block: true })}
            >
              <Car className="size-4" aria-hidden />
              En voiture
              <ExternalLink className="size-3.5 opacity-80" aria-hidden />
            </a>
          </div>
          {depart && (
            <a
              href={itineraireGoogleMaps(null, destination, 'transit')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 dark:text-brand-300 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              <LocateFixed className="size-4" aria-hidden />
              Depuis ma position
            </a>
          )}
        </CardBody>
      </Card>

      {transport.length > 0 && (
        <Card>
          <CardBody className="space-y-3">
            <h2 className="font-bold">Comment y aller</h2>
            <p className="text-muted text-xs leading-relaxed">
              Des ordres de grandeur pour comparer. Les horaires et les prix exacts sont dans Google Maps
              et chez les transporteurs.
            </p>
            {comparaison && (
              <p className="text-lagoon-700 dark:text-lagoon-300 text-xs font-medium">{comparaison}</p>
            )}
            <ul className="space-y-2.5">
              {transport.map((option) => (
                <li key={option.mode}>
                  <DetailDuTrajet
                    depart={origine}
                    arrivee={destination}
                    empreinte={empreintes.find((empreinte) => empreinte.mode === option.mode)}
                    option={option.mode === 'plane' && prixReleve ? { ...option, price: prixReleve } : option}
                  />
                </li>
              ))}
            </ul>
            {transport.some((option) => option.carburantReleve) && (
              // La licence d'OpenVan (CC BY 4.0) demande la mention à côté du chiffre.
              <p className="text-muted text-xs leading-relaxed">
                <span>Voiture : carburant au prix du pays, péages estimés.</span>{' '}
                {/* Un seul texte, que la traduction reconnaît : « · relevé le … ». */}
                <span>
                  · relevé le{' '}
                  {formatDate(RELEVE_DU_CARBURANT, { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>{' '}
                ·{' '}
                <a
                  href={LIEN_OPENVAN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                  translate="no"
                >
                  {MENTION_OPENVAN}
                </a>
              </p>
            )}
          </CardBody>
        </Card>
      )}
    </div>
  );
}

function Retour({ id }: { id: string | undefined }) {
  return (
    <Link
      to={`/voyages/${id ?? ''}`}
      className="text-muted hover:text-brand-500 -ml-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm transition-colors"
    >
      <ArrowLeft className="size-4" aria-hidden />
      Retour au voyage
    </Link>
  );
}
