import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, CalendarDays, Check } from 'lucide-react';
import {
  deviseDeSaisie,
  eurosVersSaisie,
  formatCents,
  parseAmountToCents,
  saisieVersEuros,
} from '@tripora/core';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Field, TextInput } from '@/components/ui/Field';
import { MoneyInput } from '@/components/ui/MoneyInput';
import { NumberStepper } from '@/components/ui/NumberStepper';
import { ListeFantome } from '@/components/ui/Squelette';
import { ChoixDesDates } from '@/components/ChoixDesDates';
import { cleVoyage, getTripRepository, type ModificationVoyage, type TripDetails } from '@/lib/trips';
import { signaler } from '@/lib/feedback';
import { toFailure } from '@/lib/errors';
import { direLaPeriode } from '@/lib/resumeDuBrouillon';
import { datesCompletes, datesDuBrouillon, DUREE_MAX, type DatesSaisies } from '@/stores/tripDraft';

/**
 * Corriger un voyage après sa création.
 *
 * C'était le manque le plus gênant à l'usage : tout se décidait à l'assistant
 * de création et rien ne se reprenait ensuite. Or un voyage entre amis se
 * décide justement en plusieurs fois — on cale un mois, puis quelqu'un ne peut
 * plus, puis on rallonge d'un jour.
 *
 * Deux choses ne se modifient pas ici, et c'est délibéré. La **destination**
 * est la décision du groupe : elle se rouvre depuis l'écran du voyage, avec un
 * vote. Et le **nombre de participants** ne descend pas en dessous du nombre
 * de personnes déjà présentes — le réduire ferait mentir tous les calculs
 * d'équité et de budget sans que personne ne s'en aperçoive.
 */
interface Formulaire {
  titre: string;
  participants: number;
  /** En euros, tel que saisi. Vide = pas de plafond. */
  budget: string;
  dates: DatesSaisies;
}

/** Les valeurs telles qu'elles sont enregistrées aujourd'hui. */
function depuisLeVoyage(data: NonNullable<TripDetails>): Formulaire {
  const { dateMode, startDate, endDate, windowStart, windowEnd, month, durationDays } = data.constraints;
  return {
    titre: data.summary.title,
    participants: data.constraints.participants,
    // Dans la devise de la personne ; enregistré en euros (voir `budgetEnregistre`).
    budget: data.constraints.budgetPerPersonCents
      ? String(Math.round(eurosVersSaisie(data.constraints.budgetPerPersonCents) / 100))
      : '',
    dates: {
      dateMode,
      startDate: startDate ?? null,
      endDate: endDate ?? null,
      windowStart: windowStart ?? null,
      windowEnd: windowEnd ?? null,
      month: month ?? null,
      durationDays,
    },
  };
}

/** A-t-on touché aux dates ? Sinon elles ne s'enregistrent pas : corriger un titre ne redit pas quand on part. */
function datesChangees(data: NonNullable<TripDetails>, dates: DatesSaisies): boolean {
  const avant = depuisLeVoyage(data).dates;
  return (Object.keys(avant) as (keyof DatesSaisies)[]).some((champ) => avant[champ] !== dates[champ]);
}

/**
 * Le budget à enregistrer, en centimes d'euro. Inchangé dans le champ, il
 * garde sa valeur d'origine : repasser par le taux du jour le décalerait de
 * quelques centimes à chaque enregistrement.
 */
function budgetEnregistre(data: NonNullable<TripDetails>, saisi: string): number | null {
  if (!saisi.trim()) return null;
  if (saisi === depuisLeVoyage(data).budget) return data.constraints.budgetPerPersonCents ?? null;
  return saisieVersEuros(parseAmountToCents(saisi));
}

