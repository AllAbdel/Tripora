import type { MomentDeLaJournee } from './places.js';
import { PREFERENCE_AXES, type PreferenceAxis } from './preferences.js';

/**
 * Accorder le squelette du séjour à ce que la destination propose vraiment.
 *
 * `buildItinerary` répartissait les envies du groupe sans regarder le carnet
 * d'activités : à Rome, les après-midi étaient « culture » et les matinées
 * « découverte culinaire », alors que le Colisée, le Vatican et le Panthéon se
 * visitent le matin. Le remplissage respectait le moment de chaque lieu — à
 * raison — et n'en posait donc presque aucun. Mesuré sur les 621 destinations,
 * un créneau sur trois seulement recevait une vraie activité.
 *
 * Ici, on choisit d'abord les idées, puis on leur fait une place :
 *
 *  1. **une envie garantie par personne**, en commençant par celles que la
 *     destination sait servir : un week-end n'a pas la place de toutes. Puis
 *     ce que le groupe a réclamé dans « À faire », quelle qu'en soit l'envie ;
 *  2. **le reste au prorata des envies**, et une envie qui a encore une vraie
 *     idée à offrir passe devant une envie qui n'aurait qu'un titre neutre.
 *     Quand elles n'ont plus d'idée, une activité que personne n'a demandée —
 *     ni refusée — vaut mieux qu'un second « Découverte culinaire » ;
 *  3. **chaque idée à son moment** : une excursion prend sa journée entière,
 *     une visite du matin un matin, et ce qui précède un départ reste court ;
 *  4. **du concret chaque jour** quand il y a de quoi, plutôt que deux belles
 *     journées pleines suivies de trois journées vides.
 *
 * Le squelette ne nomme toujours aucun lieu. Il s'arrange seulement pour que
 * chaque créneau puisse en recevoir un.
 */

/** Ce que le squelette a besoin de savoir d'une idée. Un `Poi` en est une. */
export interface IdeePourLeSejour {
  axis: PreferenceAxis;
  moment?: MomentDeLaJournee | undefined;
  dureeHeures?: number | undefined;
  /** Le groupe l'a réclamée dans « À faire » : elle passe devant toutes les autres. */
  voulue?: boolean | undefined;
}

/** Un créneau à servir : une envie, et la personne pour qui il est réservé s'il y en a une. */
export interface CreneauDuSejour {
  axis: PreferenceAxis;
  forUserId?: string;
  /** Personne ne l'avait demandé : une idée d'ici en plus des envies du groupe, ou une pause. */
  enPlus?: 'idee' | 'pause';
}

/** Au-delà, une activité prend sa journée, même si elle commence seulement le matin. */
const JOURNEE_ENTIERE = 7;
/** Ce que laisse le matin du départ, de 9 h 30 à la remise des clés. */
export const HEURES_AVANT_LE_DEPART = 2;
/** Ce que laisse l'après-midi de l'arrivée, de 16 h 30 au dîner. */
export const HEURES_APRES_L_ARRIVEE = 3.5;
/** Un créneau sans idée derrière lui vaut moins qu'un créneau qui en a une. */
const SANS_IDEE = 0.4;
/** Ce que pèse une envie que personne n'a demandée ni refusée : après toutes les autres. */
const EN_PLUS = 0.06;
/** Un titre neutre pour une envie déjà servie, une excursion de trop : une fois les autres idées épuisées. */
const EN_DERNIER = 0.1;
/** Un peu de temps libre a sa place dans tous les séjours. */
const TEMPS_LIBRE = 0.1;
/** Passé la moitié des journées en excursion, on ne verrait plus la ville. */
const PART_DES_EXCURSIONS = 0.5;

type Place = 'journee' | 'matin' | 'apres-midi' | 'libre';

interface Choix extends CreneauDuSejour {
  place: Place;
  /** Trop longue pour le matin du départ ou l'après-midi de l'arrivée. */
  longue: boolean;
  concret: boolean;
}

