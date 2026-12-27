import { lazy, Suspense, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight, Check, Ticket } from 'lucide-react';
import { AXIS_LABELS_FR, MONTHS_FR, formatMontant, type PreferenceAxis } from '@tripora/core';
import { CadrePublic } from '@/components/CadrePublic';
import { CarteDeVitrine } from '@/components/accueil/CarteDeVitrine';
import { QuestionsFrequentes } from '@/components/accueil/QuestionsFrequentes';
import { RechercheDeVoyage } from '@/components/accueil/RechercheDeVoyage';
import { Telephone } from '@/components/accueil/Telephone';
import { TelechargerLApplication } from '@/components/accueil/TelechargerLApplication';
import { classesDeBouton } from '@/components/ui/classesDeBouton';
import { estNatif } from '@/lib/natif';
import { useQuandVisible } from '@/lib/quandVisible';
import { destinationsDuMois } from '@/lib/vitrine';
import { useLangueActive } from '@/stores/langue';
import { cheminDuMois, cheminDuSommaire, langueDesPages } from '@/seo/mois';
import { cn } from '@/lib/cn';
import { insecables } from '@/lib/typographie';

/** La démonstration charge le carnet d'activités : elle ne part qu'à l'approche. */
const DemoDecouvrir = lazy(() => import('@/components/accueil/DemoDecouvrir'));

/**
 * L'accueil de qui n'a pas de compte — ou pas encore.
 *
 * Un site de voyage, pas la notice d'une application : une grande photo, une
 * recherche qui commence le voyage tout de suite, des villes où aller. Vient
 * ensuite comment Tripora s'y prend, montré par de vraies captures plutôt que
 * raconté par des icônes, puis l'écran Découvrir à essayer, ce que ça coûte et
 * ce qu'on ne fait pas des données, et les questions qu'on se pose avant de
 * s'y fier. L'application Android vient en bas : proposée en haut, elle
 * laissait croire que le site n'en était que la réclame.
 *
 * Rien n'est inventé : activités du carnet, photos de Wikimedia Commons
 * (créditées sur « Crédits photos »), captures faites dans Tripora avec un
 * voyage d'exemple. Les images sont servies par le site ; l'application
 * mobile, qui affiche aussi cet accueil avant la connexion, s'en passe.
 */
