import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ExternalLink } from 'lucide-react';
import type { Destination } from '@tripora/core';
import { chargerCouverture, creditDeLaPhoto } from '@/lib/cover';
import { cn } from '@/lib/cn';

/**
 * La photo de la ville, en haut du voyage.
 *
 * Une photo fait plus pour l'envie de partir que n'importe quel classement, et
 * elle ne coûte rien : Wikipédia en expose une pour presque toutes les villes
 * du monde. Un test sur quarante destinations tirées au hasard du catalogue en
 * a trouvé quarante.
 *
 * Trois décisions valent d'être expliquées.
 *
 * **Une bande, pas un fond.** Le titre pourrait être posé sur la photo ; ce
 * serait plus spectaculaire et parfois illisible, parce qu'on ne sait pas à
 * l'avance si l'image est claire ou sombre. La bande garde le texte sur le
 * fond de l'application, où son contraste est garanti.
 *
 * Sur un ordinateur (`enBandeau`), la photo est assez haute pour porter le
 * titre : un voile sombre, posé par-dessus, garantit le même contraste.
 *
 * **Le crédit est affiché, pas caché.** Les images de Commons sont libres,
 * presque jamais sans condition : la plupart demandent l'auteur et la licence.
 * Les afficher n'est pas une politesse, c'est ce qui rend l'usage légal.
 *
 * **Rien ne casse quand il n'y a rien.** Sans photo — hors ligne, quota
 * atteint, ville sans article — la bande ne devient ni un cadre vide ni une
 * icône d'image brisée : le nom de la ville s'y compose en très grand, dans
 * la romane, sur du papier. C'était un dégradé bleu-turquoise ; il tenait la
 * place, mais un aplat saturé au milieu d'une page crème saute aux yeux comme
 * un rectangle de remplissage — exactement ce qu'il était. Une absence qu'on
 * compose vaut mieux qu'une absence qu'on maquille.
 */
export function Couverture({ destination, enBandeau = false }: { destination: Destination; enBandeau?: boolean }) {
  const [chargee, setChargee] = useState(false);
  const [echouee, setEchouee] = useState(false);

  const couverture = useQuery({
    queryKey: ['couverture', destination.id],
    queryFn: () => chargerCouverture(destination),
    // Une ville ne change pas de visage : inutile de redemander.
    staleTime: Infinity,
    gcTime: 24 * 60 * 60 * 1000,
    retry: false,
  });

  const photo = echouee ? null : couverture.data;

  return (
    <div
      className={cn(
        'relative isolate overflow-hidden',
        enBandeau
          ? 'h-88 rounded-[1.5rem] bg-linear-160 from-brand-600 to-[#0b1a30]'
          : 'filet mb-1 h-40 rounded-[var(--radius-card)] border bg-[color:var(--color-paper-100)] dark:bg-[color:var(--color-ink-700)]',
      )}
    >
      {/* Le nom, en fond de plaque : visible avant que la photo n'arrive,
          et seul décor s'il n'y en a jamais. */}
      {!enBandeau && (
        <span
          aria-hidden
          // Pure décoration (WCAG 1.4.3, exception) : le nom figure dans le titre de la page.
          data-decor
          className="titre-lieu absolute inset-0 grid place-items-center overflow-hidden
                     text-[3.75rem] whitespace-nowrap text-[color:var(--color-paper-300)]
                     dark:text-[color:var(--color-ink-500)]"
        >
          {destination.name}
        </span>
      )}

      {photo && (
        <img
          src={photo.url}
          alt={`${destination.name}, ${destination.country}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setChargee(true)}
          onError={() => setEchouee(true)}
          className={cn(
            'relative size-full object-cover transition-opacity duration-700',
            chargee ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}

      {enBandeau && (
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-[rgb(8_14_24/0.85)] via-[rgb(8_14_24/0.35)] via-55% to-[rgb(8_14_24/0.1)]"
        />
      )}

      {photo && (
        <a
          href={photo.pageDuFichier}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'absolute flex max-w-[85%] items-center gap-1 rounded-[4px]',
            'bg-black/45 px-2 py-1 text-[0.65rem] leading-tight text-white/90',
            'backdrop-blur-sm transition-colors hover:bg-black/65',
            enBandeau ? 'end-3 top-3 z-10' : 'right-2 bottom-2',
          )}
        >
          <span className="truncate">{creditDeLaPhoto(photo.auteur, photo.licence)}</span>
          <ExternalLink className="size-2.5 shrink-0" aria-hidden />
        </a>
      )}
    </div>
  );
}
