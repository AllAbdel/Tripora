/**
 * Client IA multi-fournisseurs.
 *
 * Trois offres gratuites, interrogées dans l'ordre, toutes compatibles avec
 * l'API de conversation d'OpenAI — un seul code les couvre. L'ordre n'est pas
 * une préférence de principe : il vient de ce que chacune a réellement répondu
 * quand on le lui a demandé, le 6 septembre 2026, sur la même phrase.
 *
 *   1. Gemini    extraction complète et correcte, ~700 ms, mode JSON accepté ;
 *   2. Groq      aussi complète, ~250 ms, mais refuse le mode JSON — ses
 *                modèles raisonnent dans un canal séparé et la validation
 *                stricte échoue à vide. On lit donc le JSON dans le texte ;
 *   3. Mistral   le plus gros quota annoncé, mais `mistral-small` répondait
 *                429 en 90 ms sur ce compte. Gardé en dernier : quand il
 *                marche il est excellent, et quand il refuse il ne coûte rien.
 *
 * Les identifiants de modèles vieillissent vite — gemini-2.0-flash et
 * llama-3.3-70b avaient déjà disparu à la première tentative. On privilégie
 * partout les alias « latest », qui suivent les remplacements tout seuls.
 *
 * Et un modèle peut disparaître de l'offre d'un compte sans prévenir : le
 * 7 décembre 2026, `mistral-large-latest` répondait 403 « tier not allowed »,
 * Gemini Flash 503 puis 429, et `gpt-oss-120b` un texte vide. Chaque
 * fournisseur a donc plusieurs modèles, essayés à la suite (`modelesAEssayer`).
 *
 * Quatre règles qui ne se négocient pas :
 *
 *  - **Aucune donnée personnelle ne part.** Les offres gratuites autorisent
 *    l'entraînement sur ce qu'on leur envoie. Les participants deviennent
 *    « Participant A », « Participant B » ; aucun nom, aucun e-mail, aucune
 *    position ne quitte Tripora. La pseudonymisation se fait chez l'appelant,
 *    et `assertAnonyme` refuse ici ce qui aurait glissé entre les mailles.
 *  - **L'IA n'est jamais une source de fait.** Elle reformule des chiffres
 *    déjà calculés ; elle n'en produit aucun. Quand elle propose des lieux
 *    (`ai/idees.ts`), chacun est vérifié sur Wikipédia — existence, position,
 *    distance — avant d'être montré, et seule sa phrase « pourquoi y aller »
 *    vient d'elle, présentée comme telle.
 *  - **Aucun paiement possible.** Sans moyen de paiement enregistré, un
 *    dépassement est un 429, jamais une facture. Un 429 fait passer au
 *    modèle ou au fournisseur suivant ; tous épuisés, Tripora continue sans IA.
 *  - **La sortie est validée.** Un modèle qui répond à côté est traité comme
 *    un fournisseur en panne : on passe au suivant.
 */

export type Fournisseur = 'mistral' | 'groq' | 'gemini';

export interface Config {
  readonly nom: Fournisseur;
  readonly cleEnv: string;
  readonly url: string;
  /** Modèle léger : compréhension de texte, reformulation. */
  readonly rapide: string;
  /** Modèle plus solide : raisonnement, itinéraire, compromis. */
  readonly soigne: string;
  /** Faux si le fournisseur rejette `response_format: json_object`. */
  readonly modeJson: boolean;
}

const FOURNISSEURS: readonly Config[] = [
  {
    nom: 'gemini',
    cleEnv: 'GEMINI_API_KEY',
    url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    rapide: 'gemini-flash-lite-latest',
    soigne: 'gemini-flash-latest',
    modeJson: true,
  },
  {
    nom: 'groq',
    cleEnv: 'GROQ_API_KEY',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    rapide: 'qwen/qwen3.8-27b',
    soigne: 'openai/gpt-oss-120b',
    modeJson: false,
  },
  {
    nom: 'mistral',
    cleEnv: 'MISTRAL_API_KEY',
    url: 'https://api.mistral.ai/v1/chat/completions',
    rapide: 'mistral-small-latest',
    soigne: 'mistral-medium-latest',
    modeJson: true,
  },
];

export class AucuneIA extends Error {
  constructor(public readonly detail: string) {
    super('Aucun fournisseur d’IA disponible');
    this.name = 'AucuneIA';
  }
}

/** Fournisseurs réellement configurés, dans l'ordre de préférence. */
export function fournisseursDisponibles(): Fournisseur[] {
  return FOURNISSEURS.filter((f) => (Deno.env.get(f.cleEnv) ?? '').length > 0).map((f) => f.nom);
}

