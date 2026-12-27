import { useQuery } from '@tanstack/react-query';
import { DUREE_LONGUE } from '@/lib/cache';
import { Droplets, Wind } from 'lucide-react';
import {
  climateFor,
  climateFromSeries,
  convertirTemperature,
  formatTemperature,
  dayVerdict,
  forecastForTrip,
  formatNombre,
  localeActive,
  monthNameFr,
  targetMonth,
  uniteDeDistance,
  weatherIcon,
  weatherLabel,
  type DailyWeather,
  type Destination,
  type MonthlyClimate,
  type TripConstraints,
} from '@tripora/core';
import { chargerMeteo, cleMeteo } from '@/lib/weather';
import { chargerNormales } from '@/lib/climate';
import { useMer } from '@/lib/mer';
import { Card, CardBody } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { Icone } from '@/components/Icone';
import { TitreDeSection } from '@/components/TitreDePage';

/**
 * La météo sur place, dès que la destination est retenue.
 *
 * Trois choses, selon ce qu'on sait :
 * — **les jours du séjour**, quand ils tombent dans la prévision (une dizaine
 *   de jours) : températures, pluie, vent, jour par jour ;
 * — sinon, **les normales du mois du voyage** : ce qu'il fait d'habitude, de
 *   jour et de nuit, et combien de jours il pleut ;
 * — et **les prochains jours sur place**, présentés comme tels : ce n'est pas
 *   la météo du voyage, c'est celle d'aujourd'hui là-bas.
 *
 * Les unités suivent le profil : °C ou °F, millimètres et km/h, ou pouces et
 * mph pour qui compte en miles.
 */
