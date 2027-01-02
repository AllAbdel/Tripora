import { Fragment, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft, ArrowLeftRight, BedDouble, CalendarPlus, ChevronDown, ChevronUp, Loader2, MapPinned,
  Plus, RotateCcw, Ticket, Trash2, X,
} from 'lucide-react';
import {
  deLieu,
  AXIS_ICON,
  buildItinerary,
  creneauxAPourvoir,
  dayVerdict,
  describeDay,
  deviseDeSaisie,
  fillItinerary,
  ideesPourLeSejour,
  findDestination,
  fold,
  formatCents,
  groupWeights,
  localeActive,
  parseAmountToCents,
  phraseDeReservation,
  reservationsDuJour,
  saisieVersEuros,
  suggestWeatherSwaps,
  weatherIcon,
  type DailyWeather,
  type Destination,
  type MemberPreference,
  type MomentDeReservation,
  type NomIcone,
  type Poi,
} from '@tripora/core';
import { datesDuVoyage, estPossible, ouvertLe, type DatesDuVoyage } from '@tripora/core/saisons';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { TitreDePage } from '@/components/TitreDePage';
import { Card, CardBody } from '@/components/ui/Card';
import { Field, TextInput } from '@/components/ui/Field';
import { LieuxSuggeres } from '@/components/LieuxSuggeres';
import { HorsSaison } from '@/components/Saison';
import { EpinglesDuGroupe } from '@/components/EpinglesDuGroupe';
import { MoneyInput } from '@/components/ui/MoneyInput';
import { getTripRepository } from '@/lib/trips';
import {
  ajustementDesJours, getItinerary, positionPourHeure, type ItineraryDayView, type ItineraryItem,
} from '@/lib/itinerary';
import { requeteDesLieux } from '@/lib/places';
import { avisPourLeRemplissage, requeteDesEnvies } from '@/lib/envies';
import { requeteDesReservations } from '@/lib/reservations';
import { useAuth } from '@/lib/auth-context';
import { programmeDate, telechargerLeProgramme } from '@/lib/calendrier';
import { chargerMeteo, cleMeteo } from '@/lib/weather';
import { toFailure } from '@/lib/errors';
import { cn } from '@/lib/cn';
import { Icone } from '@/components/Icone';
import { traduireDansLaLangueActive } from '@/i18n/traductionAuRendu';

/** L'icône d'un moment de la journée, quand l'activité n'en porte pas. */
const ICONES: Record<string, NomIcone> = {
  transit: 'avion',
  checkin: 'arrivee',
  checkout: 'depart',
  meal: 'repas',
  evening: 'soiree',
};

