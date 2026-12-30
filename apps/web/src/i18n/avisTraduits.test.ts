import { describe, expect, it } from 'vitest';
import {
  alertesAAfficher,
  DESTINATIONS,
  phraseDAlerte,
  titreDAlerte,
  type AlerteDeVoyage,
} from '@tripora/core';
import { RESUMES_DES_ZONES, SANS_RESUME, ZONES_SELON_LA_FRANCE } from '@tripora/core/avis';
import { normaliser, traduireCle, type Dictionnaire, type ModuleDeDictionnaire } from './moteur';

/**
 * Un avis officiel qui reste en français au milieu d'un écran japonais ne
 * prévient personne. Chaque phrase possible — celles des pays inscrits, celles
 * qu'un relevé du jour peut faire naître, chaque résumé de zones — a donc sa
 * traduction dans les treize langues, et ce test le vérifie quand on en ajoute.
 */
const MODULES = import.meta.glob<ModuleDeDictionnaire>(['./phrases-*.ts', '!./phrases-*.test.ts'], { eager: true });

/** Un jour déjà mis en forme : il traverse la traduction tel quel. */
const JOUR = '30.12.2026';
/** Le Royaume-Uni seul : ce que la fonction `avis` ajoute sans qu'on y touche. */
const EN_DIRECT: readonly Pick<AlerteDeVoyage, 'niveau' | 'selon'>[] = [
  { niveau: 'tout', selon: ['GB'] },
  { niveau: 'imperatif', selon: ['GB'] },
];

const PHRASES_POSSIBLES = [
  ...new Set([
    ...alertesAAfficher(DESTINATIONS).flatMap(({ titre, alerte, region }) => [titre, phraseDAlerte(alerte, JOUR, region)]),
    ...EN_DIRECT.flatMap((alerte) => [titreDAlerte('Thaïlande', alerte), phraseDAlerte(alerte, JOUR)]),
    ...Object.values(RESUMES_DES_ZONES),
    ...Object.values(ZONES_SELON_LA_FRANCE).map(({ resume }) => resume),
    SANS_RESUME,
    'Lire l’avis officiel',
    'Zones déconseillées',
    'D’après la France',
    'D’après le Royaume-Uni',
    'Écartées, voyage déconseillé par les autorités : 2',
    'Avis aux voyageurs',
    'Royaume-Uni (GOV.UK) : données publiques, sous licence',
    'France et Canada : avis lus à la main sur les sites des deux ministères. Seules les pages officielles font foi.',
  ]),
];

/** Des mots français qui n'existent dans aucune des treize langues. */
const RESTE_DE_FRANCAIS = /\b(?:abords|frontière|sauf|déconseillée?s?|voyageurs|avis|provinces? (?:de|du)|dont|autorités|données)\b/iu;

describe.each(Object.entries(MODULES))('les avis officiels, dans %s', (_chemin, module) => {
  const dictionnaire: Dictionnaire = { phrases: module.PHRASES, motifs: module.MOTIFS };

  it('sont tous traduits, date comprise', () => {
    for (const phrase of PHRASES_POSSIBLES) {
      const traduite = traduireCle(dictionnaire, normaliser(phrase));
      expect(traduite, phrase).not.toBeNull();
      expect(traduite, phrase).not.toBe(phrase);
      expect(RESTE_DE_FRANCAIS.exec(traduite!)?.[0], phrase).toBeUndefined();
      expect(traduite!.includes(JOUR), phrase).toBe(phrase.includes(JOUR));
    }
  });

  it('gardent la réserve « sauf raison impérative »', () => {
    const [ferme, avecReserve] = EN_DIRECT.map((alerte) => traduireCle(dictionnaire, normaliser(phraseDAlerte(alerte, JOUR))));
    expect(ferme).not.toBe(avecReserve);
  });
});
