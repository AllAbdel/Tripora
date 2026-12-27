import { describe, expect, it } from 'vitest';
import { buildItinerary } from './itinerary.js';
import {
  accorderAuCreneau,
  creneauxAPourvoir,
  fillItinerary,
  HEURES_PAR_JOUR,
  ideesPourLeSejour,
  momentCompatible,
  momentDeLHeure,
  type SlotToFill,
} from './fill.js';
import { findDestination } from './catalog/destinations.js';
import { poisDeLaDestination } from './catalog/activites.js';
import type { MemberPreference, TripConstraints } from './types.js';
import { normalizeWeights } from './preferences.js';
import type { Poi } from './places.js';

/**
 * La simulation qui a tout déclenché : trois personnes, dix jours à Bali, au
 * départ de Paris. Le moteur bâtit le squelette, le carnet d'activités le
 * remplit, et on vérifie que le résultat ressemble à un vrai séjour.
 */
const BALI = findDestination('bali')!;

const CONTRAINTES: TripConstraints = {
  participants: 3,
  origin: { name: 'Paris-Orly', lat: 48.7233, lng: 2.3794, iata: ['ORY', 'PAR'] },
  durationDays: 10,
  dateMode: 'month',
  month: 7,
  budgetPerPersonCents: 180_000,
  comfortLevel: 'mid',
} as TripConstraints;

const MEMBRES: MemberPreference[] = [
  { userId: 'a', weights: normalizeWeights({ nature: 1, adventure: 0.66, relax: 0.33 }), budgetMaxCents: null },
  { userId: 'b', weights: normalizeWeights({ culture: 1, food: 0.66, nature: 0.33 }), budgetMaxCents: null },
  { userId: 'c', weights: normalizeWeights({ relax: 1, nightlife: 0.66, food: 0.66 }), budgetMaxCents: null },
];

function creneauxDuSejour(): SlotToFill[] {
  const plan = buildItinerary({ destination: BALI, constraints: CONTRAINTES, members: MEMBRES });
  return plan.days.flatMap((jour) =>
    jour.slots
      .filter((creneau) => creneau.kind === 'activity' && creneau.axis)
      .map((creneau) => ({
        dayIndex: jour.dayIndex,
        position: creneau.position,
        axis: creneau.axis!,
        startTime: creneau.startTime,
      })),
  );
}

