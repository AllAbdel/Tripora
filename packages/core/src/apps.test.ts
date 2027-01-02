import { describe, expect, it } from 'vitest';
import {
  applicationsPour,
  essentielles,
  porteeDeApplication,
  rubriquesPour,
  type ApplicationUtile,
  type CategorieApp,
} from './apps.js';

function app(
  id: string,
  category: CategorieApp,
  priority: number,
  countryCodes: string[] = [],
  destinationIds: string[] = [],
): ApplicationUtile {
  return {
    id,
    name: id,
    category,
    tagline: 'x',
    why: 'y',
    caveat: null,
    iosUrl: null,
    androidUrl: null,
    webUrl: null,
    countryCodes,
    destinationIds,
    priority,
  };
}

const ISTANBULKART = app('istanbulkart', 'transport_local', 95, ['TR'], ['istanbul']);
const BITAKSI = app('bitaksi', 'transport_local', 90, ['TR']);
const SAILY = app('saily', 'connectivite', 90);

const CATALOGUE: ApplicationUtile[] = [
  ISTANBULKART,
  BITAKSI,
  app('bolt', 'transport_local', 85, ['TR', 'FR', 'GR']),
  app('uber', 'transport_local', 75),
  SAILY,
  app('obilet', 'transport_longue', 80, ['TR']),
  app('suica', 'transport_local', 85, ['JP']),
  app('navitime', 'transport_longue', 85, ['JP']),
];

describe('portée d’une application', () => {
  it('ne sort une application de ville que dans cette ville', () => {
    const carte = ISTANBULKART;
    expect(porteeDeApplication(carte, { destinationId: 'istanbul', countryCode: 'TR' })).toBe(
      'ville',
    );
    // Même pays, autre ville : l'İstanbulkart n'aide personne à Antalya, et
    // la proposer donnerait un mauvais conseil sûr de lui.
    expect(porteeDeApplication(carte, { destinationId: 'antalya', countryCode: 'TR' })).toBeNull();
  });

  it('reconnaît le pays quelle que soit la casse du code', () => {
    expect(porteeDeApplication(BITAKSI, { countryCode: 'tr' })).toBe('pays');
  });

  it('sert les applications mondiales même sans destination arrêtée', () => {
    expect(porteeDeApplication(SAILY, {})).toBe('monde');
    expect(porteeDeApplication(BITAKSI, {})).toBeNull();
  });
});

describe('classement', () => {
  it('fait passer le local avant le national, et le national avant le mondial', () => {
    const liste = applicationsPour(CATALOGUE, { destinationId: 'istanbul', countryCode: 'TR' });
    expect(liste.map((a) => a.id)).toEqual([
      'istanbulkart', // ville
      'bitaksi', // pays, 90
      'bolt', // pays, 85
      'obilet', // pays, 80
      'saily', // monde, 90
      'uber', // monde, 75
    ]);
  });

  it('à utilité égale, fait passer la fiche écrite pour le moins de pays', () => {
    const trains = app('trains-italiens', 'transport_longue', 70, ['IT']);
    const autocars = app('autocars', 'transport_longue', 70, ['DE', 'ES', 'FR', 'IT']);
    const liste = applicationsPour([autocars, trains], { countryCode: 'IT' });
    expect(liste.map((a) => a.id)).toEqual(['trains-italiens', 'autocars']);
  });

  it('range au bout de sa rubrique ce qui ne sert qu’à une façon de voyager', () => {
    const van = app('dormir-en-van', 'hebergement', 45, ['IT']);
    const hotels = app('hotels', 'hebergement', 75);
    const liste = applicationsPour([van, hotels], { countryCode: 'IT' });
    expect(liste.map((a) => a.id)).toEqual(['hotels', 'dormir-en-van']);
  });

  it('écarte ce qui ne concerne pas la destination', () => {
    const liste = applicationsPour(CATALOGUE, { destinationId: 'tokyo', countryCode: 'JP' });
    expect(liste.map((a) => a.id)).toEqual(['navitime', 'suica', 'saily', 'uber']);
  });

  it('range par rubrique sans laisser de titre vide', () => {
    const rubriques = rubriquesPour(CATALOGUE, { destinationId: 'istanbul', countryCode: 'TR' });
    expect(rubriques.map((r) => r.categorie)).toEqual([
      'connectivite',
      'transport_local',
      'transport_longue',
    ]);
    expect(rubriques.every((r) => r.applications.length > 0)).toBe(true);
  });

  it('plafonne une rubrique tout en disant combien elle en comptait', () => {
    const rubriques = rubriquesPour(CATALOGUE, { countryCode: 'TR' }, 2);
    const transport = rubriques.find((r) => r.categorie === 'transport_local');
    expect(transport?.applications.map((a) => a.id)).toEqual(['bitaksi', 'bolt']);
    expect(transport?.total).toBe(3);
  });
});

