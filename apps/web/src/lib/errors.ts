/**
 * Traduction des pannes en phrases utiles.
 *
 * Une application de voyage tourne dans le métro, à l'étranger, sur un forfait
 * saturé : l'échec réseau est un état normal, pas un cas exceptionnel. Chaque
 * message dit ce qui s'est passé et ce que l'utilisateur peut faire.
 */
export type FailureKind =
  | 'offline'
  | 'unreachable'
  | 'timeout'
  | 'quota'
  | 'unauthenticated'
  | 'forbidden'
  | 'notFound'
  | 'conflict'
  | 'refused'
  | 'server'
  | 'unknown';

export interface Failure {
  kind: FailureKind;
  message: string;
  /** Piste d'action concrète, affichée sous le message. */
  hint?: string;
  retryable: boolean;
}

const MESSAGES: Record<FailureKind, Omit<Failure, 'kind'>> = {
  offline: {
    message: 'Pas de connexion pour le moment.',
    hint: 'Le voyage déjà chargé reste consultable hors ligne.',
    retryable: true,
  },
  unreachable: {
    message: 'Le serveur ne répond pas.',
    hint: 'Votre connexion a l’air active : c’est sans doute passager. Réessayez dans un instant.',
    retryable: true,
  },
  timeout: {
    message: 'Le serveur met trop de temps à répondre.',
    hint: 'Réessayez dans un instant.',
    retryable: true,
  },
  quota: {
    message: "La limite gratuite du jour est atteinte pour cette fonction.",
    hint: 'Tout le reste de Tripora continue de fonctionner. Réessayez demain.',
    retryable: false,
  },
  unauthenticated: {
    message: 'Vous devez être connecté pour faire cela.',
    retryable: false,
  },
  forbidden: {
    message: 'Vous n’avez pas accès à ce voyage.',
    hint: 'Demandez un lien d’invitation à la personne qui l’a créé.',
    retryable: false,
  },
  notFound: {
    message: 'Ce voyage n’existe plus.',
    retryable: false,
  },
  conflict: {
    message: 'Quelqu’un a modifié ce voyage en même temps que vous.',
    hint: 'La version la plus récente vient d’être rechargée.',
    retryable: true,
  },
  refused: {
    message: 'Cette action a été refusée.',
    retryable: false,
  },
  server: {
    message: 'Le serveur a rencontré un problème.',
    hint: 'Ce n’est pas de votre fait. Réessayez dans quelques minutes.',
    retryable: true,
  },
  unknown: {
    message: 'Une erreur inattendue est survenue.',
    retryable: true,
  },
};

/** Motifs propres aux pannes de transport, assez précis pour ne pas happer
 *  un message d'erreur métier qui parlerait de réseau. */
const NETWORK_SIGNATURE =
  /failed to fetch|fetch failed|load failed|networkerror|network request failed|err_(internet|network|connection)/i;

/**
 * Codes de Postgres et de PostgREST.
 *
 * supabase-js ne transporte pas de `status` : une erreur de base arrive comme
 * un objet nu `{ message, details, hint, code }`. Sans cette table, la moindre
 * de ces erreurs retombait sur « une erreur inattendue est survenue » — un
 * message qui n'apprend rien, et qui a rendu muet un refus de politique RLS
 * sur la création de voyage.
 */
const CODES: Record<string, FailureKind> = {
  '42501': 'forbidden', // ligne refusée par une politique RLS
  '23505': 'conflict', // doublon sur une contrainte d'unicité
  '23503': 'notFound', // référence vers une ligne qui n'existe pas
  '28000': 'unauthenticated', // connexion requise, levée par nos fonctions SQL
  PGRST116: 'notFound', // .single() n'a trouvé aucune ligne
  PGRST301: 'unauthenticated', // jeton absent ou expiré
};

export function codeOf(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as { code: unknown }).code);
  }
  return '';
}

/** Le message d'une erreur, qu'elle soit une `Error` ou l'objet nu que rend supabase-js. */
export function messageOf(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String((error as { message: unknown }).message);
  }
  return typeof error === 'string' ? error : '';
}

/** Les codes que portent les `raise exception` de nos fonctions SQL. */
const CODES_DE_NOS_REFUS = /^(?:P0\d{3}|23514|42501)$/u;
/** Les mêmes codes, quand c'est Postgres lui-même qui parle : de l'anglais technique. */
const POSTGRES_LUI_MEME =
  /^(?:new row|value for domain|permission denied|must be owner|query returned|assertion failed)|violates (?:check|row-level)/iu;

/**
 * Une phrase écrite par nos fonctions SQL, faite pour être lue : « Le coffre de
 * ce voyage est plein (100 infos) ». La taire au profit d'« une erreur
 * inattendue est survenue » cachait la seule information utile.
 */
function phraseDeNosFonctions(error: unknown): string | null {
  const message = messageOf(error).trim();
  if (!CODES_DE_NOS_REFUS.test(codeOf(error)) || POSTGRES_LUI_MEME.test(message)) return null;
  // « refus:code » se traduit en phrase dans `tripsOuverts.ts`.
  if (!/\s/u.test(message)) return null;
  return `${message.replaceAll("'", '’')}${/[.!?…]$/u.test(message) ? '' : '.'}`;
}

export function toFailure(error: unknown): Failure {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { kind: 'offline', ...MESSAGES.offline };
  }

  // Un échec réseau se présente au mieux comme un TypeError au message peu
  // engageant (« Failed to fetch », « Load failed » selon les navigateurs),
  // au pire comme un objet nu portant le même texte : supabase-js attrape
  // l'exception et la renvoie sous la forme { message, details, hint, code }.
  // On reconnaît donc la signature sur le message, quelle que soit la forme.
  if (NETWORK_SIGNATURE.test(messageOf(error))) {
    return { kind: 'unreachable', ...MESSAGES.unreachable };
  }

  const parCode = CODES[codeOf(error)];
  const phrase = phraseDeNosFonctions(error);
  if (phrase) return { kind: parCode ?? 'refused', message: phrase, retryable: false };
  if (parCode) return { kind: parCode, ...MESSAGES[parCode] };

  const status =
    typeof error === 'object' && error !== null && 'status' in error
      ? Number((error as { status: unknown }).status)
      : undefined;

  const kind: FailureKind =
    status === 401 ? 'unauthenticated'
    : status === 403 ? 'forbidden'
    : status === 404 ? 'notFound'
    : status === 409 ? 'conflict'
    : status === 429 ? 'quota'
    : status !== undefined && status >= 500 ? 'server'
    : 'unknown';

  return { kind, ...MESSAGES[kind] };
}
