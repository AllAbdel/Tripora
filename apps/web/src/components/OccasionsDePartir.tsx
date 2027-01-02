import { Fragment, useMemo, useState, type ReactNode } from 'react';
import { CalendarHeart, ChevronDown } from 'lucide-react';
import {
  cePendant,
  dateDuJour,
  decaler,
  feriesConnus,
  localeActive,
  paysDeDepart,
  pontsEntre,
  regionProbable,
  regionsScolaires,
  vacancesAVenirDu,
  vacancesConnues,
  zoneProbable,
  type Noms,
  type OccasionDePartir,
  type Place,
  type ZoneScolaire,
} from '@tripora/core';
import { Chip } from '@/components/ui/Chip';
import { traduireDansLaLangueActive } from '@/i18n/traductionAuRendu';
import { cn } from '@/lib/cn';
import { useLangueActive } from '@/stores/langue';

const ZONES: readonly (ZoneScolaire | null)[] = ['A', 'B', 'C', null];
/** Jusqu'à ce nombre de régions, des puces ; au-delà, une liste déroulante. */
const PUCES_MAX = 4;

/** « jeu. 14 mai », « jeu. 14 – dim. 17 mai », et l'année quand ce n'est pas celle-ci. */
function dates(debut: string, fin: string, anneeCourante: string): string {
  const autreAnnee = debut.slice(0, 4) !== anneeCourante || fin.slice(0, 4) !== anneeCourante;
  const format = new Intl.DateTimeFormat(localeActive(), {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    ...(autreAnnee ? { year: 'numeric' } : {}),
  });
  const du = new Date(`${debut}T12:00:00`);
  return debut === fin ? format.format(du) : format.formatRange(du, new Date(`${fin}T12:00:00`));
}

/** Les noms dans la langue de l'interface : l'anglais vient des données, les autres se traduisent au rendu. */
function nomsDans(langue: string, { noms, nomsEn }: Noms): readonly string[] {
  return langue === 'en' && nomsEn ? nomsEn : noms;
}

/**
 * Des noms réunis à la façon de la langue : « Noël et Boxing Day », « A, B y C ».
 *
 * Chaque nom est dans son propre élément, et se traduit donc seul : les noms de
 * fêtes se combinent par centaines, aucun dictionnaire ne les aurait deux à
 * deux. Un nom que la langue ne connaît pas reste tel quel, sans retenir l'autre.
 */
function Enumeration({ noms, suite }: { noms: readonly string[]; suite?: (rang: number) => ReactNode }) {
  // La liaison dépend du mot qui suit (« y », mais « e Inmaculada ») : elle se choisit sur les noms traduits.
  const liaisons = new Intl.ListFormat(localeActive(), { type: 'conjunction' })
    .formatToParts(noms.map(traduireDansLaLangueActive))
    .filter((partie) => partie.type === 'literal')
    .map((partie) => partie.value);
  return noms.map((nom, rang) => (
    <Fragment key={`${rang}-${nom}`}>
      {rang > 0 && liaisons[rang - 1]}
      <span>{nom}</span>
      {suite?.(rang)}
    </Fragment>
  ));
}

/**
 * Le pays dont on suit le calendrier : celui du départ. Sans départ choisi, la
 * France, comme avant qu'on sache d'où part le groupe.
 */
function paysDuCalendrier(origin: Place | null): string | null {
  return origin ? paysDeDepart(origin) : 'FR';
}

/**
 * Les bons moments pour partir, à portée de doigt.
 *
 * Les ponts de l'année — un 8 mai un vendredi, l'Ascension toujours un
 * jeudi — et les vacances scolaires de la zone du départ, devinée d'après la
 * ville et modifiable. Un appui remplit les dates : on n'a plus à ouvrir un
 * calendrier pour vérifier que le 14 juillet tombe un mardi.
 *
 * Le calendrier est celui du pays de départ : de Londres, le lundi de Pâques
 * et le dernier lundi d'août ; de Riyad, un week-end le vendredi et le
 * samedi. Les vacances scolaires : celles de la France (par zone) et d'une
 * quinzaine de pays européens (par Land, canton, communauté…), d'après
 * OpenHolidays. Ailleurs, seulement les jours fériés.
 */
