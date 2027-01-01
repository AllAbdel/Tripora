import { describe, expect, it } from 'vitest';
import { DESTINATIONS, LIGNES_DE_FERRY, ORIGINS } from '@tripora/core';
import { sectionsDuVoyage } from '@/lib/onglets';
import { normaliser, traduireCle, type ModuleDeDictionnaire } from './moteur';

/**
 * Les noms de lieux. Un nom absent d'un dictionnaire s'affiche comme en
 * français : juste pour « Lyon », faux pour « Munich » lu par un Allemand.
 */
const dictionnaires = import.meta.glob<ModuleDeDictionnaire>(['./phrases-*.ts', '!./phrases-*.test.ts']);
const moduleDe = (langue: string) => dictionnaires[`./phrases-${langue}.ts`]!();
const phrasesDe = async (langue: string) => (await moduleDe(langue)).PHRASES;

/** Des noms que chaque langue écrit à sa façon, vérifiés dans le CLDR d'Unicode et Wikidata. */
const NOMS_CONNUS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  en: { Londres: 'London', Lisbonne: 'Lisbon', 'Le Pirée': 'Piraeus', 'Londres-Heathrow': 'London Heathrow' },
  es: { Porto: 'Oporto', Dublin: 'Dublín', 'Los Angeles': 'Los Ángeles', Jakarta: 'Yakarta', 'Hong Kong': 'Hong Kong', 'Le Pirée': 'El Pireo' },
  it: { Porto: 'Porto', Zagreb: 'Zagabria', Stuttgart: 'Stoccarda', Dijon: 'Digione', 'Hong Kong': 'Hong Kong', Tunis: 'Tunisi' },
  de: { Munich: 'München', Hambourg: 'Hamburg', Rhodes: 'Rhodos', Tokyo: 'Tokio', 'Hong Kong': 'Hongkong', 'Le Pirée': 'Piräus' },
  pt: { Budapest: 'Budapeste', Bangkok: 'Banguecoque', Helsinki: 'Helsínquia', 'Côte d’Ivoire': 'Costa do Marfim', Tunis: 'Tunes' },
  nl: { Paris: 'Parijs', Berlin: 'Berlijn', Budapest: 'Boedapest', Bruges: 'Brugge', Strasbourg: 'Straatsburg', Bahreïn: 'Bahrein' },
  pl: { Madrid: 'Madryt', Zagreb: 'Zagrzeb', Avignon: 'Awinion', 'Le Pirée': 'Pireus', 'Londres-Heathrow': 'Londyn-Heathrow' },
  tr: { Barcelone: 'Barselona', Sydney: 'Sidney', Casablanca: 'Kazablanka', 'Hong Kong': 'Hong Kong', 'La Canée': 'Hanya' },
  ru: { Munich: 'Мюнхен', 'Le Pirée': 'Пирей', 'Paris-Orly': 'Париж — Орли' },
  ar: { Munich: 'ميونخ', 'Le Pirée': 'بيرايوس', Orléans: 'أورليان' },
  zh: { Munich: '慕尼黑', 'Le Pirée': '比雷埃夫斯', 'Londres-Heathrow': '伦敦希思罗' },
  ja: { Munich: 'ミュンヘン', 'Le Pirée': 'ピレウス', Orléans: 'オルレアン' },
  ko: { Munich: '뮌헨', 'Le Pirée': '피레우스', Orléans: '오를레앙' },
};

describe('les noms de lieux', () => {
  it.each(Object.keys(NOMS_CONNUS))('en %s : les villes portent leur nom', async (langue) => {
    const phrases = await phrasesDe(langue);
    for (const [francais, attendu] of Object.entries(NOMS_CONNUS[langue]!)) {
      expect(phrases[francais] ?? francais, francais).toBe(attendu);
    }
  });

  it('une étape de ferry traduit ses deux ports', async () => {
    for (const [langue, attendu] of Object.entries({
      en: 'Piraeus → Mykonos', es: 'El Pireo → Míkonos', de: 'Piräus → Mykonos', pl: 'Pireus → Mykonos', ja: 'ピレウス → ミコノス島', ar: 'بيرايوس ← ميكونوس',
    })) {
      const { PHRASES, MOTIFS } = await moduleDe(langue);
      expect(traduireCle({ phrases: PHRASES, motifs: MOTIFS }, normaliser('Le Pirée → Mykonos')), langue).toBe(attendu);
    }
  });

  it('aucun pays ne porte son nom administratif', async () => {
    for (const langue of Object.keys(NOMS_CONNUS)) {
      const phrases = await phrasesDe(langue);
      for (const pays of new Set(DESTINATIONS.map((destination) => destination.country))) {
        expect(phrases[pays], `${pays} en ${langue}`).not.toMatch(/[(&]|\b(?:RAE|RAS|SAR|ÖİB)\b|Sonderverwaltungsregion/u);
      }
    }
  });

  // Dans une autre écriture, un nom français ne se lit pas : il les faut tous.
  it.each(['ru', 'ar', 'zh', 'ja', 'ko'])('en %s : destinations, villes de départ, aéroports et ports ont tous leur nom', async (langue) => {
    const phrases = await phrasesDe(langue);
    const lieux = [
      ...DESTINATIONS.map((destination) => destination.name),
      ...ORIGINS.map((origine) => origine.name),
      ...LIGNES_DE_FERRY.flatMap((ligne) => ligne.map(([port]) => port)),
    ];
    expect([...new Set(lieux)].filter((lieu) => !phrases[lieu])).toEqual([]);
  });
});

describe('le menu d’un voyage', () => {
  // « Aperçu » et « Récapitulatif » s'appelaient tous deux « Overzicht » en
  // néerlandais ; « Aperçu » et « Découvrir », « Обзор » en russe.
  it.each(Object.keys(NOMS_CONNUS))('en %s : pas deux écrans du même nom', async (langue) => {
    const phrases = await phrasesDe(langue);
    const titres = [...sectionsDuVoyage('v1', true).map(({ titre }) => titre), 'Bilan', 'Applications', 'Journal photo'];
    const noms = titres.map((titre) => phrases[titre]);
    expect(noms).not.toContain(undefined);
    expect(noms.filter((nom, index) => noms.indexOf(nom) !== index)).toEqual([]);
  });
});
