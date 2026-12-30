import { alerteDeVoyage, formatDate, type Destination } from '@tripora/core';
import { Banner } from '@/components/ui/Banner';
import { useLangueActive } from '@/stores/langue';

/**
 * L'avis officiel, quand un pays est déconseillé en entier.
 *
 * Tripora ne propose plus ces pays (`alertes.ts`), mais rien n'empêche d'en
 * choisir un, ni d'avoir déjà un voyage prévu : c'est là que l'avis compte. Un
 * bandeau par pays, même quand le voyage y enchaîne trois villes.
 */
export function AvisDeVoyage({ destinations }: { destinations: readonly Destination[] }) {
  const langue = useLangueActive();
  const pays = [...new Map(destinations.map((destination) => [destination.countryCode, destination.country]))];
  return pays.map(([code, nom]) => {
    const alerte = alerteDeVoyage(code);
    if (!alerte) return null;
    return (
      <Banner key={code} tone="warning" title={`${nom} : voyage formellement déconseillé`}>
        {`La France et le Royaume-Uni déconseillent tout voyage dans ce pays (avis du ${formatDate(alerte.depuis, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}).`}{' '}
        <a href={alerte.avis[langue === 'fr' ? 'fr' : 'en']} target="_blank" rel="noopener noreferrer">
          Lire l’avis officiel
        </a>
      </Banner>
    );
  });
}
