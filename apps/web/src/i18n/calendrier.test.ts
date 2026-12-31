import { describe, expect, it } from 'vitest';
import {
  cePendant,
  ORIGINS,
  paysDeDepart,
  regionsScolaires,
  VACANCES_SCOLAIRES,
  vacancesAVenirDu,
  vacancesConnues,
} from '@tripora/core';
import { normaliser, traduireCle, type Dictionnaire, type ModuleDeDictionnaire } from './moteur';

/**
 * Les bons moments pour partir, dans les treize langues.
 *
 * Les noms viennent des données (jours fériés de 181 pays, vacances scolaires,
 * régions), les phrases de `OccasionsDePartir.tsx`. Un nom français resté tel
 * quel au milieu d'un écran en coréen se voit ; ici, il fait échouer un test.
 */
const LANGUES = ['de', 'es', 'it', 'nl', 'pt', 'pl', 'ru', 'tr', 'ar', 'ja', 'ko', 'zh'] as const;

/** Les pays où la langue se parle : leurs fêtes s'y disent toutes, même sans nom français. */
const PAYS_DE_LA_LANGUE: Readonly<Record<(typeof LANGUES)[number], string>> = {
  de: 'DE AT CH LI LU',
  es: 'ES AR BO CL CO CR CU DO EC GT HN MX NI PA PE PY SV UY PR US',
  it: 'IT SM CH',
  nl: 'NL BE SR AW CW',
  pt: 'PT BR CV MZ ST TL',
  pl: 'PL',
  ru: 'KZ KG TJ TM UZ AM MD GE AZ LV EE',
  tr: 'TR CY',
  ar: 'SA EG AE MA TN DZ JO KW QA OM BH DJ',
  ja: 'JP',
  ko: 'KR',
  zh: 'CN TW HK MO SG MY',
};

const MODULES = import.meta.glob<ModuleDeDictionnaire>(['./phrases-*.ts', '!./phrases-*.test.ts']);

/** Le dictionnaire tel que l'application l'a une fois le carnet et le calendrier chargés. */
async function dictionnaire(langue: string): Promise<Dictionnaire> {
  const module = await MODULES[`./phrases-${langue}.ts`]!();
  return { phrases: { ...(await module.CARNET?.()), ...module.PHRASES }, motifs: module.MOTIFS };
}

const PAYS = [...new Set(ORIGINS.map((origine) => paysDeDepart(origine)))].filter((pays) => pays !== null);
const fetesDe = (pays: string) => cePendant('2026-01-01', '2029-12-31', null, pays).feries;
/** Les vacances telles que les cartes les nomment, zone ou région comprise. */
const vacancesDe = (pays: string) => vacancesAVenirDu(pays, '2026-10-01', null, 500).flatMap((periode) => periode.noms);
const PAYS_A_VACANCES = PAYS.filter((pays) => vacancesConnues(pays));

const PHRASES_DE_L_ECRAN = [
  'A (déduite)',
  'B (déduite)',
  'C (déduite)',
  'Bavière (déduite)',
  'Vacances d’hiver (zone A)',
  'Vacances d’hiver (zone A, C)',
  'Vacances d’automne (Bavière)',
  'Vacances d’automne (Bavière, Berlin)',
  'Vacances d’été (3 régions)',
  'Congé d’automne (Toussaint) (Communauté française)',
  'Vacances de la Toussaint : plus de monde, et des prix souvent plus hauts.',
  'Vacances d’hiver (zone A) : plus de monde, et des prix souvent plus hauts.',
  'Vacances d’hiver (zone A) · Vacances de printemps (zone A) : plus de monde, et des prix souvent plus hauts.',
  'Vacances d’automne (Bavière) : plus de monde, et des prix souvent plus hauts.',
  'Jour férié :',
  'Jours fériés :',
  'jour reporté',
  '(fin à confirmer)',
];
const FRANCAIS = /déduite|régions|vacances|congé|monde|prix|férié|reporté|bavière|automne|hiver|confirmer/iu;