function placeDe(idee: IdeePourLeSejour): Place {
  if (idee.moment === 'journee' || (idee.dureeHeures ?? 0) >= JOURNEE_ENTIERE) return 'journee';
  if (idee.moment === 'matin') return 'matin';
  if (idee.moment === 'apres-midi' || idee.moment === 'soir') return 'apres-midi';
  return 'libre';
}

function estLongue(idee: IdeePourLeSejour): boolean {
  const heures = idee.dureeHeures ?? 0;
  if (idee.moment === 'matin') return heures > HEURES_AVANT_LE_DEPART;
  // Une sortie du soir commence à 17 h 30 : elle tient le jour de l'arrivée.
  return idee.moment === 'apres-midi' && heures > HEURES_APRES_L_ARRIVEE;
}

export function accorderLeSejour({
  jours,
  poids,
  evitees = [],
  reservations,
  idees,
}: {
  jours: number;
  /** Ce que pèse chaque envie du groupe dans cette destination. */
  poids: Partial<Record<PreferenceAxis, number>>;
  /** Les envies que quelqu'un veut éviter et que personne ne demande : jamais programmées. */
  evitees?: readonly PreferenceAxis[];
  /** Une envie garantie par personne, dans l'ordre où on les sert. */
  reservations: readonly CreneauDuSejour[];
  /** Les idées de la destination, de la plus marquante à la moins marquante. */
  idees: readonly IdeePourLeSejour[];
}): CreneauDuSejour[][] {
  const court = jours === 1;
  const pleines = court ? 1 : Math.max(0, jours - 2);
  const bord = court ? 0 : 1;
  const total = 2 * pleines + 2 * bord;

  const restantes = new Map<PreferenceAxis, IdeePourLeSejour[]>(
    PREFERENCE_AXES.map((axis) => [axis, idees.filter((idee) => idee.axis === axis)]),
  );
  const servies = new Map<PreferenceAxis, number>();
  const neutres = new Map<PreferenceAxis, number>();
  const choisis: Choix[] = [];

  /** Le séjour tient-il encore si on y ajoute ce choix ? */
  const tient = (ajout: Pick<Choix, 'place' | 'longue'>): boolean => {
    const tous = [...choisis, ajout];
    const compter = (place: Place, longues = false) =>
      tous.filter((choix) => choix.place === place && (!longues || choix.longue)).length;
    const demies = pleines - compter('journee');
    return (
      demies >= 0 &&
      tous.length + compter('journee') <= total &&
      compter('matin', true) <= demies &&
      compter('matin') <= demies + bord &&
      compter('apres-midi', true) <= demies &&
      compter('apres-midi') <= demies + bord
    );
  };

  const prochaineIdee = (axis: PreferenceAxis): IdeePourLeSejour | undefined =>
    restantes.get(axis)!.find((idee) => tient({ place: placeDe(idee), longue: estLongue(idee) }));

  const retenir = (axis: PreferenceAxis, idee: IdeePourLeSejour | undefined, forUserId?: string): void => {
    if (idee) restantes.set(axis, restantes.get(axis)!.filter((autre) => autre !== idee));
    servies.set(axis, (servies.get(axis) ?? 0) + 1);
    if (!idee) neutres.set(axis, (neutres.get(axis) ?? 0) + 1);
    choisis.push({
      axis,
      // Une sortie du soir sans lieu précis reste une sortie du soir : jamais le matin.
      place: idee ? placeDe(idee) : axis === 'nightlife' ? 'apres-midi' : 'libre',
      longue: idee ? estLongue(idee) : false,
      concret: idee !== undefined,
      ...(forUserId ? { forUserId } : {}),
      ...(!forUserId && !((poids[axis] ?? 0) > 0) && !idee?.voulue ? { enPlus: idee ? 'idee' : 'pause' } : {}),
    });
  };

  const placesPrises = () => choisis.length + choisis.filter((choix) => choix.place === 'journee').length;

  const servable = ({ axis }: CreneauDuSejour): boolean => prochaineIdee(axis) !== undefined;
  for (const { axis, forUserId } of [...reservations.filter(servable), ...reservations.filter((envie) => !servable(envie))]) {
    if (placesPrises() >= total) break;
    retenir(axis, prochaineIdee(axis), forUserId);
  }
  for (const idee of idees) {
    if (idee.voulue && restantes.get(idee.axis)!.includes(idee) && tient({ place: placeDe(idee), longue: estLongue(idee) })) {
      retenir(idee.axis, idee);
    }
  }

  /** Ce que vaut une vraie idée de plus pour cette envie. */
  const noteDeLIdee = (axis: PreferenceAxis, idee: IdeePourLeSejour): number => {
    const excursions = choisis.filter((choix) => choix.place === 'journee').length;
    const deTrop = placeDe(idee) === 'journee' && excursions >= Math.ceil(pleines * PART_DES_EXCURSIONS);
    return ((poids[axis] || EN_PLUS) / ((servies.get(axis) ?? 0) + 1)) * (deTrop ? SANS_IDEE * EN_DERNIER : 1);
  };
  /** Ce que vaut un titre neutre : de moins en moins, il ne se répète pas. */
  const noteDuNeutre = (axis: PreferenceAxis): number => {
    // Les soirées ont déjà leur créneau, à 22 h 30, quand le groupe aime sortir.
    if (axis === 'nightlife') return 0;
    const poidsDuNeutre = axis === 'relax' ? Math.max(poids.relax ?? 0, TEMPS_LIBRE) : (poids[axis] ?? 0);
    const servie = servies.get(axis) ?? 0;
    return (poidsDuNeutre * SANS_IDEE * (servie > 0 ? EN_DERNIER : 1)) / (servie + 1) / (1 + (neutres.get(axis) ?? 0)) ** 2;
  };

  const possibles = PREFERENCE_AXES.filter((axis) => !evitees.includes(axis));
  while (placesPrises() < total) {
    let meilleur: { axis: PreferenceAxis; idee: IdeePourLeSejour | undefined; note: number } | null = null;
    for (const axis of possibles) {
      const idee = prochaineIdee(axis);
      const note = idee ? noteDeLIdee(axis, idee) : noteDuNeutre(axis);
      if (note > (meilleur?.note ?? 0)) meilleur = { axis, idee, note };
    }
    if (!meilleur) break;
    retenir(meilleur.axis, meilleur.idee);
  }

  return varier(ranger(choisis, pleines, bord), bord);
}

