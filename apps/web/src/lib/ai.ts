import { PREFERENCE_AXES, sanitizeDraft, type PreferenceAxis, type TripDraft as AiDraft } from '@tripora/core';
import { supabase } from './supabase';

/**
 * Accès à la fonction serveur `ai`.
 *
 * Trois principes tenus ici comme ailleurs :
 *
 *  - **rien n'échoue bruyamment.** Un fournisseur saturé, une clé absente, une
 *    coupure réseau : l'appelant reçoit un état, pas une exception. Les écrans
 *    masquent la fonctionnalité au lieu d'afficher une erreur ;
 *  - **la sortie du modèle n'entre nulle part sans passer par `sanitizeDraft`**,
 *    qui vit dans le moteur et est testé ;
 *  - **rien de personnel ne sort.** Ce module n'envoie que la phrase écrite par
 *    la personne et les faits déjà calculés — jamais un nom, jamais un e-mail.
 */

export type EtatIA =
  | { statut: 'ok'; brouillon: AiDraft; fournisseur?: string }
  | { statut: 'ok'; texte: string; fournisseur?: string }
  | { statut: 'non-configure' }
  | { statut: 'quota'; limite?: number }
  | { statut: 'indisponible' }
  /**
   * La fonction n'a pas répondu du tout : réseau coupé, ou navigateur qui
   * refuse l'appel avant de l'envoyer. C'est un état distinct de
   * « non-configure », et la distinction a coûté deux semaines.
   *
   * Pendant tout ce temps, une règle de partage d'origine incomplète côté
   * serveur faisait échouer chaque appel dans le navigateur. Ce module
   * ramenait ces échecs à `null`, les écrans lisaient « pas de clé » et
   * masquaient l'assistant sans un mot. Le serveur, lui, était parfaitement
   * configuré. Une panne muette ressemblait exactement à une fonctionnalité
   * non branchée.
   */
  | { statut: 'injoignable' }
  | { statut: 'incompris' };

interface ReponseBrute {
  configured?: boolean;
  providers?: unknown;
  draft?: unknown;
  text?: unknown;
  provider?: string;
  quotaExceeded?: boolean;
  limit?: number;
  unavailable?: boolean;
  failed?: boolean;
}

/** Ce qu'un appel peut donner : une réponse, ou une raison de ne pas en avoir. */
type Appel =
  | { ok: true; donnees: ReponseBrute }
  /** Mode local assumé : il n'y a pas de serveur à joindre. */
  | { ok: false; raison: 'sans-serveur' }
  /** Il y a un serveur, et il n'a rien répondu. */
  | { ok: false; raison: 'injoignable' };

async function appeler(task: string, input: unknown): Promise<Appel> {
  if (!supabase) return { ok: false, raison: 'sans-serveur' };
  try {
    const { data, error } = await supabase.functions.invoke('ai', { body: { task, input } });
    // Une réponse d'erreur *de la fonction* reste une réponse : le serveur est
    // joignable, c'est l'appel qui a échoué. On ne les confond pas, sinon on
    // se remet à prendre une panne de réseau pour une clé manquante.
    if (error || !data) return { ok: false, raison: 'injoignable' };
    return { ok: true, donnees: data as ReponseBrute };
  } catch {
    return { ok: false, raison: 'injoignable' };
  }
}

/** Traduit un appel manqué en état, en gardant la raison. */
function manque(appel: Extract<Appel, { ok: false }>): EtatIA {
  return appel.raison === 'sans-serveur'
    ? { statut: 'non-configure' }
    : { statut: 'injoignable' };
}

/**
 * L'état du serveur, demandé sans rien lui coûter.
 *
 * La tâche `status` ne consomme ni quota ni modèle : elle dit seulement quels
 * fournisseurs sont branchés. C'est donc la sonde la moins chère pour savoir
 * si les fonctions serveur répondent *du tout* — et comme une règle de
 * partage d'origine casse toutes les fonctions à la fois, savoir que
 * celle-ci répond suffit à savoir que les autres le peuvent.
 */
export type EtatDuServeur =
  /** Les fonctions répondent, et l'assistant est branché. */
  | { statut: 'ok'; fournisseurs: readonly string[] }
  /** Les fonctions répondent, mais aucune clé d'IA n'est renseignée. */
  | { statut: 'non-configure' }
  /** Aucun serveur n'est relié : Tripora tourne en local, et c'est voulu. */
  | { statut: 'sans-serveur' }
  /** Il y a un serveur, et il ne répond pas. */
  | { statut: 'injoignable' };

