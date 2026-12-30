import { alertesAAfficher, formatDate, phraseDAlerte, type Destination } from '@tripora/core';
import { Banner } from '@/components/ui/Banner';
import { useAvisEnDirect } from '@/lib/avis';
import { useLangueActive } from '@/stores/langue';

/**
 * L'avis officiel, quand un pays ou la région d'une ville est déconseillé.
 *
 * Tripora ne propose plus ces destinations (`alertes.ts`), mais rien n'empêche
 * d'en choisir une, ni d'avoir déjà un voyage prévu : c'est là que l'avis
 * compte. Un bandeau par pays, même quand le voyage y enchaîne trois villes.
 */
export function AvisDeVoyage({ destinations }: { destinations: readonly Destination[] }) {
  const langue = useLangueActive();
  const direct = useAvisEnDirect();
  return alertesAAfficher(destinations, direct).map(({ cle, titre, alerte, region }) => (
    <Banner key={cle} tone="warning" title={titre}>
      {phraseDAlerte(
        alerte,
        formatDate(alerte.jour, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
        region,
      )}{' '}
      <a href={alerte.avis[langue === 'fr' ? 'fr' : 'en']} target="_blank" rel="noopener noreferrer">
        Lire l’avis officiel
      </a>
    </Banner>
  ));
}
