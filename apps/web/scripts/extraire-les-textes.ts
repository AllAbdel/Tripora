/**
 * Tous les textes français du code, et ce qui en est déjà traduit dans une langue.
 *
 * La récolte (`recolter-traductions.mjs`) voit ce qu'affichent quelques écrans
 * de démonstration ; ce script lit le code lui-même — l'application, le cœur
 * et les refus écrits dans la base — et en sort chaque texte qui s'affiche, y
 * compris les messages d'erreur, les états rares et le carnet de toutes les
 * destinations. La lecture est dans `extraction.ts`, avec ce qu'elle écarte.
 *
 *   LANGUE=es npx tsx scripts/extraire-les-textes.ts > /tmp/a-traduire.json
 *   MANQUE=1 LANGUE=es npx tsx scripts/extraire-les-textes.ts   # seulement ce qui manque
 *
 * Chaque entrée dit si elle est déjà traduite dans `phrases-<LANGUE>.ts`. Une
 * phrase à trous (« {1} idées à {2} ») est essayée avec des valeurs plausibles :
 * si aucune ne donne une traduction, elle est à regarder à l'écran, car sa
 * forme finale dépend des données. Le résumé, par dossier, sort sur la sortie
 * d'erreur.
 */
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { traduireCle, type Dictionnaire, type ModuleDeDictionnaire } from '../src/i18n/moteur';
import { extraire, fichiers, formesPlausibles, refusDeLaBase, sansDoublons } from './extraction';

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = resolve(ICI, '../../..');
const LANGUE = process.env.LANGUE ?? 'en';
const DOSSIERS = [resolve(ICI, '../src'), resolve(RACINE, 'packages/core/src')];

async function chargerLeDictionnaire(): Promise<Dictionnaire | null> {
  const chemin = resolve(ICI, `../src/i18n/phrases-${LANGUE}.ts`);
  if (!existsSync(chemin)) return null;
  const module = (await import(chemin)) as ModuleDeDictionnaire;
  // Le carnet compte comme traduit : l'application le charge juste après l'interface.
  const carnet = module.CARNET ? await module.CARNET() : {};
  return { phrases: { ...carnet, ...module.PHRASES }, motifs: module.MOTIFS };
}

const dictionnaire = await chargerLeDictionnaire();
const uniques = sansDoublons([
  ...DOSSIERS.flatMap((dossier) => fichiers(dossier).flatMap((chemin) => extraire(chemin, RACINE))),
  ...refusDeLaBase(resolve(RACINE, 'supabase/migrations'), RACINE),
]).map((entree) => ({
  ...entree,
  traduit: dictionnaire !== null && formesPlausibles(entree).some((forme) => traduireCle(dictionnaire, forme) !== null),
}));
const aEcrire = process.env.MANQUE ? uniques.filter((entree) => !entree.traduit) : uniques;
process.stdout.write(JSON.stringify(aEcrire, null, 1) + '\n');

const parDossier = new Map<string, { total: number; traduits: number }>();
for (const entree of uniques) {
  const dossier = entree.fichier.split('/').slice(0, 4).join('/');
  const ligne = parDossier.get(dossier) ?? { total: 0, traduits: 0 };
  ligne.total += 1;
  if (entree.traduit) ligne.traduits += 1;
  parDossier.set(dossier, ligne);
}
const manque = uniques.filter((entree) => !entree.traduit);
const aTrous = manque.filter((entree) => entree.nature === 'phrase').length;
console.error(
  `${LANGUE}${dictionnaire ? '' : ' (pas encore de dictionnaire)'} : ${uniques.length} textes, ${uniques.length - manque.length} traduits, ` +
    `${manque.length - aTrous} à traduire, ${aTrous} phrases à trous à regarder à l'écran`,
);
for (const [dossier, ligne] of [...parDossier.entries()].sort((a, b) => b[1].total - a[1].total)) {
  console.error(`  ${dossier.padEnd(48)} ${String(ligne.traduits).padStart(5)} / ${String(ligne.total).padStart(5)}`);
}
