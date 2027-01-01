import { useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Lock, LockOpen, MapPin, Pencil, Users, Wallet } from 'lucide-react';
import {
  deLieu,
  retourAuPlusTard,
  dateDuJour,
  estimateTransportOptions,
  findDestination,
  formatCents,
  hasAnswered,
  localeActive,
  MONTHS_FR,
  paysDuPoint,
  resumerLeCoffre,
  resumerLesTaches,
  sondagesEnAttente,
  targetMonth,
  trajetEnFrance,
  tripReadiness,
  type Continent,
} from '@tripora/core';
import { Banner } from '@/components/ui/Banner';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProposalCard } from '@/components/ProposalCard';
import { cleVoyage, getTripRepository } from '@/lib/trips';
import { estUnTitrePropose, titreDuVoyage } from '@/lib/titreDuVoyage';
import { requeteDesReservations } from '@/lib/reservations';
import { requeteDesSondages } from '@/lib/sondages';
import { requeteDesTaches } from '@/lib/taches';
import { requeteDuCoffre } from '@/lib/coffre';
import { requeteDesDocuments } from '@/lib/documents';
import { requeteDuJournal } from '@/lib/journal';
import { useRappelsDuVoyage } from '@/lib/rappels';
import { requeteDesEnvies } from '@/lib/envies';
import { supabase } from '@/lib/supabase';
import { getCollaboration } from '@/lib/collaboration';
import { getVoting, groupChoice, preferenceScore, type VoteValue } from '@/lib/votes';
import { useProposals } from '@/lib/useProposals';
import { useGroupRealtime } from '@/lib/useGroupRealtime';
import { useAuth } from '@/lib/auth-context';
import { VoteBar } from '@/components/VoteBar';
import { Reserver } from '@/components/Reserver';
import { ApplicationsUtiles } from '@/components/ApplicationsUtiles';
import { MeteoPrevue } from '@/components/MeteoPrevue';
import { EmpreinteDuVoyage } from '@/components/EmpreinteDuVoyage';
import { SuivreLePrix } from '@/components/SuivreLePrix';
import { BaissesDuVoyage } from '@/components/BaissesDuVoyage';
import { CarteHorsLigne } from '@/components/CarteHorsLigne';
import { LeVoyageAuPresent } from '@/components/LeVoyageAuPresent';
import { AvisDeVoyage } from '@/components/AvisDeVoyage';
import { InfosPratiques } from '@/components/InfosPratiques';
import { OuEnEstLeGroupe } from '@/components/OuEnEstLeGroupe';
import { Assistant } from '@/components/Assistant';
import { toFailure } from '@/lib/errors';
import { OutilsDuVoyage } from '@/components/OutilsDuVoyage';
import { signaler } from '@/lib/feedback';
import { ProchainGeste } from '@/components/ProchainGeste';
import { getItinerary } from '@/lib/itinerary';
import { getTripsOuverts } from '@/lib/tripsOuverts';
import { EnTeteDesPropositions } from '@/components/EnTeteDesPropositions';
import { DAutresIdees, OuChercher } from '@/components/ReglagesDesPropositions';
import { useEcranLarge } from '@/lib/useEcranLarge';
import { cn } from '@/lib/cn';
import { useReglagesDesPropositions } from '@/lib/useReglagesDesPropositions';
import { ecarteesApres } from '@/lib/autresIdees';
import { Ligne, ListeFantome } from '@/components/ui/Squelette';
import { Couverture } from '@/components/Couverture';
import { TitreDePage } from '@/components/TitreDePage';

