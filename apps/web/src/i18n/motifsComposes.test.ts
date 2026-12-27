import { beforeAll, describe, expect, it } from 'vitest';
import { chargerLeDictionnaire, traduireTexte } from './traductionAuRendu';

/** Les phrases composées des langues qui passent par `motifsComposes.ts`. */
beforeAll(async () => {
  for (const langue of ['es', 'de', 'it', 'pt', 'nl', 'pl', 'tr', 'ru', 'ar', 'zh', 'ja', 'ko'] as const) expect(await chargerLeDictionnaire(langue)).toBe(true);
  // Douze dictionnaires et leurs carnets : trois secondes seul, plus de dix
  // sur une machine chargée.
}, 30_000);

describe('les phrases composées', () => {
  it('accordent les nombres et traduisent mois et lieux', () => {
    expect(traduireTexte('es', '12 jours en juillet')).toBe('12 días en julio');
    expect(traduireTexte('es', '1 jour')).toBe('1 día');
    expect(traduireTexte('de', 'Départ de Paris')).toBe('Abfahrt ab Paris');
    expect(traduireTexte('it', 'Vous partez à Bali, à 12.373 km de Paris')).toBe('Parti per Bali, a 12.373 km da Parigi');
    expect(traduireTexte('pt', '· Bali · 12 jours à 4 personnes')).toBe('· Bali · 12 dias para 4 pessoas');
    expect(traduireTexte('nl', '12 jours en juillet')).toBe('12 dagen in juli');
    expect(traduireTexte('tr', '12 jours en juillet')).toBe('Temmuz ayında 12 gün');
  });

  it('suivent les trois formes du pluriel polonais et russe', () => {
    expect(traduireTexte('pl', '1 jour')).toBe('1 dzień');
    expect(traduireTexte('pl', '· 3 jours à 4 personnes')).toBe('· 3 dni, 4 osoby');
    expect(traduireTexte('pl', '· 12 jours à 5 personnes')).toBe('· 12 dni, 5 osób');
    expect(traduireTexte('ru', '21 jours')).toBe('21 день');
    expect(traduireTexte('ru', '3 jours')).toBe('3 дня');
    expect(traduireTexte('ru', '12 jours en juillet')).toBe('12 дней в июле');
  });

  it('traduisent les titres et les dates des écrans', () => {
    expect(traduireTexte('es', 'Découvrir à Bali')).toBe('Descubrir Bali');
    expect(traduireTexte('nl', '12 lieux à voir')).toBe('12 plekken om te zien');
    expect(traduireTexte('pl', 'Encore 3 pays pour devenir')).toBe('Jeszcze 3 kraje do rangi');
    expect(traduireTexte('ru', 'Dernière mise à jour : 29 novembre 2026.')).toBe('Последнее обновление: 29 ноября 2026 г.');
    expect(traduireTexte('de', 'Dernière mise à jour : 1er mai 2026.')).toBe('Zuletzt aktualisiert: 1. Mai 2026.');
    expect(traduireTexte('ja', 'Dernière mise à jour : 29 novembre 2026.')).toBe('最終更新：2026年11月29日。');
  });

  it('écrivent les nombres sans pluriel en chinois, japonais et coréen, et à quatre formes en arabe', () => {
    expect(traduireTexte('zh', '12 jours en juillet')).toBe('七月的 12 天');
    expect(traduireTexte('ko', '· 5 jours à 4 personnes')).toBe('· 4명, 5일');
    expect(traduireTexte('ar', '1 jour')).toBe('يوم واحد');
    expect(traduireTexte('ar', '2 jours')).toBe('يومان');
    expect(traduireTexte('ar', '5 jours')).toBe('5 أيام');
    expect(traduireTexte('ar', '12 jours')).toBe('12 يومًا');
  });

  it('traduisent les boutons, les pays et le crédit des photos', () => {
    expect(traduireTexte('es', 'Épingler Bali entre potes')).toBe('Fijar Bali entre potes');
    expect(traduireTexte('de', 'Supprimer Bali entre potes')).toBe('Bali entre potes löschen');
    expect(traduireTexte('es', 'Infos pratiques · Indonésie')).toBe('Información práctica · Indonesia');
    expect(traduireTexte('it', '12.373 km · Indonésie')).toBe('12.373 km · Indonesia');
    expect(traduireTexte('pt', 'Bali, Indonésie')).toBe('Bali, Indonésia');
    expect(traduireTexte('ja', 'Photo : Jean Dupont · CC BY-SA 4.0')).toBe('写真：Jean Dupont · CC BY-SA 4.0');
    // Une virgule ne suffit pas : sans pays derrière, la phrase reste entière.
    expect(traduireTexte('es', 'Bonjour, Supprimer')).toBeNull();
    // Ni une suite française après le verbe : ce n'est pas le titre d'un voyage.
    expect(traduireTexte('es', 'Épingler la dernière ligne')).toBeNull();
    expect(traduireTexte('es', 'Épingler le lien seul')).toBe('Fijar solo el enlace');
  });

  it('expliquent le classement morceau par morceau', () => {
    expect(traduireTexte('de', 'Elle devance le lot sur budget : 92/100 contre 88 en moyenne.')).toBe(
      'Vor den anderen bei Budget: 92/100 gegenüber 88 im Durchschnitt.',
    );
  });

  it('laissent le français entier plutôt qu’une moitié de phrase', () => {
    expect(traduireTexte('es', '3 choses que personne n’a traduites')).toBeNull();
    expect(traduireTexte('es', 'Une phrase inconnue.')).toBeNull();
  });
});
