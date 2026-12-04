import { lazy, Suspense } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Check, EyeOff, HandCoins, Lock, PlayCircle, Ticket } from 'lucide-react';
import { MONTHS_FR, formatMontant } from '@tripora/core';
import { CadrePublic } from '@/components/CadrePublic';
import { CarteDeVitrine } from '@/components/accueil/CarteDeVitrine';
import { QuestionsFrequentes } from '@/components/accueil/QuestionsFrequentes';
import { Telephone } from '@/components/accueil/Telephone';
import { TelechargerLApplication } from '@/components/accueil/TelechargerLApplication';
import { Pastille, type NomDePastille } from '@/components/Pastille';
import { TableauDesDeparts } from '@/components/TableauDesDeparts';
import { classesDeBouton } from '@/components/ui/classesDeBouton';
import { estNatif } from '@/lib/natif';
import { useQuandVisible } from '@/lib/quandVisible';
import { destinationsDuMois } from '@/lib/vitrine';
import { useGuide } from '@/stores/guide';
import { useLangueActive } from '@/stores/langue';
import { cheminDuMois, cheminDuSommaire, langueDesPages } from '@/seo/mois';
import { cn } from '@/lib/cn';
import { insecables } from '@/lib/typographie';

/** La démonstration charge le carnet d'activités : elle ne part qu'à l'approche. */
const DemoDecouvrir = lazy(() => import('@/components/accueil/DemoDecouvrir'));

/**
 * L'accueil de qui n'a pas de compte — ou pas encore.
 *
 * C'était l'écran de connexion : on arrivait sur Tripora et la première chose
 * demandée était un compte, avant d'avoir vu quoi que ce soit. L'accueil dit
 * d'abord ce que fait l'application ; la connexion n'est demandée qu'au moment
 * d'agir — créer un voyage, en ouvrir un.
 *
 * Ordre de lecture : la promesse et les deux actions (créer, rejoindre) ; ce
 * qui se passe ensuite, en quatre temps ; l'écran Découvrir, à essayer ; ce
 * que l'application contient ; des destinations pour le mois, en photo ; ce
 * que ça coûte ; ce que Tripora ne fait pas de vos données ; les questions
 * qu'on se pose avant de s'y fier. Les deux actions reviennent à la fin, pour
 * qui a tout lu.
 *
 * Montrer plutôt que dire : une page d'accueil qui décrit une application en
 * listes d'icônes la laisse imaginer. Celle-ci la fait essayer (la
 * démonstration) et montre les villes (la vitrine), sans rien inventer —
 * activités du carnet, photos créditées de Wikimedia Commons.
 */