export async function etatDuServeur(): Promise<EtatDuServeur> {
  const appel = await appeler('status', null);
  if (!appel.ok) {
    return appel.raison === 'sans-serveur'
      ? { statut: 'sans-serveur' }
      : { statut: 'injoignable' };
  }
  if (appel.donnees.configured !== true) return { statut: 'non-configure' };
  const bruts = appel.donnees.providers;
  return {
    statut: 'ok',
    fournisseurs: Array.isArray(bruts) ? bruts.filter((f): f is string => typeof f === 'string') : [],
  };
}

/** Vrai quand l'assistant peut répondre : tout ce qu'un écran a besoin de savoir. */
export async function iaDisponible(): Promise<boolean> {
  return (await etatDuServeur()).statut === 'ok';
}

/**
 * Une phrase libre devient un brouillon de formulaire.
 *
 * Le résultat n'est jamais appliqué tout seul : l'écran le montre, la personne
 * garde ou corrige. C'est la seule façon honnête de laisser un modèle toucher
 * à un formulaire.
 */
export async function comprendrePhrase(phrase: string): Promise<EtatIA> {
  const appel = await appeler('parse', phrase);
  if (!appel.ok) return manque(appel);
  const reponse = appel.donnees;
  if (reponse.configured === false) return { statut: 'non-configure' };
  if (reponse.quotaExceeded) {
    return reponse.limit === undefined
      ? { statut: 'quota' }
      : { statut: 'quota', limite: reponse.limit };
  }
  if (reponse.unavailable || reponse.failed || reponse.draft === undefined) {
    return { statut: 'indisponible' };
  }

  const brouillon = sanitizeDraft(reponse.draft);
  if (Object.keys(brouillon).length === 0) return { statut: 'incompris' };
  return reponse.provider === undefined
    ? { statut: 'ok', brouillon }
    : { statut: 'ok', brouillon, fournisseur: reponse.provider };
}

/** Une note déjà calculée devient un paragraphe. Les chiffres sont les nôtres. */
export async function rediger(faits: string): Promise<EtatIA> {
  const appel = await appeler('explain', faits);
  if (!appel.ok) return manque(appel);
  const reponse = appel.donnees;
  if (reponse.configured === false) return { statut: 'non-configure' };
  if (reponse.quotaExceeded) {
    return reponse.limit === undefined
      ? { statut: 'quota' }
      : { statut: 'quota', limite: reponse.limit };
  }
  if (typeof reponse.text !== 'string' || reponse.text.length === 0) {
    return { statut: 'indisponible' };
  }
  return reponse.provider === undefined
    ? { statut: 'ok', texte: reponse.text }
    : { statut: 'ok', texte: reponse.text, fournisseur: reponse.provider };
}

/**
 * Une question du groupe sur son propre voyage.
 *
 * Le dossier de faits et la consigne viennent du moteur, où ils sont testés :
 * l'écran n'a pas à décider ce que le modèle a le droit de savoir. Rien de ce
 * qui revient ne modifie quoi que ce soit — l'assistant lit et répond, il
 * n'agit pas.
 */
export async function demander(question: string, briefing: string, systeme: string): Promise<EtatIA> {
  const appel = await appeler('ask', { question, briefing, systeme });
  if (!appel.ok) return manque(appel);
  const reponse = appel.donnees;
  if (reponse.configured === false) return { statut: 'non-configure' };
  if (reponse.quotaExceeded) {
    return reponse.limit === undefined
      ? { statut: 'quota' }
      : { statut: 'quota', limite: reponse.limit };
  }
  if (typeof reponse.text !== 'string' || reponse.text.length === 0) {
    return { statut: 'indisponible' };
  }
  return reponse.provider === undefined
    ? { statut: 'ok', texte: reponse.text }
    : { statut: 'ok', texte: reponse.text, fournisseur: reponse.provider };
}

/** Message court et non culpabilisant, à afficher tel quel. */
export function messageIA(etat: EtatIA): string {
  switch (etat.statut) {
    case 'quota':
      return etat.limite === undefined
        ? 'Vous avez atteint votre nombre de demandes du jour. Tout le reste fonctionne normalement.'
        : `Vous avez atteint vos ${etat.limite} demandes du jour. Tout le reste fonctionne normalement.`;
    case 'indisponible':
      return 'L’assistant ne répond pas pour l’instant. Remplissez les champs à la main, ça marche aussi bien.';
    case 'incompris':
      return 'Je n’ai rien reconnu dans cette phrase. Essayez avec le nombre de personnes, la durée, le mois ou le budget.';
    case 'non-configure':
      return 'L’assistant n’est pas branché sur ce serveur.';
    case 'injoignable':
      return 'Le serveur ne répond pas. Voyez « État des services » dans votre profil.';
    default:
      return '';
  }
}

