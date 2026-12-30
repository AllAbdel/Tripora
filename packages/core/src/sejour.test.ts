import { describe, expect, it } from 'vitest';
import { accorderLeSejour, type CreneauDuSejour, type IdeePourLeSejour } from './sejour.js';
import { buildItinerary, type Itinerary } from './itinerary.js';
import {
  creneauxAPourvoir,
  fillItinerary,
  HEURES_PAR_JOUR,
  ideesPourLeSejour,
  type AvisDuGroupe,
  type FilledSlot,
} from './fill.js';
import { DESTINATIONS, findDestination } from './catalog/destinations.js';
import { poisDeLaDestination } from './catalog/activites.js';
import { groupWeights, normalizeWeights, PREFERENCE_AXES, type PreferenceAxis } from './preferences.js';
import type { MemberPreference, TripConstraints } from './types.js';

const envies = (jours: CreneauDuSejour[][]) => jours.map((jour) => jour.map((creneau) => creneau.axis));
const MATIN: IdeePourLeSejour = { axis: 'culture', moment: 'matin', dureeHeures: 2 };
const APRES_MIDI: IdeePourLeSejour = { axis: 'food', moment: 'apres-midi', dureeHeures: 2 };
const EXCURSION: IdeePourLeSejour = { axis: 'nature', moment: 'journee', dureeHeures: 9 };