describe.each(LANGUES)('le calendrier en « %s »', (langue) => {
  it('nomme chaque fête qui a un nom français', async () => {
    const dico = await dictionnaire(langue);
    const noms = new Set(PAYS.flatMap((pays) => fetesDe(pays).filter((fete) => fete.nom !== fete.en).map((fete) => fete.nom)));
    expect(noms.size).toBeGreaterThan(200);
    expect([...noms].filter((nom) => !traduireCle(dico, normaliser(nom)))).toEqual([]);
  });

  it('nomme chaque fête des pays où elle se parle', async () => {
    const dico = await dictionnaire(langue);
    const inconnues = PAYS_DE_LA_LANGUE[langue].split(' ').flatMap((pays) =>
      fetesDe(pays)
        .filter((fete) => !traduireCle(dico, normaliser(fete.nom)))
        .map((fete) => `${pays} : ${fete.nom}`),
    );
    expect([...new Set(inconnues)]).toEqual([]);
  });

  it('nomme les vacances scolaires et leurs régions', async () => {
    const dico = await dictionnaire(langue);
    const vacances = new Set([
      ...VACANCES_SCOLAIRES.map((periode) => periode.nom),
      ...PAYS_A_VACANCES.flatMap(vacancesDe),
    ]);
    expect(vacances.size).toBeGreaterThan(30);
    expect([...vacances].filter((nom) => !traduireCle(dico, normaliser(nom)))).toEqual([]);
    // La Pologne, la Tchéquie et la Slovaquie gardent partout le nom local de leurs régions.
    const regions = ['AT', 'BE', 'CH', 'DE', 'NL'].flatMap((pays) =>
      regionsScolaires(pays).filter((region) => region.nom !== region.en),
    );
    expect(regions.length).toBeGreaterThan(30);
    expect(regions.map((region) => region.nom).filter((nom) => !traduireCle(dico, normaliser(nom)))).toEqual([]);
  });

  it('n’a plus un mot de français sur l’écran des dates', async () => {
    const dico = await dictionnaire(langue);
    for (const phrase of PHRASES_DE_L_ECRAN) {
      const traduite = traduireCle(dico, normaliser(phrase));
      expect(traduite, phrase).toBeTruthy();
      expect(traduite, phrase).not.toMatch(FRANCAIS);
      expect(traduite, phrase).not.toMatch(/undefined|\{\d\}|\[\d:/u);
    }
  });
});

describe('les tournures du calendrier', () => {
  it.each([
    ['de', 'Vacances d’automne (Bavière) : plus de monde, et des prix souvent plus hauts.', 'Herbstferien (Bayern): mehr Betrieb und oft höhere Preise.'],
    ['nl', 'Vacances d’hiver (zone A, C)', 'Wintervakantie (zone A, C)'],
    ['pl', 'Vacances d’été (3 régions)', 'Wakacje letnie (3 regiony)'],
    ['ru', 'Vacances d’été (5 régions)', 'Летние каникулы (5 регионов)'],
    ['ar', 'Vacances d’été (3 régions)', 'العطلة الصيفية (3 مناطق)'],
    ['ja', 'Congé d’automne (Toussaint) (Communauté française)', '秋休み（諸聖人の日）（フランス語共同体）'],
    ['es', 'Baden-Wurtemberg (déduite)', 'Baden-Wurtemberg (deducida)'],
    // L'anglais : la France par le dictionnaire, les autres pays par leurs données.
    ['en', 'Vacances de la Toussaint : plus de monde, et des prix souvent plus hauts.', 'All Saints’ holidays: busier, and prices often higher.'],
    ['en', 'Vacances d’hiver (zone A) : plus de monde, et des prix souvent plus hauts.', 'Winter holidays (zone A): busier, and prices often higher.'],
    ['en', 'Autumn holidays (Bavaria) : plus de monde, et des prix souvent plus hauts.', 'Autumn holidays (Bavaria): busier, and prices often higher.'],
    ['en', 'Bavaria (déduite)', 'Bavaria (inferred)'],
    ['en', 'A (déduite)', 'A (inferred)'],
    ['en', 'Pont de l’Ascension', 'Ascension long weekend'],
  ])('en « %s » : %s', async (langue, francais, attendu) => {
    expect(traduireCle(await dictionnaire(langue), normaliser(francais))).toBe(attendu);
  });

  it.each([
    ['en', 'Londres → Londres (LHR)', 'London → London (LHR)'],
    ['de', 'Londres (LHR) → Rome (FCO)', 'London (LHR) → Rom (FCO)'],
    ['ja', 'Rome (FCO) → Rome', 'ローマ (FCO) → ローマ'],
    ['ar', 'Londres (LHR) → Rome (FCO)', 'لندن (LHR) ← روما (FCO)'],
    ['ar', 'Londres → Rome en juin 2027 :', 'لندن ← روما، يونيو 2027:'],
    ['ar', '← Retour au voyage', '→ العودة إلى الرحلة'],
  ])('écrit une étape de trajet dans le sens de la lecture, en « %s » : %s', async (langue, francais, attendu) => {
    expect(traduireCle(await dictionnaire(langue), normaliser(francais))).toBe(attendu);
  });

  it('ne prend pas une ville pour une fête', async () => {
    // « Départ de Saint-Étienne » deviendrait « Abreise von Stephanstag ».
    const fetes = new Set(PAYS.flatMap((pays) => fetesDe(pays).flatMap((fete) => [fete.nom, fete.en])));
    expect(ORIGINS.map((origine) => origine.name).filter((nom) => fetes.has(nom))).toEqual([]);
  });
});
