import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  joursDuSejour,
  MONTHS_FR,
  normalizeWeights,
  sansDatesPerimees,
  type BudgetMode,
  type ComfortLevel,
  type Continent,
  type DateMode,
  type DatesDuTrip,
  type GroupType,
  type MemberPreference,
  type Place,
  type PreferenceAxis,
  type PreferenceWeights,
  type TripConstraints,
} from '@tripora/core';

export const STEPS = ['groupe', 'depart', 'destination', 'dates', 'budget', 'envies'] as const;
export type StepId = (typeof STEPS)[number];

export interface TripDraft {
  title: string;
  groupType: GroupType;
  participants: number;
  origin: Place | null;
  destinationMode: 'fixed' | 'suggest';
  destinationIds: string[];
  /** « Surprends-nous » : les continents où chercher. Vide : partout. */
  regions: Continent[];
  dateMode: DateMode;
  startDate: string | null;
  endDate: string | null;
  windowStart: string | null;
  windowEnd: string | null;
  month: number | null;
  durationDays: number;
  budgetMode: BudgetMode;
  budgetPerPersonCents: number | null;
  comfortLevel: ComfortLevel;
  /** Seuls les axes auxquels la personne a répondu figurent ici :
   *  « pas encore répondu » et « non merci » ne veulent pas dire la même chose. */
  weights: Partial<PreferenceWeights>;
  avoid: PreferenceAxis[];
}

interface DraftStore extends TripDraft {
  patch: (values: Partial<TripDraft>) => void;
  setWeight: (axis: PreferenceAxis, value: number) => void;
  toggleAvoid: (axis: PreferenceAxis) => void;
  toggleDestination: (id: string) => void;
  reset: () => void;
}

const EMPTY: TripDraft = {
  title: '',
  groupType: 'friends',
  participants: 4,
  origin: null,
  destinationMode: 'suggest',
  destinationIds: [],
  regions: [],
  dateMode: 'month',
  startDate: null,
  endDate: null,
  windowStart: null,
  windowEnd: null,
  month: null,
  durationDays: 4,
  budgetMode: 'max_per_person',
  budgetPerPersonCents: null,
  comfortLevel: 'budget',
  weights: {},
  avoid: [],
};

/**
 * Brouillon du voyage en cours de création.
 *
 * Conservé sur l'appareil : répondre à six écrans puis tout perdre parce qu'un
 * appel est arrivé est la meilleure façon de faire abandonner quelqu'un.
 */
export const useTripDraft = create<DraftStore>()(
  persist(
    (set) => ({
      ...EMPTY,
      patch: (values) => set(values),
      setWeight: (axis, value) =>
        set((state) => ({ weights: { ...state.weights, [axis]: value } })),
      toggleAvoid: (axis) =>
        set((state) => ({
          avoid: state.avoid.includes(axis)
            ? state.avoid.filter((entry) => entry !== axis)
            : [...state.avoid, axis],
        })),
      toggleDestination: (id) =>
        set((state) => ({
          destinationIds: state.destinationIds.includes(id)
            ? state.destinationIds.filter((entry) => entry !== id)
            : [...state.destinationIds, id],
        })),
      reset: () => set({ ...EMPTY, weights: {} }),
    }),
    { name: 'tripora.trip-draft', version: 1 },
  ),
);

/** Ce qui a été saisi pour dire quand : tous les modes à la fois, dont un seul compte. */
export type DatesSaisies = Pick<
  TripDraft,
  'dateMode' | 'startDate' | 'endDate' | 'windowStart' | 'windowEnd' | 'month' | 'durationDays'
>;

/** Au-delà, la base refuse le voyage. */
export const DUREE_MAX = 90;

/** Le début et la fin du mode choisi. « 0002-07-12 » est une année en train de s'écrire : rien encore. */
function bornes({ dateMode, startDate, endDate, windowStart, windowEnd }: DatesSaisies): [string | null, string | null] {
  const entiere = (date: string | null) => (date && date >= '2000' ? date : null);
  if (dateMode === 'exact') return [entiere(startDate), entiere(endDate)];
  if (dateMode === 'window') return [entiere(windowStart), entiere(windowEnd)];
  return [null, null];
}

