import { Link } from 'react-router';
import { cn } from '@/lib/cn';
import { signaler } from '@/lib/feedback';
import { Pastille, type NomDePastille } from '@/components/Pastille';

/**
 * Les écrans du voyage, en une grille compacte.
 *
 * Ils étaient six cartes pleine largeur empilées, chacune avec un titre et une
 * phrase d'explication. C'est très lisible la première fois et pénible les
 * vingt suivantes : deux écrans de défilement pour atteindre un menu qu'on
 * connaît déjà par cœur.
 *
 * En grille, l'ensemble tient dans un regard. La phrase d'explication devient
 * une ligne courte sous le titre, et disparaît là où elle n'apprenait rien.
 * L'information vraiment vivante — combien d'amis manquent à l'appel — reste,
 * parce que c'est la seule qui change d'un jour à l'autre.
 *
 * Une seule case est mise en avant à la fois : celle de l'étape en cours. Tout
 * mettre en avant revient à ne rien mettre en avant.
 */
export function OutilsDuVoyage({
  tripId,
  destinationVerrouillee,
  collaborationActive,
  attente,
  destinationConnue,
  estOrganisateur,
  candidaturesEnAttente,
  nombreDActivites,
  nombreDeReservations = 0,
  nombreDeSondages = 0,
  sondagesAVoter = 0,
  taches,
  aDecouvrir = 0,
  coffre = null,
  nombreDePhotos = 0,
  termine = false,
  enRail = false,
}: {
  tripId: string;
  destinationVerrouillee: boolean;
  collaborationActive: boolean;
  /** Ce qu'il manque encore au groupe, en une ligne. */
  attente: string;
  /** Vrai quand l'encart d'applications de l'aperçu tient déjà ce rôle. */
  destinationConnue: boolean;
  estOrganisateur: boolean;
  /** Combien de gens attendent une réponse. Zéro quand le voyage n'est pas ouvert. */
  candidaturesEnAttente: number;
  /** Ce que le carnet d'activités connaît de la destination. Zéro : pas de case. */
  nombreDActivites: number;
  /** Ce que le groupe a déjà réservé. */
  nombreDeReservations?: number;
  /** Les sondages du voyage, et ceux qui attendent mon vote. */
  nombreDeSondages?: number;
  sondagesAVoter?: number;
  /** Ce qui reste à faire avant de partir, et ce qui m'est confié. */
  taches?: { aFaire: number; pourMoi: number; enRetard: number; total: number };
  /** Les idées du carnet que je n'ai pas encore jugées. */
  aDecouvrir?: number;
  /** « 2 codes · 1 wifi », ou `null` quand le coffre est vide. */
  coffre?: string | null;
  /** Les photos du journal. */
  nombreDePhotos?: number;
  /** Le séjour est fini : place au bilan. */
  termine?: boolean;
  /** Dans la colonne étroite d'un ordinateur : une case par ligne. */
  enRail?: boolean;
}) {
  const aDesActivites = nombreDActivites > 0;
  const cases = [
    // Rentré : le bilan passe en tête, c'est ce qu'on vient chercher.
    termine && {
      to: `/voyages/${tripId}/bilan`,
      pastille: 'bilan' as const,
      titre: 'Bilan',
      detail: 'Le voyage en chiffres',
      groupe: 'tete' as const,
      accent: true,
    },
    // — Préparer : ce qu'on fait avant de partir, dans l'ordre où on le fait.
    // « À faire » avant l'itinéraire : on choisit ce qu'on veut voir, puis on
    // le range dans les journées. L'ordre inverse demandait de savoir quoi
    // mettre dans un créneau avant d'avoir vu ce qui existait.
    // Découvrir d'abord : une idée à la fois, plein écran, qu'on garde d'un
    // glissement. C'est le plus rapide pour dire ce qui nous tente.
    destinationVerrouillee &&
      aDesActivites && {
        to: `/voyages/${tripId}/decouvrir`,
        pastille: 'decouvrir' as const,
        titre: 'Découvrir',
        detail: aDecouvrir > 0 ? `${aDecouvrir} idée${aDecouvrir > 1 ? 's' : ''} à glisser` : 'Le classement du groupe',
        groupe: 'preparer' as const,
        accent: false,
      },
    destinationVerrouillee &&
      aDesActivites && {
        to: `/voyages/${tripId}/a-faire`,
        pastille: 'meteo' as const,
        titre: 'À faire',
        detail: `${nombreDActivites} idées sur place`,
        groupe: 'preparer' as const,
        accent: false,
      },
    // « Programme » et non plus « Itinéraire » : l'itinéraire, pour tout le
    // monde, c'est le chemin jusqu'à la destination — l'écran « Trajet ».
    destinationVerrouillee && {
      to: `/voyages/${tripId}/itineraire`,
      pastille: 'itineraire' as const,
      titre: 'Programme',
      detail: 'Jour par jour',
      groupe: 'preparer' as const,
      accent: true,
    },
    destinationVerrouillee && {
      to: `/voyages/${tripId}/trajet`,
      pastille: 'transport' as const,
      titre: 'Trajet',
      detail: 'Comment y aller',
      groupe: 'preparer' as const,
      accent: false,
    },
    // Les réservations dès le départ : on réserve parfois le vol avant que
    // le groupe ait fini de choisir le reste.
    {
      to: `/voyages/${tripId}/reservations`,
      pastille: 'hebergements' as const,
      titre: 'Réservations',
      detail:
        nombreDeReservations > 0
          ? `${nombreDeReservations} réservation${nombreDeReservations > 1 ? 's' : ''}`
          : 'Hôtels, visites, trajets',
      groupe: 'preparer' as const,
      accent: false,
    },
    {
      to: `/voyages/${tripId}/qui-fait-quoi`,
      pastille: 'taches' as const,
      titre: 'Qui fait quoi',
      detail:
        !taches || taches.total === 0 ? 'Qui réserve quoi'
        : taches.enRetard > 0 ? `${taches.enRetard} en retard`
        : taches.pourMoi > 0 ? `${taches.pourMoi} pour vous`
        : taches.aFaire > 0 ? `${taches.aFaire} à faire`
        : 'Tout est fait',
      groupe: 'preparer' as const,
      accent: Boolean(taches && (taches.enRetard > 0 || taches.pourMoi > 0)),
    },
    destinationVerrouillee && {
      to: `/voyages/${tripId}/valise`,
      pastille: 'valise' as const,
      titre: 'Ma valise',
      detail: 'Selon le climat',
      groupe: 'preparer' as const,
      accent: false,
    },
    !destinationConnue && {
      to: `/voyages/${tripId}/applications`,
      pastille: 'applications' as const,
      titre: 'Applications',
      detail: 'À installer avant',
      groupe: 'preparer' as const,
      accent: false,
    },
      // — Entre vous : ce qui se décide et se partage à plusieurs.
    collaborationActive && {
      to: `/voyages/${tripId}/participants`,
      pastille: 'participants' as const,
      titre: 'Participants',
      detail: attente,
      groupe: 'ensemble' as const,
      accent: false,
    },
    {
      to: `/voyages/${tripId}/discussion`,
      pastille: 'discussion' as const,
      titre: 'Discussion',
      detail: 'Liens et épingles',
      groupe: 'ensemble' as const,
      accent: false,
    },
    {
      to: `/voyages/${tripId}/sondages`,
      pastille: 'sondages' as const,
      titre: 'Sondages',
      detail:
        sondagesAVoter > 0 ? `${sondagesAVoter} à voter`
        : nombreDeSondages > 0 ? `${nombreDeSondages} sondage${nombreDeSondages > 1 ? 's' : ''}`
        : 'Dates, logement, resto',
      // Un vote attendu, c'est le groupe qui attend : ça se remarque.
      groupe: 'ensemble' as const,
      accent: sondagesAVoter > 0,
    },
    {
      to: `/voyages/${tripId}/budget`,
      pastille: 'depenses' as const,
      titre: 'Dépenses',
      detail: 'Qui doit quoi',
      groupe: 'ensemble' as const,
      accent: false,
    },
    {
      to: `/voyages/${tripId}/journal`,
      pastille: 'journal' as const,
      titre: 'Journal photo',
      detail:
        nombreDePhotos > 0 ? `${nombreDePhotos} photo${nombreDePhotos > 1 ? 's' : ''}` : 'Les photos du groupe',
      groupe: 'ensemble' as const,
      accent: false,
    },
    // Ouvrir son voyage à des inconnus n'a de sens qu'une fois la destination
    // arrêtée : c'est elle, avec le point de départ, qui permet de se trouver.
    destinationVerrouillee && {
      to: estOrganisateur ? `/voyages/${tripId}/candidatures` : `/voyages/${tripId}/ouverts`,
      pastille: 'ouvert' as const,
      titre: estOrganisateur ? 'Trip ouvert' : 'Partir avec d’autres',
      detail:
        candidaturesEnAttente > 0 ?
          `${candidaturesEnAttente} candidature${candidaturesEnAttente > 1 ? 's' : ''} à lire`
        : estOrganisateur ? 'Ouvrir à des inconnus'
        : 'Rejoindre un groupe',
      // La seule case qui peut réclamer quelque chose : quelqu'un attend une
      // réponse, et c'est plus pressant que le reste de la grille.
      groupe: 'ensemble' as const,
      accent: candidaturesEnAttente > 0,
    },
    // — Sous la main : ce qu'on rouvre sur place, réseau ou pas.
    {
      to: `/voyages/${tripId}/carte`,
      pastille: 'carte' as const,
      titre: 'Carte',
      detail: destinationVerrouillee ? 'Le trajet et les lieux' : 'Les villes en lice',
      groupe: 'main' as const,
      accent: false,
    },
    {
      to: `/voyages/${tripId}/coffre`,
      pastille: 'coffre' as const,
      titre: 'Coffre',
      detail: coffre ?? 'Codes, wifi, adresses',
      groupe: 'main' as const,
      accent: false,
    },
    {
      to: `/voyages/${tripId}/recapitulatif`,
      pastille: 'recapitulatif' as const,
      titre: 'Récapitulatif',
      detail: 'PDF et partage',
      groupe: 'main' as const,
      accent: false,
    },
].filter((entree): entree is Exclude<typeof entree, false> => entree !== false);

  const enTete = cases.filter((entree) => entree.groupe === 'tete');
  return (
    <div className="space-y-5">
      {enTete.length > 0 && <Grille cases={enTete} enRail={enRail} />}
      {GROUPES.map(({ id, titre }) => {
        const liste = cases.filter((entree) => entree.groupe === id);
        if (liste.length === 0) return null;
        return (
          <section key={id} aria-labelledby={`outils-${id}`} className="space-y-2">
            <h2 id={`outils-${id}`} className="etiquette etiquette-filet">
              {titre}
            </h2>
            <Grille cases={liste} enRail={enRail} />
          </section>
        );
      })}
    </div>
  );
}