describe('accorder le séjour aux idées', () => {
  it('compte une activité à l’arrivée et au départ, deux les autres jours', () => {
    const taille = (jours: number) =>
      accorderLeSejour({ jours, poids: { culture: 1, food: 1, nature: 1 }, reservations: [], idees: [] }).map((jour) => jour.length);
    expect(taille(1)).toEqual([2]);
    expect(taille(2)).toEqual([1, 1]);
    expect(taille(4)).toEqual([1, 2, 2, 1]);
  });

  it('met la visite du matin le matin, et celle de l’après-midi l’après-midi', () => {
    // Sans regarder les idées, « culture » et « food » alternaient au hasard,
    // et une fois sur deux aucune des deux ne trouvait sa place.
    const sejour = accorderLeSejour({
      jours: 4,
      poids: { culture: 1, food: 1 },
      reservations: [],
      idees: [MATIN, MATIN, MATIN, APRES_MIDI, APRES_MIDI, APRES_MIDI].map((idee) => ({ ...idee })),
    });
    expect(envies(sejour)).toEqual([['food'], ['culture', 'food'], ['culture', 'food'], ['culture']]);
  });

  it('garde une journée entière à une excursion, jamais celle de l’arrivée ni du départ', () => {
    // La seule idée « adventure » est l'excursion : son créneau est donc le sien.
    const excursion = { ...EXCURSION, axis: 'adventure' } as const;
    const sejour = accorderLeSejour({ jours: 5, poids: { culture: 1, food: 0.5 }, reservations: [], idees: [excursion, { ...MATIN }] });
    const jour = sejour.findIndex((creneaux) => creneaux.some(({ axis }) => axis === 'adventure'));
    expect(jour).toBeGreaterThan(0);
    expect(jour).toBeLessThan(4);
    expect(sejour[jour]).toHaveLength(1);
    // Un aller-retour n'a pas de journée pleine : l'excursion n'y tient pas.
    const deuxJours = accorderLeSejour({ jours: 2, poids: { nature: 1 }, reservations: [], idees: [EXCURSION] });
    expect(deuxJours.map((creneaux) => creneaux.length)).toEqual([1, 1]);
  });

  it('ne passe pas le séjour en excursions, et les espace', () => {
    const idees = Array.from({ length: 6 }, () => ({ ...EXCURSION }));
    const sejour = accorderLeSejour({
      jours: 8,
      poids: { nature: 1, culture: 0.6, food: 0.6 },
      reservations: [],
      idees: [...idees, ...Array.from({ length: 5 }, () => ({ ...MATIN })), ...Array.from({ length: 5 }, () => ({ ...APRES_MIDI }))],
    });
    const seules = sejour.slice(1, -1).map((creneaux) => creneaux.length === 1);
    expect(seules.filter(Boolean).length).toBeLessThanOrEqual(3);
    expect(seules.some((seule, jour) => seule && seules[jour + 1])).toBe(false);
  });

  it('sert d’abord une envie à chacun', () => {
    const reservations = [
      { axis: 'shopping', forUserId: 'a' },
      { axis: 'relax', forUserId: 'b' },
    ] as const;
    const sejour = accorderLeSejour({ jours: 2, poids: { culture: 1, shopping: 0.1, relax: 0.1 }, reservations, idees: [{ ...MATIN }] });
    expect(sejour.flat().map((creneau) => creneau.forUserId).sort()).toEqual(['a', 'b']);
  });

  it('commence par les envies que la ville sait servir quand la place manque', () => {
    // À quatre pour un week-end à Paris, l'envie de nature du deuxième prenait
    // le dernier créneau sans rien y mettre, et le marché du troisième sautait.
    const reservations = [
      { axis: 'nature', forUserId: 'a' },
      { axis: 'culture', forUserId: 'b' },
      { axis: 'food', forUserId: 'c' },
    ] as const;
    const poids = { nature: 1, culture: 1, food: 1 };
    const idees = [{ ...MATIN }, { ...APRES_MIDI }];
    const weekEnd = accorderLeSejour({ jours: 2, poids, reservations, idees });
    expect(weekEnd.flat().map(({ forUserId }) => forUserId)).toEqual(['c', 'b']);
    // Avec une journée de plus, tout le monde est servi.
    const troisJours = accorderLeSejour({ jours: 3, poids, reservations, idees });
    expect(new Set(troisJours.flat().flatMap(({ forUserId }) => forUserId ?? []))).toEqual(new Set(['a', 'b', 'c']));
  });

  it('fait une place à ce que le groupe réclame, même hors de ses envies', () => {
    const idees = [{ ...MATIN }, { ...MATIN }, { ...MATIN }, { axis: 'shopping', moment: 'matin', dureeHeures: 2, voulue: true }] as const;
    const sejour = accorderLeSejour({ jours: 3, poids: { culture: 1 }, reservations: [], idees });
    const voulu = sejour.flat().find(({ axis }) => axis === 'shopping');
    expect(voulu).toEqual({ axis: 'shopping' });
  });

  it('complète avec une idée que personne n’a demandée, et le dit', () => {
    const sejour = accorderLeSejour({ jours: 4, poids: { culture: 1 }, reservations: [], idees: [{ ...MATIN }, { ...APRES_MIDI }] });
    expect(sejour.flat().filter(({ axis }) => axis === 'food')).toEqual([{ axis: 'food', enPlus: 'idee' }]);
    // Du temps libre que personne n'a demandé n'est pas « une priorité du groupe ».
    expect(sejour.flat().filter(({ axis }) => axis === 'relax').every(({ enPlus }) => enPlus === 'pause')).toBe(true);
  });

  it('préfère une idée d’ici à un second titre neutre pour une envie déjà servie', () => {
    // Une semaine à New York laissait la High Line de côté et affichait
    // « Découverte culinaire » le lendemain du Chelsea Market.
    const sejour = accorderLeSejour({
      jours: 3,
      poids: { culture: 1, food: 0.66 },
      reservations: [],
      idees: [{ ...MATIN }, { ...APRES_MIDI }, { ...APRES_MIDI, axis: 'offbeat' }, { ...MATIN, axis: 'shopping' }],
    });
    expect(envies(sejour).flat().sort()).toEqual(['culture', 'food', 'offbeat', 'shopping']);
  });

  it('ne programme jamais ce que quelqu’un veut éviter et que personne ne demande', () => {
    const sejour = accorderLeSejour({
      jours: 6,
      poids: { culture: 1 },
      evitees: ['nightlife'],
      reservations: [],
      idees: [{ ...MATIN }, { axis: 'nightlife', moment: 'soir', dureeHeures: 3 }],
    });
    expect(envies(sejour).flat()).not.toContain('nightlife');
  });

  it('varie les titres quand la destination n’a plus d’idée', () => {
    for (const jours of [3, 4, 5, 7, 10, 14]) {
      const sejour = accorderLeSejour({ jours, poids: { culture: 1, food: 0.8, nature: 0.6 }, reservations: [], idees: [] });
      const suite = envies(sejour).flat();
      expect(new Set(suite).size, `${jours} j`).toBeGreaterThanOrEqual(3);
      expect(suite.filter((axis, rang) => axis === suite[rang + 1]), `${jours} j`).toEqual([]);
    }
  });

  it('garde du concret chaque jour, plutôt que deux belles journées puis des vides', () => {
    const sejour = accorderLeSejour({
      jours: 5,
      poids: { culture: 1, food: 1, nature: 0.2 },
      reservations: [],
      idees: [{ ...MATIN }, { ...MATIN }, { ...APRES_MIDI, axis: 'offbeat' }],
    });
    // Trois idées pour trois journées pleines : une chacune. « offbeat » n'a que la sienne.
    const pleines = sejour.slice(1, -1);
    expect(pleines.filter((creneaux) => creneaux.some(({ axis }) => axis === 'offbeat'))).toHaveLength(1);
    expect(pleines.every((creneaux) => creneaux.some(({ axis }) => axis === 'culture' || axis === 'offbeat'))).toBe(true);
  });

  it('laisse vides les journées d’un groupe sans envie, dans un lieu sans idée', () => {
    const sejour = accorderLeSejour({ jours: 3, poids: {}, evitees: ['relax'], reservations: [], idees: [] });
    expect(sejour).toEqual([[], [], []]);
  });
});

