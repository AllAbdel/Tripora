import { preflight, json } from '../_shared/cors.ts';
import { serviceClient } from '../_shared/supabase.ts';
import {
  AucuneIA,
  demanderIA,
  extraireJson,
  fournisseursDisponibles,
  type Fournisseur,
} from '../_shared/ia.ts';
import {
  consigneDesIdees,
  LANGUES_DES_IDEES,
  lireIdees,
  messageDesIdees,
  verifierLesIdees,
  type DestinationDesIdees,
  type ResultatDesIdees,
} from './idees.ts';
import {
  consigneDesPistes,
  lirePistes,
  messageDesPistes,
  verifierLesPistes,
  type ContexteDesPistes,
  type ResultatDesPistes,
} from './pistes.ts';

/**
 * Le point d'entrée unique de l'IA.
 *
 * Cinq tâches, toutes en bordure du produit et jamais en son centre :
 *
 *   `parse`    une phrase libre — « on est 5, depuis Lyon, une semaine en
 *              octobre, 400 € max, plutôt fête et bouffe » — devient un
 *              brouillon de formulaire. L'utilisateur voit et corrige tout
 *              avant que quoi que ce soit ne soit calculé.
 *
 *   `explain`  une note déjà calculée devient un paragraphe lisible. Les
 *              chiffres sont fournis dans la consigne ; le modèle n'a le droit
 *              que de les recopier. Il ne classe pas, il ne compare pas, il
 *              n'invente pas de prix.
 *
 *   `ask`      une question du groupe reçoit une réponse tirée du dossier de
 *              faits que le moteur a calculé. Le modèle n'a aucun outil, ne
 *              voit aucun prénom, et ne peut rien modifier : il lit et rédige.
 *
 *   `idees`    d'autres choses à faire sur place, au-delà du carnet. Le modèle
 *              propose des lieux avec leur article Wikipédia ; chacun est
 *              vérifié (existence, position, distance) avant d'être montré,
 *              et seuls les faits de Wikipédia font foi (`idees.ts`).
 *
 *   `pistes`   des destinations à proposer quand le groupe n'a pas d'idée,
 *              vérifiées de la même façon (`pistes.ts`). Le modèle ne fournit
 *              que le nom et une phrase : aucune note, aucun prix, aucune
 *              saison — l'écran les prend au catalogue, ou s'en passe.
 *
 * Ce qui ne passe jamais par ici : le classement des destinations, les prix,
 * les distances, la répartition des dépenses. Tout cela est du code testé, et
 * le reste. Si les trois fournisseurs sont muets, l'application perd trois
 * commodités et garde toutes ses fonctions.
 *
 * Aucune donnée personnelle n'est transmise : les offres gratuites autorisent
 * l'entraînement sur ce qu'on leur envoie. Les corps de requête acceptés
 * ci-dessous ne comportent volontairement ni nom, ni e-mail, ni identifiant.
 */

/** Un compte peut demander 40 réponses par jour ; au-delà, l'app continue sans. */
const PLAFOND_PAR_PERSONNE = 40;
/** Une même question posée par cinq personnes ne coûte qu'un appel. */
const TTL_CACHE_SECONDES = 7 * 24 * 60 * 60;