/** Les choix à leur place : l'arrivée, les journées pleines, le départ. */
function ranger(choisis: readonly Choix[], pleines: number, bord: number): Choix[][] {
  const excursions = choisis.filter((choix) => choix.place === 'journee');
  const matins = choisis.filter((choix) => choix.place === 'matin');
  const apremidis = choisis.filter((choix) => choix.place === 'apres-midi');
  // Ce qui se fait à toute heure bouche les trous : d'abord les vraies idées.
  const libres = choisis.filter((choix) => choix.place === 'libre').sort((a, b) => Number(b.concret) - Number(a.concret));
  const demies = pleines - excursions.length;

  /** Le bord d'un séjour prend une idée courte quand les journées pleines sont déjà servies. */
  const auBord = (liste: Choix[]): Choix | undefined => {
    const courte = liste.findLastIndex((choix) => !choix.longue);
    const deTrop = liste.length > demies || matins.length + apremidis.length > demies;
    if (courte >= 0 && (deTrop || libres.length === 0)) return liste.splice(courte, 1)[0];
    return libres.pop() ?? (courte >= 0 ? liste.splice(courte, 1)[0] : undefined);
  };
  const depart = bord ? auBord(matins) : undefined;
  const arrivee = bord ? auBord(apremidis) : undefined;

  // Les matinées servies par le début, les après-midi par la fin : tant qu'il
  // y a moins d'idées que de journées, chacune en reçoit une.
  const journees: Choix[][] = Array.from({ length: demies }, (_, jour) => {
    const matin = matins[jour] ?? libres.shift();
    return matin ? [matin] : [];
  });
  for (let jour = demies - 1; jour >= 0; jour -= 1) {
    const apremidi = apremidis[demies - 1 - jour] ?? libres.shift();
    if (apremidi) journees[jour]!.push(apremidi);
  }
  // En alternant les deux bouts, on ne met pas toutes les matinées d'abord.
  const alternees: Choix[][] = [];
  for (let debut = 0, fin = demies - 1; debut <= fin; debut += 1, fin -= 1) {
    alternees.push(journees[debut]!);
    if (fin > debut) alternees.push(journees[fin]!);
  }

  // Les excursions à intervalles réguliers : jamais deux de suite quand on peut l'éviter.
  const milieu: Choix[][] = [];
  const joursDExcursion = new Set(excursions.map((_, rang) => Math.round(((rang + 0.5) * pleines) / excursions.length - 0.5)));
  let excursion = 0;
  for (let jour = 0; jour < pleines; jour += 1) {
    milieu.push(joursDExcursion.has(jour) ? [excursions[excursion++]!] : alternees.shift()!);
  }
  return [...(arrivee ? [[arrivee]] : bord ? [[]] : []), ...milieu, ...(depart ? [[depart]] : bord ? [[]] : [])];
}

