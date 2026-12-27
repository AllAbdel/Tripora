import { describe, expect, it } from 'vitest';
import { DESTINATIONS_BY_ID } from './destinations.js';
import { NOMS_ETRANGERS } from './noms-etrangers.js';
import { cleDeRecherche, lesPaysDuCatalogue, paysDuCatalogue, rechercher, searchDestinations } from './recherche.js';
import { REGIONS } from './regions.js';

const villes = (saisie: string, options = {}) => rechercher(saisie, options).villes.map((ville) => ville.id);
const zones = (saisie: string, options = {}) =>
  rechercher(saisie, options).zones.map((zone) => `${zone.nature}:${zone.id}`);

describe('chercher une ville', () => {
  it('met la ville qu’on nomme en tête, et tait les ressemblances', () => {
    expect(villes('Porto')[0]).toBe('porto');
    // « port » commence Porto et Portland ; il ne désigne ni le Portugal entier ni « l’aéroport ».
    expect(villes('port').slice(0, 5)).toEqual(expect.arrayContaining(['porto', 'portland']));
    expect(villes('rom')[0]).toBe('rome');
    expect(villes('nice')[0]).toBe('nice');
    expect(villes('bergen')[0]).toBe('bergen');
  });

  it('ignore accents, majuscules et ponctuation', () => {
    expect(villes('quebec')[0]).toBe('quebec');
    expect(villes('  SÉVILLE ')[0]).toBe('seville');
    expect(villes('saint malo')[0]).toBe('saint-malo');
    expect(cleDeRecherche('Đà Lạt, l’été')).toBe('da lat l ete');
  });

  it('connaît le nom anglais, le nom local et les surnoms', () => {
    for (const [saisie, id] of [
      ['London', 'londres'], ['Firenze', 'florence'], ['München', 'munich'], ['Praha', 'prague'], ['NYC', 'new-york'],
      ['Beijing', 'pekin'], ['Lisboa', 'lisbonne'], ['Cairo', 'le-caire'], ['Saigon', 'ho-chi-minh'], ['Bombay', 'mumbai'],
    ] as const) {
      expect(villes(saisie)[0], saisie).toBe(id);
    }
  });

  it('retrouve la destination d’un lieu connu', () => {
    expect(villes('Ubud')).toContain('bali');
    expect(villes('Machu Picchu')[0]).toBe('cusco');
    expect(villes('Capri')).toContain('amalfi');
    expect(villes('Bonifacio')).toContain('porto-vecchio');
  });

  it('cherche aussi dans la langue de la personne', () => {
    const allemand = { langue: 'de', traduire: (nom: string) => ({ Tallinn: 'Reval', Toscane: 'Toskana' })[nom] ?? null };
    expect(villes('Reval', allemand)[0]).toBe('tallinn');
    expect(zones('Griechenland', allemand)[0]).toBe('pays:GR');
  });
});

describe('chercher un pays ou une région', () => {
  it('dit que c’est un pays, et donne ses villes, les plus riches d’abord', () => {
    const [grece] = rechercher('grèce').zones;
    expect(grece).toMatchObject({ nature: 'pays', id: 'GR', nom: 'Grèce' });
    expect(grece!.villes.length).toBeGreaterThan(10);
    expect(grece!.villes[0]!.id).toBe('athenes');
    // Le pays n'est pas une ville : aucune ville ne répond à son nom.
    expect(rechercher('grèce').villes).toEqual([]);
  });

  it('comprend les autres noms des pays', () => {
    expect(zones('USA')[0]).toBe('pays:US');
    expect(zones('Germany')[0]).toBe('pays:DE');
    expect(zones('hollande')[0]).toBe('pays:NL');
    expect(zones('vietnam')[0]).toBe('pays:VN');
    expect(zones('Czech Republic')[0]).toBe('pays:CZ');
  });

  it('distingue un pays de ses régions', () => {
    expect(zones('toscane')).toEqual(['region:toscane']);
    expect(rechercher('Tuscany').zones[0]!.villes.map((ville) => ville.id)).toEqual(['florence', 'sienne', 'pise']);
    expect(zones('Écosse')[0]).toBe('region:ecosse');
    expect(zones('europe')[0]).toBe('continent:europe');
  });

  it('quand un nom est les deux, montre les deux', () => {
    const { zones: trouvees, villes: noms } = rechercher('Luxembourg');
    expect(trouvees[0]).toMatchObject({ nature: 'pays', id: 'LU' });
    expect(noms[0]!.id).toBe('luxembourg');
  });

  it('range tous les pays du catalogue, chacun avec ses villes', () => {
    const pays = lesPaysDuCatalogue();
    expect(pays.length).toBeGreaterThan(150);
    expect(new Set(pays.map((zone) => zone.id)).size).toBe(pays.length);
    expect(paysDuCatalogue('PT')?.villes[0]?.id).toBe('lisbonne');
    expect(paysDuCatalogue('XX')).toBeUndefined();
  });
});