// ------------------------------------------------------------ idées de l'IA

/** Une idée de l'IA, que le serveur a vérifiée sur Wikipédia avant de l'envoyer. */
export interface IdeeDeLIA {
  nom: string;
  axe: PreferenceAxis;
  /** La seule phrase écrite par le modèle : présentée comme telle. */
  pourquoi: string;
  /** « en:Belém Tower ». */
  wikipedia: string;
  /** L'article, toujours sur wikipedia.org. */
  url: string;
  /** La description courte de Wikipédia, quand il y en a une. */
  description: string | null;
  lat: number;
  lng: number;
  distanceKm: number;
}

export type EtatDesIdees =
  | { statut: 'ok'; idees: IdeeDeLIA[]; ecartees: number; fournisseur?: string }
  | { statut: 'non-configure' }
  | { statut: 'quota'; limite?: number }
  | { statut: 'indisponible' }
  | { statut: 'injoignable' };

const ADRESSE_WIKIPEDIA = /^https:\/\/[a-z]{2,3}\.wikipedia\.org\/wiki\/[^\s]+$/u;

/**
 * Lecture défensive d'une idée. Le serveur a vérifié, mais l'écran ne croit
 * que ce qu'il relit : une adresse qui ne mène pas à Wikipédia, une position
 * impossible ou un texte vide, et l'idée est laissée de côté.
 */
export function lireUneIdee(brute: unknown): IdeeDeLIA | null {
  if (typeof brute !== 'object' || brute === null) return null;
  const v = brute as Record<string, unknown>;
  const texte = (valeur: unknown, max: number) =>
    typeof valeur === 'string' && valeur.trim().length > 1 ? valeur.trim().slice(0, max) : null;
  const nom = texte(v['nom'], 90);
  const pourquoi = texte(v['pourquoi'], 260);
  const wikipedia = texte(v['wikipedia'], 220);
  const url = typeof v['url'] === 'string' && ADRESSE_WIKIPEDIA.test(v['url']) ? v['url'] : null;
  const lat = Number(v['lat']);
  const lng = Number(v['lng']);
  const distanceKm = Number(v['distanceKm']);
  const axe = (PREFERENCE_AXES as readonly string[]).includes(String(v['axe'])) ? (v['axe'] as PreferenceAxis) : 'culture';
  if (!nom || !pourquoi || !wikipedia || !url) return null;
  if (!Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lng) || Math.abs(lng) > 180) return null;
  if (!Number.isFinite(distanceKm) || distanceKm < 0 || distanceKm > 200) return null;
  return {
    nom,
    axe,
    pourquoi,
    wikipedia,
    url,
    description: texte(v['description'], 200),
    lat,
    lng,
    distanceKm,
  };
}

/**
 * D'autres idées pour une destination, au-delà du carnet.
 *
 * `deja` : les noms et titres Wikipédia de ce que le carnet propose déjà, pour
 * que l'IA ne les repropose pas. Aucun nom de personne ne part : seulement la
 * destination (par son identifiant), la langue et ces titres publics.
 */
export async function demanderDesIdees(
  destinationId: string,
  langue: string,
  deja: readonly string[],
): Promise<EtatDesIdees> {
  const appel = await appeler('idees', { destinationId, langue, deja: deja.slice(0, 60) });
  if (!appel.ok) return appel.raison === 'sans-serveur' ? { statut: 'non-configure' } : { statut: 'injoignable' };
  const reponse = appel.donnees as ReponseBrute & { idees?: unknown; ecartees?: unknown };
  if (reponse.configured === false) return { statut: 'non-configure' };
  if (reponse.quotaExceeded) {
    return reponse.limit === undefined ? { statut: 'quota' } : { statut: 'quota', limite: reponse.limit };
  }
  if (reponse.unavailable || reponse.failed || !Array.isArray(reponse.idees)) return { statut: 'indisponible' };
  const idees = reponse.idees.map(lireUneIdee).filter((idee): idee is IdeeDeLIA => idee !== null);
  const ecartees =
    typeof reponse.ecartees === 'object' && reponse.ecartees !== null
      ? Object.values(reponse.ecartees as Record<string, unknown>).reduce<number>(
          (total, n) => total + (typeof n === 'number' && n > 0 ? n : 0),
          0,
        )
      : 0;
  return reponse.provider === undefined
    ? { statut: 'ok', idees, ecartees }
    : { statut: 'ok', idees, ecartees, fournisseur: reponse.provider };
}