export function OccasionsDePartir({
  origin,
  onChoisir,
  familles = false,
  repliees = false,
}: {
  origin: Place | null;
  onChoisir: (occasion: OccasionDePartir) => void;
  /** Un groupe familial : les vacances scolaires passent devant les ponts. */
  familles?: boolean;
  /** Une ligne à déplier : là où l'on vient corriger une date, pas en chercher une. */
  repliees?: boolean;
}) {
  const langue = useLangueActive();
  const pays = useMemo(() => paysDuCalendrier(origin), [origin]);
  const enFrance = pays === 'FR';
  const scolaire = vacancesConnues(pays);
  const regions = useMemo(() => (pays && !enFrance ? regionsScolaires(pays) : []), [pays, enFrance]);
  // La zone en France, la région ailleurs : devinée d'après la ville, modifiable.
  const devinee = useMemo(
    () => (!origin || !pays ? null : enFrance ? zoneProbable(origin) : regionProbable(pays, origin)),
    [origin, pays, enFrance],
  );
  // Un choix vaut pour son pays : changer de départ le fait oublier.
  const [choisie, setChoisie] = useState<{ pays: string | null; valeur: string | null } | null>(null);
  const zone = choisie && choisie.pays === pays ? choisie.valeur : devinee;
  const choisir = (valeur: string | null) => setChoisie({ pays, valeur });
  // « Bavière (déduite) » tant que personne n'a choisi.
  const etiquette = (nom: string, valeur: string) =>
    devinee === valeur && zone === devinee ? `${nom} (déduite)` : nom;
  // Rangées dans l'ordre de la langue : « Bavière » et « Bayern » n'ont pas la même place.
  const regionsRangees = regions
    .map(({ code, nom, en }) => ({ code, nom: langue === 'en' ? en : nom }))
    .map((region) => ({ ...region, affiche: traduireDansLaLangueActive(region.nom) }))
    .sort((a, b) => a.affiche.localeCompare(b.affiche, localeActive()));
  const aujourdHui = dateDuJour();

  const occasions = useMemo(() => {
    if (!pays || (!feriesConnus(pays) && !scolaire)) return [];
    const horizon = decaler(aujourdHui, 300);
    const ponts = feriesConnus(pays) ? pontsEntre(decaler(aujourdHui, 7), horizon, pays) : [];
    if (!scolaire) return ponts.slice(0, 6);
    const vacances = vacancesAVenirDu(pays, aujourdHui, zone, 5).filter((periode) => periode.debut <= horizon);
    // Quatre ponts et deux périodes de vacances — l'inverse pour une famille,
    // qui ne part guère hors des vacances scolaires. Sans ce partage, les
    // ponts, plus nombreux, recouvraient tout. Puis l'ordre du calendrier.
    const choix = familles
      ? [...vacances.slice(0, 4), ...ponts.slice(0, 2)]
      : [...ponts.slice(0, 4), ...vacances.slice(0, 2)];
    return choix.sort((a, b) => a.debut.localeCompare(b.debut));
  }, [aujourdHui, pays, scolaire, zone, familles]);

  const anneeCourante = aujourdHui.slice(0, 4);

  const titre = (
    <h2 id="titre-occasions" className="flex items-center gap-2 text-sm font-semibold">
      <CalendarHeart className="text-brand-600 dark:text-brand-300 size-4" aria-hidden />
      Les bons moments pour partir
    </h2>
  );

  const contenu = (
    <>
      <div className="space-y-1">
        {!repliees && titre}
        {scolaire ? (
          <p className="text-muted text-xs">
            Ponts et vacances scolaires des mois qui viennent. Un appui remplit les dates.
          </p>
        ) : (
          <>
            <p className="text-muted text-xs">
              Les week-ends prolongés par un jour férié, dans les mois qui viennent. Un appui remplit les dates.
            </p>
            {origin?.country && (
              <p className="text-muted text-xs">
                Jours fériés du pays de départ : <span className="font-medium">{origin.country}</span>
              </p>
            )}
          </>
        )}
      </div>

      {enFrance && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Zone de vacances scolaires">
          <span className="text-muted text-xs">Vacances de la zone</span>
          {ZONES.map((valeur) => (
            <Chip
              key={valeur ?? 'aucune'}
              selected={zone === valeur}
              onClick={() => choisir(valeur)}
              className="min-h-9 px-3 text-xs"
            >
              {valeur ? etiquette(valeur, valeur) : 'Toutes'}
            </Chip>
          ))}
        </div>
      )}

      {pays && regions.length > 0 && regions.length <= PUCES_MAX && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Région des vacances scolaires">
          <span className="text-muted text-xs">Vacances de la région</span>
          {[...regionsRangees, null].map((region) => (
            <Chip
              key={region?.code ?? 'aucune'}
              selected={zone === (region?.code ?? null)}
              onClick={() => choisir(region?.code ?? null)}
              className="min-h-9 px-3 text-xs"
            >
              {region ? etiquette(region.nom, region.code) : 'Toutes'}
            </Chip>
          ))}
        </div>
      )}

      {pays && regions.length > PUCES_MAX && (
        <div className="space-y-1">
          <label htmlFor="region-scolaire" className="text-muted block text-xs">
            Vacances de la région
          </label>
          <select
            id="region-scolaire"
            value={zone ?? ''}
            onChange={(evenement) => choisir(evenement.target.value || null)}
            className="surface-raised focus:border-brand-500 h-11 w-full rounded-[var(--radius-card)] border border-[color:var(--border-subtle)] px-3 text-[16px] outline-none sm:max-w-sm"
          >
            <option value="">Toutes les régions</option>
            {regionsRangees.map((region) => (
              <option key={region.code} value={region.code}>
                {etiquette(region.nom, region.code)}
              </option>
            ))}
          </select>
        </div>
      )}

      {pays && !feriesConnus(pays) && !scolaire ? (
        <p className="text-muted text-xs">Tripora ne connaît pas encore les jours fériés de ce pays.</p>
      ) : !pays ? (
        <p className="text-muted text-xs">
          Ce départ est loin des villes que Tripora connaît : ses jours fériés ne peuvent pas être proposés.
        </p>
      ) : !scolaire ? (
        <p className="text-muted text-xs">
          Tripora ne connaît pas encore les vacances scolaires de ce pays : ici, seulement les jours fériés.
        </p>
      ) : (
        !enFrance && (
          // OpenHolidays est sous licence ODbL : la source se cite là où ses données se lisent.
          <p className="text-muted text-xs">Vacances scolaires : OpenHolidays.</p>
        )
      )}

      <ul className="grid gap-2 sm:grid-cols-2">
        {occasions.map((occasion) => (
          <li key={`${occasion.nature}-${occasion.debut}-${occasion.noms.join()}`}>
            <button
              type="button"
              onClick={() => onChoisir(occasion)}
              className={cn(
                'pressable surface-raised w-full rounded-[var(--radius-card)] border px-3.5 py-3 text-start',
                'border-[color:var(--border-subtle)] hover:border-brand-300',
              )}
            >
              <span className="block text-sm font-medium">
                <Enumeration noms={nomsDans(langue, occasion)} />
              </span>
              <span className="text-muted block text-xs">
                <span>{dates(occasion.debut, occasion.fin, anneeCourante)}</span>
                {occasion.finProvisoire && <span> (fin à confirmer)</span>}
              </span>
              <span className="text-brand-700 dark:text-brand-200 mt-1 block text-xs font-semibold">
                {occasion.jours} jours
                {occasion.nature === 'pont'
                  ? occasion.aPoser === 0
                    ? ', sans poser de congé'
                    : `, ${occasion.aPoser} jour${occasion.aPoser > 1 ? 's' : ''} à poser`
                  : ''}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );

  if (!repliees) {
    return (
      <section className="space-y-3" aria-labelledby="titre-occasions">
        {contenu}
      </section>
    );
  }
  return (
    <details className="group">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        {titre}
        <ChevronDown
          className="text-muted size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="space-y-3 pt-1">{contenu}</div>
    </details>
  );
}

/**
 * Ce que des dates recoupent, ou rien.
 *
 * « Vacances de la Toussaint : plus de monde, et des prix souvent plus hauts. »
 * « Jour férié : Toussaint (dim. 1 nov.) ». Les fériés et les vacances sont ceux
 * du pays de départ. Le nom ouvre la phrase plutôt que de s'y fondre (« pendant
 * les vacances de… ») : il se traduit ainsi sans article à accorder, dans toutes
 * les langues.
 */
export function CePendant({ debut, fin, origin }: { debut: string; fin: string; origin: Place | null }) {
  const langue = useLangueActive();
  const pays = paysDuCalendrier(origin);
  if (!pays || !feriesConnus(pays)) return null;
  const zone = !origin ? null : pays === 'FR' ? zoneProbable(origin) : regionProbable(pays, origin);
  const { vacances, feries } = cePendant(debut, fin, zone, pays);
  if (vacances.noms.length === 0 && feries.length === 0) return null;
  const anneeCourante = dateDuJour().slice(0, 4);
  const unSeulJour = feries.length === 1 && feries[0]!.debut === feries[0]!.fin;
  return (
    <div role="status" className="text-muted space-y-1 text-xs leading-relaxed">
      {vacances.noms.length > 0 && (
        <p>{`${nomsDans(langue, vacances).join(' · ')}\u00a0: plus de monde, et des prix souvent plus hauts.`}</p>
      )}
      {feries.length > 0 && (
        <p>
          <span>{unSeulJour ? 'Jour férié\u00a0: ' : 'Jours fériés\u00a0: '}</span>
          <Enumeration
            noms={feries.map((ferie) => (langue === 'en' ? ferie.en : ferie.nom))}
            suite={(rang) => {
              const { debut: du, fin: au, reporte } = feries[rang]!;
              return (
                <>
                  {' ('}
                  <span>{dates(du, au, anneeCourante)}</span>
                  {reporte && (
                    <>
                      {' · '}
                      <span>jour reporté</span>
                    </>
                  )}
                  )
                </>
              );
            }}
          />
        </p>
      )}
    </div>
  );
}