/** Une place du séjour : son moment, et si elle touche l'arrivée ou le départ. */
interface Emplacement {
  jour: number;
  moment: Place;
  bord: boolean;
}

/**
 * Deux fois la même chose d'affilée donne l'impression d'un programme
 * paresseux — surtout deux titres neutres, « Découverte culinaire » le matin
 * puis l'après-midi. On échange deux créneaux tant que ça améliore la suite,
 * sans jamais sortir une idée de son moment ni vider une journée de son
 * concret. Deux vraies visites de la même envie se suivent moins mal : le
 * Colisée puis la galerie Borghèse restent deux choses différentes.
 */
function varier(journees: readonly Choix[][], bord: number): CreneauDuSejour[][] {
  const suite = journees.flat();
  const places = journees.flatMap((journee, jour): Emplacement[] => {
    const arrivee = bord > 0 && jour === 0;
    const depart = bord > 0 && jour === journees.length - 1;
    return journee.map((choix, rang) => ({
      jour,
      moment: arrivee ? 'apres-midi' : depart ? 'matin' : journee.length === 2 ? (rang === 0 ? 'matin' : 'apres-midi') : choix.place,
      bord: arrivee || depart,
    }));
  });
  const convient = (choix: Choix, place: Emplacement): boolean =>
    (choix.place === place.moment || (choix.place === 'libre' && place.moment !== 'journee')) && !(choix.longue && place.bord);
  const defauts = (): number => {
    let total = 0;
    const concrets = new Map<number, boolean>();
    suite.forEach((choix, i) => {
      const avant = suite[i - 1];
      if (avant?.axis === choix.axis) total += avant.concret && choix.concret ? 1 : 3;
      concrets.set(places[i]!.jour, choix.concret || (concrets.get(places[i]!.jour) ?? false));
    });
    for (const concret of concrets.values()) if (!concret) total += 4;
    return total;
  };
  const echanger = (i: number, j: number) => ([suite[i], suite[j]] = [suite[j]!, suite[i]!]);

  let actuel = defauts();
  for (let mieux = true; mieux && actuel > 0; ) {
    mieux = false;
    for (let i = 0; i < suite.length; i += 1) {
      for (let j = i + 1; j < suite.length; j += 1) {
        if (suite[i]!.axis === suite[j]!.axis && suite[i]!.concret === suite[j]!.concret) continue;
        if (!convient(suite[i]!, places[j]!) || !convient(suite[j]!, places[i]!)) continue;
        echanger(i, j);
        const apres = defauts();
        if (apres < actuel) {
          actuel = apres;
          mieux = true;
        } else echanger(i, j);
      }
    }
  }

  let curseur = 0;
  return journees.map((journee) =>
    suite.slice(curseur, (curseur += journee.length)).map(({ axis, forUserId, enPlus }) => ({
      axis,
      ...(forUserId ? { forUserId } : {}),
      ...(enPlus ? { enPlus } : {}),
    })),
  );
}
