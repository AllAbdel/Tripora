import { CalendarDays, CalendarRange, CalendarSearch, Sun } from 'lucide-react';
import { dateDeLaJournee, dateDuJour, joursDuSejour, type DateMode, type Place } from '@tripora/core';
import { OptionCard } from '@/components/ui/OptionCard';
import { Chip } from '@/components/ui/Chip';
import { Field, TextInput } from '@/components/ui/Field';
import { NumberStepper } from '@/components/ui/NumberStepper';
import { CePendant, OccasionsDePartir } from '@/components/OccasionsDePartir';
import { datesCompletes, DUREE_MAX, erreurDeDates, MONTHS, type DatesSaisies } from '@/stores/tripDraft';

const MODES: { value: DateMode; label: string; description: string; icon: typeof Sun }[] = [
  {
    value: 'month',
    label: 'Un mois, sans plus de précision',
    description: 'Le plus souple, et souvent le moins cher.',
    icon: CalendarSearch,
  },
  {
    value: 'window',
    label: 'Entre deux dates',
    description: 'Tripora cherchera la période la moins chère dans cette fenêtre.',
    icon: CalendarRange,
  },
  {
    value: 'exact',
    label: 'Des dates précises',
    description: 'Vous savez déjà quand vous partez.',
    icon: CalendarDays,
  },
  {
    value: 'weekend',
    label: 'Un week-end',
    description: 'Du vendredi soir au dimanche.',
    icon: Sun,
  },
];

/**
 * Quand part-on : un mois, une fenêtre, des dates précises ou un week-end.
 *
 * Le même choix à la création et dans « Modifier le voyage ». Il n'y était
 * qu'à la création : un groupe qui décalait son départ d'une semaine devait
 * recommencer son voyage.
 */
export function ChoixDesDates({
  valeur,
  onChange,
  origin,
  familles = false,
  dureeMax = 30,
  occasionsRepliees = false,
}: {
  valeur: DatesSaisies;
  onChange: (valeurs: Partial<DatesSaisies>) => void;
  /** La ville de départ : ses ponts, ses vacances, ses jours fériés. */
  origin: Place | null;
  /** Un groupe familial : les vacances scolaires passent devant les ponts. */
  familles?: boolean;
  dureeMax?: number;
  /** Les ponts et les vacances sur une ligne à déplier, pour garder « Enregistrer » à portée. */
  occasionsRepliees?: boolean;
}) {
  const { dateMode, month, startDate, endDate, windowStart, windowEnd, durationDays } = valeur;
  const today = dateDuJour();
  const erreur = erreurDeDates(valeur);
  const bornees = datesCompletes(valeur);

  /** Des dates précises fixent la durée. */
  const preciser = (dates: Partial<DatesSaisies>) => {
    const { startDate: du, endDate: au } = { ...valeur, ...dates };
    const jours = du && au ? joursDuSejour(du, au) : 0;
    onChange({ ...dates, ...(jours >= 1 && jours <= DUREE_MAX ? { durationDays: jours } : {}) });
  };

  /** Comme dans un agenda : déplacer le départ emmène le retour ; changer le retour change la durée. */
  const partirLe = (du: string | null) => {
    const jours = startDate && endDate ? joursDuSejour(startDate, endDate) : 0;
    const retour = du && jours >= 1 ? dateDeLaJournee({ dateMode: 'exact', startDate: du }, jours) : undefined;
    preciser({ startDate: du, ...(retour ? { endDate: retour } : {}) });
  };

  const changerDeMode = (mode: DateMode) => {
    if (mode === 'exact') preciser({ dateMode: mode });
    else onChange({ dateMode: mode, ...(mode === 'weekend' ? { durationDays: 3 } : {}) });
  };

  return (
    <div className="space-y-5">
      <div data-guide="quand" className="grid grid-cols-1 gap-2.5 lg:grid-cols-2" role="radiogroup" aria-label="Quand partez-vous ?">
        {MODES.map(({ value, label, description, icon: Icon }) => (
          <OptionCard
            key={value}
            selected={dateMode === value}
            onSelect={() => changerDeMode(value)}
            icon={<Icon className="size-5" aria-hidden />}
            title={label}
            description={description}
          />
        ))}
      </div>

      {dateMode === 'month' && (
        <div data-guide="dates" className="animate-rise space-y-2">
          <p className="text-sm font-semibold">Quel mois ?</p>
          <div className="flex flex-wrap gap-2">
            {MONTHS.map((name, index) => (
              <Chip key={name} selected={month === index + 1} onClick={() => onChange({ month: index + 1 })}>
                {name}
              </Chip>
            ))}
          </div>
        </div>
      )}

      {dateMode === 'window' && (
        <div data-guide="dates" className="animate-rise grid grid-cols-2 gap-3">
          <Field label="À partir du">
            <TextInput
              type="date"
              min={today}
              value={windowStart ?? ''}
              onChange={(event) => onChange({ windowStart: event.target.value || null })}
            />
          </Field>
          <Field label="Jusqu’au">
            <TextInput
              type="date"
              min={windowStart ?? today}
              value={windowEnd ?? ''}
              onChange={(event) => onChange({ windowEnd: event.target.value || null })}
            />
          </Field>
        </div>
      )}

      {dateMode === 'exact' && (
        <div data-guide="dates" className="animate-rise grid grid-cols-2 gap-3">
          <Field label="Date de départ">
            <TextInput
              type="date"
              min={today}
              value={startDate ?? ''}
              onChange={(event) => partirLe(event.target.value || null)}
            />
          </Field>
          <Field label="Date de retour">
            <TextInput
              type="date"
              min={startDate ?? today}
              value={endDate ?? ''}
              onChange={(event) => preciser({ endDate: event.target.value || null })}
            />
          </Field>
        </div>
      )}

      {erreur && (
        <p role="alert" className="-mt-2 text-sm text-red-700 dark:text-red-300">
          {erreur}
        </p>
      )}

      {bornees && dateMode === 'exact' && (
        <p className="text-muted -mt-2 text-sm">{`${durationDays} jour${durationDays > 1 ? 's' : ''}`}</p>
      )}
      {bornees && dateMode === 'exact' && <CePendant debut={startDate!} fin={endDate!} origin={origin} />}
      {bornees && dateMode === 'window' && <CePendant debut={windowStart!} fin={windowEnd!} origin={origin} />}

      {dateMode !== 'exact' && (
        <NumberStepper
          label="Durée du séjour"
          value={durationDays}
          min={1}
          max={dureeMax}
          suffix={durationDays > 1 ? 'jours' : 'jour'}
          onChange={(value) => onChange({ durationDays: value })}
        />
      )}

      {/* Les ponts et les vacances : un appui, et les dates sont posées. Les
          grandes vacances ne se prennent pas en entier — elles deviennent une
          fenêtre, dans laquelle Tripora cherche la période la moins chère. */}
      <OccasionsDePartir
        origin={origin}
        familles={familles}
        repliees={occasionsRepliees}
        onChoisir={(occasion) =>
          occasion.jours > 16
            ? onChange({ dateMode: 'window', windowStart: occasion.debut, windowEnd: occasion.fin })
            : onChange({
                dateMode: 'exact',
                startDate: occasion.debut,
                endDate: occasion.fin,
                durationDays: occasion.jours,
              })
        }
      />
    </div>
  );
}
