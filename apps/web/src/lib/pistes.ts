import { DESTINATIONS, haversineKm, type Destination, type GeoPoint } from '@tripora/core';

/**
 * Ce qu'une piste de l'IA devient une fois choisie.
 *
 * Une piste n'a que ce que Wikipédia confirme : un nom et une position. Si une
 * destination du catalogue est là, à quelques dizaines de kilomètres près, on
 * prend celle-ci — avec ses notes, sa saison, ses aéroports et son carnet. Sinon
 * la piste passe par la carte du monde, comme une ville tapée à la main, et
 * devient une ville « découverte » : des coordonnées justes, aucune note
 * inventée.
 */

/** Une destination du catalogue à moins de ça couvre la piste. */
export const RAYON_DU_CATALOGUE_KM = 40;
/** Un résultat de la carte du monde à plus de ça n'est pas la même ville. */
export const RAYON_DE_LA_CARTE_KM = 60;

/** La destination du catalogue la plus proche de la piste, s'il y en a une assez près. */
export function destinationDuCatalogue(
  point: GeoPoint,
  catalogue: readonly Destination[] = DESTINATIONS,
): Destination | null {
  let meilleure: Destination | null = null;
  let distance = RAYON_DU_CATALOGUE_KM;
  for (const destination of catalogue) {
    const km = haversineKm(point, destination);
    if (km <= distance) {
      meilleure = destination;
      distance = km;
    }
  }
  return meilleure;
}

/** Parmi les villes trouvées sur la carte, celle qui est bien à l'endroit de la piste. */
export function villeAuBonEndroit(point: GeoPoint, villes: readonly Destination[]): Destination | null {
  let meilleure: Destination | null = null;
  let distance = RAYON_DE_LA_CARTE_KM;
  for (const ville of villes) {
    const km = haversineKm(point, ville);
    if (km <= distance) {
      meilleure = ville;
      distance = km;
    }
  }
  return meilleure;
}