export function MeteoPrevue({
  constraints,
  destination,
}: {
  constraints: TripConstraints;
  destination: Destination;
}) {
  const meteo = useQuery({
    queryKey: cleMeteo(destination.lat, destination.lng, destination.timezone),
    queryFn: () => chargerMeteo(destination.lat, destination.lng, destination.timezone),
    staleTime: 6 * 60 * 60 * 1000,
    gcTime: 7 * 24 * 60 * 60 * 1000,
  });
  const normales = useQuery({
    queryKey: ['normales', destination.id],
    queryFn: () => chargerNormales([destination]),
    enabled: !destination.discovered,
    staleTime: DUREE_LONGUE,
  });

  const mois = targetMonth(constraints);
  const mer = useMer(destination.id, mois);
  const climat: MonthlyClimate | undefined =
    mois === undefined
      ? undefined
      : (climateFromSeries(normales.data?.[destination.id], mois) ?? climateFor(destination.id, mois));

  const prevision = meteo.data?.statut === 'ok' ? meteo.data.jours : [];
  const sejour =
    constraints.dateMode === 'exact' ? forecastForTrip(prevision, constraints.startDate, constraints.durationDays) : [];
  const prochains = sejour.length === 0 ? prevision.slice(0, 7) : [];

  if (sejour.length === 0 && !climat && prochains.length === 0) return null;

  const aRentrer = sejour.filter((jour) => dayVerdict(jour) === 'dedans');

  return (
    <Card>
      <CardBody className="space-y-4">
        <TitreDeSection pastille="meteo">La météo sur place</TitreDeSection>

        {sejour.length > 0 && (
          <section className="space-y-2">
            <h3 className="etiquette">Pendant votre séjour</h3>
            <ListeDeJours jours={sejour} />
            <p className="text-muted text-xs leading-relaxed">
              {aRentrer.length === 0
                ? 'Rien qui empêche de sortir sur la période annoncée.'
                : `${enFrancais(aRentrer)} : prévoyez de quoi faire à l’abri.`}
            </p>
          </section>
        )}

        {sejour.length === 0 && climat && (
          <section className="space-y-2">
            <h3 className="etiquette">{`En ${monthNameFr(climat.month)}, d’habitude`}</h3>
            <div className={cn('grid gap-2', mer === null ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-2')}>
              <Repere titre="Le jour" valeur={formatTemperature(climat.avgHighC)} />
              <Repere titre="La nuit" valeur={formatTemperature(climat.avgLowC)} />
              <Repere
                titre="Pluie"
                valeur={climat.rainyDays === 0 ? 'aucun jour' : `${climat.rainyDays} j${climat.rainyDays > 1 ? 'ours' : 'our'}`}
              />
              {mer !== null && <Repere titre="Mer" valeur={formatTemperature(mer)} />}
            </div>
            <p className="text-muted text-xs leading-relaxed">
              {constraints.dateMode === 'exact'
                ? 'Normales mesurées sur trois ans. La prévision jour par jour s’affichera une dizaine de jours avant le départ.'
                : 'Normales mesurées sur trois ans. Fixez des dates exactes pour voir la prévision jour par jour à l’approche du départ.'}
            </p>
          </section>
        )}

        {prochains.length > 0 && (
          <section className="space-y-2">
            <h3 className="etiquette">{`Ces jours-ci à ${destination.name}`}</h3>
            <ListeDeJours jours={prochains} />
          </section>
        )}

        {prevision.length > 0 && (
          <p className="text-muted text-xs">
            Prévision MET Norway{meteo.data?.statut === 'ok' && meteo.data.perime ? ', dernière connue' : ''}, revue
            plusieurs fois par jour.
          </p>
        )}
      </CardBody>
    </Card>
  );
}

function Repere({ titre, valeur }: { titre: string; valeur: string }) {
  return (
    <div className="rounded-xl border border-[color:var(--border-subtle)] px-2 py-2.5 text-center">
      <p className="text-muted text-[11px] font-medium">{titre}</p>
      <p className="chiffres mt-0.5 text-base font-semibold">{valeur}</p>
    </div>
  );
}

function ListeDeJours({ jours }: { jours: readonly DailyWeather[] }) {
  return (
    <ul className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="list">
      {jours.map((jour) => (
        <li key={jour.date} className="shrink-0">
          <Jour jour={jour} />
        </li>
      ))}
    </ul>
  );
}

function Jour({ jour }: { jour: DailyWeather }) {
  const verdict = dayVerdict(jour);
  return (
    <div
      className={cn(
        'flex w-[4.75rem] flex-col items-center gap-0.5 rounded-xl border px-1.5 py-2',
        verdict === 'dedans' ? 'border-gold-400/60 bg-gold-500/10' : 'border-[color:var(--border-subtle)]',
      )}
    >
      <span className="text-muted text-[10px] font-semibold uppercase">{jourCourt(jour.date)}</span>
      <Icone nom={weatherIcon(jour.code)} className="text-brand-500 size-5" />
      <span className="text-sm font-bold tabular-nums">{formatNombre(convertirTemperature(jour.maxC))}°</span>
      <span className="text-muted text-[10px] tabular-nums">{formatNombre(convertirTemperature(jour.minC))}°</span>
      <span className="text-muted mt-1 flex items-center gap-0.5 text-[10px] tabular-nums" aria-hidden>
        <Droplets className="size-3" />
        {pluie(jour.rainMm)}
      </span>
      <span className="text-muted flex items-center gap-0.5 text-[10px] tabular-nums" aria-hidden>
        <Wind className="size-3" />
        {vent(jour.windKmh)}
      </span>
      <span className="sr-only">
        {`${longDate(jour.date)} : ${weatherLabel(jour.code)}, ${formatTemperature(jour.maxC)} le jour, ${formatTemperature(jour.minC)} la nuit, ${pluie(jour.rainMm)} de pluie, vent ${vent(jour.windKmh)}`}
      </span>
    </div>
  );
}

/** Millimètres, ou pouces pour qui compte en miles. */
function pluie(mm: number): string {
  if (uniteDeDistance() === 'mi') return `${formatNombre(mm / 25.4, { maximumFractionDigits: 2 })} in`;
  return `${formatNombre(mm, { maximumFractionDigits: 1 })} mm`;
}

/** km/h, ou mph pour qui compte en miles. */
function vent(kmh: number): string {
  if (uniteDeDistance() === 'mi') return `${formatNombre(Math.round(kmh / 1.609344))} mph`;
  return `${formatNombre(Math.round(kmh))} km/h`;
}

const jourCourt = (iso: string): string =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(localeActive(), { weekday: 'short', day: 'numeric' }).replace('.', '');

const longDate = (iso: string): string =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(localeActive(), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

/** « Mardi et jeudi », plutôt qu'une liste à puces pour deux jours. */
function enFrancais(jours: readonly DailyWeather[]): string {
  const noms = jours.map((jour) =>
    new Date(`${jour.date}T00:00:00`).toLocaleDateString(localeActive(), { weekday: 'long' }),
  );
  const phrase = noms.length === 1 ? noms[0]! : `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]!}`;
  return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}