export default function Accueil() {
  const ouvrirLeGuide = useGuide((etat) => etat.ouvrir);
  const pages = langueDesPages(useLangueActive());
  const mois = new Date().getMonth() + 1;
  const vitrine = destinationsDuMois(mois);
  const [refDeLaDemo, demoProche] = useQuandVisible<HTMLDivElement>();
  const [refDeLaVitrine, vitrineProche] = useQuandVisible<HTMLDivElement>('300px');

  return (
    <CadrePublic large>
      <main>
        <section className="mx-auto grid w-full max-w-5xl gap-10 px-5 pt-10 pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16 lg:pt-20 lg:pb-24">
          <div className="animate-rise space-y-6">
            <p className="etiquette-filet max-w-sm">
              <span className="etiquette">Voyager à plusieurs</span>
            </p>
            <h1 className="titre-lieu text-[2.5rem] leading-[1.02] sm:text-6xl">
              Le voyage entre amis, sans les quinze conversations.
            </h1>
            <p className="text-muted max-w-[46ch] text-[1.05rem] leading-relaxed">
              Chacun dit ses envies et son budget. Tripora propose les destinations qui
              conviennent à tout le groupe, avec le vrai prix des vols, puis vous aide à voter, à
              composer les journées et à faire les comptes.
            </p>
            <ActionsPrincipales />
            <ul className="text-muted flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
              {['Gratuit', 'Sans publicité', 'Sans mot de passe'].map((promesse) => (
                <li key={promesse} className="inline-flex items-center gap-1.5">
                  <Check className="text-brand-600 dark:text-brand-300 size-4" aria-hidden />
                  {promesse}
                </li>
              ))}
            </ul>
            {/* Sur le site seulement : l'application ne propose pas de s'installer elle-même. */}
            {!estNatif && <TelechargerLApplication className="pt-2" />}
          </div>

          <div className="surface-raised filet rotate-[0.6deg] rounded-[var(--radius-card)] border p-5 shadow-[var(--shadow-float)] lg:p-6">
            <TableauDesDeparts combien={6} />
          </div>
        </section>

        <Section id="comment-ca-marche" etiquette="Comment ça marche" titre={insecables('Du « on part où ? » au départ')}>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ETAPES.map((etape, rang) => (
              <li key={etape.titre} className="space-y-3">
                <div className="flex items-center gap-3">
                  <Pastille nom={etape.pastille} />
                  <span className="chiffres etiquette">Étape {rang + 1}</span>
                </div>
                <h3 className="titre text-xl">{etape.titre}</h3>
                <p className="text-muted text-sm leading-relaxed">{insecables(etape.texte)}</p>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={ouvrirLeGuide}
            className="text-brand-700 dark:text-brand-200 mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
          >
            <PlayCircle className="size-5" aria-hidden />
            Découvrir Tripora avec Plumio
          </button>
        </Section>

        {/* Le titre vit dans la colonne du texte : posé au-dessus de la grille,
            il laissait un grand vide entre lui et le paragraphe, centré sur la
            hauteur du téléphone. */}
        <section className="mx-auto w-full max-w-5xl px-5 py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
            <div className="space-y-6">
              <div>
                <p className="etiquette-filet mb-3">
                  <span className="etiquette">Essayez, sans compte</span>
                </p>
                <h2 className="titre-lieu text-3xl sm:text-4xl">Glissez, et le programme se compose</h2>
              </div>
              <p className="text-muted max-w-[46ch] text-[1.05rem] leading-relaxed">
                {insecables(
                  'Dans un voyage, chacun trie les activités de son côté : à droite ce qui le tente, à gauche le reste. Personne ne voit qui a dit non. Tripora garde ce qui plaît au groupe et le place au bon moment de la journée.',
                )}
              </p>
              <ul className="space-y-2.5 text-sm">
                {DEMONSTRATION.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <Check className="text-brand-600 dark:text-brand-300 mt-0.5 size-4 shrink-0" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="text-muted hidden text-sm lg:block">
                Faites glisser la carte, ou utilisez les boutons.
              </p>
            </div>
            <div ref={refDeLaDemo} className="lg:w-[20rem]">
              {demoProche ? (
                <Suspense fallback={<Telephone attente />}>
                  <DemoDecouvrir />
                </Suspense>
              ) : (
                <Telephone attente />
              )}
            </div>
          </div>
        </section>

        <Section etiquette="Dans l’application" titre="Tout le voyage au même endroit">
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {FONCTIONS.map((fonction) => (
              <li key={fonction.titre} className="space-y-2">
                <Pastille nom={fonction.pastille} taille="sm" />
                <h3 className="font-semibold">{fonction.titre}</h3>
                <p className="text-muted text-sm leading-relaxed">{insecables(fonction.texte)}</p>
              </li>
            ))}
          </ul>
        </Section>

        {vitrine.length > 0 && (
          <Section
            etiquette="Pas encore d’idée ?"
            titre={insecables(`Où partir en ${MONTHS_FR[mois - 1]} ?`)}
          >
            <div ref={refDeLaVitrine}>
              <ul className="animate-cascade grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {vitrine.map((destination) => (
                  <li key={destination.id}>
                    <CarteDeVitrine destination={destination} mois={mois} charger={vitrineProche} />
                  </li>
                ))}
              </ul>
            </div>
            {!estNatif && (
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                <a
                  href={cheminDuMois(mois, pages)}
                  className="text-brand-700 dark:text-brand-200 inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                >
                  Toutes les idées pour {MONTHS_FR[mois - 1]}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href={cheminDuSommaire(pages)}
                  className="text-brand-700 dark:text-brand-200 inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                >
                  Toutes les destinations du carnet
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </p>
            )}
          </Section>
        )}

        <Section etiquette="Combien ça coûte ?" titre="Rien, et sans astérisque">
          <div
            className="surface-raised filet grid gap-6 rounded-[var(--radius-card)] border p-6
                       sm:grid-cols-[auto_1fr] sm:items-center sm:gap-12 sm:p-8"
          >
            <p className="titre-lieu chiffres text-7xl leading-none sm:text-8xl">
              {formatMontant(0, 'EUR', { sansConversion: true, hideCentimes: true })}
            </p>
            <ul className="space-y-3 text-[0.95rem]">
              {GRATUIT.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="text-lagoon-600 dark:text-lagoon-300 mt-0.5 size-5 shrink-0" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section etiquette="Vos données" titre="Ce que Tripora ne fait pas">
          <ul className="grid gap-6 sm:grid-cols-3">
            <Promesse icone={<HandCoins className="size-5" aria-hidden />} titre="Pas de publicité">
              Tripora se finance par des liens de réservation partenaires, signalés comme tels,{' '}
              <Link to="/soutenir" className="underline underline-offset-2">
                et c’est tout
              </Link>
              .
            </Promesse>
            <Promesse icone={<Lock className="size-5" aria-hidden />} titre="Pas de revente">
              Vos voyages sont hébergés à Paris, ne sont vendus à personne et s’effacent quand vous
              le demandez.{' '}
              <Link to="/confidentialite" className="underline underline-offset-2">
                Le détail
              </Link>
              .
            </Promesse>
            <Promesse icone={<EyeOff className="size-5" aria-hidden />} titre="Pas vos noms à une IA">
              L’assistant ne reçoit ni noms, ni adresses, ni dépenses : le groupe devient
              « Participant A, B, C ».
            </Promesse>
          </ul>
        </Section>

        <Section id="questions" etiquette="Avant de partir" titre="Questions fréquentes">
          <QuestionsFrequentes />
        </Section>

        <section className="mx-auto w-full max-w-5xl px-5 pt-4 pb-16">
          <div className="bg-brand-500/8 filet rounded-[var(--radius-card)] border px-6 py-10 text-center sm:px-10">
            <h2 className="titre-lieu text-3xl sm:text-4xl">{insecables('On part où ?')}</h2>
            <p className="text-muted mx-auto mt-3 max-w-[40ch] text-sm leading-relaxed">
              Créez le voyage en deux minutes, envoyez le lien au groupe, et laissez Tripora faire
              les comptes.
            </p>
            <div className="mt-6 flex justify-center">
              <ActionsPrincipales centre />
            </div>
          </div>
        </section>

        {/* Pas de pied de page dans l'application mobile : les pages légales
            restent à portée d'un geste depuis l'accueil. */}
        {estNatif && (
          <nav aria-label="Informations légales" className="text-muted px-5 pb-10 text-xs">
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2">
              <li>
                <Link to="/conditions" className="underline-offset-2 hover:underline">
                  Conditions d’utilisation
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="underline-offset-2 hover:underline">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link to="/mentions-legales" className="underline-offset-2 hover:underline">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </main>
    </CadrePublic>
  );
}

/** Créer, ou rejoindre : les deux raisons d'ouvrir Tripora. */
function ActionsPrincipales({ centre = false }: { centre?: boolean }) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row', centre && 'sm:justify-center')}>
      <Link to="/voyages/nouveau" data-guide="creer-un-voyage" className={classesDeBouton({ size: 'lg' })}>
        Créer un voyage
        <ArrowRight className="size-5" aria-hidden />
      </Link>
      <Link to="/rejoindre" className={classesDeBouton({ size: 'lg', variant: 'secondary' })}>
        <Ticket className="size-5" aria-hidden />
        J’ai un code d’invitation
      </Link>
    </div>
  );
}

function Section({
  id,
  etiquette,
  titre,
  children,
}: {
  id?: string;
  etiquette: string;
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 py-12 lg:py-16">
      <p className="etiquette-filet mb-3">
        <span className="etiquette">{etiquette}</span>
      </p>
      <h2 className="titre-lieu mb-8 text-3xl sm:text-4xl">{titre}</h2>
      {children}
    </section>
  );
}

function Promesse({
  icone,
  titre,
  children,
}: {
  icone: React.ReactNode;
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <li className="space-y-2">
      <span className="text-brand-600 dark:text-brand-300">{icone}</span>
      <h3 className="font-semibold">{titre}</h3>
      <p className="text-muted text-sm leading-relaxed">{children}</p>
    </li>
  );
}

const DEMONSTRATION = [
  'De vraies activités, avec leur durée et leur prix',
  'Un vote discret : on voit ce qui plaît, pas qui a refusé',
  'Le programme se compose avec ce que le groupe a gardé',
];

const GRATUIT = [
  'Autant de voyages que vous voulez',
  'Jusqu’à trente personnes par voyage',
  'Toutes les fonctions, sans version payante ni crédits à acheter',
];

const ETAPES: { pastille: NomDePastille; titre: string; texte: string }[] = [
  {
    pastille: 'creer',
    titre: 'Créez le voyage',
    texte:
      'Avec qui, d’où, quand, pour combien — sans compte pour commencer. Pas encore de destination ? C’est justement ce que Tripora sait trouver.',
  },
  {
    pastille: 'participants',
    titre: 'Invitez le groupe',
    texte:
      'Un lien ou un code dans la conversation : vos amis rejoignent en un geste, même sans créer de compte.',
  },
  {
    pastille: 'votes',
    titre: 'Décidez ensemble',
    texte:
      'Chacun donne ses envies et son budget. Tripora propose ce qui convient à tous, le groupe vote et tranche.',
  },
  {
    pastille: 'itineraire',
    titre: 'Partez organisés',
    texte:
      'Les journées se composent à partir des activités qui ont plu. Sur place : le coffre, la valise, les comptes.',
  },
];

const FONCTIONS: { pastille: NomDePastille; titre: string; texte: string }[] = [
  {
    pastille: 'votes',
    titre: 'Des propositions chiffrées',
    texte: 'Le vol relevé depuis votre ville, le budget sur place et le climat du mois.',
  },
  {
    pastille: 'decouvrir',
    titre: 'Découvrir',
    texte: 'Les activités défilent comme des cartes. Le groupe voit ce qui plaît, sans savoir qui a dit non.',
  },
  {
    pastille: 'itineraire',
    titre: 'Le programme jour par jour',
    texte: 'Plus de 2 000 activités dans plus de 400 destinations, chacune au bon moment de la journée.',
  },
  {
    pastille: 'carte',
    titre: 'Tout sur la carte',
    texte: 'Les lieux du programme, les adresses du groupe et le trajet de chaque journée.',
  },
  {
    pastille: 'coffre',
    titre: 'Le coffre',
    texte: 'Codes, wifi, adresses et billets, lisibles même sans réseau.',
  },
  {
    pastille: 'valise',
    titre: 'La valise',
    texte: 'Une liste partagée à cocher : personne n’emporte trois sèche-cheveux.',
  },
  {
    pastille: 'depenses',
    titre: 'Qui doit quoi',
    texte: 'Chaque dépense, en toutes devises. Les remboursements sont calculés au plus simple.',
  },
  {
    pastille: 'ouvert',
    titre: 'Les trips ouverts',
    texte: 'Rejoindre un groupe qui part déjà au même endroit, aux conditions de son organisateur.',
  },
];
