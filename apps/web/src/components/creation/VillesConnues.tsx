import { findDestination, type Destination } from '@tripora/core';
import { Chip } from '@/components/ui/Chip';
import { estNatif } from '@/lib/natif';
import { VITRINE } from '@/lib/vitrine';

const COMBIEN = 8;

/**
 * Des villes à choisir avant d'avoir rien tapé : celles de la vitrine.
 *
 * Sur le site, en photo — servies par Tripora (`seo/photos.ts`). L'application
 * mobile n'embarque pas ces photos : elle montre les mêmes villes en pastilles.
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

  if (estNatif) {
    return (
      <div className="flex flex-wrap gap-2">
        {villes.map((ville) => (
          <Chip key={ville.id} selected={false} onClick={() => onChoisir(ville)}>
            {ville.name}
          </Chip>
        ))}
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
      {villes.map((ville) => (
        <li key={ville.id} className="max-lg:nth-[n+7]:hidden">
          <button
            type="button"
            aria-pressed={false}
            onClick={() => onChoisir(ville)}
            className="pressable group relative isolate block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)]
                       bg-linear-145 from-brand-400 to-brand-800 text-start text-white"
          >
            <img
              src={`/photos/480/${ville.id}.webp`}
              alt=""
              width={480}
              height={360}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 ease-[var(--ease-pose)] group-hover:scale-[1.04]"
            />
            <span
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-t from-[rgb(8_14_24/0.8)] via-[rgb(8_14_24/0.15)] via-60% to-transparent"
            />
            <span className="absolute inset-x-3 bottom-2.5 leading-tight font-bold">{ville.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
