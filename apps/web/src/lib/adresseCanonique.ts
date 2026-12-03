import { useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * L'adresse de référence de chaque écran, pour les moteurs de recherche.
 *
 * Tripora est une application à page unique : toutes ses adresses reçoivent
 * le même `index.html`, et donc la même balise `canonical`, celle de
 * l'accueil. Pour un écran privé (un voyage, le profil), c'était sans
 * conséquence ; pour la création d'un voyage ou les pages légales, qu'on veut
 * voir dans les résultats, c'était dire au moteur « cette page est un double
 * de l'accueil » — et il l'écartait.
 *
 * Le site répond en outre sur deux hébergeurs. L'origine de référence est
 * celle que le build a écrite dans `index.html` (`VITE_SITE_ORIGIN`) : la
 * balise la garde quel que soit l'hébergeur qui a servi la page.
 */

/** Les écrans que `robots.txt` ouvre aux moteurs. */
const ECRANS_PUBLICS = new Set(['/', '/voyages/nouveau', '/confidentialite', '/mentions-legales', '/conditions']);

/**
 * Les langues que l'accueil annonce à sa propre adresse (`/?langue=en`), comme
 * le plan du site. Une langue s'y ajoute quand son interface est traduite.
 */
export const LANGUES_ANNONCEES: readonly string[] = ['en'];

export interface EnTete {
  canonique: string;
  /** Les versions de l'accueil par langue : seulement sur l'accueil. */
  versions: Readonly<Record<string, string>>;
}

/**
 * L'adresse de référence d'un écran, ou `null` pour un écran privé.
 *
 * Seule la langue survit dans l'adresse, et seulement une langue annoncée :
 * `?destination=bergen` (le lien d'une page du carnet) mène au même écran que
 * l'adresse nue.
 */
export function enTeteDe(origine: string, chemin: string, recherche: string): EnTete | null {
  const ecran = chemin.length > 1 ? chemin.replace(/\/+$/u, '') : chemin;
  if (!ECRANS_PUBLICS.has(ecran)) return null;
  const langue = new URLSearchParams(recherche).get('langue');
  const suffixe = langue && LANGUES_ANNONCEES.includes(langue) ? `?langue=${langue}` : '';
  const canonique = `${origine}${ecran}${suffixe}`;
  if (ecran !== '/') return { canonique, versions: {} };
  const versions: Record<string, string> = { fr: `${origine}/` };
  for (const code of LANGUES_ANNONCEES) versions[code] = `${origine}/?langue=${code}`;
  versions['x-default'] = `${origine}/`;
  return { canonique, versions };
}

/** L'origine écrite au build dans la balise de l'accueil, ou celle de la page. */
function origineDeReference(): string {
  const ecrite = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.getAttribute('href');
  try {
    if (ecrite) return new URL(ecrite, window.location.href).origin;
  } catch {
    // Une adresse illisible : on retombe sur celle de la page.
  }
  return window.location.origin;
}

function poser(en: EnTete | null, origine: string): void {
  const tete = document.head;
  let lien = tete.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  tete.querySelectorAll('link[rel="alternate"][hreflang][data-tripora]').forEach((ancien) => ancien.remove());
  const ogUrl = tete.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (!en) {
    lien?.remove();
    ogUrl?.setAttribute('content', `${origine}/`);
    return;
  }
  if (!lien) {
    lien = document.createElement('link');
    lien.rel = 'canonical';
    tete.appendChild(lien);
  }
  lien.href = en.canonique;
  ogUrl?.setAttribute('content', en.canonique);
  for (const [langue, adresse] of Object.entries(en.versions)) {
    const alternative = document.createElement('link');
    alternative.rel = 'alternate';
    alternative.hreflang = langue;
    alternative.href = adresse;
    alternative.dataset.tripora = '';
    tete.appendChild(alternative);
  }
}

// Lue une fois : la balise retirée d'un écran privé emporterait l'origine.
let origineMemorisee: string | undefined;

/** Tient la balise `canonical` (et ses versions par langue) à jour, écran par écran. */
export function useAdresseCanonique(): void {
  const { pathname, search } = useLocation();
  useEffect(() => {
    origineMemorisee ??= origineDeReference();
    const origine = origineMemorisee;
    poser(enTeteDe(origine, pathname, search), origine);
  }, [pathname, search]);
}
