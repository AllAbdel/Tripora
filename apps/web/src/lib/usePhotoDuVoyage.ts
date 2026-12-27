import { useQuery } from '@tanstack/react-query';
import { findDestination } from '@tripora/core';
import { chargerCouverture, creditDeLaPhoto } from './cover';
import { vignette } from './illustrations';
import type { TripSummary } from './trips';

/** La photo de la destination retenue, quand le voyage n'en a pas d'autre. */
export function usePhotoDuVoyage(trip: TripSummary) {
  const destination = trip.destinationId ? findDestination(trip.destinationId) : undefined;
  const requete = useQuery({
    queryKey: ['couverture', destination?.id],
    queryFn: () => chargerCouverture(destination!),
    enabled: Boolean(destination) && !trip.coverImageUrl,
    staleTime: Infinity,
    gcTime: 24 * 60 * 60 * 1000,
    retry: false,
  });
  if (trip.coverImageUrl) return { url: trip.coverImageUrl, credit: null };
  const couverture = requete.data;
  if (!couverture) return null;
  return {
    url: vignette(couverture.url, 960),
    credit: creditDeLaPhoto(couverture.auteur, couverture.licence),
  };
}
