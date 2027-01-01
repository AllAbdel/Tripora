import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { insecables } from '@/lib/typographie';
import { normaliser, traduireCle, type Dictionnaire, type ModuleDeDictionnaire } from './moteur';

/**
 * Les applications utiles, dans les treize langues.
 *
 * Leurs textes vivent dans la base, pas dans le code : la garde des textes
 * (`textesDuCode.test.ts`) ne les voit pas. Ils y entrent par des migrations,
 * dans un bloc JSON entre `$fiches$` ; ce test relit ces blocs dans l'ordre,
 * garde la dernière version de chaque fiche, et la cherche dans chaque langue.
 *
 * Quand il échoue : traduire le nouveau texte dans chaque `applications-<code>.ts`.
 */
interface Fiche {
  id: string;
  pays: string[];
  accroche: string;
  pourquoi: string;
  reserve: string | null;
}

const MIGRATIONS = resolve(import.meta.dirname, '../../../../supabase/migrations');
const FICHES = new Map<string, Fiche>();
for (const fichier of readdirSync(MIGRATIONS).sort()) {
  const sql = readFileSync(resolve(MIGRATIONS, fichier), 'utf8');
  for (const [, bloc] of sql.matchAll(/jsonb_to_recordset\(\$fiches\$([\s\S]*?)\$fiches\$/gu)) {
    for (const fiche of JSON.parse(bloc!) as Fiche[]) FICHES.set(fiche.id, fiche);
  }
}
const textesDe = ({ accroche, pourquoi, reserve }: Fiche) => (reserve ? [accroche, pourquoi, reserve] : [accroche, pourquoi]);
const TEXTES = [...FICHES.values()].flatMap(textesDe);

const LANGUES = ['en', 'de', 'es', 'it', 'nl', 'pt', 'pl', 'ru', 'tr', 'ar', 'ja', 'ko', 'zh'] as const;
const MODULES = import.meta.glob<ModuleDeDictionnaire>(['./phrases-*.ts', '!./phrases-*.test.ts']);

/** Le dictionnaire tel que l'application l'a une fois le carnet chargé. */
async function dictionnaire(langue: string): Promise<Dictionnaire> {
  const module = await MODULES[`./phrases-${langue}.ts`]!();
  return { phrases: { ...(await module.CARNET?.()), ...module.PHRASES }, motifs: module.MOTIFS };
}

/** Les mêmes signes que le français, mais collés au mot (russe, arabe), ou interdits. */
const GUILLEMETS_ETRANGERS: Readonly<Partial<Record<(typeof LANGUES)[number], RegExp>>> = {
  ru: /["„“”「」]|«\s|\s»/u,
  ar: /["„“”「」]|«\s|\s»/u,
  ja: /["«»„“”]/u,
};
/**
 * Les nombres que le français écrit en chiffres et que la traduction oublie, séparateurs
 * à part : « 3,5 » et « 3.5 » disent pareil. L'inverse est permis : « quinze jours » se
 * dit « 15日 » en japonais.
 */
const nombresPerdus = (francais: string, traduction: string) => {
  const restants: string[] = [...(traduction.match(/\d+/gu) ?? [])];
  return (francais.match(/\d+/gu) ?? []).filter((nombre) => {
    const place = restants.indexOf(nombre);
    if (place >= 0) restants.splice(place, 1);
    return place < 0;
  });
};

describe('les fiches de la base', () => {
  it('sont toutes dans les migrations à bloc « $fiches$ »', () => {
    expect(FICHES.size).toBeGreaterThanOrEqual(126);
  });

  it('s’écrivent avec l’apostrophe typographique, sans deux fois le même texte', () => {
    expect(TEXTES.filter((texte) => texte.includes("'"))).toEqual([]);
    expect(new Set(TEXTES).size).toBe(TEXTES.length);
  });

  it('tiennent en quelques lignes', () => {
    expect([...FICHES.values()].filter((f) => f.accroche.length > 75 || f.pourquoi.length > 210 || (f.reserve?.length ?? 0) > 225)).toEqual([]);
  });
});

// Le premier test de chaque langue charge tout son carnet : sur une machine occupée,
// cinq secondes n'y suffisent pas toujours.
describe.each(LANGUES)('les applications utiles en %s', { timeout: 20_000 }, (langue) => {
  it('ont la traduction de chaque texte, avec ses nombres', async () => {
    const mots = await dictionnaire(langue);
    const manquants: string[] = [];
    const nombres: string[] = [];
    for (const texte of TEXTES) {
      // Comme la fiche l'affiche : avec les espaces insécables du français.
      const traduction = traduireCle(mots, normaliser(insecables(texte)));
      if (traduction === null || traduction === texte) manquants.push(texte);
      else if (nombresPerdus(texte, traduction).length > 0) nombres.push(`${texte} → ${traduction}`);
    }
    expect(manquants).toEqual([]);
    expect(nombres).toEqual([]);
  });

  it('emploient les guillemets de la langue, et aucune phrase de trop', async () => {
    const { TEXTES: traduits } = (await import(`./applications-${langue}.ts`)) as { TEXTES: Readonly<Record<string, string>> };
    const etrangers = GUILLEMETS_ETRANGERS[langue] ?? (langue === 'es' || langue === 'it' || langue === 'pt' ? /["「」]|«\s|\s»/u : /["«»「」]/u);
    expect(Object.values(traduits).filter((texte) => etrangers.test(texte))).toEqual([]);
    const connus = new Set(TEXTES.map(normaliser));
    const ailleurs = (cle: string) => cle === 'Google Traduction' || cle.startsWith('Lien de parrainage : ');
    expect(Object.keys(traduits).filter((cle) => !connus.has(cle) && !ailleurs(cle))).toEqual([]);
  });
});
