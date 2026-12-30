import { describe, expect, it } from 'vitest';
import {
  AXIS_LABELS_FR,
  buildItinerary,
  buildProposals,
  correspondanceAuxEnvies,
  costLines,
  DESTINATIONS,
  findDestination,
  preparerLaValise,
  PROFIL_PAR_DEFAUT,
  summariseProposals,
  weatherLabel,
  type MemberPreference,
  type PreferenceAxis,
  type TripConstraints,
} from '@tripora/core';
import { activitesDe } from '@tripora/core/activites';
import { insecables } from '@/lib/typographie';
import { normaliser, traduireCle, type ModuleDeDictionnaire } from './moteur';

/**
 * Le balayage : tout ce que le moteur écrit de lui-même est traduit partout.
 *
 * `tournures.test.ts` liste des phrases à la main, et une liste oublie : trois
 * explications du classement et une ligne de la valise sont restées en
 * français dans douze langues sans qu'aucun test ne le dise. Ici, des voyages
 * tirés au sort (toujours les mêmes) passent dans le vrai moteur, et chaque
 * phrase qui en sort doit avoir sa traduction.
 */
const dictionnaires = import.meta.glob<ModuleDeDictionnaire>(['./phrases-*.ts', '!./*.test.ts']);

/** Un hasard qui se répète d'un lancement à l'autre. */
function des(graine: number) {
  let etat = graine;
  const hasard = () => ((etat = (etat * 1103515245 + 12345) % 2147483648) / 2147483648);
  return { hasard, un: <T,>(liste: readonly T[]): T => liste[Math.floor(hasard() * liste.length)]! };
}

/** Ce qui n'est pas un texte affiché : identifiants, adresses, catégories. */
const PAS_UN_TEXTE = new Set([
  'activiteId', 'axis', 'category', 'date', 'destinationId', 'href', 'icon', 'icone', 'id', 'key', 'place',
  'slot', 'source', 'type', 'url', 'userId', 'wikipedia',
]);

function textesDe(valeur: unknown, trouves: Set<string>, cle = '') {
  if (typeof valeur === 'string') {
    const unTexte = /\p{Ll}{3}/u.test(valeur) && !/^[a-z0-9_-]+$/u.test(valeur) && !/^https?:/u.test(valeur);
    if (unTexte && !PAS_UN_TEXTE.has(cle)) trouves.add(valeur);
  } else if (Array.isArray(valeur)) {
    for (const element of valeur) textesDe(element, trouves, cle);
  } else if (valeur && typeof valeur === 'object') {
    for (const [nom, element] of Object.entries(valeur)) textesDe(element, trouves, nom);
  }
}

function phrasesDuMoteur(nombreDeVoyages: number): string[] {
  const { hasard, un } = des(7);
  const axes = Object.keys(AXIS_LABELS_FR) as PreferenceAxis[];
  const trouves = new Set<string>();
  for (let i = 0; i < nombreDeVoyages; i += 1) {
    const membres: MemberPreference[] = Array.from({ length: 1 + Math.floor(hasard() * 4) }, (_, rang) => ({
      userId: `u${rang}`,
      displayName: `P${rang}`,
      weights: Object.fromEntries(axes.map((axe) => [axe, hasard() < 0.45 ? un([0.33, 0.66, 1]) : 0])) as MemberPreference['weights'],
      budgetMaxCents: hasard() < 0.5 ? un([40_000, 90_000, 150_000, 300_000]) : null,
    }));
    const mois = hasard() < 0.7 ? 1 + Math.floor(hasard() * 12) : undefined;
    const constraints: TripConstraints = {
      origin: { name: 'Paris', lat: 48.8566, lng: 2.3522, iata: ['CDG', 'ORY'] },
      groupType: 'friends',
      participants: membres.length,
      dateMode: 'month',
      ...(mois ? { month: mois } : {}),
      durationDays: 1 + Math.floor(hasard() * 14),
      budgetMode: un(['max_per_person', 'cheapest', 'comfortable'] as const),
      budgetPerPersonCents: hasard() < 0.6 ? un([30_000, 80_000, 180_000, 400_000]) : null,
      comfortLevel: un(['budget', 'mid', 'comfort'] as const),
    } as TripConstraints;
    const resultat = buildProposals(constraints, membres, { limit: 25, keep: 6 });
    textesDe(summariseProposals(resultat), trouves);
    textesDe(resultat.scores.map((score) => [score.edge, score.summary, score.factors]), trouves);
    for (const score of resultat.scores.slice(0, 2)) {
      const destination = findDestination(score.destinationId)!;
      const idees = activitesDe(destination.id);
      textesDe(costLines(score.cost).map((ligne) => ligne.label), trouves);
      textesDe(correspondanceAuxEnvies(destination, membres), trouves);
      textesDe(preparerLaValise({ destination, constraints, envies: membres[0]!.weights, profil: { ...PROFIL_PAR_DEFAUT, lessivePossible: hasard() < 0.4 } }), trouves);
      textesDe(buildItinerary({ destination, constraints, members: membres, idees }), trouves);
    }
  }
  for (let code = 0; code < 100; code += 1) textesDe(weatherLabel(code), trouves);
  // Une ville, un pays, une activité ont leurs propres traductions, vérifiées ailleurs.
  const noms = new Set(DESTINATIONS.flatMap((d) => [d.name, d.country, ...activitesDe(d.id).flatMap((a) => [a.nom, a.resume])]));
  return [...trouves].filter((texte) => !noms.has(texte));
}

describe('ce que le moteur écrit', () => {
  const phrases = phrasesDuMoteur(40);

  it('le tirage couvre assez de phrases pour valoir quelque chose', () => {
    expect(phrases.length).toBeGreaterThan(400);
  });

  it.each(Object.keys(dictionnaires).sort())('%s : aucune phrase ne reste en français', async (chemin) => {
    const { PHRASES, MOTIFS } = await dictionnaires[chemin]!();
    const restees = phrases.filter((phrase) => traduireCle({ phrases: PHRASES, motifs: MOTIFS }, normaliser(insecables(phrase))) === null);
    expect(restees).toEqual([]);
  }, 20_000);
});
