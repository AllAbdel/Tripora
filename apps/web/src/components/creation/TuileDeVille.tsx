import type { ReactNode } from 'react';
import { paysAPreciser, type Destination } from '@tripora/core';
import { Chip } from '@/components/ui/Chip';
import { Drapeau } from '@/components/Drapeau';
import { estNatif } from '@/lib/natif';

/** La grille des tuiles : deux par ligne sur téléphone, quatre sur ordinateur. */
export function GrilleDeVilles({ children }: { children: ReactNode }) {
  return estNatif ? (
    <ul className="flex flex-wrap gap-2">{children}</ul>
  ) : (
    <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">{children}</ul>
  );
}

/**
 * Une ville à choisir, en photo : le nom, et le pays quand il faut distinguer.
 *
 * Les photos sont servies par le site (`seo/photos.ts`) ; l'application mobile
 * ne les embarque pas et montre la même ville en pastille.
 */
export function TuileDeVille({
  ville,
  avecLePays = false,
  onChoisir,
  className,
}: {
  ville: Destination;
  avecLePays?: boolean;
  onChoisir: (destination: Destination) => void;
  className?: string;
}) {
  const pays = avecLePays ? paysAPreciser(ville) : null;
  if (estNatif) {
    return (
      <li className={className}>
        <Chip selected={false} onClick={() => onChoisir(ville)}>
          {avecLePays && <Drapeau code={ville.countryCode} className="me-1.5" />}
          {ville.name}
          {pays && <span className="text-muted ms-1.5 text-xs">{pays}</span>}
        </Chip>
      </li>
    );
  }
  return (
    <li className={className}>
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
        <span className="absolute inset-x-3 bottom-2.5 leading-tight">
          <span className="block font-bold">{ville.name}</span>
          {pays && <span className="block text-xs text-white/90">{pays}</span>}
        </span>
      </button>
    </li>
  );
}