export default function TripEdit() {
  const { id } = useParams<{ id: string }>();
  const repo = getTripRepository();
  const queryClient = useQueryClient();
  const naviguer = useNavigate();

  const voyage = useQuery({
    queryKey: cleVoyage(id),
    queryFn: () => repo.get(id!),
    enabled: Boolean(id),
  });

  /**
   * Le formulaire tant qu'on n'y a pas touché : `null`.
   *
   * Les valeurs affichées se dérivent alors du voyage chargé, et la saisie ne
   * prend le relais qu'à la première modification. Pas d'effet, donc pas de
   * risque qu'une réponse du serveur arrivée entre-temps efface ce qu'on est
   * en train d'écrire — c'est exactement le piège qu'un `useEffect`
   * d'initialisation tend.
   */
  const [saisie, setSaisie] = useState<Formulaire | null>(null);
  const [dansLesDates, setDansLesDates] = useState(false);
  const valeurs = saisie ?? (voyage.data ? depuisLeVoyage(voyage.data) : null);
  const modifier = (champ: Partial<Formulaire>) => {
    if (valeurs) setSaisie({ ...valeurs, ...champ });
  };

  const enregistrer = useMutation({
    mutationFn: (valeurs: ModificationVoyage) => repo.update(id!, valeurs),
    onSuccess: async () => {
      signaler('reussite');
      await queryClient.invalidateQueries({ queryKey: cleVoyage(id) });
      await queryClient.invalidateQueries({ queryKey: ['trips'] });
      // Chaque jour du programme prend sa date dans celles du voyage.
      await queryClient.invalidateQueries({ queryKey: ['itineraire', id] });
      naviguer(`/voyages/${id}`);
    },
    onError: () => signaler('echec'),
  });

  const data = voyage.data;
  const nouvellesDates = data && valeurs && datesChangees(data, valeurs.dates) ? valeurs.dates : null;
  const presents = data?.members.length ?? 1;

  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 px-4 pt-4 pb-28">
      <div className="flex items-center gap-2">
        <Link
          to={`/voyages/${id}`}
          aria-label="Retour au voyage"
          className="hover:bg-brand-50 dark:hover:bg-ink-700/40 -ms-2 grid size-11 place-items-center rounded-full"
        >
          <ArrowLeft className="size-5" aria-hidden />
        </Link>
        <h1 className="text-lg font-semibold">Modifier le voyage</h1>
      </div>

      {voyage.isPending && <ListeFantome combien={2} />}

      {data && (
        <>
          <Card>
            <CardBody className="space-y-4">
              <Field label="Titre">
                <TextInput
                  value={valeurs?.titre ?? ''}
                  onChange={(evenement) => modifier({ titre: evenement.target.value })}
                  maxLength={80}
                />
              </Field>

              <NumberStepper
                value={valeurs?.participants ?? 1}
                onChange={(participants) => modifier({ participants })}
                min={presents}
                max={30}
                label="Participants"
              />
              {presents > 1 && (
                <p className="text-muted -mt-2 px-1 text-xs leading-relaxed">
                  {presents} personne{presents > 1 ? 's ont' : ' a'} déjà rejoint : le nombre ne
                  peut pas descendre en dessous, sinon les budgets et l’équité du classement se
                  calculeraient sur un groupe qui n’existe pas.
                </p>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardBody className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold">Dates et durée</h2>
                  {valeurs && !dansLesDates && (
                    <p className="text-muted mt-0.5 text-sm">
                      <span>{direLaPeriode(valeurs.dates)}</span>
                      {valeurs.dates.dateMode === 'exact' && (
                        <>
                          {' · '}
                          <span className="whitespace-nowrap">{`${valeurs.dates.durationDays} jour${valeurs.dates.durationDays > 1 ? 's' : ''}`}</span>
                        </>
                      )}
                    </p>
                  )}
                </div>
                {!dansLesDates && (
                  <Button
                    size="sm"
                    variant="secondary"
                    className="shrink-0"
                    aria-label="Modifier les dates"
                    icon={<CalendarDays className="size-4" aria-hidden />}
                    onClick={() => setDansLesDates(true)}
                  >
                    Modifier
                  </Button>
                )}
              </div>
              {valeurs && dansLesDates && (
                <>
                  <p className="text-muted -mt-2 text-xs leading-relaxed">
                    Le climat, les prix, le classement et les jours du programme suivront.
                  </p>
                  <ChoixDesDates
                    valeur={valeurs.dates}
                    onChange={(dates) => modifier({ dates: { ...valeurs.dates, ...dates } })}
                    origin={data.constraints.origin}
                    familles={data.constraints.groupType === 'family'}
                    dureeMax={DUREE_MAX}
                    occasionsRepliees
                  />
                </>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardBody className="space-y-3">
              <Field label="Budget maximum par personne">
                <MoneyInput
                  label="Budget maximum par personne"
                  value={valeurs?.budget ?? ''}
                  onChange={(budget) => modifier({ budget })}
                  placeholder="500"
                  entier
                  devise={deviseDeSaisie()}
                />
              </Field>
              <p className="text-muted text-xs leading-relaxed">
                {data.constraints.budgetPerPersonCents
                  ? `Actuellement ${formatCents(data.constraints.budgetPerPersonCents, 'EUR', { hideCentimes: true, sansConversion: deviseDeSaisie() === 'EUR' })}.`
                  : 'Aucun plafond pour l’instant : Tripora cherche le moins cher.'}{' '}
                Laissez vide pour ne pas en fixer.
              </p>
            </CardBody>
          </Card>

          {enregistrer.isError && (
            <Banner tone="warning" title="Modification non enregistrée">
              {toFailure(enregistrer.error).message}
            </Banner>
          )}

          <Button
            block
            loading={enregistrer.isPending}
            disabled={
              !valeurs || valeurs.titre.trim().length < 2 || (nouvellesDates !== null && !datesCompletes(nouvellesDates))
            }
            icon={<Check className="size-4" aria-hidden />}
            onClick={() =>
              valeurs &&
              enregistrer.mutate({
                title: valeurs.titre.trim(),
                participants: valeurs.participants,
                budgetPerPersonCents: budgetEnregistre(data, valeurs.budget),
                ...(nouvellesDates && {
                  dates: datesDuBrouillon(nouvellesDates),
                  durationDays: nouvellesDates.durationDays,
                }),
              })
            }
          >
            Enregistrer
          </Button>
        </>
      )}
    </div>
  );
}