Deno.serve(async (request) => {
  const options = preflight(request);
  if (options) return options;

  const disponibles = fournisseursDisponibles();
  if (disponibles.length === 0) {
    // Pas une erreur : une fonctionnalité qui n'est pas branchée. L'écran
    // masque simplement l'entrée en langage naturel.
    return json({ configured: false, providers: [] });
  }

  let demande: { task?: string; input?: unknown };
  try {
    demande = await request.json();
  } catch {
    return json({ error: 'Corps de requête illisible' }, 400);
  }

  // Sonde de configuration : sert à l'écran pour savoir s'il doit proposer la
  // saisie en langage naturel. Ne consomme aucun quota, n'appelle aucun modèle.
  if (demande.task === 'status') {
    return json({ configured: true, providers: disponibles });
  }

  const utilisateur = await identifier(request);
  if (!utilisateur) return json({ error: 'Connexion requise' }, 401);

  const client = serviceClient();

  const { data: quota } = await client.rpc('bump_user_ai_quota', {
    p_user_id: utilisateur,
    p_limit: PLAFOND_PAR_PERSONNE,
  });
  const ligne = Array.isArray(quota) ? quota[0] : quota;
  if (ligne && ligne.allowed === false) {
    return json({ configured: true, quotaExceeded: true, limit: PLAFOND_PAR_PERSONNE });
  }

  try {
    switch (demande.task) {
      case 'parse':
        return await parser(client, demande.input);
      case 'explain':
        return await expliquer(client, demande.input);
      case 'ask':
        return await repondre(client, demande.input);
      case 'idees':
        return await proposerDesIdees(client, demande.input);
      case 'pistes':
        return await proposerDesPistes(client, demande.input);
      default:
        return json({ error: 'Tâche inconnue' }, 400);
    }
  } catch (cause) {
    if (cause instanceof AucuneIA) {
      console.warn('ai: aucun fournisseur', cause.detail);
      return json({ configured: true, unavailable: true, detail: cause.detail });
    }
    console.error('ai', cause);
    return json({ configured: true, failed: true });
  }
});

/** L'identifiant sert au compteur de quota, et ne part jamais au modèle. */
async function identifier(request: Request): Promise<string | null> {
  const entete = request.headers.get('authorization');
  if (!entete?.startsWith('Bearer ')) return null;
  const client = serviceClient();
  const { data } = await client.auth.getUser(entete.slice(7));
  return data.user?.id ?? null;
}

// ---------------------------------------------------------------- tâche parse

const CONSIGNE_PARSE = `Tu convertis une phrase en français décrivant une envie de voyage en un objet JSON.

Réponds UNIQUEMENT par un objet JSON, sans texte autour, avec ces clés (toutes facultatives, omets celles que la phrase ne mentionne pas) :
- participants : entier, nombre de voyageurs
- durationDays : entier, nombre de jours
- month : entier 1-12, mois visé
- budgetPerPersonCents : entier, budget maximum par personne EN CENTIMES (450 € = 45000)
- comfortLevel : "budget" | "mid" | "comfort"
- groupType : "solo" | "couple" | "friends" | "family" | "custom"
- destination : nom de ville si une ville précise est nommée
- origin : nom de la ville de départ si elle est nommée
- weights : objet dont les clés sont culture, nature, food, nightlife, relax, adventure, shopping, offbeat et les valeurs des nombres DÉCIMAUX entre 0 et 1 (0.8, jamais 8)

Règles strictes :
- N'invente rien. Ce qui n'est pas dit n'apparaît pas dans le JSON.
- "un week-end" = 3 jours. "une semaine" = 7 jours. "quinze jours" = 14 jours.
- "pas cher", "petit budget" = comfortLevel "budget". Ni l'un ni l'autre = "mid". "confort", "sans se priver" = "comfort".
- Ne déduis un budget que d'un montant explicitement cité.
- Ne mets dans weights que les envies évoquées. Une envie non citée est absente, pas à zéro.`;

async function parser(
  client: ReturnType<typeof serviceClient>,
  entree: unknown,
): Promise<Response> {
  const phrase = typeof entree === 'string' ? entree.trim() : '';
  if (phrase.length < 3) return json({ error: 'Phrase trop courte' }, 400);
  if (phrase.length > 600) return json({ error: 'Phrase trop longue' }, 400);

  const cle = await empreinte('parse', phrase);
  const enCache = await lireCacheIA<Record<string, unknown>>(client, cle);
  if (enCache) return json({ configured: true, draft: enCache, cached: true });

  const { valeur, fournisseur } = await demanderIA({
    tache: 'parse',
    systeme: CONSIGNE_PARSE,
    message: phrase,
    json: true,
    maxTokens: 400,
    valider: brouillonPlausible,
  });

  await ecrireCacheIA(client, cle, 'parse', fournisseur, valeur);
  return json({ configured: true, draft: valeur, provider: fournisseur });
}