/** Le total des écartées, quelle que soit la raison. */
function totalEcartees(brut: unknown): number {
  return typeof brut === 'object' && brut !== null
    ? Object.values(brut as Record<string, unknown>).reduce<number>(
        (total, n) => total + (typeof n === 'number' && n > 0 ? n : 0),
        0,
      )
    : 0;
}

// ------------------------------------------------------ pistes de destinations

/** Une destination proposée par l'IA, vérifiée sur Wikipédia par le serveur. */
export interface PisteDeLIA {
  nom: string;
  pays: string;
  /** La seule phrase écrite par le modèle : présentée comme telle. */
  pourquoi: string;
  wikipedia: string;
  url: string;
  description: string | null;
  lat: number;
  lng: number;
  /** Depuis le départ, quand il était connu. */
  distanceKm: number | null;
}

export type EtatDesPistes =
  | { statut: 'ok'; pistes: PisteDeLIA[]; ecartees: number; fournisseur?: string }
  | { statut: 'non-configure' }
  | { statut: 'quota'; limite?: number }
  | { statut: 'indisponible' }
  | { statut: 'injoignable' };

/** Ce que l'écran sait du voyage au moment de demander. */
export interface DemandeDePistes {
  langue: string;
  depart: { nom: string; lat: number; lng: number } | null;
  envie: string;
  groupe: string;
  participants: number;
  /** Les pistes déjà montrées et les villes déjà choisies. */
  deja: readonly string[];
}

/** Lecture défensive d'une piste, comme pour les idées d'activités. */
export function lireUnePiste(brute: unknown): PisteDeLIA | null {
  if (typeof brute !== 'object' || brute === null) return null;
  const v = brute as Record<string, unknown>;
  const texte = (valeur: unknown, max: number) =>
    typeof valeur === 'string' && valeur.trim().length > 1 ? valeur.trim().slice(0, max) : null;
  const nom = texte(v['nom'], 90);
  const pourquoi = texte(v['pourquoi'], 260);
  const wikipedia = texte(v['wikipedia'], 220);
  const url = typeof v['url'] === 'string' && ADRESSE_WIKIPEDIA.test(v['url']) ? v['url'] : null;
  const lat = Number(v['lat']);
  const lng = Number(v['lng']);
  const distance = v['distanceKm'] === null || v['distanceKm'] === undefined ? null : Number(v['distanceKm']);
  if (!nom || !pourquoi || !wikipedia || !url) return null;
  if (!Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lng) || Math.abs(lng) > 180) return null;
  if (distance !== null && (!Number.isFinite(distance) || distance < 0 || distance > 21000)) return null;
  return {
    nom,
    pays: texte(v['pays'], 60) ?? '',
    pourquoi,
    wikipedia,
    url,
    description: texte(v['description'], 200),
    lat,
    lng,
    distanceKm: distance,
  };
}

/**
 * Des pistes de destinations pour un groupe qui n'a pas encore d'idée.
 *
 * Ne part que ce que le voyage rend déjà public : le départ, le type de
 * groupe et sa taille, l'envie tapée pour l'occasion, et les noms des pistes
 * déjà vues. Aucun nom de personne.
 */
export async function demanderDesPistes(demande: DemandeDePistes): Promise<EtatDesPistes> {
  const appel = await appeler('pistes', {
    langue: demande.langue,
    depart: demande.depart,
    envie: demande.envie.slice(0, 200),
    groupe: demande.groupe,
    participants: demande.participants,
    deja: demande.deja.slice(0, 30),
  });
  if (!appel.ok) return appel.raison === 'sans-serveur' ? { statut: 'non-configure' } : { statut: 'injoignable' };
  const reponse = appel.donnees as ReponseBrute & { pistes?: unknown; ecartees?: unknown };
  if (reponse.configured === false) return { statut: 'non-configure' };
  if (reponse.quotaExceeded) {
    return reponse.limit === undefined ? { statut: 'quota' } : { statut: 'quota', limite: reponse.limit };
  }
  if (reponse.unavailable || reponse.failed || !Array.isArray(reponse.pistes)) return { statut: 'indisponible' };
  const pistes = reponse.pistes.map(lireUnePiste).filter((piste): piste is PisteDeLIA => piste !== null);
  const ecartees = totalEcartees(reponse.ecartees);
  return reponse.provider === undefined
    ? { statut: 'ok', pistes, ecartees }
    : { statut: 'ok', pistes, ecartees, fournisseur: reponse.provider };
}

