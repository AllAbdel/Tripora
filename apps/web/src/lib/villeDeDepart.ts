import { nearestAirports, searchOrigins, type AeroportsProches, type Destination, type Place } from '@tripora/core';
import { chercherVilles } from './geocode';

export interface VilleAilleurs {
  place: Place;
  /** Ce qui la dessert, quand un aéroport est assez proche. */
  desserte?: AeroportsProches;
}

/**
 * Une ville trouvée sur la carte du monde, prête à servir de départ.
 *
 * Elle n'a pas de code IATA. Sans lui, aucun prix de vol n'est relevé et tout
 * le classement retombe sur des estimations : on la rattache donc aux
 * aéroports qui la desservent vraiment.
 */
export function departDepuis(ville: Destination): VilleAilleurs {
  const desserte = nearestAirports(ville);
  return {
    place: {
      name: ville.name,
      lat: ville.lat,
      lng: ville.lng,
      ...(ville.country ? { country: ville.country } : {}),
      ...(desserte ? { iata: desserte.iata } : {}),
    },
    ...(desserte ? { desserte } : {}),
  };
}

/** Le départ le plus probable pour ce qui a été tapé : la liste d'abord, la carte ensuite. */
export async function trouverLeDepart(texte: string): Promise<Place | null> {
  const terme = texte.trim();
  if (!terme) return null;
  const connue = searchOrigins(terme, 1)[0];
  if (connue) return connue;
  const [ville] = await chercherVilles(terme);
  return ville ? departDepuis(ville).place : null;
}