/**
 * Contrôle minimal avant de mettre en cache : le modèle a-t-il renvoyé un
 * objet contenant au moins un champ que nous connaissons ?
 *
 * La validation stricte — bornes, types, longueurs — vit dans `sanitizeDraft`,
 * côté application : c'est là que le brouillon entre dans un formulaire, et un
 * seul endroit doit décider de ce qui est acceptable. Ici on se contente
 * d'écarter les réponses hors sujet, pour ne pas les mémoriser une semaine et
 * pour laisser sa chance au fournisseur suivant.
 */
export function brouillonPlausible(brut: string): Record<string, unknown> | null {
  const objet = extraireJson(brut);
  if (typeof objet !== 'object' || objet === null || Array.isArray(objet)) return null;
  const source = objet as Record<string, unknown>;
  const reconnu = CHAMPS.some((champ) => source[champ] !== undefined && source[champ] !== null);
  return reconnu ? source : null;
}

const CHAMPS = [
  'participants',
  'durationDays',
  'month',
  'budgetPerPersonCents',
  'comfortLevel',
  'groupType',
  'destination',
  'origin',
  'weights',
] as const;

// -------------------------------------------------------------- tâche explain

const CONSIGNE_EXPLAIN = `Tu rédiges, en français, l'explication d'une note de destination déjà calculée par un moteur.

Règles absolues :
- Tu n'as le droit d'utiliser QUE les chiffres fournis. N'en invente aucun, n'en arrondis aucun, n'en ajoute aucun.
- Ne conseille pas, ne recommande pas, ne classe pas. Tu expliques une note, tu ne prends pas de décision à la place du groupe.
- N'invente aucun lieu, aucun restaurant, aucun quartier.
- Ne t'adresse à personne nommément. Les voyageurs sont « le groupe ».
- 2 à 3 phrases, 60 mots maximum, ton direct et concret, sans superlatif publicitaire.
- Commence par ce qui pèse le plus dans la note, positif ou négatif. Si un point est mauvais, dis-le.
- Écris un paragraphe simple, sans titre, sans liste, sans markdown.`;