describe('composer les journées à partir des activités', () => {
  const lieux = poisDeLaDestination('bali');
  const remplis = fillItinerary({ slots: creneauxDuSejour(), places: lieux });

  it('remplit vraiment un séjour de dix jours à Bali', () => {
    // Le point de départ de toute l'affaire : dix fois « Musées et monuments ».
    expect(remplis.length).toBeGreaterThanOrEqual(6);
    for (const rempli of remplis) {
      expect(rempli.poi.id.startsWith('activite:bali/'), rempli.poi.id).toBe(true);
    }
  });

  it('ne pose jamais une activité du soir le matin, ni l’inverse', () => {
    // Le kecak d'Uluwatu se joue au coucher du soleil. À neuf heures, il n'y
    // a personne sur la falaise.
    for (const rempli of remplis) {
      const heure = rempli.heureConseillee ?? rempli.startTime;
      const moment = momentDeLHeure(heure);
      if (rempli.poi.moment === 'soir') expect(moment, rempli.poi.name).not.toBe('matin');
      if (rempli.poi.moment === 'matin') expect(moment, rempli.poi.name).toBe('matin');
      if (rempli.poi.moment === 'journee') expect(heure, rempli.poi.name).toBe('08:00');
    }
  });

  it('place les activités du coucher du soleil, alors qu’aucun créneau n’est au soir', () => {
    // Le squelette ne connaît que 9 h 30 et 14 h 30. Sans le décalage à
    // 17 h 30, Tanah Lot et le kecak n'auraient jamais trouvé de place.
    const soirees = remplis.filter((rempli) => rempli.poi.moment === 'soir');
    expect(soirees.length).toBeGreaterThan(0);
    for (const soiree of soirees) {
      expect(soiree.heureConseillee ?? soiree.startTime, soiree.poi.name).toMatch(/^(17|18|19|2\d):/u);
    }
  });

  it('résiste à des envies incomplètes', () => {
    // Une envie absente de l'objet donnait NaN, et sept journées sur dix
    // restaient vides sans que rien ne le signale.
    const plan = buildItinerary({
      destination: BALI,
      constraints: CONTRAINTES,
      members: [{ userId: 'x', weights: { nature: 1 } as never, budgetMaxCents: null }],
    });
    const creneaux = plan.days.flatMap((jour) => jour.slots.filter((c) => c.kind === 'activity'));
    expect(creneaux.length).toBeGreaterThanOrEqual(15);
  });

  it('laisse une excursion à la journée seule dans sa journée', () => {
    const parJour = new Map<number, typeof remplis>();
    for (const rempli of remplis) {
      parJour.set(rempli.dayIndex, [...(parJour.get(rempli.dayIndex) ?? []), rempli]);
    }
    for (const [jour, liste] of parJour) {
      if (liste.some((rempli) => rempli.poi.moment === 'journee')) {
        expect(liste, `jour ${jour}`).toHaveLength(1);
      }
    }
  });

  it('ne dépasse pas ce qu’une journée tient', () => {
    const heuresParJour = new Map<number, { heures: number; nombre: number }>();
    for (const rempli of remplis) {
      const actuel = heuresParJour.get(rempli.dayIndex) ?? { heures: 0, nombre: 0 };
      heuresParJour.set(rempli.dayIndex, {
        heures: actuel.heures + (rempli.poi.dureeHeures ?? 0),
        nombre: actuel.nombre + 1,
      });
    }
    for (const [jour, { heures, nombre }] of heuresParJour) {
      // Une seule activité longue peut dépasser : elle occupe alors la journée.
      if (nombre > 1) {
        expect(heures, `jour ${jour} : ${heures} h`).toBeLessThanOrEqual(HEURES_PAR_JOUR);
      }
    }
  });

  it('ne propose pas deux fois la même activité', () => {
    const vues = remplis.map((rempli) => rempli.poi.id);
    expect(new Set(vues).size).toBe(vues.length);
  });

  it('reprend le prix de l’activité dans le budget du créneau', () => {
    for (const rempli of remplis) {
      expect(rempli.costCents, rempli.poi.name).toBe(rempli.poi.prixCents);
    }
  });

  it('dit d’où vient le lieu, sans prétendre qu’il sort de Wikipédia', () => {
    for (const rempli of remplis) {
      expect(rempli.reason, rempli.poi.name).toContain('carnet d’activités');
      expect(rempli.reason, rempli.poi.name).not.toContain('Wikipédia');
      expect(rempli.reason, rempli.poi.name).not.toContain('OpenStreetMap');
    }
  });
});