export default function TripDetail() {
  const { id } = useParams<{ id: string }>();
  const repository = getTripRepository();
  const voting = getVoting();
  const { identity } = useAuth();
  const queryClient = useQueryClient();
  const ecranLarge = useEcranLarge();

  const { data, isLoading, error } = useQuery({
    queryKey: cleVoyage(id),
    queryFn: () => repository.get(id!),
    enabled: Boolean(id),
  });

  // Les propositions se recalculent toutes seules dès qu'un participant
  // rejoint ou renseigne ses envies, et les votes des autres apparaissent
  // sans rechargement.
  useGroupRealtime(id);

  const votes = useQuery({
    queryKey: ['votes', id],
    queryFn: () => voting.listTallies(id!, identity!.id),
    enabled: Boolean(id && identity),
  });

  const voter = useMutation({
    mutationFn: ({ destinationId, value }: { destinationId: string; value: VoteValue | null }) => {
      signaler('tape');
      return voting.cast(id!, destinationId, value);
    },
    // Le vote est un geste réflexe : on n'attend pas le serveur pour montrer
    // le résultat, et on se resynchronise juste après.
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['votes', id] }),
  });

  const verrouiller = useMutation({
    mutationFn: async (destinationId: string | null) => {
      if (!destinationId) return voting.unlockDestination(id!);
      await voting.lockDestination(id!, destinationId);
      // Un titre composé par Tripora (« Lisbonne à 4 ») suit la destination
      // arrêtée : on l'écrit aussi en base, pour les notifications et les
      // autres appareils. Sans conséquence s'il échoue : l'affichage le corrige.
      const titre = data?.summary.title;
      if (titre && estUnTitrePropose(titre)) {
        const nouveau = titreDuVoyage(titre, { destinationId, participants: data?.summary.participants });
        if (nouveau !== titre) await getTripRepository().update(id!, { title: nouveau }).catch(() => undefined);
      }
    },
    // Trancher la destination est le geste le plus engageant du parcours : il
    // mérite un retour qui se distingue d'un simple appui.
    onSuccess: () => {
      signaler('decision');
      return queryClient.invalidateQueries({ queryKey: ['trip'] });
    },
    onError: () => signaler('echec'),
  });

  const { proposals, prix, prixEnCours, normales } = useProposals(data);

  // Où chercher, et ce qu'on a mis de côté : l'organisateur les règle, la
  // nouvelle liste s'affiche aussitôt. Un voyage relu depuis un cache d'avant
  // ces réglages n'en a pas.
  const reglages = useReglagesDesPropositions(id);
  const regions: readonly Continent[] = data?.constraints.regions ?? [];
  const ecartees: readonly string[] = data?.ecartees ?? [];
  const affichees = useMemo(
    () => proposals?.scores.map((score) => score.destinationId) ?? [],
    [proposals],
  );

  function changerLesContinents(continents: Continent[]) {
    reglages.mutate({ regions: continents });
  }

  function dAutresIdees(partantes: string[]) {
    reglages.mutate({ ecartees: ecarteesApres(ecartees, partantes) });
    // La nouvelle liste remplace l'ancienne tout de suite : on remonte la lire.
    document.getElementById('propositions')?.scrollIntoView({
      behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  function revoirLesEcartees() {
    reglages.mutate({ ecartees: [] });
  }

  // Ce que « le prochain geste » a besoin de savoir, et que l'écran connaît
  // déjà : ce que j'ai fait, moi, par opposition à ce que le groupe a fait.
  const monProfil = data?.members.find((membre) => membre.userId === identity?.id);
  const jAiRepondu = monProfil ? hasAnswered(monProfil.weights) : false;
  const jAiVote = Object.values(votes.data?.tallies ?? {}).some((tally) => tally.mine !== null);

  const etatDuGroupe = data
    ? tripReadiness({
        constraints: data.constraints,
        members: data.members,
        votes: votes.data?.voters ?? 0,
        locked: Boolean(data.lockedDestinationId),
      })
    : null;

  // L'itinéraire n'est chargé que si la destination est arrêtée : avant, il
  // n'existe pas, et l'appel serait un aller-retour pour un tableau vide.
  const reservations = useQuery(requeteDesReservations(id));
  const sondages = useQuery(requeteDesSondages(id));
  const taches = useQuery(requeteDesTaches(id));
  const coffre = useQuery(requeteDuCoffre(id));
  const documents = useQuery(requeteDesDocuments(id));
  const journal = useQuery(requeteDuJournal(id));
  // Mes avis sur le carnet : combien d'idées il me reste à juger dans « Découvrir ».
  const envies = useQuery({ ...requeteDesEnvies(id, identity?.id ?? 'moi'), enabled: Boolean(id && data?.lockedDestinationId) });
  const mesAvis = Object.values(envies.data?.parActivite ?? {}).filter((avis) => avis.moi !== null).length;
  const moiIci = supabase ? identity?.id : 'moi';

  const itineraire = useQuery({
    queryKey: ['itineraire', id],
    queryFn: () => getItinerary().load(id!),
    enabled: Boolean(id && data?.lockedDestinationId),
    staleTime: 5 * 60 * 1000,
  });
  const itineraireVide = (itineraire.data ?? []).every((jour) => jour.items.length === 0);

  // Combien de gens attendent une réponse. Seul l'organisateur d'un voyage
  // publié a quelque chose à y voir : pour tous les autres, l'appel n'aurait
  // aucune raison d'être fait.
  const candidatures = useQuery({
    queryKey: ['candidatures-en-attente', id],
    queryFn: async () =>
      (await getTripsOuverts().candidatures(id!)).filter((c) => c.suite === 'en-attente').length,
    enabled: Boolean(id && data?.isOwner && data?.lockedDestinationId),
    staleTime: 60 * 1000,
  });

  // Le catalogue d'activités ne vit pas dans le paquet principal : on le fait
  // venir une fois la destination connue, et la case « À faire » apparaît à
  // son arrivée — le temps d'un fichier déjà en cache, en pratique.
  const nombreDActivites = useQuery({
    queryKey: ['nombre-d-activites', data?.lockedDestinationId ?? null],
    queryFn: async () => {
      const { activitesDe } = await import('@tripora/core/activites');
      return activitesDe(data!.lockedDestinationId!).length;
    },
    enabled: Boolean(data?.lockedDestinationId),
    staleTime: Infinity,
  });

  const villeRetenue = data?.lockedDestinationId
    ? findDestination(data.lockedDestinationId)
    : undefined;

  // Les rappels sur le téléphone : la veille du départ, les vols et les
  // visites réservés, les tâches qui me reviennent.
  const datesExactes = data?.constraints.dateMode === 'exact';
  const voyageARappeler = useMemo(
    () =>
      data
        ? {
            id: data.summary.id,
            ville: villeRetenue?.name ?? null,
            debut: datesExactes ? (data.constraints.startDate ?? null) : null,
            fin: datesExactes ? (data.constraints.endDate ?? null) : null,
            fuseau: villeRetenue?.timezone ?? null,
          }
        : null,
    [data, villeRetenue, datesExactes],
  );
  useRappelsDuVoyage(voyageARappeler, { moi: moiIci, taches: taches.data, reservations: reservations.data });

  /**
   * Les étapes choisies à la création, quand il y en a plusieurs.
   *
   * L'écran de création accepte d'enchaîner les villes ; jusqu'ici seule la
   * première survivait à l'enregistrement, et les suivantes disparaissaient
   * sans un mot. On les affiche maintenant toutes.
   */
  const etapes = useMemo(
    () =>
      (data?.shortlist ?? [])
        .map((identifiant) => findDestination(identifiant))
        .filter((entree): entree is NonNullable<typeof entree> => entree !== undefined),
    [data?.shortlist],
  );

  // Où l'on va ; et tant que rien n'est arrêté, ce qui a des voix. Un pays
  // déconseillé après coup quitte les propositions : l'avis dit pourquoi.
  const envisagees = useMemo(() => {
    const voix = data?.lockedDestinationId
      ? [data.lockedDestinationId]
      : Object.values(votes.data?.tallies ?? {})
          .filter((tally) => preferenceScore(tally) > 0)
          .map((tally) => tally.destinationId);
    const misesDeCote = new Set(data?.ecartees);
    const villes = voix
      .filter((identifiant) => !misesDeCote.has(identifiant))
      .map((identifiant) => findDestination(identifiant))
      .filter((ville) => ville !== undefined);
    return [...new Set([...etapes, ...villes])];
  }, [data, votes.data, etapes]);

  // Ce que les votes désignent, qui n'est pas forcément ce que le calcul
  // classe en tête — et c'est très bien : le calcul propose, le groupe dispose.
  const choix = useMemo(() => {
    if (!proposals || !votes.data) return null;
    return groupChoice(
      votes.data.tallies,
      proposals.scores.map((score) => score.destinationId),
    );
  }, [proposals, votes.data]);

  if (isLoading) {
    // Le voyage arrive dans cet ordre-là : un en-tête, un geste, la grille des
    // écrans, les propositions. Mettre l'écran en place tout de suite évite le
    // saut du vide au plein, et rend l'attente plus courte qu'elle ne l'est.
    return (
      <div className="mx-auto w-full max-w-2xl space-y-5 px-5 pt-4 pb-28">
        <div className="space-y-2.5">
          <Ligne className="h-6 w-3/5" />
          <Ligne className="h-2.5 w-2/5" />
        </div>
        <ListeFantome combien={3} lignes={2} />
      </div>
    );
  }

  const enBandeau = ecranLarge && Boolean(villeRetenue);

  // Les blocs de l'écran, posés dans deux ordres : à la file sur un téléphone,
  // sur un ordinateur en deux colonnes — ce qu'on fait à gauche, ce qu'on
  // consulte à droite.
  const present = data && (
    <>
      <AvisDeVoyage destinations={envisagees} />

      {data.constraints.dateMode === 'exact' && (
        <LeVoyageAuPresent
          tripId={data.summary.id}
          debut={data.constraints.startDate ?? null}
          fin={data.constraints.endDate ?? null}
          fuseau={villeRetenue?.timezone}
          reservations={reservations.data}
          itineraire={itineraire.data ?? undefined}
          infosDuCoffre={coffre.data?.length}
        />
      )}

      <BaissesDuVoyage tripId={data.summary.id} />

      <ProchainGeste
        tripId={data.summary.id}
        readiness={etatDuGroupe!}
        jAiRepondu={jAiRepondu}
        jAiVote={jAiVote}
        jeSuisOrganisateur={data.isOwner}
        destinationArretee={Boolean(data.lockedDestinationId)}
        itineraireVide={itineraireVide}
        collaborationPossible={Boolean(getCollaboration())}
        propositions={proposals?.scores.length ?? 0}
      />
    </>
  );
  const avancement = data && (
    <>
      <OuEnEstLeGroupe
        constraints={data.constraints}
        members={data.members}
        votes={votes.data?.voters ?? 0}
        locked={Boolean(data.lockedDestinationId)}
      />
    </>
  );
  const sansProposition = data && (
    <>
      {proposals && proposals.scores.length === 0 && (
        <>
          <Banner tone="warning" title="Aucune destination ne colle">
            {ecartees.length > 0 && (
              <>Celles qui collaient ont toutes été mises de côté. </>
            )}
            Essayez d’élargir le budget, la période ou la durée, ou choisissez d’autres
            continents. Avec très peu de temps et très peu de budget, il ne reste parfois
            rien d’honnête à proposer.
            {data.isOwner && ecartees.length > 0 && (
              <>
                {' '}
                <button type="button" onClick={revoirLesEcartees} className="underline">
                  Revoir les destinations mises de côté
                </button>
              </>
            )}
          </Banner>
          {!data.lockedDestinationId && (
            <OuChercher
              regions={regions}
              estOrganisateur={data.isOwner}
              onChange={changerLesContinents}
            />
          )}
          {reglages.isError && <ReglageNonEnregistre />}
        </>
      )}
    </>
  );
  const outils = data && (
    <>
      <OutilsDuVoyage
        enRail={ecranLarge && !villeRetenue}
        tripId={data.summary.id}
        destinationVerrouillee={Boolean(data.lockedDestinationId)}
        collaborationActive={Boolean(getCollaboration())}
        attente={decrireAttente(data.members.length, data.constraints.participants)}
        destinationConnue={Boolean(villeRetenue)}
        estOrganisateur={data.isOwner}
        candidaturesEnAttente={candidatures.data ?? 0}
        nombreDActivites={nombreDActivites.data ?? 0}
        nombreDeReservations={reservations.data?.length ?? 0}
        nombreDeSondages={sondages.data?.length ?? 0}
        sondagesAVoter={sondagesEnAttente(sondages.data ?? [], moiIci)}
        aDecouvrir={Math.max(0, (nombreDActivites.data ?? 0) - mesAvis)}
        coffre={resumerLeCoffre(coffre.data ?? [], documents.data?.length ?? 0)}
        nombreDePhotos={journal.data?.length ?? 0}
        termine={Boolean(
          datesExactes && data.constraints.endDate && data.constraints.endDate < dateDuJour(villeRetenue?.timezone),
        )}
        taches={{
          ...resumerLesTaches(taches.data ?? [], moiIci, dateDuJour()),
          total: taches.data?.length ?? 0,
        }}
      />

      {/* Après un vote, ce bandeau en annonce l'issue ; pour un voyage en
          plusieurs étapes, il les nomme. Une destination fixée dès la
          création, elle, est déjà sur la couverture et dans le titre :
          la répéter sous la grille n'apprenait rien. */}
      {data.lockedDestinationId && (data.destinationMode === 'suggest' || etapes.length > 1) && (
        <Banner tone="info" title="Destination retenue">
          {etapes.length > 1 ? (
            <>
              Le voyage passe par{' '}
              <strong>{etapes.map((etape) => etape.name).join(', ')}</strong>. Le programme
              et la carte se construiront autour de ces étapes.
            </>
          ) : (
            <>
              Le groupe part à{' '}
              <strong>
                {findDestination(data.lockedDestinationId)?.name ?? data.lockedDestinationId}
              </strong>
              . Le programme et la carte se construiront autour d’elle.
            </>
          )}
          {/* Rouvrir n'a de sens que là où il y a eu un vote : un voyage
              dont la destination a été choisie à la création n'en a jamais
              eu, et le bouton proposerait d'annuler ce choix sans rien
              offrir à la place. */}
          {data.isOwner && data.destinationMode === 'suggest' && (
            <>
              {' '}
              <button
                type="button"
                onClick={() => verrouiller.mutate(null)}
                className="underline"
              >
                Rouvrir le vote
              </button>
            </>
          )}
        </Banner>
      )}
    </>
  );
  const surPlace = data && (
    <>
      {villeRetenue && (
        <MeteoPrevue constraints={data.constraints} destination={villeRetenue} />
      )}

      {villeRetenue && (
        <EmpreinteDuVoyage
          depart={data.constraints.origin}
          destination={villeRetenue}
          participants={data.constraints.participants}
        />
      )}

      {villeRetenue && (
        <InfosPratiques
          destination={villeRetenue}
          paysDeDepart={data.constraints.origin.country ?? paysDuPoint(data.constraints.origin)}
          retour={retourAuPlusTard(data.constraints)}
        />
      )}
    </>
  );
  const reserver = data && (
    <>
      {villeRetenue && (
        <Reserver constraints={data.constraints} destination={villeRetenue} />
      )}
    </>
  );
  const aGarder = data && (
    <>
      {villeRetenue && <CarteHorsLigne destination={villeRetenue} />}

      {villeRetenue &&
        estimateTransportOptions(data.constraints.origin, villeRetenue, data.constraints.participants).some(
          (option) => option.mode === 'plane',
        ) && (
          <SuivreLePrix
            enCarte
            tripId={data.summary.id}
            constraints={data.constraints}
            destination={villeRetenue}
          />
        )}
    </>
  );
  const applications = data && (
    <>
      {villeRetenue && id && (
        <ApplicationsUtiles
          tripId={id}
          destination={villeRetenue}
          paysDeDepart={data.constraints.origin.country ?? paysDuPoint(data.constraints.origin)}
        />
      )}
    </>
  );
  const assistant = data && (
    <>
      {proposals && proposals.scores.length > 0 && (
        <Assistant
          constraints={data.constraints}
          members={data.members}
          scores={proposals.scores}
          {...(villeRetenue ? { lockedName: villeRetenue.name } : {})}
        />
      )}
    </>
  );
  const propositions = data && (
    <>
      {proposals && proposals.scores.length > 0 && (
        <>
          <EnTeteDesPropositions
            combien={proposals.scores.length}
            membresPresents={data.members.length}
            membresAttendus={data.constraints.participants}
            prixEstimes={!prixEnCours && proposals.allEstimated}
            sourceConfiguree={Boolean(prix?.configured)}
          />

          {!data.lockedDestinationId && (
            <OuChercher
              regions={regions}
              estOrganisateur={data.isOwner}
              onChange={changerLesContinents}
            />
          )}

          {reglages.isError && <ReglageNonEnregistre />}

          {prixEnCours && (
            <Banner tone="info" title="Prix en cours de relevé">
              Le classement s’affiche avec les estimations, et se corrigera dès que les
              prix réels seront arrivés.
            </Banner>
          )}

          {prix?.quotaExceeded && (
            <Banner tone="warning" title="Limite gratuite atteinte pour aujourd’hui">
              Les prix relevés reviendront demain. Tout le reste de Tripora fonctionne,
              et les montants affichés restent des estimations honnêtes.
            </Banner>
          )}

          <ul className="animate-cascade grid grid-cols-1 gap-3 xl:grid-cols-2 xl:gap-4 [&>li>*]:h-full">
            {proposals.scores.map((score, index) => {
              const destination = findDestination(score.destinationId);
              if (!destination) return null;
              return (
                <li key={score.destinationId}>
                  <ProposalCard
                    rank={index + 1}
                    destination={destination}
                    score={score}
                    normalesAnnee={normales[score.destinationId]}
                    verrouillee={data.lockedDestinationId === score.destinationId}
                    choixDuGroupe={choix?.destinationId === score.destinationId}
                    transport={estimateTransportOptions(
                      data.constraints.origin,
                      destination,
                      data.constraints.participants,
                    )}
                    month={targetMonth(data.constraints)}
                    participants={data.constraints.participants}
                    membres={data.members}
                    depart={data.constraints.origin}
                    paysDeDepart={data.constraints.origin.country ?? paysDuPoint(data.constraints.origin)}
                    enFrance={trajetEnFrance(data.constraints.origin, destination)}
                    prixReleve={prix?.parDestination[score.destinationId]}
                    suiviDuPrix={
                      <SuivreLePrix
                        tripId={data.summary.id}
                        constraints={data.constraints}
                        destination={destination}
                      />
                    }
                    vote={
                      !data.lockedDestinationId ? (
                        <VoteBar
                          tally={votes.data?.tallies[score.destinationId]}
                          participants={Math.max(
                            data.members.length,
                            data.constraints.participants,
                          )}
                          disabled={voter.isPending}
                          onVote={(value) =>
                            voter.mutate({ destinationId: score.destinationId, value })
                          }
                        />
                      ) : undefined
                    }
                  />
                </li>
              );
            })}
          </ul>

          {!data.lockedDestinationId && (
            <DAutresIdees
              constraints={data.constraints}
              affichees={affichees}
              tallies={votes.data?.tallies}
              ecartees={ecartees}
              estOrganisateur={data.isOwner}
              enCours={reglages.isPending}
              onEcarter={dAutresIdees}
              onRevoir={revoirLesEcartees}
            />
          )}

          {!data.lockedDestinationId && (
            <Card id="trancher" className="scroll-mt-4">
              <CardBody className="space-y-3">
                <p className="font-semibold">Trancher</p>
                {choix ? (
                  <p className="text-muted text-sm leading-relaxed">
                    Les votes désignent{' '}
                    <strong>{findDestination(choix.destinationId)?.name}</strong>, avec{' '}
                    {choix.supporters} personne{choix.supporters > 1 ? 's' : ''} pour.
                    {choix.destinationId !== proposals.scores[0]?.destinationId && (
                      <>
                        {' '}Le calcul, lui, plaçait{' '}
                        {findDestination(proposals.scores[0]!.destinationId)?.name} en tête :
                        c’est le groupe qui décide.
                      </>
                    )}
                  </p>
                ) : (
                  <p className="text-muted text-sm leading-relaxed">
                    Personne n’a encore voté. Chacun peut aimer, mettre en préféré ou
                    écarter une destination — recliquer sur son choix le retire.
                  </p>
                )}

                {data.isOwner ? (
                  <Button
                    block
                    disabled={!choix}
                    loading={verrouiller.isPending}
                    icon={<Lock className="size-4" aria-hidden />}
                    onClick={() => choix && verrouiller.mutate(choix.destinationId)}
                  >
                    {choix
                      ? `Partir à ${findDestination(choix.destinationId)?.name}`
                      : 'En attente des votes'}
                  </Button>
                ) : (
                  <p className="text-muted flex items-center gap-1.5 text-xs">
                    <LockOpen className="size-3.5" aria-hidden />
                    Seul l’organisateur peut arrêter la destination.
                  </p>
                )}
              </CardBody>
            </Card>
          )}

          <Card>
            <CardBody className="space-y-2">
              <p className="font-semibold">Et ensuite ?</p>
              <p className="text-muted text-sm leading-relaxed">
                Les prochaines étapes : le programme jour par jour de la destination
                retenue, la carte, puis les dépenses pendant le voyage.
              </p>
              <Link to="/voyages">
                <Button variant="secondary" block>
                  Revenir à mes voyages
                </Button>
              </Link>
            </CardBody>
          </Card>
        </>
      )}
    </>
  );

  return (
    <div className="space-y-4 px-5 pt-6">
      <Link
        to="/voyages"
        className="text-muted hover:text-brand-500 -ms-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm transition-colors"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Mes trips
      </Link>

      {error && <Banner tone="warning">{toFailure(error).message}</Banner>}

      {!error && !data && (
        <Banner tone="warning" title="Voyage introuvable">
          Ce voyage n’existe plus, ou vous n’y avez pas accès.
        </Banner>
      )}

      {data && (
        <>
          <div className={cn(enBandeau && 'relative')}>
            {villeRetenue && <Couverture destination={villeRetenue} enBandeau={enBandeau} />}

            <header
              className={cn(
                'space-y-2',
                // Sur la photo : tout le texte passe en clair, liens compris.
                enBandeau &&
                  'absolute inset-x-0 bottom-0 z-10 p-8 text-white [&_.text-muted]:text-white/90 [&_a]:text-white [&_h1]:text-4xl [&_h1]:leading-tight',
              )}
            >
              {/* La maison de la planche : cet écran est l'accueil du voyage,
                  celui où ramène chaque « Retour au voyage » et d'où partent
                  toutes les autres pastilles de la grille. */}
              <TitreDePage pastille="accueil">{data.summary.title}</TitreDePage>
              <p className="text-muted flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" aria-hidden />
                  {`Départ ${deLieu(data.constraints.origin.name)}`}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-3.5" aria-hidden />
                  {data.members.length} / {data.constraints.participants}
                </span>
                <Link
                  to={`/voyages/${data.summary.id}/modifier`}
                  className="text-brand-600 dark:text-brand-300 inline-flex min-h-9 items-center gap-1.5 font-medium underline"
                >
                  <Pencil className="size-3.5" aria-hidden />
                  Modifier
                </Link>
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="size-3.5" aria-hidden />
                  {data.constraints.budgetPerPersonCents
                    ? `${formatCents(data.constraints.budgetPerPersonCents, 'EUR', { hideCentimes: true })} max`
                    : 'le moins cher possible'}
                </span>
              </p>
              {describePeriod(data.constraints) !== data.summary.title && (
                <p className="text-muted text-sm">{describePeriod(data.constraints)}</p>
              )}
            </header>
          </div>

          {ecranLarge ? (
            <div className="grid grid-cols-[minmax(0,1fr)_20rem] items-start gap-6 pt-2">
              <div className="min-w-0 space-y-6">
                {present}
                {sansProposition}
                {/* Tant qu'on choisit où aller, les propositions d'abord. */}
                {villeRetenue && outils}
                {propositions}
                {reserver}
                {applications}
              </div>
              <div className="space-y-6">
                {avancement}
                {!villeRetenue && outils}
                {assistant}
                {surPlace}
                {aGarder}
              </div>
            </div>
          ) : (
            <>
              {present}
              {avancement}
              {sansProposition}
              {outils}
              {surPlace}
              {reserver}
              {aGarder}
              {applications}
              {assistant}
              {propositions}
            </>
          )}
        </>
      )}
    </div>
  );
}

/** Un réglage des propositions refusé ou perdu : l'ancienne liste est revenue. */
function ReglageNonEnregistre() {
  return (
    <Banner tone="warning" title="Changement non enregistré">
      La liste précédente est revenue. Vérifiez votre connexion, puis réessayez.
    </Banner>
  );
}

function describePeriod(constraints: {
  dateMode: string;
  month?: number;
  startDate?: string;
  windowStart?: string;
  windowEnd?: string;
  durationDays: number;
}): string {
  const duree = `${constraints.durationDays} jour${constraints.durationDays > 1 ? 's' : ''}`;
  if (constraints.dateMode === 'month' && constraints.month) {
    return `${duree} en ${MONTHS_FR[constraints.month - 1]}`;
  }
  if (constraints.dateMode === 'exact' && constraints.startDate) {
    return `${duree} à partir du ${new Date(constraints.startDate).toLocaleDateString(localeActive())}`;
  }
  if (constraints.dateMode === 'window' && constraints.windowStart && constraints.windowEnd) {
    const from = new Date(constraints.windowStart).toLocaleDateString(localeActive());
    const to = new Date(constraints.windowEnd).toLocaleDateString(localeActive());
    return `${duree} entre le ${from} et le ${to}`;
  }
  return `${duree}, dates souples`;
}

/** Phrase d'état du groupe, affichée sous le raccourci vers les participants. */
function decrireAttente(presents: number, attendus: number): string {
  if (presents >= attendus) {
    return `${presents} participant${presents > 1 ? 's' : ''} · tout le monde est là`;
  }
  const manquants = attendus - presents;
  return `${presents} sur ${attendus} · il manque ${manquants} personne${manquants > 1 ? 's' : ''}`;
}
