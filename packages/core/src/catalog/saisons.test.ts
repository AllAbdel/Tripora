import { describe, expect, it } from 'vitest';
import type { TripConstraints } from '../types.js';
import { ACTIVITES } from './activites.js';
import {
  ARRETS,
  arretAnnonce,
  BAIGNADES,
  datesDuVoyage,
  direLArret,
  direLaSaison,
  estPossible,
  moisDeLaSaison,
  ouvertLe,
  SAISONS,
  type DatesDuVoyage,
} from './saisons.js';

const NOUVEL_AN = new Date('2027-01-01T12:00:00Z');

const contraintes = (reste: Partial<TripConstraints>): TripConstraints => ({
  participants: 4,
  origin: { name: 'Paris', lat: 48.8566, lng: 2.3522 },
  durationDays: 7,
  dateMode: 'month',
  budgetMode: 'max_per_person',
  budgetPerPersonCents: 80_000,
  comfortLevel: 'mid',
  groupType: 'friends',
  ...reste,
});

/** Un voyage « en juillet », sans plus. */
const enMois = (month: number): DatesDuVoyage => datesDuVoyage(contraintes({ month }), NOUVEL_AN)!;
const du = (startDate: string, endDate: string): DatesDuVoyage =>
  datesDuVoyage(contraintes({ dateMode: 'exact', startDate, endDate }), NOUVEL_AN)!;

describe('la table des saisons', () => {
  const connues = new Set(ACTIVITES.map((activite) => activite.id));
  const jour = '(?:[1-9]|[12]\\d|3[01])/(?:[1-9]|1[0-2])';
  const mois = '(?:[1-9]|1[0-2])';
  const SAISON = new RegExp(`^(?:${jour}-${jour}|${mois}(?:-${mois})?)(?:,(?:${jour}-${jour}|${mois}(?:-${mois})?))*$`);

  it('ne parle que d’activités du carnet, dans une forme que le calendrier sait lire', () => {
    for (const [id, saison] of [...Object.entries(SAISONS), ...Object.entries(BAIGNADES)]) {
      expect(connues.has(id), id).toBe(true);
      expect(saison, id).toMatch(SAISON);
    }
    for (const [id, arrets] of Object.entries(ARRETS)) {
      expect(connues.has(id), id).toBe(true);
      for (const [debut, fin] of arrets) expect(debut < fin, id).toBe(true);
    }
  });

  it('ne dit pas deux fois la même chose', () => {
    for (const id of Object.keys(BAIGNADES)) expect(SAISONS[id], id).toBeUndefined();
  });

  it('laisse à chaque destination de quoi remplir un séjour, quel que soit le mois', () => {
    // Écarter ce qui est fermé ne doit pas vider une destination : Chamonix
    // n'avait plus qu'une idée en novembre, entre deux saisons de remontées.
    const MOINS_DE_TROIS: Record<string, string> = {
      sundarbans: 'la forêt est fermée aux visiteurs de juin à août, chaque année',
    };
    const parDestination = new Map<string, string[]>();
    for (const { id, destinationId } of ACTIVITES) {
      parDestination.set(destinationId, [...(parDestination.get(destinationId) ?? []), id]);
    }
    for (const [destination, ids] of parDestination) {
      for (let numero = 1; numero <= 12; numero += 1) {
        const possibles = ids.filter((id) => estPossible({ id }, enMois(numero)));
        const plancher = destination in MOINS_DE_TROIS ? 2 : 3;
        expect(possibles.length, `${destination} en ${numero}`).toBeGreaterThanOrEqual(plancher);
      }
    }
  });
});