/**
 * Trois familles, nommées par ce qu'on y fait. Quatorze cases d'un seul
 * tenant ne se lisaient plus d'un regard : il fallait parcourir toute la
 * grille pour retrouver la carte ou le coffre. Rangées par moment du voyage,
 * on sait où regarder avant d'avoir lu une case.
 */
const GROUPES = [
  { id: 'preparer', titre: 'Préparer' },
  { id: 'ensemble', titre: 'Entre vous' },
  { id: 'main', titre: 'Sous la main' },
] as const;

interface Case {
  to: string;
  pastille: NomDePastille;
  titre: string;
  detail: string;
  accent: boolean;
}

/**
 * Une famille de cases. En ligne plutôt qu'en colonne — la pastille à gauche
 * du titre — : deux fois moins haute, sans rien perdre. Sur téléphone, une
 * case restée seule sur sa ligne en prend toute la largeur plutôt que de
 * laisser un trou.
 */
function Grille({ cases, enRail }: { cases: readonly Case[]; enRail: boolean }) {
  return (
    <div className={cn('animate-cascade grid gap-2', enRail ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3')}>
      {cases.map(({ to, pastille, titre, detail, accent }) => (
        <Link
          key={to}
          to={to}
          onClick={() => signaler('tape')}
          className={cn(
            'pressable surface-raised flex min-h-16 items-center gap-3 rounded-2xl border px-3 py-2.5',
            'shadow-[var(--shadow-card)] max-sm:odd:last:col-span-2',
            accent
              ? 'border-lagoon-500 bg-lagoon-500/5'
              : 'border-[color:var(--border-subtle)]',
          )}
        >
          <Pastille nom={pastille} taille="sm" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{titre}</span>
            <span className="text-muted block truncate text-xs">{detail}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