export interface DemandeIA<T> {
  /** Nom de la tâche, pour le cache et les journaux. */
  tache: string;
  /** Consigne de rôle. Doit interdire explicitement d'inventer des faits. */
  systeme: string;
  /** Le message, déjà pseudonymisé. */
  message: string;
  /** Vrai pour une tâche de raisonnement, faux pour de la reformulation. */
  soigne?: boolean;
  /** Nombre maximum de jetons en sortie. */
  maxTokens?: number;
  /** Valide et convertit la réponse. Renvoyer `null` rejette le fournisseur. */
  valider: (brut: string) => T | null;
  /**
   * Vrai si la réponse attendue est un objet JSON. Le mode strict n'est activé
   * que chez les fournisseurs qui le supportent ; ailleurs la consigne suffit,
   * et `extraireJson` récupère l'objet dans le texte.
   */
  json?: boolean;
  /** Le fournisseur à essayer d'abord ; les autres restent en secours. */
  premier?: Fournisseur;
  /** L'ordre des secours après le premier ; les fournisseurs non cités viennent ensuite. */
  secours?: readonly Fournisseur[];
  /** Un modèle précis pour cette tâche, chez tel fournisseur (sinon rapide ou soigné). */
  modeles?: Partial<Record<Fournisseur, string>>;
}

export interface ReponseIA<T> {
  valeur: T;
  fournisseur: Fournisseur;
}

/** Au-delà, on rend la main : le groupe n'attend pas plus d'une minute et quart. */
const ECHEANCE_MS = 75_000;
/** Une requête qui traîne bloque la fonction : mieux vaut passer à la suite. */
const DELAI_PAR_APPEL_MS = 25_000;

/** Un refus du fournisseur, avec son statut HTTP. */
class RefusDuFournisseur extends Error {
  constructor(
    public readonly statut: number,
    corps: string,
  ) {
    super(`HTTP ${statut} ${corps.slice(0, 160)}`);
    this.name = 'RefusDuFournisseur';
  }
}

class ReponseVide extends Error {
  constructor() {
    super('réponse vide');
    this.name = 'ReponseVide';
  }
}

/**
 * Les modèles à essayer chez un fournisseur, du plus adapté au plus sûr : celui
 * de la tâche, puis le soigné ou le rapide, puis l'autre.
 *
 * Le banc d'essai du 7 décembre 2026 l'a montré : un modèle peut être refusé
 * par l'offre du compte (`mistral-large-latest`, 403 « tier not allowed »),
 * saturé (503) ou à court de quota (429) pendant que son voisin, chez le même
 * fournisseur, répond très bien. Changer de modèle coûte une requête rapide ;
 * changer de fournisseur, parfois toute l'attente.
 */
export function modelesAEssayer(
  config: Pick<Config, 'nom' | 'rapide' | 'soigne'>,
  demande: Pick<DemandeIA<unknown>, 'soigne' | 'modeles'>,
): string[] {
  const prefere = demande.soigne ? config.soigne : config.rapide;
  const autre = demande.soigne ? config.rapide : config.soigne;
  const liste = [demande.modeles?.[config.nom], prefere, autre];
  return liste.filter((modele, rang): modele is string => typeof modele === 'string' && liste.indexOf(modele) === rang);
}

/**
 * Un autre modèle du même fournisseur a-t-il une chance ? Oui après un refus
 * propre à ce modèle (offre, modèle inconnu, quota, saturation) ou une réponse
 * vide ; non après un délai dépassé ou une coupure réseau : le fournisseur
 * entier est alors en cause, et on passe au suivant.
 */
export function unAutreModelePeutRepondre(cause: unknown): boolean {
  if (cause instanceof ReponseVide) return true;
  if (cause instanceof RefusDuFournisseur) return [403, 404, 429, 503].includes(cause.statut);
  return false;
}

/**
 * La réflexion demandée aux modèles qui raisonnent avant d'écrire.
 *
 * `gpt-oss-120b`, chez Groq, dépensait tous ses jetons à réfléchir et rendait
 * un texte vide ; Gemini Flash réfléchissait si longtemps qu'il dépassait le
 * délai. Pour proposer des lieux ou reformuler, une réflexion courte suffit.
 * Mistral ne connaît pas ce paramètre et le refuserait : il n'en reçoit pas.
 */
export function effortDeRaisonnement(fournisseur: Fournisseur, modele: string): 'low' | undefined {
  if (fournisseur === 'groq' && modele.startsWith('openai/gpt-oss')) return 'low';
  if (fournisseur === 'gemini' && !modele.includes('lite')) return 'low';
  return undefined;
}

/** Le premier demandé, puis les secours dans l'ordre donné, puis les autres. */
export function ordreDesFournisseurs(premier?: Fournisseur, secours: readonly Fournisseur[] = []): Config[] {
  const voulus = [premier, ...secours].filter((nom): nom is Fournisseur => nom !== undefined);
  const cites = voulus.flatMap((nom) => FOURNISSEURS.filter((f) => f.nom === nom));
  return [...new Set([...cites, ...FOURNISSEURS])];
}