/** Le programme tel que l'écran le construit : le squelette, puis de vraies activités. */
function composer(
  destinationId: string,
  profils: readonly Partial<Record<PreferenceAxis, number>>[],
  jours: number,
  { avis = {}, avoid }: { avis?: Record<string, AvisDuGroupe>; avoid?: PreferenceAxis[] } = {},
): { plan: Itinerary; remplis: FilledSlot[]; creneaux: number } {
  const places = poisDeLaDestination(destinationId);
  const members: MemberPreference[] = profils.map((poids, rang) => ({
    userId: `m${rang}`,
    displayName: `Personne ${rang}`,
    weights: normalizeWeights(poids),
    budgetMaxCents: null,
    ...(avoid ? { avoid } : {}),
  }));
  const plan = buildItinerary({
    destination: findDestination(destinationId)!,
    constraints: {
      participants: members.length,
      origin: { name: 'Paris', lat: 48.8566, lng: 2.3522 },
      durationDays: jours,
      dateMode: 'month',
      month: 6,
      budgetPerPersonCents: 100_000,
      comfortLevel: 'mid',
    } as TripConstraints,
    members,
    idees: ideesPourLeSejour(places, avis),
  });
  const slots = plan.days.flatMap((jour) =>
    creneauxAPourvoir({ dayIndex: jour.dayIndex, items: jour.slots.map((slot) => ({ ...slot, axis: slot.axis ?? null })) }),
  );
  return { plan, creneaux: slots.length, remplis: fillItinerary({ slots, places, weights: groupWeights(members), avis }) };
}

const noms = ({ remplis }: { remplis: FilledSlot[] }) => remplis.map(({ poi }) => poi.name);

describe('de vrais programmes', () => {
  it('à Rome, quatre jours de culture passent par le Colisée et par le Vatican', () => {
    // Le point de départ : ni l'un ni l'autre n'y étaient, faute de matinée « culture ».
    const rome = composer('rome', [{ culture: 1, food: 0.66 }, { culture: 1 }], 4);
    expect(noms(rome)).toEqual(expect.arrayContaining(['Le Colisée et le Forum', 'Les musées du Vatican et la Sixtine']));
    expect(rome.remplis.length).toBeGreaterThanOrEqual(4);
  });

  it('pose ce que le groupe réclame, d’où que ça vienne', () => {
    const refuses = composer('lisbonne', [{ food: 1 }], 4);
    const reclame = composer('lisbonne', [{ food: 1 }], 4, { avis: { 'activite:lisbonne/sintra': { pour: 2, contre: 0 } } });
    expect(noms(refuses)).not.toContain('Sintra et le palais de Pena');
    const sintra = reclame.remplis.find(({ poi }) => poi.id === 'activite:lisbonne/sintra');
    expect(sintra).toMatchObject({ heureConseillee: '08:00' });
    expect(reclame.remplis.filter(({ dayIndex }) => dayIndex === sintra!.dayIndex)).toHaveLength(1);
  });

  it('ne pose pas ce que le groupe refuse', () => {
    const sans = composer('rome', [{ culture: 1 }], 4, { avis: { 'activite:rome/colisee': { pour: 0, contre: 1 } } });
    expect(noms(sans)).not.toContain('Le Colisée et le Forum');
  });

  it('réveille à l’aube pour ce qui se voit à l’aube', () => {
    const [taj] = composer('agra', [{ culture: 1 }], 4).remplis.filter(({ poi }) => poi.name.includes('lever du soleil'));
    expect(taj).toMatchObject({ heureConseillee: '06:00' });
  });

  it('respecte ce que quelqu’un veut éviter', () => {
    const { plan } = composer('bangkok', [{ culture: 1 }], 7, { avoid: ['nightlife', 'shopping'] });
    expect(plan.axes).not.toContain('nightlife');
    expect(plan.axes).not.toContain('shopping');
  });
});

