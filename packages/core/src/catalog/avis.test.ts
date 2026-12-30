import { describe, expect, it } from 'vitest';
import { PAYS_DECONSEILLES, type AvisEnDirect } from './alertes.js';
import { ADRESSES_BRITANNIQUES, AVIS_RELEVES, RELEVE_DES_AVIS } from './avis.donnees.js';
import {
  pageOfficielle,
  rangerParPays,
  RESUMES_DES_ZONES,
  SANS_RESUME,
  ZONES_SELON_LA_FRANCE,
  zonesDeconseillees,
} from './avis.js';
import { DESTINATIONS } from './destinations.js';

const codes = new Set(DESTINATIONS.map((destination) => destination.countryCode));
const releveDu = (releve: string, pays: AvisEnDirect['pays']): AvisEnDirect => ({ releve, pays });
const zonesDe = (code: string) => AVIS_RELEVES[code]!.zones;

describe('le relevé des avis britanniques', () => {
  it('connaît la fiche de presque tous les pays du monde, et l’avis de ceux du catalogue', () => {
    expect(Object.keys(ADRESSES_BRITANNIQUES).length).toBeGreaterThan(220);
    // Une ville tapée à la main n'est pas forcément au catalogue.
    for (const code of ['IR', 'RU', 'UA', 'LB', 'MM']) expect(ADRESSES_BRITANNIQUES[code], code).toBeDefined();
    expect(Object.keys(AVIS_RELEVES).filter((code) => !codes.has(code) || !ADRESSES_BRITANNIQUES[code])).toEqual([]);
  });

  it('a chaque pays déconseillé en entier dans `alertes.ts`', () => {
    const entiers = Object.entries(AVIS_RELEVES).filter(([, avis]) => avis.niveau !== 'zones');
    expect(entiers.length).toBeGreaterThan(0);
    for (const [code, { niveau }] of entiers) expect(PAYS_DECONSEILLES[code]?.niveau, code).toBe(niveau);
  });

  it('a un résumé pour chaque pays dont une partie est déconseillée, et pour eux seuls', () => {
    const partiels = Object.entries(AVIS_RELEVES).flatMap(([code, avis]) => (avis.niveau === 'zones' ? [code] : []));
    expect(Object.keys(RESUMES_DES_ZONES).sort()).toEqual(partiels.sort());
    for (const [code, resume] of Object.entries(RESUMES_DES_ZONES)) {
      expect(resume, code).toMatch(/^\p{Lu}.+\.$/u);
      expect(resume, code).not.toMatch(/['"]/u);
    }
    // Celles de la France ne doublent pas celles du Royaume-Uni.
    for (const code of Object.keys(ZONES_SELON_LA_FRANCE)) {
      expect(codes, code).toContain(code);
      expect(AVIS_RELEVES[code], code).toBeUndefined();
    }
  });
});

describe('les zones d’un pays', () => {
  it('donne le résumé, sa source et sa date', () => {
    expect(zonesDeconseillees('th')).toEqual({
      resume: RESUMES_DES_ZONES.TH,
      selon: 'GB',
      releve: RELEVE_DES_AVIS,
      page: 'https://www.gov.uk/foreign-travel-advice/thailand',
    });
    expect(zonesDeconseillees('OM')).toMatchObject({
      selon: 'FR',
      page: 'https://www.diplomatie.gouv.fr/fr/information-par-pays/oman/conseils-aux-voyageurs-securite',
    });
    expect(zonesDeconseillees('IT')).toBeNull();
    // Un pays entier a son alerte : rien à détailler.
    expect(zonesDeconseillees('SA')).toBeNull();
  });

  const th = (zones: readonly string[]) =>
    ({ TH: { adresse: 'thailand', niveau: 'zones', zones, jour: '2027-02-01' } }) as const;

  it('garde le résumé tant que le relevé du jour cite les mêmes zones', () => {
    const direct = releveDu('2027-02-02', th([...zonesDe('TH')].reverse()));
    expect(zonesDeconseillees('TH', direct)?.resume).toBe(RESUMES_DES_ZONES.TH);
  });

  it('renvoie à la page officielle dès que la liste a changé, et se tait quand tout est levé', () => {
    const direct = releveDu('2027-02-02', th([...zonesDe('TH'), 'phuket']));
    expect(zonesDeconseillees('TH', direct)).toMatchObject({ resume: SANS_RESUME, releve: '2027-02-02' });
    expect(zonesDeconseillees('TH', releveDu('2027-02-02', {}))).toBeNull();
    // Un pays qui n'avait rien le jour de notre relevé, un autre qui n'est pas au catalogue.
    const zones = { niveau: 'zones', zones: ['x'], jour: '2027-02-01' } as const;
    const autres = releveDu('2027-02-02', { IT: { ...zones, adresse: 'italy' }, LB: { ...zones, adresse: 'lebanon' } });
    expect(zonesDeconseillees('IT', autres)?.resume).toBe(SANS_RESUME);
    expect(zonesDeconseillees('LB', autres)).toMatchObject({
      resume: SANS_RESUME,
      page: 'https://www.gov.uk/foreign-travel-advice/lebanon',
    });
  });

  it('écarte un relevé plus ancien que le nôtre', () => {
    expect(zonesDeconseillees('TH', releveDu('2026-11-02', {}))?.resume).toBe(RESUMES_DES_ZONES.TH);
  });
});

describe('les adresses officielles', () => {
  it('range la réponse de la fonction par pays, même quand une fiche en couvre deux', () => {
    const commune = { niveau: 'zones', zones: ['x'], jour: '2027-01-01' } as const;
    const { releve, pays } = rangerParPays('2027-01-02T03:04:05.000Z', {
      thailand: commune,
      'cook-islands-tokelau-and-niue': commune,
      atlantis: commune,
    });
    expect(releve).toBe('2027-01-02');
    expect(Object.keys(pays).sort()).toEqual(['CK', 'NU', 'TH', 'TK']);
    expect(pays.TH).toEqual({ ...commune, adresse: 'thailand' });
  });

  it('mène à France Diplomatie en français, à GOV.UK ailleurs, et sinon à un sommaire', () => {
    expect(pageOfficielle('gb', 'fr')).toBe(
      'https://www.diplomatie.gouv.fr/fr/information-par-pays/royaume-uni/conseils-aux-voyageurs-securite',
    );
    expect(pageOfficielle('VU', 'fr')).toBe('https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs');
    expect(pageOfficielle('US', 'de')).toBe('https://www.gov.uk/foreign-travel-advice/usa');
    expect(pageOfficielle('GB', 'en')).toBe('https://travel.gc.ca/travelling/advisories');
  });

  it('a une page pour chaque pays du catalogue, dans les deux langues', () => {
    for (const code of codes) {
      for (const langue of ['fr', 'en']) expect(pageOfficielle(code, langue), code).toMatch(/^https:\/\//u);
    }
  });
});