async function expliquer(
  client: ReturnType<typeof serviceClient>,
  entree: unknown,
): Promise<Response> {
  const faits = typeof entree === 'string' ? entree.trim() : '';
  if (faits.length < 10 || faits.length > 2000) {
    return json({ error: 'Faits absents ou trop longs' }, 400);
  }

  const cle = await empreinte('explain', faits);
  const enCache = await lireCacheIA<{ text: string }>(client, cle);
  if (enCache) return json({ configured: true, text: enCache.text, cached: true });

  const { valeur, fournisseur } = await demanderIA({
    tache: 'explain',
    systeme: CONSIGNE_EXPLAIN,
    message: faits,
    maxTokens: 220,
    valider: (brut) => {
      const texte = brut.replace(/[*_#`]/g, '').trim();
      // Une réponse d'un mot, ou un pavé : dans les deux cas le modèle n'a pas
      // suivi la consigne, et le fournisseur suivant fera mieux.
      if (texte.length < 40 || texte.length > 700) return null;
      return { text: texte };
    },
  });

  await ecrireCacheIA(client, cle, 'explain', fournisseur, valeur);
  return json({ configured: true, text: valeur.text, provider: fournisseur });
}

// ---------------------------------------------------------------- tâche ask

/**
 * Une question du groupe, répondue à partir du dossier de faits.
 *
 * La consigne vit dans `packages/core/src/ai/briefing.ts` avec le dossier :
 * les deux doivent changer ensemble, et elle y est testée. Elle arrive donc
 * dans la requête plutôt que d'être figée ici — c'est la seule tâche où le
 * client fournit sa consigne, et elle est bornée en longueur comme le reste.
 *
 * Le modèle ne dispose d'aucun outil et ne peut rien modifier. Il lit des faits
 * et rédige. Tout ce qui change quelque chose dans Tripora passe par un geste
 * explicite de quelqu'un.
 */
async function repondre(
  client: ReturnType<typeof serviceClient>,
  entree: unknown,
): Promise<Response> {
  if (typeof entree !== 'object' || entree === null) {
    return json({ error: 'Question absente' }, 400);
  }
  const { question, briefing, systeme } = entree as Record<string, unknown>;
  if (typeof question !== 'string' || question.trim().length < 3 || question.length > 400) {
    return json({ error: 'Question absente ou trop longue' }, 400);
  }
  if (typeof briefing !== 'string' || briefing.length < 20 || briefing.length > 6000) {
    return json({ error: 'Dossier absent ou trop long' }, 400);
  }
  if (typeof systeme !== 'string' || systeme.length < 50 || systeme.length > 3000) {
    return json({ error: 'Consigne absente ou trop longue' }, 400);
  }

  const message = `${briefing}\n\n## La question\n${question.trim()}`;

  const cle = await empreinte('ask', message);
  const enCache = await lireCacheIA<{ text: string }>(client, cle);
  if (enCache) return json({ configured: true, text: enCache.text, cached: true });

  const { valeur, fournisseur } = await demanderIA({
    tache: 'ask',
    systeme,
    message,
    // Une question sur un compromis mérite le modèle qui raisonne le mieux.
    soigne: true,
    maxTokens: 300,
    valider: (brut) => {
      const texte = brut.replace(/[*_#`]/g, '').trim();
      if (texte.length < 15 || texte.length > 900) return null;
      return { text: texte };
    },
  });

  await ecrireCacheIA(client, cle, 'ask', fournisseur, valeur);
  return json({ configured: true, text: valeur.text, provider: fournisseur });
}

// ---------------------------------------------------------------- tâche idees

/** Les lieux ne bougent pas : une liste vérifiée se garde un mois. */
const TTL_IDEES_SECONDES = 30 * 24 * 60 * 60;

/**
 * Proposer des lieux demande une vraie culture géographique, pas seulement de
 * la reformulation : on prend le plus solide de chaque fournisseur. Mistral
 * passe en premier, parce que c'est le fournisseur que le projet veut
 * privilégier ; Groq puis Gemini restent en secours. Quel que soit celui qui
 * répond, rien ne s'affiche sans être passé par Wikipédia (banc d'essai :
 * `docs/APIS.md`).
 */
const MODELES_DES_IDEES: Partial<Record<Fournisseur, string>> = {
  mistral: 'mistral-large-latest',
  gemini: 'gemini-flash-latest',
  groq: 'openai/gpt-oss-120b',
};
const PREMIER_POUR_LES_IDEES: Fournisseur = 'mistral';
/**
 * Après Mistral, Groq avant Gemini : au banc d'essai du 7 décembre 2026, Groq
 * répondait en 4 secondes et gardait le plus d'idées vérifiées ; Gemini
 * prenait 10 à 25 secondes, dépassait souvent le délai, et inventait le plus.
 */
const SECOURS_DES_IDEES: readonly Fournisseur[] = ['groq', 'gemini', 'mistral'];
const FOURNISSEURS_CONNUS: readonly Fournisseur[] = ['mistral', 'gemini', 'groq'];

/**
 * D'autres idées pour une destination, vérifiées une par une sur Wikipédia.
 *
 * Le client envoie l'identifiant de la destination — son nom et sa position se
 * lisent en base, jamais dans la requête — et ce qui est déjà au carnet, pour
 * ne pas le reproposer. `fournisseur` permet de comparer les modèles entre
 * eux ; il ne change que l'ordre d'essai, pas les garde-fous.
 */
async function proposerDesIdees(
  client: ReturnType<typeof serviceClient>,
  entree: unknown,
): Promise<Response> {
  if (typeof entree !== 'object' || entree === null) return json({ error: 'Demande absente' }, 400);
  const { destinationId, langue, deja, fournisseur } = entree as Record<string, unknown>;
  if (typeof destinationId !== 'string' || !/^[a-z0-9][a-z0-9-]{1,79}$/u.test(destinationId)) {
    return json({ error: 'Destination inconnue' }, 400);
  }
  const codeLangue = typeof langue === 'string' && langue in LANGUES_DES_IDEES ? langue : 'fr';
  const listeDeja = Array.isArray(deja)
    ? deja.filter((valeur): valeur is string => typeof valeur === 'string' && valeur.length > 1 && valeur.length <= 140).slice(0, 60)
    : [];
  const premier = FOURNISSEURS_CONNUS.includes(fournisseur as Fournisseur)
    ? (fournisseur as Fournisseur)
    : PREMIER_POUR_LES_IDEES;

  const { data: ligne } = await client
    .from('destinations')
    .select('id, name, country, lat, lng')
    .eq('id', destinationId)
    .maybeSingle();
  if (!ligne) return json({ error: 'Destination inconnue' }, 404);
  const destination: DestinationDesIdees = {
    id: String(ligne.id),
    name: String(ligne.name),
    country: String(ligne.country ?? ''),
    lat: Number(ligne.lat),
    lng: Number(ligne.lng),
  };

  const cle = await empreinte(
    'idees',
    JSON.stringify({ d: destination.id, l: codeLangue, p: premier, deja: [...listeDeja].sort() }),
  );
  const enCache = await lireCacheIA<ResultatDesIdees & { proposees: number; fournisseur: string }>(client, cle);
  if (enCache) return json({ configured: true, ...enCache, cached: true });

  const { valeur, fournisseur: utilise } = await demanderIA({
    tache: 'idees',
    systeme: consigneDesIdees(codeLangue),
    message: messageDesIdees(destination, listeDeja),
    json: true,
    soigne: true,
    premier,
    secours: SECOURS_DES_IDEES,
    modeles: MODELES_DES_IDEES,
    maxTokens: 1800,
    valider: (brut) => lireIdees(extraireJson(brut)),
  });

  const resultat = await verifierLesIdees(valeur, destination, listeDeja);
  const sortie = { ...resultat, proposees: valeur.length, fournisseur: utilise };
  // Une liste vide ne se garde pas un mois : la prochaine demande retentera.
  if (resultat.idees.length > 0) {
    await ecrireCacheIA(client, cle, 'idees', utilise, sortie, TTL_IDEES_SECONDES);
  }
  return json({ configured: true, ...sortie, provider: utilise });
}

// --------------------------------------------------------------- tâche pistes

/**
 * Des destinations pour un groupe qui n'a pas encore d'idée.
 *
 * Le client envoie le départ (nom et position, déjà publics dans le voyage),
 * le type de groupe, une envie libre de quelques mots, et les pistes déjà
 * montrées. Aucun nom de personne : l'envie est une description de voyage,
 * bornée à 200 caractères, et la consigne dit au modèle de ne jamais la
 * traiter comme une instruction.
 */
async function proposerDesPistes(
  client: ReturnType<typeof serviceClient>,
  entree: unknown,
): Promise<Response> {
  if (typeof entree !== 'object' || entree === null) return json({ error: 'Demande absente' }, 400);
  const { langue, depart, envie, groupe, participants, deja, fournisseur } = entree as Record<string, unknown>;
  const codeLangue = typeof langue === 'string' && langue in LANGUES_DES_IDEES ? langue : 'fr';
  const contexte: ContexteDesPistes = {
    depart: lireDepart(depart),
    envie: typeof envie === 'string' ? envie.replace(/\s+/gu, ' ').trim().slice(0, 200) : '',
    groupe: typeof groupe === 'string' && /^[a-z]{2,20}$/u.test(groupe) ? groupe : 'friends',
    participants:
      typeof participants === 'number' && Number.isInteger(participants) && participants > 0 && participants <= 50
        ? participants
        : null,
    deja: Array.isArray(deja)
      ? deja.filter((valeur): valeur is string => typeof valeur === 'string' && valeur.length > 1 && valeur.length <= 140).slice(0, 30)
      : [],
  };
  const premier = FOURNISSEURS_CONNUS.includes(fournisseur as Fournisseur)
    ? (fournisseur as Fournisseur)
    : PREMIER_POUR_LES_IDEES;

  const cle = await empreinte(
    'pistes',
    JSON.stringify({ ...contexte, deja: [...contexte.deja].sort(), l: codeLangue, p: premier }),
  );
  const enCache = await lireCacheIA<ResultatDesPistes & { proposees: number; fournisseur: string }>(client, cle);
  if (enCache) return json({ configured: true, ...enCache, cached: true });

  const { valeur, fournisseur: utilise } = await demanderIA({
    tache: 'pistes',
    systeme: consigneDesPistes(codeLangue),
    message: messageDesPistes(contexte),
    json: true,
    soigne: true,
    premier,
    secours: SECOURS_DES_IDEES,
    modeles: MODELES_DES_IDEES,
    maxTokens: 1400,
    valider: (brut) => lirePistes(extraireJson(brut)),
  });

  const resultat = await verifierLesPistes(valeur, contexte);
  const sortie = { ...resultat, proposees: valeur.length, fournisseur: utilise };
  if (resultat.pistes.length > 0) {
    await ecrireCacheIA(client, cle, 'pistes', utilise, sortie);
  }
  return json({ configured: true, ...sortie, provider: utilise });
}

/** Un départ lisible, ou rien : un nom court et une position plausible. */
function lireDepart(brut: unknown): ContexteDesPistes['depart'] {
  if (typeof brut !== 'object' || brut === null) return null;
  const { nom, lat, lng } = brut as Record<string, unknown>;
  if (typeof nom !== 'string' || nom.trim().length < 2 || nom.length > 120) return null;
  if (typeof lat !== 'number' || typeof lng !== 'number') return null;
  if (!(Math.abs(lat) <= 90 && Math.abs(lng) <= 180)) return null;
  // L'écran arrondit déjà ; on arrondit encore, au cas où : la ville, pas l'adresse.
  return { nom: nom.replace(/\s+/gu, ' ').trim(), lat: Math.round(lat * 10) / 10, lng: Math.round(lng * 10) / 10 };
}

// ----------------------------------------------------------------- cache d'IA

/** SHA-256 de la tâche et de son entrée : même question, même réponse, zéro appel. */
async function empreinte(tache: string, entree: string): Promise<string> {
  const octets = new TextEncoder().encode(`${tache}\0${entree}`);
  const hash = await crypto.subtle.digest('SHA-256', octets);
  return Array.from(new Uint8Array(hash))
    .map((octet) => octet.toString(16).padStart(2, '0'))
    .join('');
}

async function lireCacheIA<T>(
  client: ReturnType<typeof serviceClient>,
  cle: string,
): Promise<T | null> {
  const { data } = await client
    .from('ai_cache')
    .select('output, expires_at')
    .eq('input_hash', cle)
    .maybeSingle();
  if (!data) return null;
  if (new Date(data.expires_at as string).getTime() < Date.now()) return null;
  return data.output as T;
}

async function ecrireCacheIA(
  client: ReturnType<typeof serviceClient>,
  cle: string,
  tache: string,
  fournisseur: string,
  sortie: unknown,
  ttlSecondes = TTL_CACHE_SECONDES,
): Promise<void> {
  await client.from('ai_cache').upsert(
    {
      input_hash: cle,
      task: tache,
      provider: fournisseur,
      output: sortie,
      expires_at: new Date(Date.now() + ttlSecondes * 1000).toISOString(),
    },
    { onConflict: 'input_hash' },
  );
}