describe('une fiche liée au pays de départ', () => {
  const BANQUE = { ...app('banque-francaise', 'argent', 45), originCountryCodes: ['FR'] };
  const portee = (de: string | null, vers: string | null) =>
    porteeDeApplication(BANQUE, { paysDeDepart: de, countryCode: vers });

  it('demande de partir de chez elle, vers une autre monnaie', () => {
    for (const pays of ['TH', 'GB', 'CH', 'PL', 'PF', 'th']) expect(portee('FR', pays), pays).toBe('monde');
    // On y paie en euros : la zone euro, l'outre-mer, et le Monténégro.
    for (const pays of ['FR', 'IT', 'RE', 'ME']) expect(portee('FR', pays), pays).toBeNull();
    // On n'y ouvre pas de compte, même pour venir en France.
    for (const [de, vers] of [['DE', 'TH'], ['BE', 'GB'], ['CA', 'FR']] as const) expect(portee(de, vers), de).toBeNull();
  });

  it('se tait tant qu’il manque un bout du trajet', () => {
    expect(portee(null, 'TH')).toBeNull();
    expect(portee('FR', null)).toBeNull();
  });

  it('ferme sa rubrique et n’entre jamais dans l’encart, même avec un lien de parrainage', () => {
    const parrainee = { ...BANQUE, referralUrl: 'https://exemple.test/parrainage', referralNote: 'note' };
    const cible = { countryCode: 'TH', paysDeDepart: 'FR' };
    const catalogue = [parrainee, app('change', 'argent', 55), app('compte-en-devises', 'argent', 85)];
    expect(applicationsPour(catalogue, cible).map((a) => a.id)).toEqual(['compte-en-devises', 'change', 'banque-francaise']);
    expect(essentielles([parrainee], cible)).toEqual([]);
  });

  it('ne regarde la monnaie que pour une application d’argent', () => {
    const consulat = { ...app('consulat', 'securite', 60), originCountryCodes: ['FR'] };
    expect(porteeDeApplication(consulat, { paysDeDepart: 'FR', countryCode: 'IT' })).toBe('monde');
    expect(porteeDeApplication(consulat, { paysDeDepart: 'BE', countryCode: 'IT' })).toBeNull();
  });
});

describe('parrainage', () => {
  it('ne change strictement rien au classement', () => {
    // Le jour où un lien de parrainage ferait remonter une fiche, tout le
    // catalogue perdrait sa valeur : on ne saurait plus si une recommandation
    // est là parce qu'elle est bonne ou parce qu'elle rapporte. Ce test est la
    // seule chose qui garantisse que ça reste vrai dans six mois.
    const sans = applicationsPour(CATALOGUE, { destinationId: 'istanbul', countryCode: 'TR' });

    const avec = applicationsPour(
      CATALOGUE.map((app) =>
        // On parraine le moins prioritaire du lot : s'il remontait, ça se
        // verrait immédiatement.
        app.id === 'uber'
          ? { ...app, referralUrl: 'https://exemple.test/parrainage', referralNote: 'note' }
          : app,
      ),
      { destinationId: 'istanbul', countryCode: 'TR' },
    );

    expect(avec.map((a) => a.id)).toEqual(sans.map((a) => a.id));
  });

  it('laisse passer une fiche sans parrainage comme avant', () => {
    const liste = applicationsPour(CATALOGUE, { countryCode: 'TR' });
    expect(liste.every((app) => app.referralUrl === undefined)).toBe(true);
  });
});