export default function TripItinerary() {
  const { id } = useParams<{ id: string }>();
  const repository = getTripRepository();
  const itineraire = getItinerary();
  const queryClient = useQueryClient();
  // `?jour=3` ouvre directement ce jour-là : l'accueil du voyage y mène
  // pendant le séjour, sur le programme d'aujourd'hui.
  const [parametres] = useSearchParams();
  const [jourActif, setJourActif] = useState(() => {
    const demande = Number(parametres.get('jour'));
    return Number.isInteger(demande) && demande > 0 ? demande : 1;
  });
  const [ajoutSur, setAjoutSur] = useState<string | null>(null);

  const voyage = useQuery({
    queryKey: ['trip', repository.kind, id],
    queryFn: () => repository.get(id!),
    enabled: Boolean(id),
  });



  const jours = useQuery({
    queryKey: ['itineraire', id],
    queryFn: () => itineraire.load(id!),
    enabled: Boolean(id),
  });

  const destination = voyage.data?.lockedDestinationId
    ? findDestination(voyage.data.lockedDestinationId)
    : null;

  // La même prévision que sur la fiche du voyage, servie par le même cache :
  // ouvrir l'itinéraire ne déclenche pas un second appel.
  const meteo = useQuery({
    queryKey: cleMeteo(destination?.lat ?? 0, destination?.lng ?? 0, destination?.timezone),
    queryFn: () => chargerMeteo(destination!.lat, destination!.lng, destination?.timezone),
    staleTime: 6 * 60 * 60 * 1000,
    gcTime: 7 * 24 * 60 * 60 * 1000,
    enabled: Boolean(destination),
  });

  // Les mêmes lieux que le sélecteur « ajouter un vrai lieu » : une seule
  // requête, un seul cache, trente jours côté serveur.
  const lieux = useQuery(requeteDesLieux(destination));

  /**
   * Les créneaux encore neutres, et le vrai lieu qui leur irait.
   *
   * On ne touche qu'à ce que personne n'a renseigné : `awaitsPlace` compare au
   * titre neutre, donc un nom écrit par quelqu'un du groupe est intouchable.
   */
  // Ce que le groupe a dit des activités dans « À faire » : le remplissage
  // pose d'abord ce qui est réclamé, et jamais ce qui est refusé.
  const { identity } = useAuth();
  const envies = useQuery(requeteDesEnvies(id, identity?.id ?? 'moi'));
  // Ce qui est réservé se rappelle dans la journée où ça se passe : l'hôtel
  // du soir, la visite de 2 h du matin.
  const reservations = useQuery(requeteDesReservations(id));
  // Quand le voyage tombe : ce qui est fermé ces jours-là ne se propose pas.
  const dates = useMemo(
    () => (voyage.data ? datesDuVoyage(voyage.data.constraints) : null),
    [voyage.data],
  );

  const aCompleter = useMemo(() => {
    const journees = jours.data;
    // Ce qui est déjà au programme n'est plus disponible. Sans ce filtre, le
    // calcul ne voyait que les créneaux encore libres, pas les lieux déjà
    // posés : un second appui mettait les rizières de Tegallalang une
    // deuxième fois, sur un autre jour. Constaté en regardant l'écran après
    // un premier remplissage, qui proposait encore « 5 moments » à compléter.
    const dejaAuProgramme = new Set(
      (journees ?? []).flatMap((jour) => jour.items.map((item) => fold(item.title))),
    );
    const disponibles = (lieux.data?.liste ?? []).filter(
      (lieu) => !dejaAuProgramme.has(fold(lieu.name)),
    );
    if (!journees || disponibles.length === 0) return [];

    // Chaque créneau vient avec son heure et ce qui le borne : le coucher du
    // soleil de Tanah Lot ne va pas dans le créneau de neuf heures, ni une
    // excursion de onze heures le matin du départ.
    const libres = journees.flatMap((jour) => creneauxAPourvoir(jour));
    if (libres.length === 0) return [];

    const remplis = fillItinerary({
      slots: libres,
      places: disponibles,
      weights: groupWeights(voyage.data?.members ?? []),
      avis: avisPourLeRemplissage(envies.data),
      possible: (lieu, creneau) => (creneau.date ? ouvertLe(lieu, creneau.date) : estPossible(lieu, dates)),
    });

    return remplis.flatMap((rempli) => {
      const cible = libres.find(
        ({ position, dayIndex }) => dayIndex === rempli.dayIndex && position === rempli.position,
      );
      return cible
        ? [
            {
              itemId: cible.ligne.id,
              title: rempli.poi.name,
              notes: rempli.reason,
              // Le prix réel de l'activité remplace l'enveloppe théorique du
              // créneau, et l'heure suit l'activité quand elle a la sienne.
              ...(rempli.costCents !== undefined ? { costCents: rempli.costCents } : {}),
              ...(rempli.heureConseillee ? { startTime: rempli.heureConseillee } : {}),
            },
          ]
        : [];
    });
  }, [jours.data, lieux.data, voyage.data?.members, envies.data, dates]);


  /** La prévision indexée par date, pour que chaque jour trouve la sienne. */
  const meteoParJour = useMemo(() => {
    const table = new Map<string, DailyWeather>();
    if (meteo.data?.statut === 'ok') {
      for (const jour of meteo.data.jours) table.set(jour.date, jour);
    }
    return table;
  }, [meteo.data]);

  /** Le plan que produirait le moteur, tant que rien n'est enregistré. */
  const planPropose = useMemo(() => {
    if (!voyage.data || !destination) return null;
    return buildItinerary({
      destination,
      constraints: voyage.data.constraints,
      members: voyage.data.members,
    });
  }, [voyage.data, destination]);

  /**
   * Le plan à enregistrer : le même, accordé aux idées du carnet pour que
   * chaque créneau puisse recevoir une vraie activité à son moment.
   *
   * Le carnet se charge au clic, et pas la liste complète des lieux : elle
   * attend OpenStreetMap, dont le squelette n'a pas besoin. S'il n'arrive pas
   * (hors ligne, une première fois), le plan d'avant fait l'affaire.
   */
  const construireLePlan = async () => {
    if (!voyage.data || !destination || !planPropose) throw new Error('Aucune destination arrêtée');
    try {
      const { poisDeLaDestination } = await import('@tripora/core/activites');
      return buildItinerary({
        destination,
        constraints: voyage.data.constraints,
        members: voyage.data.members,
        idees: ideesPourLeSejour(
          poisDeLaDestination(destination.id).filter((lieu) => estPossible(lieu, dates)),
          avisPourLeRemplissage(envies.data),
        ),
      });
    } catch {
      return planPropose;
    }
  };

  const rafraichir = () => queryClient.invalidateQueries({ queryKey: ['itineraire', id] });

  const generer = useMutation({
    mutationFn: async () => {
      await itineraire.materialise(id!, await construireLePlan());
    },
    onSuccess: rafraichir,
  });

  const regenerer = useMutation({
    mutationFn: async () => {
      // Le plan d'abord : s'il échouait, le programme en place ne serait pas effacé.
      const plan = await construireLePlan();
      await itineraire.reset(id!);
      await itineraire.materialise(id!, plan);
    },
    onSuccess: rafraichir,
  });

  const ajuster = useMutation({
    mutationFn: async () => itineraire.ajusterLesJours(id!, await construireLePlan()),
    onSuccess: rafraichir,
  });

  const supprimer = useMutation({
    mutationFn: (itemId: string) => itineraire.removeItem(itemId),
    onSuccess: rafraichir,
  });

  const completer = useMutation({
    mutationFn: async (
      choix: {
        itemId: string;
        title: string;
        notes: string;
        costCents?: number;
        startTime?: string;
      }[],
    ) => {
      // Une ligne à la fois : si la connexion lâche au milieu, ce qui est
      // passé reste, et un second clic finira le travail.
      for (const entree of choix) {
        await itineraire.updateItem(entree.itemId, {
          title: entree.title,
          notes: entree.notes,
          ...(entree.costCents !== undefined ? { costCents: entree.costCents } : {}),
          ...(entree.startTime ? { startTime: entree.startTime } : {}),
        });
      }
    },
    onSuccess: rafraichir,
  });

  const deplacer = useMutation({
    mutationFn: ({ item, sens, liste }: { item: ItineraryItem; sens: -1 | 1; liste: ItineraryItem[] }) => {
      const index = liste.findIndex((entree) => entree.id === item.id);
      const cible = index + sens;
      if (cible < 0 || cible >= liste.length) return Promise.resolve();
      // On s'insère entre la voisine visée et celle d'après, dans le sens du geste.
      const avant = sens === -1 ? (liste[cible - 1]?.position ?? null) : liste[cible]!.position;
      const apres = sens === -1 ? liste[cible]!.position : (liste[cible + 1]?.position ?? null);
      return itineraire.moveItem(item.id, avant, apres);
    },
    onSuccess: rafraichir,
  });

  const ajouter = useMutation({
    mutationFn: (entree: {
      dayId: string;
      title: string;
      startTime: string;
      cost: string;
      notes: string | null;
      voisins: ItineraryItem[];
    }) => {
      const heure = entree.startTime || null;
      const position = positionPourHeure(entree.voisins, heure);
      return itineraire.addItem(entree.dayId, {
        title: entree.title.trim(),
        startTime: heure,
        // Tapé dans la devise de la personne, gardé en euros comme le reste du programme.
        costCents: entree.cost ? saisieVersEuros(parseAmountToCents(entree.cost)) : 0,
        // L'adresse d'une épingle suit l'élément : c'est ce qu'on cherche une
        // fois sur place, et la retaper serait la première chose oubliée.
        notes: entree.notes,
        ...(position !== undefined ? { position } : {}),
      });
    },
    onSuccess: () => {
      setAjoutSur(null);
      return rafraichir();
    },
  });

  if (voyage.isLoading || jours.isLoading) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Loader2 className="text-brand-500 size-6 animate-spin" aria-label="Chargement" />
      </div>
    );
  }

  if (!voyage.data) {
    return (
      <div className="space-y-4 px-5 pt-6">
        <Retour id={id} />
        <Banner tone="warning">Ce voyage n’existe plus, ou vous n’y avez pas accès.</Banner>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="space-y-4 px-5 pt-6">
        <Retour id={id} />
        <TitreDePage pastille="itineraire">Programme</TitreDePage>
        <Banner tone="info" title="La destination n’est pas encore arrêtée">
          Le programme se construit autour d’une ville. Votez d’abord, puis revenez ici.
        </Banner>
        <Link to={`/voyages/${id}`}>
          <Button variant="secondary" block>Aller au vote</Button>
        </Link>
      </div>
    );
  }

  const enregistre = jours.data;
  // La durée du voyage a changé depuis que le programme est fait.
  const ajustement = ajustementDesJours(
    (enregistre ?? []).map((jour) => jour.dayIndex),
    voyage.data.constraints.durationDays,
  );
  // Un jour retiré, ou un lien vers un jour qui n'existe pas : le premier.
  const jourVu = enregistre?.some((jour) => jour.dayIndex === jourActif) ? jourActif : enregistre?.[0]?.dayIndex;

  // Le programme d'une journée se lit dans les envies qu'elle sert : c'est ce
  // qui dit si la pluie la gâche ou pas.
  const echanges = suggestWeatherSwaps(
    (enregistre ?? []).map((jour) => ({
      dayIndex: jour.dayIndex,
      date: jour.date ?? undefined,
      axes: jour.items.flatMap((item) => (item.axis ? [item.axis] : [])),
    })),
    meteo.data?.statut === 'ok' ? meteo.data.jours : [],
  );

  return (
    <div className="space-y-4 px-5 pt-6">
      <Retour id={id} />
      <div className="space-y-1">
        <TitreDePage pastille="itineraire">{destination.name}</TitreDePage>
        <p className="text-muted text-sm">
          {`${voyage.data.constraints.durationDays} jours · au départ ${deLieu(voyage.data.constraints.origin.name)}`}
        </p>
      </div>

      {(generer.error || regenerer.error || ajouter.error || ajuster.error) && (
        <Banner tone="warning" title="Enregistrement impossible">
          {toFailure(generer.error ?? regenerer.error ?? ajouter.error ?? ajuster.error).message}
        </Banner>
      )}

      {ajustement && (
        <Banner
          title={
            ajustement.ajouter.length > 0
              ? 'Le voyage est plus long que le programme'
              : 'Le voyage est plus court que le programme'
          }
        >
          {ajustement.ajouter.length > 0 ? (
            <p>Les jours manquants se placent avant celui du départ, sans toucher au reste.</p>
          ) : ajustement.retirer.length > 0 ? (
            <p>
              <span>Ces jours, juste avant celui du départ, seront retirés avec leurs activités :</span>{' '}
              {ajustement.retirer.map((rang, index) => (
                <Fragment key={rang}>
                  {index > 0 && ' · '}
                  <span className="whitespace-nowrap">Jour {rang}</span>
                </Fragment>
              ))}
            </p>
          ) : null}
          <Button
            size="sm"
            variant="secondary"
            className="mt-2.5"
            loading={ajuster.isPending}
            onClick={() => {
              if (
                ajustement.retirer.length === 0 ||
                window.confirm(traduireDansLaLangueActive('Retirer ces jours et leurs activités ?'))
              ) {
                ajuster.mutate();
              }
            }}
          >
            {ajustement.ajouter.length > 0 ? 'Ajouter les jours manquants' : 'Retirer les jours en trop'}
          </Button>
        </Banner>
      )}

      {!enregistre && (
        <>
          <Card>
            <CardBody className="space-y-3">
              <p className="font-semibold">Construire le programme</p>
              <p className="text-muted text-sm leading-relaxed">
                Tripora propose la structure du séjour — quel type de moment, quel jour, à
                quelle heure, avec quelle enveloppe — en réservant un créneau à la première
                envie de chaque participant. Puis il propose de vraies activités pour chaque
                créneau, à leur moment de la journée. <strong>Aucun lieu n’est inventé</strong> :
                tout vient du carnet d’activités ou d’OpenStreetMap, et vous gardez la main.
              </p>
              {planPropose && !planPropose.everyoneServed && (
                <p className="text-gold-700 dark:text-gold-300 text-sm">
                  Le séjour est trop court pour servir toutes les envies du groupe.
                </p>
              )}
              <Button block loading={generer.isPending} onClick={() => generer.mutate()}>
                Générer le programme
              </Button>
            </CardBody>
          </Card>
        </>
      )}

      {aCompleter.length > 0 && (
        <Card className="border-brand-200 dark:border-brand-800 border-dashed">
          <CardBody className="space-y-2">
            <div className="flex items-center gap-2">
              <MapPinned className="text-brand-500 size-4 shrink-0" aria-hidden />
              <h2 className="text-sm font-bold">Des vrais lieux pour ces créneaux</h2>
            </div>
            <p className="text-muted text-sm leading-relaxed">
              {aCompleter.length} moment{aCompleter.length > 1 ? 's' : ''} du séjour
              {aCompleter.length > 1 ? ' portent' : ' porte'} encore un titre générique.
              Tripora peut y poser des activités qui existent, chacune à son moment — le
              coucher du soleil le soir, l’excursion à la journée seule dans sa journée — avec
              son prix réel, et regroupées par quartier pour ne pas traverser la ville quatre
              fois.
            </p>
            <p className="text-muted text-sm leading-relaxed">
              {(envies.data?.votants ?? 0) > 0 ? (
                <>
                  Ce que le groupe a réclamé dans{' '}
                  <Link to={`/voyages/${id}/a-faire`} className="text-brand-600 dark:text-brand-300 underline-offset-2 hover:underline">
                    À faire
                  </Link>{' '}
                  passe en premier ; ce qu’il a refusé n’est jamais proposé.
                </>
              ) : (
                <>
                  Pour que ce soit vos choix qui passent en premier, marquez vos envies dans{' '}
                  <Link to={`/voyages/${id}/a-faire`} className="text-brand-600 dark:text-brand-300 underline-offset-2 hover:underline">
                    À faire
                  </Link>
                  .
                </>
              )}
            </p>
            <Button
              block
              variant="secondary"
              loading={completer.isPending}
              onClick={() => completer.mutate(aCompleter)}
            >
              Compléter avec de vrais lieux
            </Button>
            {/* Ce que ça remplace était neutre ; ce que quelqu'un a écrit ne
                bouge pas. Et chaque ligne reste modifiable après coup. */}
            <p className="text-muted text-xs">
              Rien de ce que vous avez écrit ne sera touché, et chaque lieu reste
              modifiable ensuite.
            </p>
          </CardBody>
        </Card>
      )}

      {echanges.length > 0 && (
        <Card className="border-gold-400/50 border-dashed">
          <CardBody className="space-y-2">
            <div className="flex items-center gap-2">
              <ArrowLeftRight className="text-gold-600 dark:text-gold-400 size-4 shrink-0" aria-hidden />
              <h2 className="text-sm font-bold">La météo contrarie le programme</h2>
            </div>
            <ul className="space-y-1.5">
              {echanges.map((echange) => (
                <li key={`${echange.from}-${echange.to}`} className="text-sm leading-relaxed">
                  {echange.reason}
                </li>
              ))}
            </ul>
            {/* Tripora ne déplace rien tout seul : un itinéraire qui se
                réorganiserait pendant la nuit serait impossible à suivre. */}
            <p className="text-muted text-xs">
              À vous de voir — Tripora ne change rien sans vous. Les journées se réorganisent
              en déplaçant les activités avec les flèches.
            </p>
          </CardBody>
        </Card>
      )}

      {enregistre && enregistre.length > 0 && (
        <>
          <nav
            aria-label="Journées"
            className="-mx-1 flex gap-1 overflow-x-auto border-b px-1 filet"
          >
            {enregistre.map((jour) => (
              <button
                key={jour.id}
                type="button"
                onClick={() => setJourActif(jour.dayIndex)}
                aria-current={jourVu === jour.dayIndex ? 'true' : undefined}
                className={cn(
                  // Un onglet souligné plutôt qu'une gélule pleine : six
                  // gélules bleues alignées ressemblent à une barre de filtres
                  // d'application de commerce, pas aux jours d'un séjour.
                  'etiquette relative min-h-11 shrink-0 border-b-2 px-3 transition-colors',
                  jourVu === jour.dayIndex
                    ? 'border-brand-500 !text-[color:var(--text-strong)]'
                    : 'border-transparent',
                )}
              >
                Jour {jour.dayIndex}
              </button>
            ))}
          </nav>

          {enregistre
            .filter((jour) => jour.dayIndex === jourVu)
            .map((jour) => (
              <Journee
                key={jour.id}
                jour={jour}
                tripId={id!}
                destination={destination}
                dates={jour.date ? { jours: [jour.date], fixes: true } : dates}
                lieux={lieux.data?.liste ?? []}
                meteo={jour.date ? meteoParJour.get(jour.date) : undefined}
                reservations={jour.date ? reservationsDuJour(reservations.data ?? [], jour.date) : []}
                members={voyage.data?.members ?? []}
                enAjout={ajoutSur === jour.id}
                onOuvrirAjout={() => setAjoutSur(ajoutSur === jour.id ? null : jour.id)}
                onAjouter={(valeurs) =>
                  ajouter.mutate({ dayId: jour.id, voisins: jour.items, ...valeurs })
                }
                ajoutEnCours={ajouter.isPending}
                onSupprimer={(itemId) => supprimer.mutate(itemId)}
                onDeplacer={(item, sens) => deplacer.mutate({ item, sens, liste: jour.items })}
              />
            ))}

          {/* Le programme dans le calendrier de chacun : l'alarme du kecak
              sonne le jour J sans avoir à rouvrir Tripora. Il faut des dates :
              un séjour « en juillet, dix jours » ne se pose pas sur un agenda. */}
          <div className="space-y-1.5">
            <Button
              variant="secondary"
              block
              icon={<CalendarPlus className="size-4" aria-hidden />}
              disabled={!programmeDate(enregistre)}
              onClick={() =>
                void telechargerLeProgramme({
                  titre: voyage.data?.summary.title ?? destination.name,
                  fuseau: destination.timezone,
                  journees: enregistre,
                  reservations: reservations.data ?? [],
                })
              }
            >
              Ajouter à mon calendrier
            </Button>
            <p className="text-muted text-center text-xs">
              {programmeDate(enregistre) ? (
                `Un fichier pour Google Agenda, Apple ou Outlook, aux heures ${deLieu(destination.name)}.`
              ) : (
                <Link to={`/voyages/${id}/modifier`} className="text-brand-600 dark:text-brand-300 underline-offset-2 hover:underline">
                  Fixez les dates exactes du voyage pour pouvoir l’ajouter à un calendrier.
                </Link>
              )}
            </p>
          </div>

          <Button
            variant="ghost"
            block
            icon={<RotateCcw className="size-4" aria-hidden />}
            loading={regenerer.isPending}
            onClick={() => {
              if (window.confirm(traduireDansLaLangueActive('Régénérer effacera les ajouts du groupe. Continuer ?'))) {
                regenerer.mutate();
              }
            }}
          >
            Régénérer depuis les envies actuelles
          </Button>
        </>
      )}
    </div>
  );
}

