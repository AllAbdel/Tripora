import { preflight, json } from '../_shared/cors.ts';
import { serviceClient } from '../_shared/supabase.ts';
import { consommerQuota, ecrireCache, lireCache } from '../_shared/budget.ts';
import { lireLaFiche, lireLeSommaire, type AvisBritannique } from './lecture.ts';

/**
 * Les pays et les zones que le Royaume-Uni déconseille, relus deux fois par jour.
 *
 * Source : GOV.UK, en données ouvertes (Open Government Licence v3.0), sans clé.
 *
 * Une seule réponse pour toute l'application, quelques kilo-octets : les fiches
 * qui déconseillent quelque chose, par leur adresse (`thailand`). Personne
 * n'attend le relevé : on répond tout de suite avec le précédent, et le nouveau
 * se prépare en arrière-plan. Le sommaire donne la version de chaque fiche, si
 * bien qu'on ne relit que celles qui ont changé — une dizaine par jour, sur 226.
 */

const API = 'https://www.gov.uk/api/content/foreign-travel-advice';
const AGENT = 'Tripora/1.0 (+https://github.com/AllAbdel/Tripora)';
/** À changer avec la façon de lire (`lecture.ts`) : toutes les fiches sont alors relues. */
const CLE = 'avis:gov-uk:3';
const FOURNISSEUR = 'gov.uk';

/** Une alerte tombe à n'importe quelle heure : deux relevés par jour. */
const TTL_SECONDES = 12 * 60 * 60;
/** Une fiche n'a pas répondu : on la redemande sans attendre le relevé suivant. */
const TTL_INCOMPLET_SECONDES = 30 * 60;
/** Le temps d'un relevé, les autres visiteurs reçoivent le précédent. */
const RELEVE_EN_COURS_SECONDES = 5 * 60;
/** Relevés par jour, essais manqués compris. */
const LIMITES = { soft: 20, hard: 40 };

/** GOV.UK accepte dix requêtes par seconde : quatre de front, deux par seconde chacune. */
const DE_FRONT = 4;
const PAUSE_MS = 500;

interface Memoire {
  /**
   * L'heure du dernier relevé. `null` tant que toutes les fiches n'ont pas été
   * lues au moins une fois : un pays manquant passerait pour un pays sans avis.
   */
  releve: string | null;
  /** La version de chaque fiche déjà lue. */
  versions: Record<string, string>;
  /** Les seules fiches qui déconseillent quelque chose. */
  pays: Record<string, AvisBritannique>;
}

Deno.serve(async (request) => {
  const options = preflight(request);
  if (options) return options;

  try {
    const client = serviceClient();
    const cache = await lireCache<Memoire>(client, CLE);
    const precedent: Memoire = cache?.valeur ?? { releve: null, versions: {}, pays: {} };

    if (!cache?.fraiche && (await consommerQuota(client, FOURNISSEUR, LIMITES)) === 'ok') {
      // Redater le précédent tient lieu de verrou : un seul relevé à la fois.
      await ecrireCache(client, CLE, FOURNISSEUR, precedent, RELEVE_EN_COURS_SECONDES);
      enArrierePlan(
        relever(precedent)
          .then(({ memoire, manquees }) =>
            ecrireCache(client, CLE, FOURNISSEUR, memoire, manquees > 0 ? TTL_INCOMPLET_SECONDES : TTL_SECONDES),
          )
          .catch((cause: unknown) => console.warn('avis:', cause instanceof Error ? cause.message : cause)),
      );
    }

    if (!precedent.releve) return json({ unavailable: true, reason: 'source' });
    return json({ releve: precedent.releve, pays: precedent.pays, stale: !cache?.fraiche });
  } catch (cause) {
    console.error('avis', cause);
    return json({ unavailable: true, reason: 'source' });
  }
});

async function relever(precedent: Memoire): Promise<{ memoire: Memoire; manquees: number }> {
  const sommaire = lireLeSommaire(await lire(API));
  // Un sommaire vide ou tronqué effacerait tous les avis : on garde l'ancien.
  if (sommaire.length < 150) throw new Error(`sommaire inattendu : ${sommaire.length} fiches`);

  const memoire: Memoire = { releve: precedent.releve, versions: {}, pays: {} };
  let manquees = 0;
  const garder = (adresse: string) => {
    const [version, avis] = [precedent.versions[adresse], precedent.pays[adresse]];
    if (version) memoire.versions[adresse] = version;
    if (avis) memoire.pays[adresse] = avis;
  };

  const aRelire = sommaire.filter(({ adresse, version }) => {
    if (precedent.versions[adresse] !== version) return true;
    garder(adresse);
    return false;
  });

  await Promise.all(
    Array.from({ length: DE_FRONT }, async () => {
      for (let fiche = aRelire.shift(); fiche; fiche = aRelire.shift()) {
        const { adresse, version } = fiche;
        const [lue] = await Promise.allSettled([
          lire(`${API}/${adresse}`),
          new Promise((resolve) => setTimeout(resolve, PAUSE_MS)),
        ]);
        // Retirée depuis le sommaire, elle ne déconseille plus rien.
        const avis = lue.status === 'fulfilled' && lue.value !== RETIREE ? lireLaFiche(lue.value) : null;
        // Sans réponse, ou sous une forme inattendue, elle garde son avis et
        // sera relue au prochain passage.
        if (lue.status === 'rejected' || avis === undefined) {
          manquees += 1;
          garder(adresse);
          continue;
        }
        memoire.versions[adresse] = version;
        if (avis) memoire.pays[adresse] = avis;
      }
    }),
  );
  if (sommaire.every(({ adresse }) => memoire.versions[adresse])) memoire.releve = new Date().toISOString();
  return { memoire, manquees };
}

const RETIREE = Symbol('fiche retirée');

async function lire(adresse: string): Promise<unknown> {
  const reponse = await fetch(adresse, {
    headers: { accept: 'application/json', 'user-agent': AGENT },
    signal: AbortSignal.timeout(10_000),
  });
  if (!reponse.ok) {
    await reponse.body?.cancel();
    if (reponse.status === 404 || reponse.status === 410) return RETIREE;
    throw new Error(`${adresse} : ${reponse.status}`);
  }
  return await reponse.json();
}

/** Laisse un travail finir après la réponse, sans que la fonction ne s'arrête avant lui. */
function enArrierePlan(travail: Promise<unknown>): void {
  const { EdgeRuntime } = globalThis as { EdgeRuntime?: { waitUntil(travail: Promise<unknown>): void } };
  EdgeRuntime?.waitUntil(travail);
}
