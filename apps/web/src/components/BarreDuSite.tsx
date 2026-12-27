import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { ChevronDown } from 'lucide-react';
import { MONTHS_FR } from '@tripora/core';
import { Logo } from '@/components/Logo';
import { classesDeBouton } from '@/components/ui/classesDeBouton';
import { cn } from '@/lib/cn';
import { estNatif } from '@/lib/natif';
import { cheminDuMois, cheminDuSommaire, langueDesPages } from '@/seo/mois';
import { useLangueActive } from '@/stores/langue';

/**
 * La barre du site, sur les pages qu'on lit sans compte.
 *
 * Elle ne montrait que la marque et « Se connecter » : rien ne disait qu'il y
 * avait six cents destinations à parcourir. Les mêmes entrées, dans le même
 * ordre, figurent sur les pages publiques écrites au build (`barre()` dans
 * `seo/pagesPubliques.ts`) : on passe des unes aux autres sans changer de site.
 *
 * Les menus sont des `<details>`, comme là-bas ; ici, un clic ailleurs, Échap
 * ou un changement de page les referme.
 *
 * L'application mobile n'embarque pas les pages du carnet : elle garde la
 * marque et la connexion.
 */
export function BarreDuSite({ connexion = true }: { connexion?: boolean }) {
  const pages = langueDesPages(useLangueActive());
  const barre = useRef<HTMLElement>(null);
  const { key } = useLocation();

  useEffect(() => {
    const refermer = (saufDans?: EventTarget | null) => {
      for (const menu of barre.current?.querySelectorAll('details[open]') ?? []) {
        if (!(saufDans instanceof Node && menu.contains(saufDans))) menu.removeAttribute('open');
      }
    };
    refermer();
    const auClic = (evenement: MouseEvent) => refermer(evenement.target);
    const auClavier = (evenement: KeyboardEvent) => {
      if (evenement.key === 'Escape') refermer();
    };
    document.addEventListener('click', auClic);
    document.addEventListener('keydown', auClavier);
    return () => {
      document.removeEventListener('click', auClic);
      document.removeEventListener('keydown', auClavier);
    };
  }, [key]);

  const entrees = (
    <>
      <a href={cheminDuSommaire(pages)} className={ENTREE}>
        Destinations
      </a>
      <details className="group/mois relative">
        <summary className={cn(ENTREE, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden')}>
          Quand partir
          <ChevronDown
            className="ms-1 size-4 transition-transform duration-[220ms] group-open/mois:rotate-180"
            aria-hidden
          />
        </summary>
        <ul
          className="grid grid-cols-3 gap-0.5 p-2 lg:absolute lg:start-0 lg:top-[calc(100%+0.5rem)] lg:w-84 lg:rounded-[1.125rem]
                     lg:border lg:border-[color:var(--border-subtle)] lg:bg-[color:var(--fond-du-site)] lg:shadow-[var(--shadow-lift)]"
        >
          {MONTHS_FR.map((nom, index) => (
            <li key={nom}>
              <a href={cheminDuMois(index + 1, pages)} className={cn(ENTREE, 'w-full first-letter:uppercase')}>
                <span className="first-letter:uppercase">{nom}</span>
              </a>
            </li>
          ))}
        </ul>
      </details>
      <Link to="/#comment-ca-marche" className={ENTREE}>
        Comment ça marche
      </Link>
    </>
  );
  const seConnecter = (
    <Link to="/connexion" className={ENTREE}>
      Se connecter
    </Link>
  );

  return (
    <header
      ref={barre}
      className="sticky top-0 z-30 border-b border-[color:var(--border-subtle)] bg-[color:var(--fond-du-site)]/90 backdrop-blur-xl
                 print:hidden"
    >
      <div className="mx-auto flex h-16 w-full max-w-[78rem] items-center gap-4 px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-2" aria-label="Tripora, accueil">
          <Logo className="size-8" />
          <span className="titre-lieu text-[1.35rem] leading-none">Tripora</span>
        </Link>
        {estNatif ? (
          connexion && <div className="ms-auto">{seConnecter}</div>
        ) : (
          <>
            <nav aria-label="Site" className="hidden items-center gap-1 lg:flex">
              {entrees}
            </nav>
            <div className="ms-auto flex items-center gap-1">
              {connexion && <div className="hidden lg:block">{seConnecter}</div>}
              <Link
                to="/voyages/nouveau"
                data-guide="creer-un-voyage"
                className={cn(classesDeBouton({ size: 'sm' }), 'ms-1 rounded-[0.875rem]')}
              >
                Créer un voyage
              </Link>
              <details className="group/menu lg:hidden">
                <summary
                  aria-label="Menu"
                  className="grid size-11 cursor-pointer list-none place-content-center gap-1.5 [&::-webkit-details-marker]:hidden"
                >
                  <span className="h-0.5 w-5 rounded bg-current transition-transform group-open/menu:translate-y-1 group-open/menu:rotate-45" />
                  <span className="h-0.5 w-5 rounded bg-current transition-transform group-open/menu:-translate-y-1 group-open/menu:-rotate-45" />
                </summary>
                <nav
                  aria-label="Menu"
                  className="absolute inset-x-0 top-full grid max-h-[calc(100dvh-4rem)] overflow-y-auto border-b
                             border-[color:var(--border-subtle)] bg-[color:var(--fond-du-site)] px-2 pt-2 pb-5 shadow-[var(--shadow-lift)]"
                >
                  {entrees}
                  {connexion && seConnecter}
                </nav>
              </details>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

const ENTREE =
  'inline-flex min-h-11 items-center rounded-xl px-3 text-[0.95rem] font-semibold transition-colors hover:bg-[color:var(--fond-du-site-doux)]';