function Journee({
  jour,
  tripId,
  destination,
  dates,
  lieux,
  meteo,
  reservations,
  members,
  enAjout,
  onOuvrirAjout,
  onAjouter,
  ajoutEnCours,
  onSupprimer,
  onDeplacer,
}: {
  jour: ItineraryDayView;
  tripId: string;
  /** Absente tant que le groupe n'a pas tranché : pas de lieux à proposer. */
  destination: Destination | undefined;
  /** Ce jour-là ou, tant qu'il n'a pas de date, ce qu'on sait de celles du voyage. */
  dates: DatesDuVoyage | null;
  /** Les lieux connus de la destination, pour retrouver la saison de ceux qui sont posés. */
  lieux: readonly Poi[];
  /** La prévision de ce jour-là, si le départ est assez proche. */
  meteo: DailyWeather | undefined;
  /** Ce qui est réservé ce jour-là : arrivée, nuit, départ, visite. */
  reservations: readonly MomentDeReservation[];
  members: readonly MemberPreference[];
  enAjout: boolean;
  onOuvrirAjout: () => void;
  onAjouter: (valeurs: {
    title: string;
    startTime: string;
    cost: string;
    notes: string | null;
  }) => void;
  ajoutEnCours: boolean;
  onSupprimer: (itemId: string) => void;
  onDeplacer: (item: ItineraryItem, sens: -1 | 1) => void;
}) {
  const [titre, setTitre] = useState('');
  const [heure, setHeure] = useState('');
  const [cout, setCout] = useState('');
  const [note, setNote] = useState<string | null>(null);

  const total = jour.items.reduce((somme, item) => somme + item.costCents, 0);
  // Ajouté quand même, ou posé avant que les dates ne bougent : le programme le rappelle.
  const fermes = new Map(
    lieux.filter((lieu) => !estPossible(lieu, dates)).map((lieu) => [fold(lieu.name), lieu]),
  );

  return (
    <section className="animate-rise space-y-3">
      <header className="flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate font-semibold">{jour.summary}</h2>
          {jour.date && (
            <p className="text-muted flex flex-wrap items-center gap-x-2 text-sm">
              <span>
                {new Date(`${jour.date}T00:00:00`).toLocaleDateString(localeActive(), {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}
              </span>
              {meteo && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
                    dayVerdict(meteo) === 'dedans'
                      ? 'bg-gold-500/15 text-gold-700 dark:text-gold-300'
                      : 'bg-[color:var(--surface-muted)]',
                  )}
                >
                  <Icone nom={weatherIcon(meteo.code)} className="size-3.5" />
                  {describeDay(meteo)}
                  {dayVerdict(meteo) === 'dedans' && ' — plutôt à l’abri'}
                </span>
              )}
            </p>
          )}
        </div>
        <span className="text-muted shrink-0 text-sm tabular-nums">
          {formatCents(total, 'EUR', { hideCentimes: true })}
        </span>
      </header>

      {reservations.length > 0 && (
        <Link
          to={`/voyages/${tripId}/reservations`}
          className="surface-raised block space-y-1 rounded-2xl border border-[color:var(--border-subtle)] px-4 py-3 text-sm"
          aria-label="Réservé ce jour-là — voir les réservations"
        >
          {reservations.map((moment) => (
            <p key={`${moment.quoi}-${moment.reservation.id}`} className="flex items-center gap-2">
              {moment.reservation.type === 'hebergement' ? (
                <BedDouble className="text-brand-600 size-4 shrink-0" aria-hidden />
              ) : (
                <Ticket className="text-brand-600 size-4 shrink-0" aria-hidden />
              )}
              <span className="min-w-0 truncate">{phraseDeReservation(moment)}</span>
            </p>
          ))}
        </Link>
      )}

      {/* Une journée est une suite, pas un tas. Chaque créneau était une carte
          flottante : six boîtes empilées, six ombres, et aucun lien visible
          entre le matin et le soir. Le rail rétablit la seule chose qui compte
          ici — que ça s'enchaîne. Les créneaux se séparent par un filet, comme
          les lignes d'un programme imprimé. */}
      <ul className="relative ps-11">
        <span
          aria-hidden
          className="absolute inset-y-4 start-4 w-px bg-[color:var(--border-subtle)]"
        />
        {jour.items.map((item, index) => (
          <li key={item.id} className="relative border-b py-3 filet last:border-b-0">
            <div className="flex items-start gap-3">
                <span
                  aria-hidden
                  // Le décalage est négatif : la pastille se positionne par
                  // rapport au `li`, dont le bord gauche est déjà rentré des
                  // 44 px du rail. À `start-0` elle retombait sur le texte.
                  className="surface-raised absolute -start-11 top-3 grid size-8 shrink-0
                             place-items-center rounded-full border filet
                             text-[color:var(--text-muted)]"
                >
                  <Icone
                    nom={item.axis ? AXIS_ICON[item.axis] : (ICONES[item.kind] ?? 'lieu')}
                    className="size-4"
                  />
                </span>

                <div className="min-w-0 flex-1">
                  {item.startTime && (
                    <span className="etiquette chiffres block">{item.startTime}</span>
                  )}
                  <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold">{item.title}</span>
                    {item.costCents > 0 && (
                      <span className="text-muted chiffres text-sm">
                        {formatCents(item.costCents, 'EUR', { hideCentimes: true })}
                      </span>
                    )}
                  </p>
                  <HorsSaison lieu={fermes.get(fold(item.title))} dates={dates} />
                  {item.reason && (
                    <p className="text-muted mt-0.5 text-xs leading-snug">{item.reason}</p>
                  )}
                  {item.notes && <p className="mt-1 text-sm">{item.notes}</p>}
                </div>

                {/* En ligne plutôt qu'empilés : trois boutons l'un sous l'autre
                    imposaient 230 px de haut par créneau, soit quatre visibles
                    sur un téléphone. */}
                <div className="-me-1 -mt-0.5 flex shrink-0 gap-0.5">
                  <BoutonIcone
                    label={`Monter ${item.title}`}
                    disabled={index === 0}
                    onClick={() => onDeplacer(item, -1)}
                  >
                    <ChevronUp className="size-4" aria-hidden />
                  </BoutonIcone>
                  <BoutonIcone
                    label={`Descendre ${item.title}`}
                    disabled={index === jour.items.length - 1}
                    onClick={() => onDeplacer(item, 1)}
                  >
                    <ChevronDown className="size-4" aria-hidden />
                  </BoutonIcone>
                  <BoutonIcone label={`Retirer ${item.title}`} onClick={() => onSupprimer(item.id)}>
                    <Trash2 className="size-4" aria-hidden />
                  </BoutonIcone>
                </div>
            </div>
          </li>
        ))}
      </ul>

      {enAjout ? (
        <Card>
          <CardBody className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold">Ajouter au programme</p>
              <BoutonIcone label="Annuler" onClick={onOuvrirAjout}>
                <X className="size-4" aria-hidden />
              </BoutonIcone>
            </div>
            <EpinglesDuGroupe
              tripId={tripId}
              dejaAuProgramme={jour.items.map((item) => item.title)}
              onChoisir={(epingle) => {
                setTitre(epingle.label);
                setNote(epingle.address ?? epingle.url);
              }}
            />

            {destination && (
              <LieuxSuggeres
                destination={destination}
                members={members}
                dates={dates}
                onChoisir={(lieu: Poi) => {
                  setTitre(lieu.name);
                  setNote(null);
                }}
              />
            )}

            <Field
              label="Quoi ?"
              hint={
                destination
                  ? 'Choisissez ci-dessus, ou écrivez ce que vous voulez.'
                  : 'Le nom du vrai lieu, celui que vous avez trouvé.'
              }
            >
              <TextInput
                value={titre}
                onChange={(event) => setTitre(event.target.value)}
                placeholder="Marché de Sant Antoni"
                aria-label="Nom du lieu ou de l’activité"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="À quelle heure ?">
                <TextInput
                  type="time"
                  value={heure}
                  onChange={(event) => setHeure(event.target.value)}
                />
              </Field>
              <Field label="Combien ?">
                <MoneyInput label="Coût" placeholder="15" value={cout} onChange={setCout} devise={deviseDeSaisie()} />
              </Field>
            </div>
            <Button
              block
              disabled={titre.trim().length === 0}
              loading={ajoutEnCours}
              onClick={() => {
                onAjouter({ title: titre, startTime: heure, cost: cout, notes: note });
                setTitre('');
                setHeure('');
                setCout('');
                setNote(null);
              }}
            >
              Ajouter
            </Button>
          </CardBody>
        </Card>
      ) : (
        <Button
          variant="secondary"
          block
          icon={<Plus className="size-4" aria-hidden />}
          onClick={onOuvrirAjout}
        >
          Ajouter un lieu à cette journée
        </Button>
      )}
    </section>
  );
}

function BoutonIcone({
  label,
  disabled = false,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'text-muted grid size-9 place-items-center rounded-lg transition-colors',
        'hover:text-brand-500 disabled:opacity-30',
      )}
    >
      {children}
    </button>
  );
}

function Retour({ id }: { id: string | undefined }) {
  return (
    <Link
      to={`/voyages/${id ?? ''}`}
      className="text-muted hover:text-brand-500 -ms-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm transition-colors"
    >
      <ArrowLeft className="size-4" aria-hidden />
      Retour au voyage
    </Link>
  );
}