describe('les essentielles', () => {
  const WISE = app('wise', 'argent', 85);
  const CARTE = app('carte', 'orientation', 80);
  const TRADUCTEUR = app('traducteur', 'langue', 75);
  const MONDE = [SAILY, WISE, CARTE, TRADUCTEUR];
  const ids = (catalogue: ApplicationUtile[], de: string | null, vers: string, combien = 5) =>
    essentielles(catalogue, { destinationId: null, countryCode: vers, paysDeDepart: de }, combien).map((a) => a.id);

  it('ne propose qu’une application par rubrique', () => {
    const tete = essentielles(CATALOGUE, { destinationId: 'istanbul', countryCode: 'TR' }, 5);
    const categories = tete.map((a) => a.category);
    expect(new Set(categories).size).toBe(categories.length);
  });

  it('met le local d’abord, et complète avec ce qui sert partout', () => {
    expect(ids([...MONDE, app('grab', 'transport_local', 90, ['TH'])], 'FR', 'TH', 3)).toEqual(['grab', 'saily', 'wise']);
  });

  it('garde une place à la connexion quand le forfait ne suit pas', () => {
    const tete = essentielles(CATALOGUE, { destinationId: 'istanbul', countryCode: 'TR', paysDeDepart: 'FR' }, 2);
    expect(tete.map((a) => a.id)).toEqual(['istanbulkart', 'saily']);
  });

  it('ne propose ni eSIM ni change à qui n’en a pas besoin', () => {
    // Même monnaie, forfait valable.
    expect(ids(MONDE, 'FR', 'IT')).toEqual(['carte', 'traducteur']);
    // Forfait valable, autre monnaie.
    expect(ids(MONDE, 'FR', 'PL')).toEqual(['wise', 'carte', 'traducteur']);
    // Ni l'un ni l'autre, dans un sens comme dans l'autre.
    expect(ids(MONDE, 'FR', 'CH')).toEqual(['saily', 'wise', 'carte', 'traducteur']);
    expect(ids(MONDE, 'CA', 'FR')).toEqual(['saily', 'wise', 'carte', 'traducteur']);
    // Départ inconnu : mieux vaut le dire que le taire.
    expect(ids(MONDE, null, 'IT')).toEqual(['saily', 'wise', 'carte', 'traducteur']);
  });

  it('ne traite pas un voyage chez soi comme un voyage à l’étranger', () => {
    expect(ids(MONDE, 'FR', 'FR')).toEqual(['carte']);
    expect(ids(MONDE, 'FR', 'RE')).toEqual(['carte']);
    expect(ids(MONDE, 'US', 'US')).toEqual(['carte']);
  });

  it('laisse à « Réserver » les plateformes mondiales de logement et d’activités', () => {
    const catalogue = [app('hotels', 'hebergement', 75), app('visites', 'activites', 75), CARTE];
    expect(ids(catalogue, 'FR', 'TN')).toEqual(['carte']);
    expect(ids([...catalogue, app('visites-locales', 'activites', 60, ['TN'])], 'FR', 'TN')).toEqual(['visites-locales', 'carte']);
  });

  it('laisse de côté ce qui ne sert qu’à une façon de voyager, même local', () => {
    expect(ids([CARTE, app('dormir-en-van', 'hebergement', 45, ['IT'])], 'FR', 'IT')).toEqual(['carte']);
  });
});