describe('ce qui est possible, et quand', () => {
  it('lit une saison au jour près', () => {
    const harderKulm = { id: 'interlaken/harder-kulm' };
    expect(ouvertLe(harderKulm, '2027-03-25')).toBe(false);
    expect(ouvertLe(harderKulm, '2027-03-26')).toBe(true);
    expect(ouvertLe(harderKulm, '2027-11-28')).toBe(true);
    expect(ouvertLe(harderKulm, '2027-11-29')).toBe(false);
  });

  it('enjambe le nouvel an, et compte deux saisons dans la même année', () => {
    const aurores = { id: 'tromso/aurores' };
    expect(['2026-12-31', '2027-01-01', '2027-03-31'].every((jour) => ouvertLe(aurores, jour))).toBe(true);
    expect(ouvertLe(aurores, '2027-07-14')).toBe(false);
    const brevent = { id: 'chamonix/brevent' };
    expect(ouvertLe(brevent, '2027-02-10')).toBe(true);
    expect(ouvertLe(brevent, '2027-05-10')).toBe(false);
    expect(ouvertLe(brevent, '2027-07-10')).toBe(true);
  });

  it('reconnaît une activité du carnet derrière un lieu du programme', () => {
    expect(ouvertLe({ id: 'activite:interlaken/harder-kulm' }, '2027-01-15')).toBe(false);
    expect(ouvertLe({ id: 'activite:paris/louvre' }, '2027-01-15')).toBe(true);
  });

  it('se contente d’un jour quand les dates sont fixées, en demande huit dans un mois', () => {
    const aiguille = { id: 'chamonix/aiguille-midi' };
    // Ouverte le 1er novembre, fermée le 2.
    expect(estPossible(aiguille, du('2027-10-30', '2027-11-05'))).toBe(true);
    expect(estPossible(aiguille, du('2027-11-02', '2027-11-08'))).toBe(false);
    expect(estPossible(aiguille, enMois(11))).toBe(false);
    expect(estPossible(aiguille, enMois(10))).toBe(true);
  });

  it('ne rate pas une fête de cinq jours', () => {
    expect(estPossible({ id: 'ouidah/vodoun' }, enMois(1))).toBe(true);
    expect(estPossible({ id: 'ouidah/vodoun' }, enMois(2))).toBe(false);
  });

  it('n’écarte rien tant que le groupe n’a pas parlé de dates', () => {
    expect(estPossible({ id: 'kiruna/aurores' }, null)).toBe(true);
  });

  it('garde les plages pour les mois doux, sans toucher à celles qui se visitent', () => {
    expect(estPossible({ id: 'nice/villefranche' }, enMois(1))).toBe(false);
    expect(estPossible({ id: 'nice/villefranche' }, enMois(7))).toBe(true);
    // Une plage relevée sur OpenStreetMap n'a que sa latitude pour elle.
    const plage = (lat: number) => ({ id: 'osm:way/1', category: 'plage' as const, lat });
    expect(ouvertLe(plage(55.7), '2027-01-15')).toBe(false);
    expect(ouvertLe(plage(55.7), '2027-07-15')).toBe(true);
    expect(ouvertLe(plage(8), '2027-01-15')).toBe(true);
    expect(ouvertLe(plage(-33.9), '2027-01-15')).toBe(true);
    expect(ouvertLe(plage(-33.9), '2027-07-15')).toBe(false);
    // Un musée à la même latitude n'a pas de saison.
    expect(ouvertLe({ id: 'osm:way/2', category: 'musee', lat: 55.7 }, '2027-01-15')).toBe(true);
  });

  it('tient compte d’un arrêt annoncé, et sait le dire', () => {
    const superga = { id: 'turin/superga' };
    expect(ouvertLe(superga, '2027-03-25')).toBe(false);
    expect(ouvertLe(superga, '2027-03-26')).toBe(true);
    expect(estPossible(superga, enMois(2))).toBe(false);
    expect(estPossible(superga, enMois(5))).toBe(true);

    const arret = arretAnnonce(superga, enMois(2), NOUVEL_AN)!;
    // Selon la version du moteur, des espaces fines entourent le tiret.
    const dire = (quoi: typeof arret, locale: string) => direLArret(quoi, locale).replace(/\s/gu, ' ');
    expect(dire(arret, 'fr-FR')).toBe('23 novembre 2026 – 25 mars 2027');
    expect(dire(['2027-04-01', '2027-05-21'], 'fr-FR')).toBe('1er avril – 21 mai 2027');
    expect(dire(['2027-04-01', '2027-05-21'], 'en-GB')).toBe('1 April – 21 May 2027');
    // Le voyage tombe après : il n'y a rien à annoncer.
    expect(arretAnnonce(superga, enMois(5), NOUVEL_AN)).toBeUndefined();
    // Sans dates, le prochain ; et plus rien une fois qu'il est passé.
    expect(arretAnnonce(superga, null, NOUVEL_AN)).toEqual(arret);
    expect(arretAnnonce(superga, null, new Date('2027-04-01T12:00:00Z'))).toBeUndefined();
  });
});