describe('les 621 destinations du catalogue', () => {
  const PROFILS: Record<string, Partial<Record<PreferenceAxis, number>>[]> = {
    équilibré: [{ culture: 1, food: 0.66, nature: 0.66 }, { nature: 1, relax: 0.66 }, { food: 1, culture: 0.66 }, { relax: 1, shopping: 0.33 }],
    culture: [{ culture: 1, food: 0.66 }, { culture: 1, offbeat: 0.66 }],
    nature: [{ nature: 1, adventure: 0.66 }, { nature: 1, culture: 0.33 }],
  };

  it.each(Object.entries(PROFILS))('%s : chaque programme tient debout', (_, profil) => {
    const fautes: string[] = [];
    for (const { id } of DESTINATIONS) {
      for (const jours of [1, 2, 4, 7]) {
        const { plan, remplis } = composer(id, profil, jours);
        const ou = `${id}, ${jours} j`;
        if (plan.days.length !== jours) fautes.push(`${ou} : ${plan.days.length} journées`);
        if (new Set(remplis.map(({ poi }) => poi.id)).size !== remplis.length) fautes.push(`${ou} : deux fois la même activité`);
        for (const { dayIndex, slots } of plan.days) {
          const poses = remplis.filter((rempli) => rempli.dayIndex === dayIndex);
          const excursion = poses.some(({ poi }) => poi.moment === 'journee');
          const heures = poses.reduce((somme, { poi }) => somme + (poi.dureeHeures ?? 0), 0);
          if (!slots.some(({ kind }) => kind === 'activity')) fautes.push(`${ou}, jour ${dayIndex} : rien au programme`);
          if (excursion && poses.length > 1) fautes.push(`${ou}, jour ${dayIndex} : une excursion et autre chose`);
          if (excursion && jours > 1 && (dayIndex === 1 || dayIndex === jours)) fautes.push(`${ou}, jour ${dayIndex} : une excursion au bord du séjour`);
          if (poses.length > 1 && heures > HEURES_PAR_JOUR) fautes.push(`${ou}, jour ${dayIndex} : ${heures} h d’activités`);
        }
      }
    }
    expect(fautes).toEqual([]);
  });

  it('sert la première envie de chacun quand le séjour a la place', () => {
    const oublies = DESTINATIONS.filter(({ id }) => !composer(id, PROFILS['équilibré']!, 4).plan.everyoneServed);
    expect(oublies.map(({ id }) => id)).toEqual([]);
  });

  it('donne une vraie activité à deux créneaux sur trois, au lieu d’un', () => {
    // Le seuil garde le terrain gagné : 39 % (équilibré), 23 % (culture) et
    // 37 % (nature) avant que le squelette ne regarde le carnet.
    for (const [nom, profil] of Object.entries(PROFILS)) {
      let creneaux = 0;
      let poses = 0;
      for (const { id } of DESTINATIONS) {
        const programme = composer(id, profil, 4);
        creneaux += programme.creneaux;
        poses += programme.remplis.length;
      }
      expect(poses / creneaux, nom).toBeGreaterThan(0.64);
    }
  });

  it('tient une semaine à New York, sans journée de titres neutres', () => {
    // Neuf vraies activités sur douze créneaux avant que l'idée « en plus » ne
    // passe devant un second titre neutre, et un jour entier sans aucune.
    for (const [nom, profil] of Object.entries({ ...PROFILS, seul: [{ culture: 1, food: 0.66, nature: 0.66, relax: 0.66 }] })) {
      const { remplis } = composer('new-york', profil, 7);
      expect(remplis.length, nom).toBeGreaterThanOrEqual(10);
      expect(new Set(remplis.map(({ dayIndex }) => dayIndex)).size, nom).toBe(7);
    }
  });

  it('ne propose que des envies que le moteur connaît', () => {
    const { plan } = composer('bali', PROFILS['nature']!, 10);
    for (const axis of plan.axes) expect(PREFERENCE_AXES).toContain(axis);
  });
});
