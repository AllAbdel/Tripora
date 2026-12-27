import { useState } from 'react';
import { Map as Carte } from 'lucide-react';
import type { Destination, NatureDeZone, Trouvailles as Reponse, Zone } from '@tripora/core';
import { Drapeau } from '@/components/Drapeau';
import { GrilleDeVilles, TuileDeVille } from '@/components/creation/TuileDeVille';

const NATURES: Readonly<Record<NatureDeZone, string>> = {
  pays: 'Pays',
  region: 'Région',
  continent: 'Continent',
};
const PAR_BLOC = 8;

/**
 * Ce que la saisie désigne, rangé par nature : le pays ou la région d'un côté,
 * avec ses villes ; les villes de ce nom de l'autre.
 *
 * Les deux se mélangeaient dans une même liste de pastilles : « Portugal »
 * donnait neuf noms de villes sans dire que c'étaient celles du pays.
 */
export function Trouvailles({
  saisie,
  trouvailles,
  choisies,
  onChoisir,
  onPreciser,
}: {
  saisie: string;
  trouvailles: Reponse;
  choisies: readonly string[];
  onChoisir: (destination: Destination) => void;
  /** Toucher un pays parmi plusieurs le cherche, lui. */
  onPreciser: (saisie: string) => void;
}) {
  const { zones, nommee, approchant, villeDAbord } = trouvailles;
  // Une ville déjà choisie ne se répète pas : elle est juste au-dessus.
  const libres = (villes: readonly Destination[]) => villes.filter((ville) => !choisies.includes(ville.id));
  const villes = libres(trouvailles.villes);
  const deLaZone = nommee ? libres(nommee.villes).filter((ville) => !villes.includes(ville)) : [];
  const autres = zones.filter((zone) => zone !== nommee).slice(0, nommee ? 3 : 4);

  const blocDesVilles = villes.length > 0 && (
    <section key="villes" className="space-y-2">
      {zones.length > 0 && <h3 className="text-sm font-semibold">Villes</h3>}
      <Villes key={saisie} villes={villes} avecLePays onChoisir={onChoisir} />
    </section>
  );
  const blocDeLaZone = nommee && deLaZone.length > 0 && (
    <section key="zone" className="space-y-2">
      <h3 className="flex flex-wrap items-baseline gap-x-2">
        <span className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <Embleme zone={nommee} />
          <span>{nommee.nom}</span>
        </span>
        <span className="text-muted text-sm">{NATURES[nommee.nature]}</span>
        <span className="text-muted text-sm">{combien(nommee.villes.length)}</span>
      </h3>
      <Villes key={nommee.id} villes={deLaZone} onChoisir={onChoisir} />
    </section>
  );
  const blocDesAutres = autres.length > 0 && (
    <ul key="autres" className="flex flex-wrap gap-2">
      {autres.map((zone) => (
        <li key={`${zone.nature}-${zone.id}`}>
          <button
            type="button"
            onClick={() => onPreciser(zone.nom)}
            className="surface-raised pressable flex min-h-11 items-center gap-2.5 rounded-[var(--radius-card)] border border-[color:var(--border-subtle)] px-3.5 py-2 text-start"
          >
            <Embleme zone={zone} />
            <span className="leading-tight">
              <span className="block text-sm font-semibold">{zone.nom}</span>
              <span className="text-muted flex gap-1.5 text-xs">
                <span>{NATURES[zone.nature]}</span>
                <span>{combien(zone.villes.length)}</span>
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="space-y-4">
      {approchant && (
        <p className="text-muted text-sm" role="status">
          Aucun lieu ne s’écrit ainsi. Vouliez-vous dire :
        </p>
      )}
      {villeDAbord ? [blocDesVilles, blocDeLaZone, blocDesAutres] : [blocDeLaZone, blocDesAutres, blocDesVilles]}
    </div>
  );
}

/** Une grille courte ; le reste se demande. */
function Villes({
  villes,
  avecLePays = false,
  onChoisir,
}: {
  villes: readonly Destination[];
  avecLePays?: boolean;
  onChoisir: (destination: Destination) => void;
}) {
  const [tout, setTout] = useState(false);
  const montrees = tout ? villes : villes.slice(0, PAR_BLOC);
  return (
    <>
      <GrilleDeVilles>
        {montrees.map((ville) => (
          <TuileDeVille key={ville.id} ville={ville} avecLePays={avecLePays} onChoisir={onChoisir} />
        ))}
      </GrilleDeVilles>
      {villes.length > montrees.length && (
        <button
          type="button"
          onClick={() => setTout(true)}
          className="text-brand-600 dark:text-brand-300 min-h-11 text-sm font-semibold underline-offset-2 hover:underline"
        >
          {`Voir ${villes.length - montrees.length} villes de plus`}
        </button>
      )}
    </>
  );
}

const combien = (nombre: number) => (nombre === 1 ? '1 destination' : `${nombre} destinations`);

function Embleme({ zone }: { zone: Zone }) {
  return zone.nature === 'pays' ? (
    <Drapeau code={zone.id} />
  ) : (
    <Carte className="text-brand-600 dark:text-brand-300 size-4 shrink-0" aria-hidden />
  );
}
