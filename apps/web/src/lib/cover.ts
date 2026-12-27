import type { Destination } from '@tripora/core';
import { estNatif } from './natif';
import { supabase } from './supabase';

/**
 * La photo de couverture d'une destination.
 *
 * Un voyage sans image ressemble à un tableur. La photo vient de Wikipédia,
 * gratuitement et sans clé, et elle arrive avec ce qu'il faut pour la créditer :
 * les images de Commons sont librement réutilisables, presque jamais sans
 * condition. C'est pour ça que ce module transporte l'auteur et la licence, et
 * pas seulement une URL — une adresse seule inviterait à oublier la mention.
 *
 * Tout est lu défensivement : la réponse vient du réseau, et l'auteur d'une
 * photo est un texte écrit par un inconnu. Rien n'est jamais interprété comme
 * du balisage.
 */

export interface Couverture {
  url: string;
  auteur: string | null;
  licence: string | null;
  pageDuFichier: string;
  /** L'article dont vient l'image, pour situer la photo. */
  article: string;
}

function texte(valeur: unknown, max: number): string | null {
  return typeof valeur === 'string' && valeur.trim().length > 0
    ? valeur.trim().slice(0, max)
    : null;
}

/** Seules ces adresses servent une image : le reste n'est pas une couverture. */
function urlAcceptable(valeur: unknown): string | null {
  if (typeof valeur !== 'string') return null;
  try {
    const url = new URL(valeur);
    const hote = url.hostname.toLowerCase();
    const permis =
      url.protocol === 'https:' &&
      (hote === 'wikimedia.org' ||
        hote.endsWith('.wikimedia.org') ||
        hote.endsWith('.wikipedia.org'));
    return permis ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Lecture de la réponse, exportée pour être testée.
 *
 * C'est la frontière entre une réponse réseau et l'écran. L'URL est vérifiée
 * plutôt que crue : une adresse arbitraire posée dans un `<img>` ferait de
 * chaque ouverture de voyage une requête vers un serveur tiers, ce qui est
 * exactement ce que Tripora promet de ne pas faire.
 */
export function lireCouverture(donnees: unknown): Couverture | null {
  if (typeof donnees !== 'object' || donnees === null) return null;
  const brut = (donnees as { couverture?: unknown }).couverture;
  if (typeof brut !== 'object' || brut === null) return null;

  const source = brut as Record<string, unknown>;
  const url = urlAcceptable(source['url']);
  if (!url) return null;

  return {
    url,
    auteur: texte(source['auteur'], 120),
    licence: texte(source['licence'], 60),
    pageDuFichier: urlAcceptable(source['pageDuFichier']) ?? 'https://commons.wikimedia.org',
    article: texte(source['article'], 120) ?? '',
  };
}

/** `/photos/credits.json` : par destination, le fichier sur Commons, son auteur et sa licence. */
type CreditsDuSite = Record<string, readonly [fichier: string, auteur: string, licence: string]>;
let creditsDuSite: Promise<CreditsDuSite> | null = null;

/**
 * La photo que le site sert lui-même (`apps/web/photos/`), s'il en a une.
 *
 * Choisie et relue à la main, elle arrive toujours, même quand Wikimedia
 * freine, et sans compte ni serveur. L'application mobile n'embarque pas ces
 * photos : elle garde celle de Wikipédia.
 */
export async function couvertureDuSite(id: string): Promise<Couverture | null> {
  if (estNatif) return null;
  creditsDuSite ??= fetch('/photos/credits.json')
    .then((reponse) => {
      // Un site sans ce fichier répond par l'application elle-même, en HTML.
      if (!reponse.ok || !reponse.headers.get('content-type')?.includes('json')) throw new Error('crédits absents');
      return reponse.json() as Promise<CreditsDuSite>;
    })
    .catch(() => {
      creditsDuSite = null;
      return {};
    });
  const credit = (await creditsDuSite)[id];
  if (!credit) return null;
  const [fichier, auteur, licence] = credit;
  return {
    url: `/photos/1200/${id}.webp`,
    auteur: auteur || null,
    licence,
    pageDuFichier: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fichier.replaceAll(' ', '_'))}`,
    article: '',
  };
}

export async function chargerCouverture(
  destination: Destination,
): Promise<Couverture | null> {
  const duSite = await couvertureDuSite(destination.id);
  if (duSite) return duSite;
  if (!supabase) return null;
  try {
    const { data, error } = await supabase.functions.invoke('cover', {
      body: {
        destinationId: destination.id,
        name: destination.name,
        country: destination.country,
      },
    });
    if (error || !data) return null;
    return lireCouverture(data);
  } catch {
    return null;
  }
}

/**
 * La mention à afficher avec la photo.
 *
 * On nomme l'auteur quand Commons le déclare, la licence quand elle est
 * connue ; la page du fichier, vers laquelle pointe la bande du voyage, porte
 * la mention complète, y compris quand nous n'en avons qu'une partie.
 */
export function creditDeLaPhoto(auteur: string | null, licence: string | null): string {
  const morceaux = [auteur, licence].filter((morceau): morceau is string => Boolean(morceau));
  return morceaux.length > 0 ? `Photo : ${morceaux.join(' · ')}` : 'Photo : Wikimedia Commons';
}