describe('les fautes de frappe', () => {
  it('proposent le nom voisin, en le disant', () => {
    for (const [saisie, id] of [['barcelonne', 'barcelone'], ['Lisbone', 'lisbonne'], ['Amstredam', 'amsterdam'], ['istambul', 'istanbul']] as const) {
      const trouve = rechercher(saisie);
      expect(trouve.villes[0]?.id, saisie).toBe(id);
      expect(trouve.approchant, saisie).toBe(true);
    }
    expect(rechercher('portugual').zones[0]).toMatchObject({ id: 'PT' });
  });

  it('ne rapprochent pas n’importe quoi', () => {
    expect(rechercher('zzzzz')).toMatchObject({ zones: [], villes: [], approchant: false });
    expect(rechercher('xy')).toMatchObject({ zones: [], villes: [], approchant: false });
    expect(rechercher('')).toMatchObject({ zones: [], villes: [], approchant: false });
  });
});

describe('la liste à plat', () => {
  it('donne les villes qui répondent, puis celles du pays', () => {
    expect(searchDestinations('japon', 40).map((ville) => ville.id)).toEqual(expect.arrayContaining(['tokyo', 'kyoto', 'nara']));
    expect(searchDestinations('rome', 5)[0]?.id).toBe('rome');
    expect(searchDestinations('', 3)).toHaveLength(3);
  });
});

describe('les données de la recherche', () => {
  it('ne nomment que des destinations qui existent', () => {
    for (const id of Object.keys(NOMS_ETRANGERS)) expect(DESTINATIONS_BY_ID.has(id), id).toBe(true);
    for (const region of REGIONS) {
      for (const id of region.villes) expect(DESTINATIONS_BY_ID.has(id), `${region.id} → ${id}`).toBe(true);
      expect(new Set(region.villes).size, region.id).toBe(region.villes.length);
      expect(region.villes.length, region.id).toBeGreaterThanOrEqual(2);
    }
    expect(new Set(REGIONS.map((region) => region.id)).size).toBe(REGIONS.length);
  });
});

describe('la zone nommée', () => {
  it('est celle qu’on écrit en toutes lettres, dans une langue ou dans l’autre', () => {
    expect(rechercher('Portugal').nommee?.id).toBe('PT');
    expect(rechercher('Germany').nommee?.id).toBe('DE');
    expect(rechercher('toscane').nommee?.nom).toBe('Toscane');
  });

  it('range ses villes de la plus fournie à la moins fournie, sans en sortir une du lot', () => {
    const japon = rechercher('Japon');
    expect(japon.villes).toEqual([]);
    expect(japon.nommee?.villes[0]?.id).toBe('tokyo');
    // La ville qui porte le nom du pays, elle, reste une réponse.
    expect(rechercher('Luxembourg').villes.map((ville) => ville.id)).toEqual(['luxembourg']);
  });

  it('ou la seule à répondre, sauf quand une ville porte mieux ce nom', () => {
    expect(rechercher('portug').nommee?.id).toBe('PT');
    const porto = rechercher('Porto');
    expect(porto.villes[0]?.id).toBe('porto');
    expect(porto.villeDAbord).toBe(true);
    expect(porto.nommee).toBeNull();
    // Le pays reste proposé, sans mêler ses villes aux autres.
    expect(porto.zones.map((zone) => zone.nom)).toEqual(['Porto Rico']);
  });
});