export default function Accueil() {
  const pages = langueDesPages(useLangueActive());
  const mois = new Date().getMonth() + 1;
  const vitrine = destinationsDuMois(mois, 8);
  const [refDeLaDemo, demoProche] = useQuandVisible<HTMLDivElement>();
  const [refDeLaVitrine, vitrineProche] = useQuandVisible<HTMLDivElement>('300px');

  // « Comment ça marche », depuis une page du carnet : `/#comment-ca-marche`.
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <CadrePublic>
      <main>
        <section className="relative isolate flex min-h-[min(44rem,calc(100svh-4rem))] flex-col justify-end bg-[#14304f] text-white">
          {!estNatif && (
            <img
              src="/photos/site/accueil-1920.webp"
              srcSet="/photos/site/accueil-960.webp 960w, /photos/site/accueil-1920.webp 1920w"
              sizes="100vw"
              alt=""
              fetchPriority="high"
              className="absolute inset-0 -z-20 size-full object-cover"
            />
          )}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-[rgb(8_14_24/0.86)] via-[rgb(8_14_24/0.4)] via-55% to-[rgb(8_14_24/0.15)]"
          />
          {/* Un voile de plus sous le texte, côté lecture : les toits clairs le mangeaient. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-r from-[rgb(8_14_24/0.6)] to-transparent to-65% rtl:bg-linear-to-l"
          />
          <div className={cn(LARGEUR, 'animate-rise space-y-6 pt-20 pb-8 lg:pb-14')}>
            <h1 className="titre-lieu max-w-[15ch] text-[2.6rem] leading-[1.0] sm:text-6xl lg:text-[5rem]">
              Le voyage entre amis, sans les quinze conversations.
            </h1>
            <p className="max-w-[50ch] text-[1.1rem] leading-relaxed text-white/90 lg:text-xl">
              Chacun dit ses envies et son budget. Tripora trouve où partir, fait voter le groupe,
              compose les journées et tient les comptes.
            </p>
            <RechercheDeVoyage />
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[0.95rem]">
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                {['Gratuit', 'Sans publicité', 'Sans mot de passe'].map((promesse) => (
                  <li key={promesse} className="inline-flex items-center gap-1.5">
                    <Check className="size-4" aria-hidden />
                    {promesse}
                  </li>
                ))}
              </ul>
              <Link
                to="/rejoindre"
                className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"
              >
                <Ticket className="size-5" aria-hidden />
                J’ai un code d’invitation
              </Link>
            </div>
            {/* Dans l'application mobile, la barre n'a pas ce bouton. */}
            {estNatif && (
              <Link
                to="/voyages/nouveau"
                data-guide="creer-un-voyage"
                className={classesDeBouton({ size: 'lg', block: true })}
              >
                Créer un voyage
                <ArrowRight className="size-5" aria-hidden />
              </Link>
            )}
          </div>
        </section>

        {vitrine.length > 0 && (
          <Section
            titre={insecables(`Où partir en ${MONTHS_FR[mois - 1]} ?`)}
            suite={
              !estNatif && (
                <a href={cheminDuMois(mois, pages)} className={SUITE}>
                  Toutes les idées pour {MONTHS_FR[mois - 1]}
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                </a>
              )
            }
          >
            <div ref={refDeLaVitrine}>
              <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
                {vitrine.map((destination) => (
                  <li key={destination.id}>
                    <CarteDeVitrine destination={destination} mois={mois} charger={vitrineProche} />
                  </li>
                ))}
              </ul>
            </div>
            {!estNatif && (
              <nav aria-label="Destinations par envie" className="mt-10 flex flex-wrap gap-2.5">
                {ENVIES.map((axe) => (
                  <a key={axe} href={`${cheminDuSommaire(pages)}?envie=${axe}`} className={PASTILLE}>
                    {AXIS_LABELS_FR[axe]}
                  </a>
                ))}
                <a href={cheminDuSommaire(pages)} className={cn(PASTILLE, 'text-brand-700 dark:text-brand-200')}>
                  Toutes les destinations
                  <ArrowRight className="ms-1.5 size-4 rtl:rotate-180" aria-hidden />
                </a>
              </nav>
            )}
          </Section>
        )}

        <div id="comment-ca-marche" className="scroll-mt-16 bg-[color:var(--fond-du-site-doux)]">
          <Section titre={insecables('Du « on part où ? » au départ')}>
            <div className={cn('grid gap-12', !estNatif && 'lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-16')}>
              <ol className="space-y-7">
                {ETAPES.map((etape, rang) => (
                  <li key={etape.titre} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                    <span
                      aria-hidden
                      className="titre-lieu chiffres text-brand-600 dark:text-brand-300 text-3xl leading-none"
                    >
                      {rang + 1}
                    </span>
                    <div>
                      <h3 className="titre text-xl">{etape.titre}</h3>
                      <p className="text-muted mt-1 max-w-[46ch] leading-relaxed">{insecables(etape.texte)}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Capture nom="voyage" largeur={1440} hauteur={960} />
            </div>
          </Section>
        </div>

        <Section titre="Tout le voyage au même endroit">
          <ul className="grid gap-x-6 gap-y-10 lg:grid-cols-3">
            {FONCTIONS.map((fonction) => (
              <li key={fonction.titre}>
                <Capture nom={fonction.capture} largeur={960} hauteur={720} />
                <h3 className="titre mt-5 text-xl">{fonction.titre}</h3>
                <p className="text-muted mt-1 max-w-[46ch] leading-relaxed">{insecables(fonction.texte)}</p>
              </li>
            ))}
          </ul>
        </Section>

        <section className={cn(LARGEUR, 'pb-16 lg:pb-24')}>
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-24">
            <div className="space-y-6">
              <h2 className={TITRE}>Glissez, et le programme se compose</h2>
              <p className="text-muted max-w-[52ch] text-[1.1rem] leading-relaxed">
                {insecables(
                  'Dans un voyage, chacun trie les activités de son côté : à droite ce qui le tente, à gauche le reste. Personne ne voit qui a dit non. Tripora garde ce qui plaît au groupe et le place au bon moment de la journée.',
                )}
              </p>
              <Points points={DEMONSTRATION} />
              <p className="text-muted hidden text-sm lg:block">
                Faites glisser la carte, ou utilisez les boutons.
              </p>
            </div>
            <div ref={refDeLaDemo} className="lg:me-16 lg:w-[20rem]">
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

        <div className="bg-[#0e3a72] text-white">
          <section className={cn(LARGEUR, 'grid gap-10 py-16 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-24 lg:py-24')}>
            <div>
              <p className="titre-lieu chiffres text-[6.5rem] leading-[0.85] sm:text-[10rem]">
                {formatMontant(0, 'EUR', { sansConversion: true, hideCentimes: true })}
              </p>
              <h2 className="mt-4 text-2xl font-bold tracking-tight">Rien, et sans astérisque</h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <Points points={GRATUIT} clair />
              <dl className="space-y-4">
                <Promesse titre="Pas de publicité">
                  Tripora se finance par des liens de réservation partenaires, signalés comme tels,{' '}
                  <Link to="/soutenir" className="underline underline-offset-2">
                    et c’est tout
                  </Link>
                  .
                </Promesse>
                <Promesse titre="Pas de revente">
                  Vos voyages sont hébergés à Paris, ne sont vendus à personne et s’effacent quand vous
                  le demandez.{' '}
                  <Link to="/confidentialite" className="underline underline-offset-2">
                    Le détail
                  </Link>
                  .
                </Promesse>
                <Promesse titre="Pas vos noms à une IA">
                  L’assistant ne reçoit ni noms, ni adresses, ni dépenses : le groupe devient
                  « Participant A, B, C ».
                </Promesse>
              </dl>
            </div>
          </section>
        </div>

        <section id="questions" className={cn(LARGEUR, 'scroll-mt-20 py-16 lg:py-24')}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <h2 className={TITRE}>Questions fréquentes</h2>
            <QuestionsFrequentes />
          </div>
        </section>

        <section className={cn(LARGEUR, 'pb-16 lg:pb-24')}>
          <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#14304f] px-6 py-14 text-white sm:px-12 lg:py-24">
            {!estNatif && (
              <img
                src="/photos/site/depart-1920.webp"
                srcSet="/photos/site/depart-960.webp 960w, /photos/site/depart-1920.webp 1920w"
                sizes="(min-width: 1248px) 1184px, 100vw"
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 size-full object-cover"
              />
            )}
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-r from-[rgb(8_14_24/0.82)] via-[rgb(8_14_24/0.55)] to-[rgb(8_14_24/0.15)]"
            />
            <h2 className="titre-lieu text-4xl sm:text-6xl">{insecables('On part où ?')}</h2>
            <p className="mt-4 max-w-[42ch] text-[1.1rem] leading-relaxed text-white/90">
              Créez le voyage en deux minutes, envoyez le lien au groupe, et laissez Tripora faire
              les comptes.
            </p>
            <Link
              to="/voyages/nouveau"
              className={cn(classesDeBouton({ size: 'lg' }), 'text-brand-700 mt-7 bg-white bg-none hover:bg-white')}
            >
              Créer un voyage
              <ArrowRight className="size-5 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
          {/* Sur le site seulement : l'application ne propose pas de s'installer elle-même. */}
          {!estNatif && <TelechargerLApplication className="mt-10" />}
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

const LARGEUR = 'mx-auto w-full max-w-[78rem] px-5 lg:px-8';
const TITRE = 'titre-lieu text-3xl leading-[1.05] sm:text-[2.75rem]';
const SUITE =
  'text-brand-700 dark:text-brand-200 inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline';
const PASTILLE =
  'inline-flex min-h-11 items-center rounded-[0.875rem] border border-[color:var(--border-subtle)] px-4 text-[0.95rem] font-semibold transition-colors hover:bg-[color:var(--fond-du-site-doux)]';

/** Les envies proposées en raccourci : celles du filtre de la page Destinations. */
const ENVIES: readonly PreferenceAxis[] = ['relax', 'nature', 'culture', 'food', 'nightlife', 'adventure'];

function Section({ titre, suite, children }: { titre: string; suite?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={cn(LARGEUR, 'py-16 lg:py-24')}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 lg:mb-10">
        <h2 className={TITRE}>{titre}</h2>
        {suite}
      </div>
      {children}
    </section>
  );
}

/**
 * Une capture de l'application, faite avec un voyage d'exemple
 * (`scripts/captures-du-site.mjs`). Le texte à côté dit tout ce qu'elle
 * montre : elle est décorative pour un lecteur d'écran.
 */
function Capture({ nom, largeur, hauteur }: { nom: string; largeur: number; hauteur: number }) {
  if (estNatif) return null;
  return (
    <img
      src={`/photos/site/capture-${nom}.webp`}
      alt=""
      width={largeur}
      height={hauteur}
      loading="lazy"
      decoding="async"
      className="h-auto w-full rounded-[1.125rem] border border-[color:var(--border-subtle)] shadow-[0_30px_60px_-35px_rgb(17_24_39/0.45)]"
    />
  );
}

function Points({ points, clair = false }: { points: readonly string[]; clair?: boolean }) {
  return (
    <ul className="space-y-3">
      {points.map((point) => (
        <li key={point} className="flex items-start gap-2.5">
          <Check className={cn('mt-0.5 size-5 shrink-0', !clair && 'text-brand-600 dark:text-brand-300')} aria-hidden />
          {point}
        </li>
      ))}
    </ul>
  );
}

function Promesse({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-semibold">{titre}</dt>
      <dd className="mt-0.5 leading-relaxed text-white/85">{children}</dd>
    </div>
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

const ETAPES: { titre: string; texte: string }[] = [
  {
    titre: 'Créez le voyage',
    texte:
      'Avec qui, d’où, quand, pour combien — sans compte pour commencer. Pas encore de destination ? C’est justement ce que Tripora sait trouver.',
  },
  {
    titre: 'Invitez le groupe',
    texte:
      'Un lien ou un code dans la conversation : vos amis rejoignent en un geste, même sans créer de compte.',
  },
  {
    titre: 'Décidez ensemble',
    texte:
      'Chacun donne ses envies et son budget. Tripora propose ce qui convient à tous, le groupe vote et tranche.',
  },
  {
    titre: 'Partez organisés',
    texte:
      'Les journées se composent à partir des activités qui ont plu. Sur place : le coffre, la valise, les comptes.',
  },
];

const FONCTIONS: { capture: string; titre: string; texte: string }[] = [
  {
    capture: 'programme',
    titre: 'Le programme jour par jour',
    texte: 'Plus de 3 800 activités dans plus de 600 destinations, chacune au bon moment de la journée.',
  },
  {
    capture: 'carte',
    titre: 'Tout sur la carte',
    texte: 'Les lieux du programme, les adresses du groupe et le trajet de chaque journée.',
  },
  {
    capture: 'valise',
    titre: 'La valise',
    texte: 'Une liste partagée à cocher : personne n’emporte trois sèche-cheveux.',
  },
];