describe('les règles, une par une', () => {
  const lieu = (surcharge: Partial<Poi>): Poi => ({
    id: 'activite:x/a',
    name: 'Lieu',
    lat: -8.5,
    lng: 115.2,
    category: 'monument',
    axis: 'culture',
    label: 'Monument',
    ...surcharge,
  });

  it('lit le moment d’une heure', () => {
    expect(momentDeLHeure('09:00')).toBe('matin');
    expect(momentDeLHeure('11:59')).toBe('matin');
    expect(momentDeLHeure('14:30')).toBe('apres-midi');
    expect(momentDeLHeure('18:00')).toBe('soir');
    expect(momentDeLHeure('21:15')).toBe('soir');
    expect(momentDeLHeure(null)).toBeUndefined();
    expect(momentDeLHeure('bientôt')).toBeUndefined();
  });

  it('laisse passer ce dont on ne sait rien', () => {
    // Un musée relevé sur OSM n'a pas d'horaire : il ne doit pas être écarté
    // pour autant.
    expect(momentCompatible(undefined, 'soir')).toBe(true);
    expect(momentCompatible('soir', undefined)).toBe(true);
  });

  it('ne fait partir une excursion à la journée que le matin, et tôt', () => {
    expect(accorderAuCreneau('journee', 'matin')).toEqual({ heure: '08:00' });
    expect(momentCompatible('journee', 'apres-midi')).toBe(false);
    expect(momentCompatible('journee', 'soir')).toBe(false);
  });

  it('décale une activité du soir sur le créneau de l’après-midi', () => {
    expect(accorderAuCreneau('soir', 'apres-midi')).toEqual({ heure: '17:30' });
    expect(accorderAuCreneau('soir', 'soir')).toEqual({});
    // Jamais le matin : on ne décale pas un coucher de soleil de dix heures.
    expect(accorderAuCreneau('soir', 'matin')).toBeNull();
    expect(accorderAuCreneau('matin', 'apres-midi')).toBeNull();
  });

  it('préfère un trou à une activité du mauvais moment', () => {
    // Un seul lieu « culture », et il se fait le soir : le créneau du matin
    // reste vide. C'est la règle du moteur depuis le début — un trou est plus
    // honnête qu'un remplissage à côté de la plaque.
    const remplis = fillItinerary({
      slots: [{ dayIndex: 1, position: 1, axis: 'culture', startTime: '09:30' }],
      places: [lieu({ moment: 'soir' })],
    });
    expect(remplis).toEqual([]);
  });

  describe('une excursion à la journée', () => {
    const MATIN = { dayIndex: 1, position: 1, axis: 'nature', startTime: '09:30' } as const;
    const APRES_MIDI = { dayIndex: 1, position: 2, axis: 'culture', startTime: '14:30' } as const;
    const ile = lieu({ id: 'activite:x/ile', axis: 'nature', moment: 'journee', dureeHeures: 11 });
    const jardin = lieu({ id: 'activite:x/jardin', axis: 'nature', moment: 'matin', dureeHeures: 2 });
    const temple = lieu({ id: 'activite:x/temple', moment: 'apres-midi', dureeHeures: 2 });
    const poses = (...arguments_: Parameters<typeof fillItinerary>) =>
      fillItinerary(...arguments_).map((rempli) => `${rempli.dayIndex} ${rempli.poi.id.slice('activite:x/'.length)}`);

    it('n’admet rien après elle', () => {
      const avis = { [ile.id]: { pour: 2, contre: 0 } };
      expect(poses({ slots: [MATIN, APRES_MIDI], places: [ile, temple], avis })).toEqual(['1 ile']);
    });

    it('ne prend pas la place de deux visites, sauf si le groupe la réclame', () => {
      const places = [ile, jardin, temple];
      expect(poses({ slots: [MATIN, APRES_MIDI], places })).toEqual(['1 jardin', '1 temple']);
      expect(poses({ slots: [MATIN, APRES_MIDI], places, avis: { [ile.id]: { pour: 1, contre: 0 } } })).toEqual(['1 ile']);
    });

    it('vaut mieux qu’une journée vide', () => {
      expect(poses({ slots: [MATIN, APRES_MIDI], places: [ile] })).toEqual(['1 ile']);
    });

    it('passe d’abord sur la journée qu’on lui a gardée entière', () => {
      // Le deuxième jour n'a qu'un créneau, le matin : il attendait l'île,
      // même si le jardin est mieux classé et le premier jour servi avant.
      const slots = [MATIN, APRES_MIDI, { ...MATIN, dayIndex: 2 }];
      expect(poses({ slots, places: [jardin, ile, temple] })).toEqual(['1 jardin', '1 temple', '2 ile']);
    });

    it('ne part ni le matin du départ, ni le jour où quelqu’un a déjà prévu le sien', () => {
      const courte = { ...ile, dureeHeures: 2 };
      expect(poses({ slots: [{ ...MATIN, limite: '11:30' }], places: [courte] })).toEqual([]);
      expect(poses({ slots: [{ ...MATIN, occupe: true }], places: [courte] })).toEqual([]);
      expect(poses({ slots: [MATIN], places: [courte] })).toEqual(['1 ile']);
    });
  });

  it('finit avant de rendre les clés', () => {
    // De neuf heures et demie à onze heures et demie, une visite de deux
    // heures tient ; une de quatre heures ferait rater l'avion.
    const slot = { dayIndex: 4, position: 1, axis: 'culture', startTime: '09:30', limite: '11:30' } as const;
    const longue = lieu({ id: 'activite:x/longue', moment: 'matin', dureeHeures: 4 });
    const breve = lieu({ id: 'activite:x/breve', moment: 'matin', dureeHeures: 2 });
    expect(fillItinerary({ slots: [slot], places: [longue, breve] }).map((rempli) => rempli.poi.id)).toEqual([breve.id]);
    // Partie à l'aube, la même visite de quatre heures est finie à temps.
    const aube = { ...longue, heure: '06:00' };
    expect(fillItinerary({ slots: [slot], places: [aube] })[0]).toMatchObject({ heureConseillee: '06:00' });
  });

  it('donne à un lever de soleil l’heure du soleil', () => {
    const lever = lieu({ moment: 'matin', dureeHeures: 3, heure: '06:00' });
    const [rempli] = fillItinerary({
      slots: [{ dayIndex: 1, position: 1, axis: 'culture', startTime: '09:30' }],
      places: [lever],
    });
    expect(rempli?.heureConseillee).toBe('06:00');
  });

  it('suit l’ordre du carnet, et le carnet avant un point plus proche d’OpenStreetMap', () => {
    // Le Colisée est le premier du carnet ; la villa voisine a une photo et
    // un article, mais personne ne l'a choisie pour ce séjour.
    const villa = lieu({ id: 'node/1', name: 'Villa', imageUrl: 'villa.jpg', extract: 'Une villa.' });
    const forum = lieu({ id: 'activite:x/forum', name: 'Aaa', moment: 'matin' });
    const colisee = lieu({ id: 'activite:x/colisee', name: 'Zzz', moment: 'matin' });
    const [rempli] = fillItinerary({
      slots: [{ dayIndex: 1, position: 1, axis: 'culture', startTime: '09:30' }],
      places: [villa, colisee, forum],
    });
    expect(rempli?.poi.id).toBe(colisee.id);
  });

  it('n’empile pas une activité longue sur une journée déjà chargée', () => {
    const remplis = fillItinerary({
      slots: [
        { dayIndex: 1, position: 1, axis: 'culture', startTime: '09:00' },
        { dayIndex: 1, position: 2, axis: 'adventure', startTime: '14:00' },
      ],
      places: [
        lieu({ id: 'activite:x/musee', moment: 'matin', dureeHeures: 4 }),
        lieu({ id: 'activite:x/rando', axis: 'adventure', moment: 'apres-midi', dureeHeures: 7 }),
      ],
    });
    // 4 h + 7 h dépasseraient les dix heures d'une journée.
    expect(remplis.map((rempli) => rempli.poi.id)).toEqual(['activite:x/musee']);
  });
});

