import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { Smartphone } from 'lucide-react';
import { codeDuPays, essentielles, type Destination } from '@tripora/core';
import { Volet } from '@/components/ui/Volet';
import { FicheApplication, NomsDApplications } from '@/components/FicheApplication';
import { getApps } from '@/lib/apps';

/**
 * Ce qu'il faut installer avant de partir, sur l'aperçu du voyage.
 *
 * L'encart ne montre que quelques applications — une par rubrique, les plus
 * locales d'abord, puis ce que le trajet demande (une eSIM hors de l'Union, un
 * compte en devises hors de l'euro). Le catalogue entier est à un lien de là.
 * Le pari est qu'une courte liste se lit et se suit, là où trente fiches se
 * referment.
 *
 * Il n'apparaît qu'une fois la destination arrêtée : « installez Grab » ne
 * veut rien dire tant que le groupe hésite entre Bangkok et Porto.
 */
export function ApplicationsUtiles({
  tripId,
  destination,
  paysDeDepart,
}: {
  tripId: string;
  destination: Destination;
  /** Le nom du pays d'où part le groupe, quand on le connaît. */
  paysDeDepart?: string;
}) {
  const api = getApps();

  const catalogue = useQuery({
    queryKey: ['applications-publiees'],
    queryFn: () => api!.listPublished(),
    enabled: Boolean(api),
    // Le catalogue bouge de quelques lignes par mois : le relire à chaque
    // ouverture d'écran serait un aller-retour pour rien.
    staleTime: 30 * 60 * 1000,
  });

  const tete = essentielles(catalogue.data ?? [], {
    destinationId: destination.id,
    countryCode: destination.countryCode,
    paysDeDepart: codeDuPays(paysDeDepart),
  });

  if (tete.length === 0) return null;

  return (
    <Volet
      icone={
        <span
          aria-hidden
          className="bg-brand-500/15 text-brand-600 dark:text-brand-300 grid size-10 shrink-0 place-items-center rounded-xl"
        >
          <Smartphone className="size-5" />
        </span>
      }
      titre="À installer avant de partir"
      apercu={<NomsDApplications apps={tete} />}
    >
        <p className="text-muted text-sm">
          Une application par besoin : celles du pays d’abord, puis ce que votre trajet demande.
        </p>

        <div className="space-y-2">
          {tete.map((app) => (
            <FicheApplication key={app.id} app={app} portee={app.portee} />
          ))}
        </div>

        <Link
          to={`/voyages/${tripId}/applications`}
          className="text-brand-600 dark:text-brand-300 inline-flex min-h-11 items-center text-sm font-semibold"
        >
          Voir toutes les applications utiles
        </Link>
    </Volet>
  );
}
