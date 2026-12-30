import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  alerteDuPays,
  DESTINATIONS,
  peutSeProposer,
  type AvisBritannique,
  type AvisEnDirect,
} from '@tripora/core';
import type * as ModuleDesAvis from '@tripora/core/avis';
import { DUREE_LONGUE, queryClient } from './cache';
import { supabase } from './supabase';

/**
 * Les avis officiels aux voyageurs, que la fonction `avis` relève sur GOV.UK
 * deux fois par jour.
 *
 * La liste écrite à la main (`alertes.ts`) répond toujours, même sans réseau.
 * Le relevé s'y ajoute quand il arrive : un pays déconseillé hier quitte les
 * propositions sans attendre une mise à jour de Tripora. Sans serveur, ou tant
 * qu'il n'a pas répondu, les écrans se passent de lui.
 */

type ParAdresse = Record<string, Omit<AvisBritannique, 'adresse'>>;

const NIVEAUX: readonly unknown[] = ['tout', 'imperatif', 'zones'];
const estUnJour = (valeur: unknown): valeur is string =>
  typeof valeur === 'string' && /^\d{4}-\d{2}-\d{2}/u.test(valeur);

/**
 * La réponse de la fonction, relue. `null` dès qu'une ligne surprend : écarter
 * cette seule ligne ferait passer son pays pour un pays sans avis.
 */
export function lireLeReleve(brut: unknown): { releve: string; pays: ParAdresse } | null {
  const { releve, pays } = (brut ?? {}) as { releve?: unknown; pays?: unknown };
  if (!estUnJour(releve) || typeof pays !== 'object' || pays === null) return null;
  const lus: ParAdresse = {};
  for (const [adresse, avis] of Object.entries(pays)) {
    const { niveau, zones, jour } = (avis ?? {}) as { niveau?: unknown; zones?: unknown; jour?: unknown };
    if (!NIVEAUX.includes(niveau) || !Array.isArray(zones) || !estUnJour(jour)) return null;
    lus[adresse] = { niveau: niveau as AvisBritannique['niveau'], zones: zones.map(String), jour };
  }
  return { releve, pays: lus };
}

export async function chargerLesAvis(): Promise<AvisEnDirect> {
  const { data, error } = (await supabase?.functions.invoke('avis', { body: {} })) ?? {};
  const lu = error ? null : lireLeReleve(data);
  // Une erreur plutôt qu'un relevé vide : le précédent reste affiché.
  if (!lu) throw new Error('Avis aux voyageurs indisponibles');
  const { rangerParPays } = await import('@tripora/core/avis');
  return rangerParPays(lu.releve, lu.pays);
}

/** Le dernier relevé connu, gardé d'une visite à l'autre ; `null` tant qu'il n'y en a pas. */
export function useAvisEnDirect(): AvisEnDirect | null {
  const { data } = useQuery(
    {
      queryKey: ['avis', 'gov-uk'],
      queryFn: chargerLesAvis,
      enabled: supabase !== null,
      staleTime: 6 * 60 * 60 * 1000,
      gcTime: DUREE_LONGUE,
      retry: false,
    },
    queryClient,
  );
  return data ?? null;
}

/** Les destinations que le relevé suspend ; le moteur écarte déjà celles de la liste. */
export function destinationsSuspendues(direct: AvisEnDirect | null): string[] {
  if (!direct) return [];
  return DESTINATIONS.filter((destination) => !peutSeProposer(destination, direct)).map(({ id }) => id);
}

export interface AvisDuPays {
  /** `null` quand rien n'y est déconseillé, ou tout : le bandeau le dit alors. */
  zones: ModuleDesAvis.ZonesDeconseillees | null;
  /** La page officielle du pays, dans la langue de l'écran quand elle existe. */
  page: string;
}

/**
 * Les zones déconseillées d'un pays, et sa page officielle.
 *
 * Résumés et adresses ne se chargent qu'à l'ouverture des infos pratiques ;
 * d'ici là, un instant, le lien mène au sommaire.
 */
export function useAvisDuPays(countryCode: string, langue: string): AvisDuPays {
  const direct = useAvisEnDirect();
  const [avis, setAvis] = useState<typeof ModuleDesAvis | null>(null);
  useEffect(() => {
    let actif = true;
    import('@tripora/core/avis')
      .then((charge) => {
        if (actif) setAvis(charge);
      })
      // Hors ligne avant d'avoir jamais chargé les résumés : la ligne se tait.
      .catch(() => undefined);
    return () => {
      actif = false;
    };
  }, []);

  if (!avis) {
    const page =
      langue === 'fr'
        ? 'https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs'
        : 'https://www.gov.uk/foreign-travel-advice';
    return { zones: null, page };
  }
  return {
    zones: alerteDuPays(countryCode, direct) ? null : avis.zonesDeconseillees(countryCode, direct),
    page: avis.pageOfficielle(countryCode, langue),
  };
}