describe('ce que le remplissage lit d’un programme', () => {
  const ligne = (position: number, surcharge: object) => ({
    position,
    kind: 'activity',
    axis: 'culture' as const,
    title: 'Musées et monuments',
    startTime: '09:30',
    ...surcharge,
  });

  it('ne touche qu’aux titres neutres', () => {
    const creneaux = creneauxAPourvoir({
      dayIndex: 2,
      items: [
        ligne(10, { title: 'Le Colisée' }),
        ligne(20, { kind: 'meal', axis: null, title: 'Déjeuner', startTime: '12:30' }),
        ligne(30, { startTime: '14:30' }),
      ],
    });
    expect(creneaux).toHaveLength(1);
    // Quelqu'un a déjà prévu le Colisée : pas d'excursion à la journée.
    expect(creneaux[0]).toMatchObject({ dayIndex: 2, position: 30, startTime: '14:30', occupe: true });
  });

  it('sait que la remise des clés borne le matin du départ', () => {
    const [creneau] = creneauxAPourvoir({
      dayIndex: 4,
      items: [
        ligne(10, {}),
        ligne(20, { kind: 'checkout', axis: null, title: 'Libérer l’hébergement', startTime: '11:30' }),
        ligne(30, { kind: 'transit', axis: null, title: 'Départ', startTime: '13:00' }),
      ],
    });
    expect(creneau).toMatchObject({ limite: '11:30' });
    expect(creneau).not.toHaveProperty('occupe');
  });

  it('ne prend pas l’arrivée pour une limite : elle est derrière', () => {
    const [creneau] = creneauxAPourvoir({
      dayIndex: 1,
      items: [ligne(10, { kind: 'transit', axis: null, title: 'Arrivée', startTime: '14:00' }), ligne(20, { startTime: '16:30' })],
    });
    expect(creneau).not.toHaveProperty('limite');
  });

  it('donne au squelette les idées du carnet, celles du groupe devant', () => {
    const idees = ideesPourLeSejour(
      [
        { id: 'activite:x/a', axis: 'culture', moment: 'matin', dureeHeures: 2 },
        { id: 'activite:x/b', axis: 'food', moment: 'soir', dureeHeures: 3 },
        { id: 'activite:x/c', axis: 'nature', moment: 'journee', dureeHeures: 9 },
        { id: 'node/12', axis: 'nature' },
      ] as Poi[],
      { 'activite:x/a': { pour: 0, contre: 2 }, 'activite:x/c': { pour: 2, contre: 1 } },
    );
    // Le refusé n'y est plus, l'OpenStreetMap non plus, et le voulu passe devant.
    expect(idees).toEqual([
      { axis: 'nature', moment: 'journee', dureeHeures: 9, voulue: true },
      { axis: 'food', moment: 'soir', dureeHeures: 3 },
    ]);
  });
});