/** Ce qui cloche dans les dates saisies, ou rien. */
export function erreurDeDates(dates: DatesSaisies): string | null {
  const [debut, fin] = bornes(dates);
  if (!debut || !fin) return null;
  if (fin < debut) return 'La fin ne peut pas précéder le début.';
  if (dates.dateMode === 'exact' && joursDuSejour(debut, fin) > DUREE_MAX) return 'Un voyage dure 90 jours au plus.';
  return null;
}

/** Le mode choisi a-t-il reçu tout ce qu'il demande ? */
export function datesCompletes(dates: DatesSaisies): boolean {
  if (dates.dateMode === 'month') return dates.month !== null;
  if (dates.dateMode === 'weekend') return true;
  const [debut, fin] = bornes(dates);
  return Boolean(debut && fin) && !erreurDeDates(dates);
}

/** Une étape est franchissable seulement si elle a reçu une vraie réponse. */
export function isStepComplete(step: StepId, draft: TripDraft): boolean {
  switch (step) {
    case 'groupe':
      return draft.participants >= 1;
    case 'depart':
      return draft.origin !== null;
    case 'destination':
      return draft.destinationMode === 'suggest' || draft.destinationIds.length > 0;
    case 'dates':
      return datesCompletes(draft);
    case 'budget':
      return draft.budgetMode === 'cheapest' || draft.budgetPerPersonCents !== null;
    case 'envies':
      // Au moins une envie : sans rien, il n'y a rien à optimiser.
      return Object.values(draft.weights).some((weight) => (weight ?? 0) > 0);
  }
}

/** Quand part-on : le mode choisi et ses seules dates, sans ce qui a été saisi dans les autres. */
export function datesDuBrouillon(
  draft: Pick<TripDraft, 'dateMode' | 'startDate' | 'endDate' | 'windowStart' | 'windowEnd' | 'month'>,
): DatesDuTrip {
  return sansDatesPerimees({
    dateMode: draft.dateMode,
    ...(draft.startDate ? { startDate: draft.startDate } : {}),
    ...(draft.endDate ? { endDate: draft.endDate } : {}),
    ...(draft.windowStart ? { windowStart: draft.windowStart } : {}),
    ...(draft.windowEnd ? { windowEnd: draft.windowEnd } : {}),
    ...(draft.month ? { month: draft.month } : {}),
  });
}

/** Traduit le brouillon en contraintes exploitables par le moteur. */
export function toConstraints(draft: TripDraft): TripConstraints | null {
  if (!draft.origin) return null;
  return {
    participants: draft.participants,
    origin: draft.origin,
    durationDays: draft.durationDays,
    ...datesDuBrouillon(draft),
    budgetMode: draft.budgetMode,
    budgetPerPersonCents: draft.budgetPerPersonCents,
    comfortLevel: draft.comfortLevel,
    groupType: draft.groupType,
    ...(draft.destinationMode === 'suggest' && draft.regions.length > 0
      ? { regions: draft.regions }
      : {}),
  };
}

/**
 * Les envies du créateur sont ses préférences de membre, pas celles du groupe.
 * Les axes sans réponse sont complétés à zéro : le moteur a besoin des huit.
 */
export function toMemberPreference(draft: TripDraft, userId: string): MemberPreference {
  return {
    userId,
    weights: normalizeWeights(draft.weights),
    budgetMaxCents: draft.budgetPerPersonCents,
    avoid: draft.avoid,
  };
}

/** Titre proposé automatiquement, modifiable : personne n'aime nommer un brouillon. */
export function suggestTitle(draft: TripDraft, destinationName?: string): string {
  if (draft.title.trim()) return draft.title.trim();
  if (destinationName) return `${destinationName} à ${draft.participants}`;
  const quand = draft.dateMode === 'month' && draft.month ? ` en ${MONTHS_FR[draft.month - 1]}` : '';
  return `${draft.durationDays} jours${quand}`;
}

/** Réexport pour l'interface : la liste vit dans le moteur, qui s'en sert aussi. */
export { MONTHS_FR as MONTHS } from '@tripora/core';