describe('la saison, telle qu’on la lit', () => {
  it('se dit en mois', () => {
    expect(direLaSaison({ id: 'paris/giverny' }, 'fr-FR')).toBe('Avril – octobre');
    expect(direLaSaison({ id: 'paris/giverny' }, 'en-GB')).toBe('April – October');
    expect(direLaSaison({ id: 'paris/giverny' }, 'ja-JP')).toBe('4月～10月');
    expect(direLaSaison({ id: 'cordoue/patios' }, 'fr-FR')).toBe('Mai');
  });

  it('garde d’un seul tenant une saison d’hiver, et nomme les deux d’une station', () => {
    expect(moisDeLaSaison({ id: 'tromso/aurores' })).toEqual([[9, 3]]);
    expect(direLaSaison({ id: 'chamonix/brevent' }, 'fr-FR')).toBe('Juin – septembre, décembre – avril');
  });

  it('ne dit rien de ce qui se fait toute l’année', () => {
    expect(direLaSaison({ id: 'paris/louvre' }, 'fr-FR')).toBe('');
    // Une plage d'OpenStreetMap : sa latitude suffit à l'écarter en janvier,
    // pas à lui inventer des dates.
    expect(direLaSaison({ id: 'osm:way/1', category: 'plage', lat: 55.7 }, 'fr-FR')).toBe('');
  });
});

describe('les jours d’un voyage', () => {
  it('compte du départ au retour, ou sur la durée quand le retour manque', () => {
    expect(du('2027-02-26', '2027-03-02')).toEqual({
      jours: ['2027-02-26', '2027-02-27', '2027-02-28', '2027-03-01', '2027-03-02'],
      fixes: true,
    });
    const sansRetour = datesDuVoyage(contraintes({ dateMode: 'exact', startDate: '2027-02-26', durationDays: 3 }));
    expect(sansRetour?.jours).toEqual(['2027-02-26', '2027-02-27', '2027-02-28']);
  });

  it('prend tous les jours d’une fenêtre, sans les tenir pour acquis', () => {
    const fenetre = datesDuVoyage(
      contraintes({ dateMode: 'window', windowStart: '2027-06-01', windowEnd: '2027-07-31' }),
    );
    expect(fenetre?.fixes).toBe(false);
    expect(fenetre?.jours).toHaveLength(61);
  });

  it('prend le mois qui vient : celui de cette année, ou celui d’après s’il est passé', () => {
    const enJuin = new Date('2027-06-20T12:00:00Z');
    expect(datesDuVoyage(contraintes({ month: 6 }), enJuin)?.jours[0]).toBe('2027-06-01');
    expect(datesDuVoyage(contraintes({ month: 2 }), enJuin)?.jours.at(-1)).toBe('2028-02-29');
  });

  it('ne dit rien d’un voyage sans date, ni d’une date illisible', () => {
    expect(datesDuVoyage(contraintes({}))).toBeNull();
    expect(datesDuVoyage(contraintes({ dateMode: 'exact' }))).toBeNull();
    expect(datesDuVoyage(contraintes({ dateMode: 'exact', startDate: 'bientôt' }))).toBeNull();
  });
});
