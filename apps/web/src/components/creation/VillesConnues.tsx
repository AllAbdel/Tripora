import { findDestination, type Destination } from '@tripora/core';
import { GrilleDeVilles, TuileDeVille } from '@/components/creation/TuileDeVille';
import { VITRINE } from '@/lib/vitrine';

const COMBIEN = 8;

/**
 * Des villes à choisir avant d'avoir rien tapé : celles de la vitrine.
 *
 * Une ville choisie quitte la grille, la suivante prend sa place : elle est
 * déjà nommée au-dessus.
 */
export function VillesConnues({
  choisies,
  onChoisir,
}: {
  choisies: readonly string[];
  onChoisir: (destination: Destination) => void;
}) {
  const villes = VITRINE.filter((id) => !choisies.includes(id))
    .slice(0, COMBIEN)
    .map((id) => findDestination(id))
    .filter((ville): ville is Destination => ville !== undefined);

  return (
    <GrilleDeVilles>
      {villes.map((ville) => (
        <TuileDeVille key={ville.id} ville={ville} onChoisir={onChoisir} className="max-lg:nth-[n+7]:hidden" />
      ))}
    </GrilleDeVilles>
  );
}