/**
 * Interroge les fournisseurs dans l'ordre, et chez chacun ses modèles, jusqu'à
 * une réponse valide. Ne lève qu'une fois tous épuisés — ou l'échéance passée —
 * et l'appelant doit alors continuer sans IA, pas afficher une erreur.
 */
export async function demanderIA<T>(demande: DemandeIA<T>): Promise<ReponseIA<T>> {
  assertAnonyme(demande.message);
  const echecs: string[] = [];
  const echeance = Date.now() + ECHEANCE_MS;

  const ordre = ordreDesFournisseurs(demande.premier, demande.secours);

  for (const config of ordre) {
    const cle = Deno.env.get(config.cleEnv);
    if (!cle) {
      echecs.push(`${config.nom}: non configuré`);
      continue;
    }

    for (const modele of modelesAEssayer(config, demande)) {
      const reste = echeance - Date.now();
      if (reste < 3_000) {
        echecs.push('échéance dépassée');
        throw new AucuneIA(echecs.join(' · '));
      }
      try {
        const brut = await appeler(config, cle, demande, modele, Math.min(DELAI_PAR_APPEL_MS, reste));
        const valeur = demande.valider(brut);
        if (valeur === null) {
          echecs.push(`${config.nom}/${modele}: réponse inexploitable`);
          continue;
        }
        // Un repli réussi ne se voit pas à l'écran : il doit se voir ici, sinon
        // un modèle refusé depuis des semaines passe inaperçu.
        if (echecs.length > 0) {
          console.info(`ia: ${demande.tache} servie par ${config.nom}/${modele} après ${echecs.join(' · ')}`);
        }
        return { valeur, fournisseur: config.nom };
      } catch (cause) {
        echecs.push(`${config.nom}/${modele}: ${cause instanceof Error ? cause.message : String(cause)}`);
        if (!unAutreModelePeutRepondre(cause)) break;
      }
    }
  }

  throw new AucuneIA(echecs.join(' · '));
}

async function appeler<T>(
  config: Config,
  cle: string,
  demande: DemandeIA<T>,
  modele: string,
  delaiMs: number,
): Promise<string> {
  const effort = effortDeRaisonnement(config.nom, modele);
  const reponse = await fetch(config.url, {
    method: 'POST',
    signal: AbortSignal.timeout(delaiMs),
    headers: { 'content-type': 'application/json', authorization: `Bearer ${cle}` },
    body: JSON.stringify({
      model: modele,
      // Basse, mais pas nulle : à zéro, certains modèles bouclent sur une
      // formule et rendent des explications toutes identiques.
      temperature: 0.2,
      max_tokens: demande.maxTokens ?? 700,
      ...(effort ? { reasoning_effort: effort } : {}),
      ...(demande.json && config.modeJson ? { response_format: { type: 'json_object' } } : {}),
      messages: [
        { role: 'system', content: demande.systeme },
        { role: 'user', content: demande.message },
      ],
    }),
  });

  if (!reponse.ok) {
    const corps = await reponse.text().catch(() => '');
    throw new RefusDuFournisseur(reponse.status, corps);
  }

  const donnees = (await reponse.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const contenu = donnees.choices?.[0]?.message?.content;
  if (typeof contenu !== 'string' || contenu.trim().length === 0) throw new ReponseVide();
  return contenu.trim();
}

/**
 * Dernier filet avant l'envoi. Il ne remplace pas la pseudonymisation faite en
 * amont : il attrape ce qu'elle aurait laissé passer, et préfère refuser
 * l'appel plutôt que laisser fuiter une adresse.
 */
export function assertAnonyme(message: string): void {
  if (/[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(message)) {
    throw new Error('Refus : une adresse e-mail figurait dans le message');
  }
  if (/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i.test(message)) {
    throw new Error('Refus : un identifiant de compte figurait dans le message');
  }
}

/**
 * Extrait un objet JSON d'une réponse de modèle. Même en mode JSON, certains
 * fournisseurs encadrent la réponse d'une clôture markdown ou d'une phrase
 * d'introduction.
 */
export function extraireJson(brut: string): unknown {
  const nettoye = brut
    .replace(/^\s*```(?:json)?/i, '')
    .replace(/```\s*$/, '')
    .trim();
  try {
    return JSON.parse(nettoye);
  } catch {
    const debut = nettoye.indexOf('{');
    const fin = nettoye.lastIndexOf('}');
    if (debut === -1 || fin <= debut) return null;
    try {
      return JSON.parse(nettoye.slice(debut, fin + 1));
    } catch {
      return null;
    }
  }
}
