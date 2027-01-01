import {
  AUTRES_NOMS,
  AXIS_LABELS_FR,
  DAILY_BASELINE_CENTS,
  DESTINATIONS,
  NOMS_DES_CONTINENTS,
  NOMS_ETRANGERS,
  REGIONS,
  SURNOMS_DES_PAYS,
  TITRES_DES_RUBRIQUES,
  activityLinks,
  affilierLiens,
  alerteDuPays,
  alertesAAfficher,
  cleDeRecherche,
  climateFromSeries,
  climateYear,
  empreinteDuTrajet,
  estimateTransportOptions,
  kgLisibles,
  phraseDeComparaison,
  TRANSPORT_LABELS_FR,
  continentDe,
  haversineKm,
  infosPratiques,
  lesPaysDuCatalogue,
  liensDeRubrique,
  peutSeProposer,
  phraseDAlerte,
  type BookingLink,
  type Continent,
  type Destination,
  type IdentiteDePartenaire,
  type MonthlyClimate,
  type RubriqueDePartenaire,
  type Zone,
  separateurVisible,
} from '@tripora/core';
import { activitesDe, libelleActivite, type Activite } from '@tripora/core/activites';
import { pageOfficielle, zonesDeconseillees } from '@tripora/core/avis';
import { merDuMois, moisDeBaignade, SEUIL_DE_BAIGNADE_C, temperaturesDeLaMer } from '@tripora/core/mer';
import { arretAnnonce, direLArret, direLaSaison } from '@tripora/core/saisons';
import { NOMS_ET_RESUMES } from '../i18n/carnet-en';
import { normaliser, traduireCle } from '../i18n/moteur';
import { MOTIFS as MOTIFS_EN, NOMS_DES_DESTINATIONS, PHRASES as PHRASES_EN } from '../i18n/phrases-en';
import { COLONNES, LIGNES, pointsDeTerre, projeter } from '../lib/carteDuMonde';
import { insecables, lierLesNombres } from '../lib/typographie';
import { niveauDePrix, VITRINE } from '../lib/vitrine';
import { ARTICLES } from './articles.donnees';
import { NORMALES_RELEVEES } from './normales.donnees';
import { cheminDeLaPhoto, pageDuFichier, photoDe } from './photos';
import {
  cheminDuMois,
  cheminDuSommaire,
  SLUGS_DES_MOIS,
  SLUGS_DES_MOIS_EN,
  type LangueDesPages,
} from './mois';

export { cheminDuMois, type LangueDesPages };

/**
 * Les pages publiques du carnet : une par destination, plus leur sommaire.
 *
 * Tripora est une application à page unique, et tout ce qu'elle montre est
 * derrière une connexion : pour un moteur de recherche, chaque adresse du site
 * affichait le même écran de connexion. Ces pages-ci sont du HTML statique,
 * écrit au moment du build à partir du carnet — lisibles sans JavaScript, sans
 * compte et sans réseau, rapides à afficher, et chacune répond à une vraie
 * question : « que faire à Bergen, quand y aller, combien ça coûte ».
 *
 * Tout ce qui y figure vient du code, jamais d'une IA ni d'une invention : les
 * activités et leurs prix indicatifs du carnet, les normales climatiques
 * mesurées, le budget calculé comme dans l'application, les infos pratiques du
 * pays. Un chiffre qu'on n'a pas n'apparaît pas.
 *
 * Chaque page existe aussi en anglais, sous `/en/` : les mêmes faits, les
 * textes du carnet traduits (`carnet-en.ts`), les libellés du cœur passés par
 * le dictionnaire de l'application, et des liens `hreflang` croisés qui
 * disent aux moteurs quelle version montrer à qui.
 */

export interface Contexte {
  /** L'adresse du site, sans barre finale : https://tripora-3rg.pages.dev */
  origine: string;
  /** La date de génération, AAAA-MM-JJ, pour le plan du site. */
  aujourdhui: string;
  /** L'identité Travelpayouts : sans elle, les liens partenaires restent ordinaires. */
  partenaire?: IdentiteDePartenaire;
}

export interface Fichier {
  chemin: string;
  contenu: string;
}

/** Les destinations qui ont assez de matière pour mériter une page. */
export function destinationsPubliees(): Destination[] {
  return DESTINATIONS.filter((destination) => activitesDe(destination.id).length >= 3).sort(
    (a, b) => a.name.localeCompare(b.name, 'fr'),
  );
}

export function cheminDeLaDestination(id: string, langue: LangueDesPages = 'fr'): string {
  return `${langue === 'en' ? '/en' : ''}/destinations/${id}`;
}

/** Toutes les pages, dans les deux langues, le plan du site et les consignes aux robots. */
export function genererLesPages(contexte: Contexte): Fichier[] {
  const publiees = destinationsPubliees();
  const pages = (langue: LangueDesPages): Fichier[] => {
    const prefixe = langue === 'en' ? 'en/' : '';
    const slugs = langue === 'en' ? SLUGS_DES_MOIS_EN : SLUGS_DES_MOIS;
    const dossierDesMois = langue === 'en' ? 'where-to-go-in' : 'ou-partir-en';
    return [
      ...publiees.map((destination) => ({
        chemin: `${prefixe}destinations/${destination.id}.html`,
        contenu: pageDeDestination(destination, publiees, contexte, langue),
      })),
      ...MOIS.map((_, index) => ({
        chemin: `${prefixe}${dossierDesMois}/${slugs[index]}.html`,
        contenu: pageDuMois(index + 1, publiees, contexte, langue),
      })),
      ...paysAvecUnePage(publiees).map((pays) => ({
        chemin: `${cheminDuPays(pays, langue).slice(1)}.html`,
        contenu: pageDuPays(pays, contexte, langue),
      })),
      { chemin: `${prefixe}destinations.html`, contenu: sommaire(publiees, contexte, langue) },
      { chemin: `${cheminDesCredits(langue).slice(1)}.html`, contenu: creditsPhotos(publiees, contexte, langue) },
    ];
  };
  return [
    ...pages('fr'),
    ...pages('en'),
    { chemin: 'sitemap.xml', contenu: planDuSite(publiees, contexte) },
    { chemin: 'robots.txt', contenu: robots(contexte) },
    { chemin: 'llms.txt', contenu: pourLesAssistants(publiees, contexte) },
    { chemin: 'monde.svg', contenu: carteDuMonde() },
  ];
}

// ---------------------------------------------------------------------------
// Les deux langues
// ---------------------------------------------------------------------------

const MOIS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

const MOIS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** Pour un graphique ou une carte. Trois lettres confondraient juin et juillet. */
const MOIS_COURTS: Record<LangueDesPages, readonly string[]> = {
  fr: ['jan', 'fév', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const MOMENTS: Record<Activite['moment'], string> = {
  matin: 'plutôt le matin',
  'apres-midi': 'plutôt l’après-midi',
  soir: 'plutôt le soir',
  journee: 'à la journée',
};

const MOMENTS_EN: Record<Activite['moment'], string> = {
  matin: 'best in the morning',
  'apres-midi': 'best in the afternoon',
  soir: 'best in the evening',
  journee: 'takes the whole day',
};

const DICTIONNAIRE_EN = { phrases: PHRASES_EN, motifs: MOTIFS_EN };

/** Les services d'urgence des infos pratiques, en anglais. */
const SERVICES_EN: Readonly<Record<string, string>> = {
  pompiers: 'fire',
  'police touristique': 'tourist police',
};

/**
 * Un texte du cœur (libellé d'envie, de catégorie, de transport, nom d'un
 * service d'urgence, d'une rubrique de liens) dans la langue de la page : le
 * même dictionnaire que l'application. Sans traduction connue, le français
 * reste — un test vérifie qu'aucune page anglaise n'en garde.
 */
function dire(langue: LangueDesPages, francais: string): string {
  if (langue === 'fr') return francais;
  return traduireCle(DICTIONNAIRE_EN, normaliser(francais)) ?? francais;
}

function nomDe(destination: Destination, langue: LangueDesPages): string {
  return langue === 'en' ? (NOMS_DES_DESTINATIONS[destination.id] ?? destination.name) : destination.name;
}

/** Le pays tel que le carnet le nomme (« France » pour Saint-Barthélemy), traduit comme dans l'application. */
function paysDe(destination: Destination, langue: LangueDesPages): string {
  return dire(langue, destination.country);
}

/** Le pays en tête des détails d'une carte, sauf s'il répète le nom : « Costa Rica », puis « Costa Rica · … ». */
function paysEnTete(destination: Destination, langue: LangueDesPages): string {
  const pays = paysDe(destination, langue);
  return pays === nomDe(destination, langue) ? '' : `${esc(pays)} · `;
}

function texteDe(activite: Activite, langue: LangueDesPages): { nom: string; resume: string } {
  const anglais = langue === 'en' ? NOMS_ET_RESUMES[activite.id] : undefined;
  return anglais ? { nom: anglais[0], resume: anglais[1] } : { nom: activite.nom, resume: activite.resume };
}

function nomDuMois(mois: number, langue: LangueDesPages = 'fr'): string {
  return (langue === 'en' ? MOIS_EN : MOIS)[mois - 1]!;
}

/** Les adresses d'une même page dans les deux langues, pour les liens `hreflang`. */
interface Versions {
  fr: string;
  en: string;
}

// ---------------------------------------------------------------------------
// Une destination
// ---------------------------------------------------------------------------

/** Les activités montrées d'emblée ; les suivantes se déplient, si elles sont au moins deux. */
const D_ABORD = 6;

export function pageDeDestination(
  destination: Destination,
  publiees: readonly Destination[],
  { origine, partenaire }: Contexte,
  langue: LangueDesPages = 'fr',
): string {
  const en = langue === 'en';
  const activites = activitesDe(destination.id);
  const versions: Versions = {
    fr: `${origine}${cheminDeLaDestination(destination.id, 'fr')}`,
    en: `${origine}${cheminDeLaDestination(destination.id, 'en')}`,
  };
  const adresse = versions[langue];
  const nom = nomDe(destination, langue);
  const pays = paysDe(destination, langue);
  const saison = periodeLisible(destination.bestMonths, langue);
  const budget = budgetParJour(destination);
  const climat = climatDe(destination.id);
  const pratique = infosPratiques(destination.countryCode);

  // « Malte (Malte) » n'apprend rien : le pays ne se répète pas.
  const situee = nom === pays ? nom : `${nom} (${pays})`;
  // En anglais, Grenade et la Granada du Nicaragua portent le même nom.
  const homonyme = publiees.some((autre) => autre.id !== destination.id && nomDe(autre, langue) === nom);
  const nomDuTitre = homonyme ? `${nom}, ${pays}` : nom;
  const titre = en
    ? `Things to do in ${nomDuTitre}: ${activites.length} activity ideas | Tripora`
    : `${nomDuTitre} : que faire ? ${activites.length} idées d’activités | Tripora`;
  const exemples = activites
    .slice(0, 3)
    .map((activite) => articleEnMinuscule(texteDe(activite, langue).nom, langue))
    .join(', ');
  const description = tronquer(
    en
      ? `${situee}: ${activites.length} activity ideas — ${exemples}… — with how long they take, their price and the best time to go.${saison ? ` Best time to visit: ${saison}.` : ''} Daily budget on the ground from ${euros(budget.budget, langue)}.`
      : `${situee} : ${activites.length} idées d’activités — ${exemples}… — avec durée, prix et meilleur moment.${saison ? ` À privilégier : ${saison}.` : ''} Budget sur place dès ${euros(budget.budget)} par jour.`,
    300,
  );

  const proches = publiees
    .filter((autre) => autre.id !== destination.id && peutSeProposer(autre))
    .map((autre) => ({ autre, km: haversineKm(destination, autre) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, 4);
  const montrees = activites.length > D_ABORD + 1 ? D_ABORD : activites.length;
  const pageDuMemePays = paysAvecUnePage(publiees).find((autre) => autre.id === destination.countryCode);

  const donnees = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristDestination',
        name: nom,
        url: adresse,
        description,
        geo: { '@type': 'GeoCoordinates', latitude: destination.lat, longitude: destination.lng },
        containedInPlace: { '@type': 'Country', name: pays },
        includesAttraction: activites.map((activite) => ({
          '@type': 'TouristAttraction',
          name: texteDe(activite, langue).nom,
          description: texteDe(activite, langue).resume,
          geo: { '@type': 'GeoCoordinates', latitude: activite.lat, longitude: activite.lng },
          ...(activite.wikipedia ? { sameAs: adresseWikipedia(articleDansLaLangue(activite.wikipedia, langue)) } : {}),
        })),
      },
      filDAriane([
        ['Destinations', `${origine}${cheminDuSommaire(langue)}`],
        ...(pageDuMemePays ? [[pays, `${origine}${cheminDuPays(pageDuMemePays, langue)}`] as [string, string]] : []),
        [nom, adresse],
      ]),
    ],
  };

  const photo = photoDe(destination.id);
  const surtitre = nom === pays ? '' : `<p class="surtitre">${esc(pays)}</p>`;
  const corps = `
    ${bandeau(
      destination.id,
      `${ariane(langue, [
        ...(pageDuMemePays
          ? [`<a href="${cheminDuPays(pageDuMemePays, langue)}">${esc(pays)}</a>`]
          : nom === pays
            ? [] // « Costa Rica › Costa Rica » ne dirait rien de plus.
            : [`<span>${esc(pays)}</span>`]),
        `<span aria-current="page">${esc(nom)}</span>`,
      ])}
      ${surtitre}
      <h1>${en ? `Things to do in ${esc(nom)}` : `${esc(nom)} : que faire ?`}</h1>
      <p class="chapo">${
        en
          ? `${activites.length} activity ideas, with how long they take, an indicative price and the best time of day${saison ? `. Best time to visit: <strong>${esc(saison)}</strong>` : ''}.`
          : `${activites.length} idées d’activités, avec leur durée, leur prix indicatif et le meilleur moment de la journée${saison ? `. Meilleure période : <strong>${esc(saison)}</strong>` : ''}.`
      }</p>`,
      langue,
    )}

    ${avisOfficiel([destination], langue)}
    <div class="conteneur fiche">
      <aside class="cote" aria-label="${en ? 'At a glance' : 'En bref'}">
        <div class="resume">
          <dl>
            ${saison ? `<div><dt>${en ? 'Best time to visit' : 'Meilleure période'}</dt><dd>${esc(majuscule(saison))}</dd></div>` : ''}
            <div><dt>${en ? 'On the ground' : 'Sur place'}</dt><dd>${en ? `From ${euros(budget.budget, 'en')} a day` : `Dès ${euros(budget.budget)} par jour`}</dd></div>
            <div><dt>${en ? 'Ideas' : 'Idées'}</dt><dd>${activites.length} ${en ? 'things to do' : 'activités'}</dd></div>
          </dl>
          <a class="bouton" href="${lienPourOrganiser(destination, langue)}">${en ? 'Plan this trip' : 'Organiser ce voyage'}</a>
          <p class="discret">${
            en
              ? 'Free: everyone’s wishes and budget, the vote, the day-by-day plan and the expenses.'
              : 'Gratuit : les envies et le budget de chacun, le vote, le programme et les comptes.'
          }</p>
        </div>
        ${situation(destination, langue)}
      </aside>

      <div class="corps">
    <section aria-labelledby="titre-activites">
      <h2 id="titre-activites">${en ? 'Things to do' : 'Les activités'}</h2>
      <ol class="activites">
        ${activites.slice(0, montrees).map((activite) => carteDActivite(activite, langue)).join('\n')}
      </ol>
      ${
        activites.length > montrees
          ? `<details class="repli">
        <summary>${en ? `See ${activites.length - montrees} more ideas` : `Voir ${activites.length - montrees} autres idées`}</summary>
        <ol class="activites" start="${montrees + 1}">
        ${activites.slice(montrees).map((activite) => carteDActivite(activite, langue)).join('\n')}
        </ol>
      </details>`
          : ''
      }
    </section>

    ${sectionQuandPartir(destination, saison, climat, langue)}

    <section aria-labelledby="titre-budget">
      <h2 id="titre-budget">${en ? 'What budget on the ground?' : 'Quel budget sur place ?'}</h2>
      <p>${
        en
          ? 'An estimate per person and per day, everything included except the round trip.'
          : 'Une estimation par personne et par jour, tout compris sauf l’aller-retour.'
      }</p>
      <dl class="budget">
        <div><dt>${en ? 'Budget' : 'Petit budget'}</dt><dd>${euros(budget.budget, langue)}</dd></div>
        <div><dt>${en ? 'Mid-range' : 'Confort moyen'}</dt><dd>${euros(budget.mid, langue)}</dd></div>
        <div><dt>${en ? 'Comfort' : 'Grand confort'}</dt><dd>${euros(budget.comfort, langue)}</dd></div>
      </dl>
    </section>

    ${sectionEmpreinte(destination, langue)}

    ${sectionReserver(destination, partenaire, langue)}

    ${pratique ? sectionPratique(destination, pratique, langue) : ''}
      </div>
    </div>

    <section class="conteneur" aria-labelledby="titre-proches">
      <h2 id="titre-proches">${en ? `Near ${esc(nom)}` : `Pas loin de ${esc(nom)}`}</h2>
      <ul class="cartes">
        ${proches
          .map(({ autre, km }) => carteDeDestination(autre, langue, `${paysEnTete(autre, langue)}${arrondirKm(km, langue)} km`))
          .join('\n')}
      </ul>
      ${
        pageDuMemePays
          ? `<p class="suite"><a class="bouton bouton-discret" href="${cheminDuPays(pageDuMemePays, langue)}">${esc(pays)}${en ? ': all' : ' : les'} ${pageDuMemePays.villes.length} destinations</a></p>`
          : ''
      }
    </section>

    ${appelAOrganiser(destination, langue)}
  `;

  return gabarit({
    titre,
    description,
    langue,
    versions,
    corps,
    donnees,
    image: photo ? `${origine}${cheminDeLaPhoto(destination.id, 1200)}` : undefined,
  });
}

/**
 * L'avis officiel, en tête de page : le pays est déconseillé en entier, ou la
 * région d'une de ses villes. Les mêmes phrases que dans l'application.
 */
function avisOfficiel(destinations: readonly Destination[], langue: LangueDesPages): string {
  const alertes = alertesAAfficher(destinations).map(
    ({ titre, alerte, region }) =>
      `<p class="alerte" role="note"><strong>${esc(dire(langue, titre))}.</strong> ${esc(dire(langue, phraseDAlerte(alerte, dateLisible(alerte.jour, langue), region)))} <a href="${alerte.avis[langue]}" rel="noopener">${dire(langue, 'Lire l’avis officiel')}</a></p>`,
  );
  return alertes.length > 0 ? `<div class="conteneur">${alertes.join('\n')}</div>` : '';
}

/** « 1er décembre 2026 », « 1 December 2026 ». */
function dateLisible(jour: string, langue: LangueDesPages): string {
  const date = new Date(`${jour}T12:00:00Z`).toLocaleDateString(langue === 'en' ? 'en-GB' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return langue === 'en' ? date : date.replace(/^1(?= )/u, '1er');
}

function carteDActivite(activite: Activite, langue: LangueDesPages = 'fr'): string {
  const en = langue === 'en';
  const { nom, resume } = texteDe(activite, langue);
  const prix = activite.prixCents === 0 ? (en ? 'Free' : 'Gratuit') : `≈ ${euros(activite.prixCents, langue)}`;
  const envie = dire(langue, AXIS_LABELS_FR[activite.axis]);
  const genre = dire(langue, libelleActivite(activite));
  const faits = [
    envie,
    // « Nature et paysages · Nature » : le genre se tait quand l'envie l'a déjà dit.
    ...(envie.startsWith(genre) ? [] : [genre]),
    dureeLisible(activite.dureeHeures, langue),
    prix,
    (en ? MOMENTS_EN : MOMENTS)[activite.moment],
    ...quandYAller(activite, langue),
  ];
  const source = activite.wikipedia ? ` ${lienWikipedia(articleDansLaLangue(activite.wikipedia, langue), langue)}` : '';
  return `<li class="activite">
          <h3>${esc(nom)}</h3>
          <p>${esc(resume)}${source}</p>
          <p class="faits">${faits.map((fait) => `<span>${esc(fait)}</span>`).join('')}</p>
        </li>`;
}

/** « Avril – octobre », et l'arrêt annoncé d'un train ou d'un téléphérique. Rien pour ce qui se fait toute l'année. */
function quandYAller({ id }: Activite, langue: LangueDesPages): string[] {
  const locale = langue === 'en' ? 'en-GB' : 'fr-FR';
  const arret = arretAnnonce({ id }, null);
  return [
    direLaSaison({ id }, locale),
    arret ? `${dire(langue, 'Arrêt annoncé :')} ${direLArret(arret, locale)}` : '',
  ].filter(Boolean);
}

function sectionQuandPartir(
  destination: Destination,
  saison: string | null,
  climat: readonly MonthlyClimate[],
  langue: LangueDesPages = 'fr',
): string {
  const en = langue === 'en';
  if (!saison && climat.length !== 12) return '';
  const nom = nomDe(destination, langue);
  const autresMois = [...destination.bestMonths]
    .sort((a, b) => a - b)
    .map((mois) =>
      en
        ? `<a href="${cheminDuMois(mois, 'en')}">where to go in ${nomDuMois(mois, 'en')}</a>`
        : `<a href="${cheminDuMois(mois)}">où partir en ${MOIS[mois - 1]}</a>`,
    )
    .join(', ');
  const phrase = saison
    ? en
      ? `<p>The most pleasant months in ${esc(nom)}: <strong>${esc(saison)}</strong>, taking weather and crowds into account.</p>`
      : `<p>Les mois les plus agréables pour ${esc(nom)} : <strong>${esc(saison)}</strong>, en tenant compte de la météo et de l’affluence.</p>`
    : '';
  const titre = en ? 'When to go' : 'Quand partir ?';
  if (climat.length !== 12) {
    return `
    <section aria-labelledby="titre-climat">
      <h2 id="titre-climat">${titre}</h2>
      ${phrase}
    </section>`;
  }
  const mer = temperaturesDeLaMer(destination.id);
  const lignes = climat
    .map((mois, index) => {
      const bon = destination.bestMonths.includes(index + 1);
      return `<tr${bon ? ' class="bon"' : ''}><th scope="row">${nomDuMois(index + 1, langue)}${bon ? ` <span class="pastille">${en ? 'ideal' : 'idéal'}</span>` : ''}</th><td>${degres(mois.avgHighC, langue)}</td><td>${degres(mois.avgLowC, langue)}</td><td>${mois.rainyDays}</td>${mer ? `<td>${degres(mer[index]!, langue)}</td>` : ''}</tr>`;
    })
    .join('\n');
  return `
    <section aria-labelledby="titre-climat">
      <h2 id="titre-climat">${titre}</h2>
      ${phrase}
      ${mer ? phraseDeBaignade(destination.id, mer, langue) : ''}
      ${graphiqueDuClimat(destination, climat, langue)}
      <details class="repli tableau">
        <summary>${en ? 'See the figures in a table' : 'Voir les chiffres en tableau'}</summary>
        <p class="discret">${
          en
            ? `Averages measured over recent years. More ideas for the best months: ${autresMois}.`
            : `Des normales mesurées ces dernières années. D’autres idées pour les meilleurs mois : ${autresMois}.`
        }</p>
      <div class="defile">
        <table class="climat">
          <caption>${en ? `The climate in ${esc(nom)}, month by month` : `Le climat de ${esc(nom)}, mois par mois`}</caption>
          <thead><tr>${
            en
              ? '<th scope="col">Month</th><th scope="col">High</th><th scope="col">Low</th><th scope="col">Rainy days</th>'
              : '<th scope="col">Mois</th><th scope="col">Max.</th><th scope="col">Min.</th><th scope="col">Jours de pluie</th>'
          }${mer ? `<th scope="col">${en ? 'Sea' : 'Mer'}</th>` : ''}</tr></thead>
          <tbody>
            ${lignes}
          </tbody>
        </table>
      </div>
      </details>
    </section>`;
}

/**
 * L'année en un coup d'œil : une barre par mois, du minimum au maximum, les
 * meilleurs mois en couleur, la pluie dessous. Un dessin pour qui voit ; le
 * tableau juste en dessous dit la même chose à tout le monde.
 */
/** Quand se baigner : la question qu'on se pose devant une plage. */
function phraseDeBaignade(id: string, mer: readonly number[], langue: LangueDesPages): string {
  const en = langue === 'en';
  const chaud = Math.max(...mer);
  const plusChaud = nomDuMois(mer.lastIndexOf(chaud) + 1, langue);
  const mois = moisDeBaignade(id);
  if (mois.length === 12) {
    const froid = degres(Math.min(...mer), langue);
    return en
      ? `<p>Swimming <strong>all year round</strong>: the sea ranges from ${froid} to ${degres(chaud, 'en')}.</p>`
      : `<p>Baignade <strong>toute l’année</strong> : la mer va de ${froid} à ${degres(chaud, langue)}.</p>`;
  }
  if (mois.length === 0) {
    return en
      ? `<p>A cool sea all year round: ${degres(chaud, 'en')} at most, in ${plusChaud}.</p>`
      : `<p>Une mer fraîche toute l’année : ${degres(chaud, langue)} au plus, en ${plusChaud}.</p>`;
  }
  const periode = esc(periodeLisible(mois, langue)!);
  return en
    ? `<p>Swimming <strong>${periode}</strong>: the sea reaches ${degres(chaud, 'en')} in ${plusChaud}.</p>`
    : `<p>Baignade <strong>${periode}</strong> : la mer atteint ${degres(chaud, langue)} en ${plusChaud}.</p>`;
}

function graphiqueDuClimat(
  destination: Destination,
  climat: readonly MonthlyClimate[],
  langue: LangueDesPages,
): string {
  const en = langue === 'en';
  const haut = Math.max(...climat.map((m) => m.avgHighC));
  const bas = Math.min(...climat.map((m) => m.avgLowC));
  const etendue = Math.max(haut - bas, 1);
  const part = (t: number) => Math.round(((t - bas) / etendue) * 100);
  const mer = temperaturesDeLaMer(destination.id);
  const colonnes = climat
    .map((m, index) => {
      const bon = destination.bestMonths.includes(index + 1);
      return `<li${bon ? ' class="bon"' : ''}><span class="barre-du-mois"><i style="bottom:${part(m.avgLowC)}%;top:${100 - part(m.avgHighC)}%"><b>${Math.round(m.avgHighC)}°</b><b>${Math.round(m.avgLowC)}°</b></i></span><span>${MOIS_COURTS[langue][index]}</span><small>${m.rainyDays}</small>${mer ? `<small class="mer">${mer[index]}°</small>` : ''}</li>`;
    })
    .join('');
  return `<ol class="graphe" aria-hidden="true">${colonnes}</ol>
      <p class="legende" aria-hidden="true"><span class="repere"></span> ${en ? 'the best months' : 'les meilleurs mois'} <span class="goutte"></span> ${en ? 'rainy days' : 'jours de pluie'}${mer ? ` <span class="goutte vague"></span> ${en ? 'the sea, in °C' : 'la mer, en °C'}` : ''}</p>`;
}

/** Les normales : celles, vérifiées, du catalogue, sinon le relevé de la base. */
export function climatDe(id: string): MonthlyClimate[] {
  const embarquees = climateYear(id);
  if (embarquees.length === 12) return embarquees;
  const serie = NORMALES_RELEVEES[id];
  if (!serie) return [];
  const mois = Array.from({ length: 12 }, (_, index) => climateFromSeries(serie, index + 1));
  return mois.every((m): m is MonthlyClimate => m !== undefined) ? mois : [];
}

const RUBRIQUES_PUBLIQUES: readonly RubriqueDePartenaire[] = ['internet', 'transfert', 'voiture'];

/**
 * Les liens pour réserver : les visites (Klook cherche la ville), puis
 * internet, l'aéroport, la voiture. Liens partenaires, dits comme tels, et
 * marqués `sponsored` pour les moteurs — la même transparence que dans
 * l'application.
 */
function sectionReserver(
  destination: Destination,
  partenaire: IdentiteDePartenaire | undefined,
  langue: LangueDesPages = 'fr',
): string {
  const en = langue === 'en';
  const groupes: [string, BookingLink[]][] = [
    [TITRES_DES_RUBRIQUES.activites, affilierLiens(activityLinks(destination), partenaire)],
    ...RUBRIQUES_PUBLIQUES.map(
      (rubrique): [string, BookingLink[]] => [
        TITRES_DES_RUBRIQUES[rubrique],
        affilierLiens(liensDeRubrique(rubrique, destination), partenaire),
      ],
    ),
  ];
  const affilies = groupes.some(([, liens]) => liens.some((lien) => lien.affilie));
  return `
    <section aria-labelledby="titre-reserver">
      <h2 id="titre-reserver">${en ? 'Book on the ground' : 'Réserver sur place'}</h2>
      ${groupes
        .map(
          ([titre, liens]) => `
      <details class="repli ligne"><summary><h3>${esc(dire(langue, titre))}</h3> <span class="discret" translate="no">${esc(liens.map((lien) => dire(langue, lien.label)).join(' · '))}</span></summary>
      <ul class="partenaires">
        ${liens
          .map(
            (lien) =>
              `<li><a href="${esc(lien.url)}" rel="${lien.affilie ? 'sponsored nofollow noopener' : 'noopener'}" target="_blank">${esc(dire(langue, lien.label))}</a>${lien.note ? ` <span class="discret">${esc(dire(langue, lien.note))}</span>` : ''}</li>`,
          )
          .join('\n')}
      </ul></details>`,
        )
        .join('\n')}
      ${
        affilies
          ? en
            ? '<p class="discret">Partner links: if you book through them, Tripora may earn a commission, at no extra cost to you and without changing the order of these lists, which is alphabetical.</p>'
            : '<p class="discret">Liens partenaires : si vous réservez par eux, Tripora peut toucher une commission, sans rien changer à votre prix ni à l’ordre de ces listes, qui est alphabétique.</p>'
          : ''
      }
    </section>`;
}

// ---------------------------------------------------------------------------
// Où partir en … ?
// ---------------------------------------------------------------------------

interface LigneDuMois {
  destination: Destination;
  climat: MonthlyClimate;
}

/**
 * Chaud sans étouffer. Trier par température mettait en tête de page Goa à
 * 37 °C en mars et Douchanbé en juillet : vrai, mais pas ce qu'on vient chercher.
 */
const AIR_AGREABLE_C = { min: 24, max: 33 };

/** À partir de là, on entre dans l'eau sans hésiter ; `SEUIL_DE_BAIGNADE_C` dit seulement qu'on peut. */
const MER_CHAUDE_C = 23;

/** La sélection de l'accueil d'abord, puis là où il y a le plus à voir ; un pays à la fois. */
function lesValeursSures(lignes: readonly LigneDuMois[], combien = 8): LigneDuMois[] {
  const rang = ({ id }: Destination) => (VITRINE.includes(id) ? VITRINE.indexOf(id) : VITRINE.length);
  const pays = new Set<string>();
  return [...lignes]
    .sort(
      (a, b) =>
        rang(a.destination) - rang(b.destination) ||
        b.destination.poiRichness - a.destination.poiRichness ||
        a.destination.id.localeCompare(b.destination.id),
    )
    .filter(({ destination: { countryCode } }) => !pays.has(countryCode) && pays.add(countryCode))
    .slice(0, combien);
}

export function pageDuMois(
  mois: number,
  publiees: readonly Destination[],
  { origine }: Contexte,
  langue: LangueDesPages = 'fr',
): string {
  const en = langue === 'en';
  const nom = nomDuMois(mois, langue);
  const versions: Versions = {
    fr: `${origine}${cheminDuMois(mois, 'fr')}`,
    en: `${origine}${cheminDuMois(mois, 'en')}`,
  };
  const adresse = versions[langue];
  const retenues = publiees.filter((destination) => destination.bestMonths.includes(mois) && peutSeProposer(destination));
  const avecClimat = retenues.map((destination) => ({ destination, climat: climatDe(destination.id)[mois - 1] }));

  const chaudes = avecClimat.filter(
    (ligne): ligne is LigneDuMois =>
      ligne.climat !== undefined &&
      ligne.climat.avgHighC >= AIR_AGREABLE_C.min &&
      ligne.climat.avgHighC <= AIR_AGREABLE_C.max,
  );
  const pourSeBaigner = lesValeursSures(
    chaudes.filter(
      ({ destination, climat }) =>
        climat.rainyDays <= 8 &&
        destination.tags.relax >= SEUIL_D_ENVIE &&
        (merDuMois(destination.id, mois) ?? 0) >= MER_CHAUDE_C,
    ),
  );
  const auSoleil = lesValeursSures(
    chaudes.filter((ligne) => ligne.climat.rainyDays <= 5 && !pourSeBaigner.includes(ligne)),
  );

  const titre = en
    ? `Where to go in ${nom}? ${retenues.length} destinations at the right time | Tripora`
    : `Où partir en ${nom} ? ${retenues.length} destinations au bon moment | Tripora`;
  // « Pula et l'Istrie » s'y dit « Pula » : trois noms, et la phrase reste lisible.
  const exemples = new Intl.ListFormat(langue).format(
    pourSeBaigner.slice(0, 3).map(({ destination }) => nomDe(destination, langue).split(en ? / and /u : / et /u)[0]!),
  );
  const description = tronquer(
    en
      ? `${retenues.length} destinations where ${nom} is one of the best months, weather and crowds included${exemples ? ` — including ${exemples} for a swim` : ''}. Temperatures, rainy days and daily budget for each.`
      : `${retenues.length} destinations où ${nom} est l’un des meilleurs mois, météo et affluence comprises${exemples ? ` — dont ${exemples} pour se baigner` : ''}. Températures, jours de pluie et budget sur place pour chacune.`,
    300,
  );

  const carte = ({ destination, climat }: { destination: Destination; climat: MonthlyClimate | undefined }) => {
    const faits = [
      climat ? degres(climat.avgHighC, langue) : null,
      climat ? (en ? `${climat.rainyDays} rainy day${climat.rainyDays === 1 ? '' : 's'}` : `${climat.rainyDays} j de pluie`) : null,
      // La mer seulement quand on s'y baigne : 9 °C en février n'aident personne.
      (merDuMois(destination.id, mois) ?? 0) >= SEUIL_DE_BAIGNADE_C
        ? `${en ? 'sea' : 'mer'}\u00a0${degres(merDuMois(destination.id, mois)!, langue)}`
        : null,
    ].filter(Boolean);
    const prix = en
      ? `from ${euros(budgetParJour(destination).budget, langue)} a day`
      : `dès ${euros(budgetParJour(destination).budget)} par jour`;
    return carteDeDestination(
      destination,
      langue,
      `${paysEnTete(destination, langue)}${prix}<br><strong>${esc(faits.join(' · '))}</strong>`,
    );
  };

  const selection = (id: string, nomDeLaSelection: string, critere: string, lignes: readonly LigneDuMois[]) =>
    lignes.length > 0
      ? `<section aria-labelledby="titre-${id}">
      <h2 id="titre-${id}">${nomDeLaSelection}</h2>
      <p>${critere}</p>
      <ul class="cartes">
        ${lignes.map(carte).join('\n')}
      </ul>
    </section>`
      : '';

  const parContinent = ORDRE_DES_CONTINENTS.map((continent) => ({
    continent,
    lignes: avecClimat.filter(({ destination }) => continentDe(destination.countryCode) === continent),
  })).filter((groupe) => groupe.lignes.length > 0);

  // La photo du haut : une destination de la vitrine dont c'est la saison.
  const affiche =
    VITRINE.find((id) => photoDe(id) && retenues.some((destination) => destination.id === id)) ??
    retenues.find((destination) => photoDe(destination.id))?.id ??
    null;

  const corps = `
    ${bandeau(
      affiche,
      `${ariane(langue, [`<span aria-current="page">${en ? `Where to go in ${esc(nom)}` : `Où partir en ${esc(nom)}`}</span>`])}
      <h1>${en ? `Where to go in ${esc(nom)}?` : `Où partir en ${esc(nom)} ?`}</h1>
      <p class="chapo">${
        en
          ? `${retenues.length} destinations where ${esc(nom)} is among the best months — for the weather, but also for crowds and prices. For each: that month’s temperature and rainy days, and the daily budget on the ground.`
          : `${retenues.length} destinations où ${esc(nom)} compte parmi les meilleurs mois — la météo, mais aussi l’affluence et les prix. Pour chacune : la température et les jours de pluie de ce mois-là, et le budget sur place.`
      }</p>`,
      langue,
    )}

    <div class="conteneur">
    ${navigationDesMois(mois, langue)}

    ${selection(
      'baignade',
      en ? 'For a swim' : 'Pour se baigner',
      en
        ? `Sea at ${degres(MER_CHAUDE_C, 'en')} or more, air at ${degres(AIR_AGREABLE_C.max, 'en')} at most, eight rainy days at most.`
        : `Mer à ${degres(MER_CHAUDE_C, langue)} au moins, air à ${degres(AIR_AGREABLE_C.max, langue)} au plus, huit jours de pluie au plus.`,
      pourSeBaigner,
    )}
    ${selection(
      'soleil',
      en ? 'For the sun' : 'Pour le soleil',
      en
        ? `From ${degres(AIR_AGREABLE_C.min, 'en')} to ${degres(AIR_AGREABLE_C.max, 'en')} during the day, five rainy days at most.`
        : `De ${AIR_AGREABLE_C.min} à ${degres(AIR_AGREABLE_C.max, langue)} en journée, cinq jours de pluie au plus.`,
      auSoleil,
    )}

    ${parContinent
      .map(
        ({ continent, lignes }) => `
    <section aria-labelledby="mois-${continent}">
      <h2 id="mois-${continent}">${esc(dire(langue, NOMS_DES_CONTINENTS[continent]))}</h2>
      <ul class="cartes">
        ${[...lignes]
          .sort((a, b) => nomDe(a.destination, langue).localeCompare(nomDe(b.destination, langue), langue))
          .map(carte)
          .join('\n')}
      </ul>
    </section>`,
      )
      .join('\n')}
    </div>

    ${
      en
        ? appel(
            `<strong>Traveling as a group in ${esc(nom)}?</strong> Tell Tripora who’s going, from where and on what budget: it suggests the destinations that suit the whole group, flight prices included.`,
            '/voyages/nouveau?langue=en',
            'Find our destination',
          )
        : appel(
            `<strong>Vous partez à plusieurs en ${esc(nom)} ?</strong> Dites à Tripora qui part, d’où et avec quel budget : il propose les destinations qui conviennent au groupe entier, prix des vols compris.`,
            '/voyages/nouveau',
            'Trouver notre destination',
          )
    }
  `;

  const nomDeLaPage = en ? `Where to go in ${nom}?` : `Où partir en ${nom} ?`;
  return gabarit({
    titre,
    description,
    langue,
    versions,
    corps,
    donnees: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', name: nomDeLaPage, url: adresse, description },
        filDAriane([
          ['Destinations', `${origine}${cheminDuSommaire(langue)}`],
          [en ? `Where to go in ${nom}` : `Où partir en ${nom}`, adresse],
        ]),
      ],
    },
  });
}

function navigationDesMois(courant?: number, langue: LangueDesPages = 'fr'): string {
  return `<nav class="mois" aria-label="${langue === 'en' ? 'Where to go, month by month' : 'Où partir, mois par mois'}">
      ${MOIS.map((_, index) => {
        const nom = nomDuMois(index + 1, langue);
        return index + 1 === courant
          ? `<span aria-current="page">${nom}</span>`
          : `<a href="${cheminDuMois(index + 1, langue)}">${nom}</a>`;
      }).join('\n')}
    </nav>`;
}

function sectionPratique(
  destination: Destination,
  pratique: NonNullable<ReturnType<typeof infosPratiques>>,
  langue: LangueDesPages = 'fr',
): string {
  const en = langue === 'en';
  const urgences = pratique.urgences
    .map((numero) => {
      if (!numero.service) return numero.numero;
      return `${numero.numero} (${en ? (SERVICES_EN[numero.service] ?? numero.service) : numero.service})`;
    })
    .join(', ');
  const tension = en ? pratique.tension.replace(' ou ', ' or ') : pratique.tension;
  const conduite = en ? `On the ${pratique.conduite === 'droite' ? 'right' : 'left'}` : `À ${pratique.conduite}`;
  // Tout le pays déconseillé : l'avis est déjà en tête de page.
  const zones = alerteDuPays(destination.countryCode) ? null : zonesDeconseillees(destination.countryCode);
  // Sans fiche sur ce pays, la page officielle serait un sommaire : on s'en passe.
  const conseils = pageOfficielle(destination.countryCode, langue);
  const ministere = conseils.startsWith('https://www.gov.uk/')
    ? 'GOV.UK'
    : conseils.includes('/information-par-pays/')
      ? 'France Diplomatie'
      : null;
  return `
    <section aria-labelledby="titre-pratique">
      <h2 id="titre-pratique">${en ? 'Good to know:' : 'Bon à savoir :'} ${esc(paysDe(destination, langue))}</h2>
      <dl class="pratique">
        <div><dt>${en ? 'Plugs' : 'Prises'}</dt><dd>Type ${esc(pratique.prises.join(', '))}, ${esc(tension)} V</dd></div>
        ${urgences ? `<div><dt>${en ? 'Emergencies' : 'Urgences'}</dt><dd>${esc(urgences)}</dd></div>` : ''}
        <div><dt>${en ? 'Driving' : 'Conduite'}</dt><dd>${conduite}</dd></div>
        ${ministere ? `<div><dt>${en ? 'Official travel advice' : 'Conseils aux voyageurs'}</dt><dd><a href="${conseils}" rel="noopener">${ministere}</a></dd></div>` : ''}
        ${
          zones
            ? `<div class="a-eviter"><dt>${dire(langue, 'Zones déconseillées')}</dt><dd>${esc(dire(langue, zones.resume))} <small><a href="${zones.page}" rel="noopener">${dire(langue, zones.selon === 'FR' ? 'D’après la France' : 'D’après le Royaume-Uni')}</a> ${esc(dire(langue, `· relevé le ${dateLisible(zones.releve, langue)}`))}</small></dd></div>`
            : ''
        }
      </dl>
    </section>`;
}

function lienPourOrganiser(destination: Destination, langue: LangueDesPages): string {
  return `/voyages/nouveau?destination=${encodeURIComponent(destination.id)}${langue === 'en' ? '&amp;langue=en' : ''}`;
}

/** La bande qui ferme une page : une phrase, un bouton. */
function appel(texte: string, lien: string, libelle: string): string {
  return `
    <aside class="conteneur"><div class="appel">
      <p>${texte}</p>
      <a class="bouton bouton-clair" href="${lien}">${libelle}</a>
    </div></aside>`;
}

function appelAOrganiser(destination: Destination, langue: LangueDesPages = 'fr'): string {
  return langue === 'en'
    ? appel(
        '<strong>Traveling as a group?</strong> Tripora gathers everyone’s wishes and budget, lets the group vote, builds the day-by-day plan and splits the expenses. Free.',
        lienPourOrganiser(destination, 'en'),
        'Plan this trip',
      )
    : appel(
        '<strong>Vous partez à plusieurs ?</strong> Tripora réunit les envies et le budget de chacun, fait voter le groupe, compose le programme jour par jour et partage les dépenses. Gratuit.',
        lienPourOrganiser(destination, 'fr'),
        'Organiser ce voyage',
      );
}

// ---------------------------------------------------------------------------
// Les photos
// ---------------------------------------------------------------------------

function cheminDesCredits(langue: LangueDesPages): string {
  return langue === 'en' ? '/en/photo-credits' : '/credits-photos';
}

function ariane(langue: LangueDesPages, etapes: readonly string[]): string {
  const separateur = ' <span aria-hidden="true">›</span> ';
  return `<nav class="ariane" aria-label="${langue === 'en' ? 'Breadcrumb' : 'Fil d’Ariane'}">
        <a href="${cheminDuSommaire(langue)}">Destinations</a>${separateur}${etapes.join(separateur)}
      </nav>`;
}

/** Le haut d'une page : la photo en grand, le titre posé dessus, le crédit au pied. */
function bandeau(id: string | null, contenu: string, langue: LangueDesPages): string {
  const photo = id ? photoDe(id) : null;
  if (!id || !photo) {
    return `<div class="bandeau sans-photo"><div class="conteneur entete">${contenu}</div></div>`;
  }
  const credit = [photo.auteur, photo.licence].filter(Boolean).join(' · ');
  return `<div class="bandeau">
      <img src="${cheminDeLaPhoto(id, 1200)}" srcset="${cheminDeLaPhoto(id, 480)} 480w, ${cheminDeLaPhoto(id, 1200)} 1200w" sizes="100vw" width="1200" height="750" alt="" fetchpriority="high">
      <div class="conteneur entete">${contenu}</div>
      <p class="credit"><a href="${esc(pageDuFichier(photo.fichier))}" rel="noopener">${langue === 'en' ? 'Photo:' : 'Photo :'} <span translate="no">${esc(credit)}</span></a></p>
    </div>`;
}

/**
 * Une destination en photo : la même carte dans la grille, les mois et les
 * voisines. Le lien porte le nom seul ; la carte entière est cliquable (CSS).
 */
function carteDeDestination(destination: Destination, langue: LangueDesPages, details: string, donnees = ''): string {
  const photo = photoDe(destination.id);
  const nom = esc(nomDe(destination, langue));
  return `<li class="carte"${donnees}>
          <div class="cadre">${
            photo
              ? `<img src="${cheminDeLaPhoto(destination.id, 480)}" width="480" height="360" alt="" loading="lazy" decoding="async">`
              : ''
          }</div>
          <h3><a href="${cheminDeLaDestination(destination.id, langue)}">${nom}</a></h3>
          <p>${details}</p>
        </li>`;
}

/** Où c'est dans le monde : la carte en points du passeport, et un repère. */
function situation(destination: Destination, langue: LangueDesPages): string {
  const { x, y } = projeter(destination.lat, destination.lng);
  const gauche = ((x / COLONNES) * 100).toFixed(1);
  const haut = ((y / LIGNES) * 100).toFixed(1);
  const enLigne = `https://www.openstreetmap.org/?mlat=${destination.lat}&amp;mlon=${destination.lng}#map=11/${destination.lat}/${destination.lng}`;
  return `<div class="situation">
          <div class="monde" aria-hidden="true"><img src="/monde.svg" width="${COLONNES}" height="${LIGNES}" alt="" loading="lazy"><i style="left:${gauche}%;top:${haut}%"></i></div>
          <a href="${enLigne}" rel="noopener" target="_blank">${langue === 'en' ? 'See on the map' : 'Voir sur la carte'}</a>
        </div>`;
}

export function carteDuMonde(): string {
  const points = pointsDeTerre()
    .map(({ colonne, ligne }) => `M${colonne}.5 ${ligne}.5h0`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLONNES} ${LIGNES}"><path d="${points}" fill="none" stroke="#8d99ab" stroke-width=".72" stroke-linecap="round"/></svg>
`;
}

/** Toutes les photos du site, leur auteur et leur licence. */
function creditsPhotos(
  publiees: readonly Destination[],
  { origine }: Contexte,
  langue: LangueDesPages = 'fr',
): string {
  const en = langue === 'en';
  const versions: Versions = {
    fr: `${origine}${cheminDesCredits('fr')}`,
    en: `${origine}${cheminDesCredits('en')}`,
  };
  const lignes = publiees
    .flatMap((destination) => {
      const photo = photoDe(destination.id);
      return photo ? [{ nom: nomDe(destination, langue), photo }] : [];
    })
    .sort((a, b) => a.nom.localeCompare(b.nom, langue))
    .map(({ nom, photo }) => {
      const licence = photo.adresseDeLaLicence
        ? `<a href="${esc(photo.adresseDeLaLicence)}" rel="license noopener">${esc(photo.licence)}</a>`
        : esc(photo.licence);
      return `<li><strong>${esc(nom)}</strong> <span translate="no"><a href="${esc(pageDuFichier(photo.fichier))}" rel="noopener">${esc(photo.auteur ?? 'Wikimedia Commons')}</a> · ${licence}</span></li>`;
    });
  const titre = en ? 'Photo credits' : 'Crédits photos';
  const description = en
    ? 'The author and license of every destination photo shown on Tripora, all from Wikimedia Commons.'
    : 'L’auteur et la licence de chaque photo de destination affichée sur Tripora, toutes issues de Wikimedia Commons.';
  return gabarit({
    titre: `${titre} | Tripora`,
    description,
    langue,
    versions,
    donnees: { '@context': 'https://schema.org', '@type': 'WebPage', name: titre, url: versions[langue] },
    corps: `
    ${bandeau(
      null,
      `<h1>${titre}</h1>
      <p class="chapo">${
        en
          ? 'Every destination photo comes from Wikimedia Commons, under a free license. They are cropped and resized for the site. The home page uses those of Dubrovnik and the Lofoten Islands. Thank you to their authors.'
          : 'Toutes les photos de destinations viennent de Wikimedia Commons, sous licence libre. Elles sont recadrées et réduites pour le site. L’accueil reprend celles de Dubrovnik et des îles Lofoten. Merci à leurs auteurs.'
      }</p>`,
      langue,
    )}
    <div class="conteneur"><ul class="credits">
      ${lignes.join('\n      ')}
    </ul></div>`,
  });
}

// ---------------------------------------------------------------------------
// Un pays
// ---------------------------------------------------------------------------

/**
 * Les pays qui méritent une page : ceux où il y a un choix à faire.
 *
 * Un pays à une seule destination n'a rien à comparer ; sa page répéterait
 * celle de la ville. Les recherches y mènent directement.
 */
export function paysAvecUnePage(publiees: readonly Destination[]): Zone[] {
  const connues = new Set(publiees.map((destination) => destination.id));
  return lesPaysDuCatalogue()
    .map((pays) => ({ ...pays, villes: pays.villes.filter((ville) => connues.has(ville.id)) }))
    .filter((pays) => pays.villes.length >= 2);
}

export function cheminDuPays(pays: Zone, langue: LangueDesPages = 'fr'): string {
  const adresse = (nom: string) => cleDeRecherche(nom).replaceAll(' ', '-');
  return langue === 'en'
    ? `/en/destinations/countries/${adresse(dire('en', pays.nom))}`
    : `/destinations/pays/${adresse(pays.nom)}`;
}

/** Les mois qui conviennent au plus grand nombre de villes du pays. */
function saisonDuPays(villes: readonly Destination[]): number[] {
  const parMois = MOIS.map((_, index) => villes.filter((ville) => ville.bestMonths.includes(index + 1)).length);
  const sommet = Math.max(...parMois);
  return parMois.flatMap((nombre, index) => (nombre >= sommet * 0.8 ? [index + 1] : []));
}

export function pageDuPays(pays: Zone, { origine }: Contexte, langue: LangueDesPages = 'fr'): string {
  const en = langue === 'en';
  const versions: Versions = {
    fr: `${origine}${cheminDuPays(pays, 'fr')}`,
    en: `${origine}${cheminDuPays(pays, 'en')}`,
  };
  const adresse = versions[langue];
  const nom = dire(langue, pays.nom);
  const { villes } = pays;
  const activites = villes.reduce((total, ville) => total + activitesDe(ville.id).length, 0);
  const saison = periodeLisible(saisonDuPays(villes), langue);
  const budgets = villes.map((ville) => budgetParJour(ville).budget);
  const moinsCher = Math.min(...budgets);
  const enTete = villes.find((ville) => photoDe(ville.id)) ?? villes[0]!;
  const pratique = infosPratiques(pays.id);
  const regions = REGIONS.filter(
    (region) => region.villes.length >= 2 && region.villes.every((id) => villes.some((ville) => ville.id === id)),
  );

  const titre = en
    ? `${nom}: where to go? ${villes.length} destinations | Tripora`
    : `${nom} : où aller ? ${villes.length} destinations | Tripora`;
  const exemples = villes.slice(0, 4).map((ville) => nomDe(ville, langue)).join(', ');
  const description = tronquer(
    en
      ? `${nom}: ${villes.length} destinations — ${exemples}… — and ${activites} activity ideas.${saison ? ` Best time to visit: ${saison}.` : ''} Daily budget on the ground from ${euros(moinsCher, 'en')}.`
      : `${nom} : ${villes.length} destinations — ${exemples}… — et ${activites} idées d’activités.${saison ? ` À privilégier : ${saison}.` : ''} Budget sur place dès ${euros(moinsCher)} par jour.`,
    300,
  );

  const corps = `
    ${bandeau(
      enTete.id,
      `${ariane(langue, [`<span aria-current="page">${esc(nom)}</span>`])}
      <p class="surtitre">${en ? 'Country' : 'Pays'}</p>
      <h1>${en ? `${esc(nom)}: where to go?` : `${esc(nom)} : où aller ?`}</h1>
      <p class="chapo">${
        en
          ? `${villes.length} destinations and ${activites} activity ideas, from ${euros(moinsCher, 'en')} a day on the ground${saison ? `. Best time to visit: <strong>${esc(saison)}</strong>` : ''}.`
          : `${villes.length} destinations et ${activites} idées d’activités, dès ${euros(moinsCher)} par jour sur place${saison ? `. Meilleure période : <strong>${esc(saison)}</strong>` : ''}.`
      }</p>`,
      langue,
    )}
    ${avisOfficiel(villes, langue)}
    <div class="conteneur">
      ${
        regions.length > 0
          ? `<nav class="mois" aria-label="${en ? 'Regions' : 'Régions'}">
        ${regions.map((region) => `<a href="${cheminDuSommaire(langue)}?q=${encodeURIComponent(dire(langue, region.nom))}">${esc(dire(langue, region.nom))}</a>`).join('\n')}
      </nav>`
          : ''
      }
      <section aria-labelledby="titre-villes">
        <h2 id="titre-villes">${en ? 'The destinations' : 'Les destinations'}</h2>
        <ul class="cartes">
          ${villes
            .map((ville) => {
              const periode = periodeCourte(ville.bestMonths, langue);
              const prix = euros(budgetParJour(ville).budget, langue);
              return carteDeDestination(
                ville,
                langue,
                `${en ? `from ${prix} a day` : `dès ${prix} par jour`}${periode ? ` · ${esc(periode)}` : ''}`,
              );
            })
            .join('\n')}
        </ul>
      </section>
      ${pratique ? sectionPratique(enTete, pratique, langue) : ''}
    </div>
    ${
      en
        ? appel(
            `<strong>${esc(nom)} as a group?</strong> Tell Tripora who’s going, from where, when and on what budget: it compares the destinations and lets the group vote. Free.`,
            '/voyages/nouveau?langue=en',
            'Plan a trip',
          )
        : appel(
            `<strong>${esc(nom)}, à plusieurs ?</strong> Dites à Tripora qui part, d’où, quand et avec quel budget : il compare les destinations et fait voter le groupe. Gratuit.`,
            '/voyages/nouveau',
            'Organiser un voyage',
          )
    }
  `;

  return gabarit({
    titre,
    description,
    langue,
    versions,
    corps,
    donnees: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Country', name: nom, url: adresse, description },
        {
          '@type': 'ItemList',
          itemListElement: villes.map((ville, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: nomDe(ville, langue),
            url: `${origine}${cheminDeLaDestination(ville.id, langue)}`,
          })),
        },
        filDAriane([
          ['Destinations', `${origine}${cheminDuSommaire(langue)}`],
          [nom, adresse],
        ]),
      ],
    },
    image: photoDe(enTete.id) ? `${origine}${cheminDeLaPhoto(enTete.id, 1200)}` : undefined,
  });
}

// ---------------------------------------------------------------------------
// Le sommaire
// ---------------------------------------------------------------------------

const ORDRE_DES_CONTINENTS: readonly Continent[] = [
  'europe',
  'afrique',
  'asie',
  'amerique-du-nord',
  'amerique-du-sud',
  'oceanie',
];

export function sommaire(
  publiees: readonly Destination[],
  { origine }: Contexte,
  langue: LangueDesPages = 'fr',
): string {
  const en = langue === 'en';
  const versions: Versions = {
    fr: `${origine}${cheminDuSommaire('fr')}`,
    en: `${origine}${cheminDuSommaire('en')}`,
  };
  const adresse = versions[langue];
  const nombreDActivites = publiees.reduce(
    (total, destination) => total + activitesDe(destination.id).length,
    0,
  );
  const nombre = separateurVisible(nombreDActivites.toLocaleString(en ? 'en-US' : 'fr-FR'));
  const titre = en
    ? `Where to go? ${publiees.length} destinations and things to do | Tripora`
    : `Où partir ? ${publiees.length} destinations et leurs activités | Tripora`;
  const description = en
    ? `${publiees.length} destinations and ${nombre} activity ideas, with their price, duration, best season and daily budget on the ground. Everything you need to choose where to go, alone or as a group.`
    : `${publiees.length} destinations et ${nombre} idées d’activités, avec leur prix, leur durée, la meilleure saison et le budget sur place. De quoi choisir où partir, seul ou à plusieurs.`;

  // La sélection de l'accueil d'abord, puis les mieux fournies en activités.
  const rang = (destination: Destination) => {
    if (!peutSeProposer(destination)) return Number.MAX_SAFE_INTEGER;
    const place = VITRINE.indexOf(destination.id);
    return place === -1 ? VITRINE.length + 100 - Math.min(activitesDe(destination.id).length, 99) : place;
  };
  const rangees = [...publiees].sort(
    (a, b) => rang(a) - rang(b) || nomDe(a, langue).localeCompare(nomDe(b, langue), langue),
  );
  const cartes = rangees.map((destination) => {
    const envies = ENVIES.filter((axe) => destination.tags[axe] >= SEUIL_D_ENVIE);
    const nom = nomDe(destination, langue);
    const donnees = {
      id: destination.id,
      nom: [...new Set([nom, nom.split(en ? / and /u : / et /u)[0]!].map(cleDeRecherche))].join('|'),
      // Le nom français, le nom anglais, le nom local, les lieux connus alentour.
      autres: [
        ...new Set(
          [destination.name, NOMS_DES_DESTINATIONS[destination.id] ?? '', ...(NOMS_ETRANGERS[destination.id] ?? []), ...(AUTRES_NOMS[destination.id] ?? [])]
            .map(cleDeRecherche)
            .filter(Boolean),
        ),
      ].join('|'),
      pays: destination.countryCode,
      continent: continentDe(destination.countryCode) ?? '',
      mois: [...destination.bestMonths].sort((a, b) => a - b).join(' '),
      budget: String(niveauDePrix(destination).length),
      prix: String(Math.round(budgetParJour(destination).budget / 100)),
      envies: envies.join(' '),
      interet: String(destination.poiRichness),
      mer: moisDeBaignade(destination.id).join(' '),
    };
    const attributs = Object.entries(donnees)
      .map(([cle, valeur]) => ` data-${cle}="${esc(valeur)}"`)
      .join('');
    const prix = en
      ? `from ${euros(budgetParJour(destination).budget, langue)} a day`
      : `dès ${euros(budgetParJour(destination).budget)} par jour`;
    return carteDeDestination(destination, langue, `${paysEnTete(destination, langue)}${prix}`, attributs);
  });
  const continents = ORDRE_DES_CONTINENTS.filter((continent) =>
    publiees.some((destination) => continentDe(destination.countryCode) === continent),
  );

  const choix = (nom: string, etiquette: string, tout: string, options: readonly [string, string][]) => `
          <label><span>${etiquette}</span>
            <select name="${nom}"><option value="">${tout}</option>${options.map(([valeur, texte]) => `<option value="${valeur}">${esc(texte)}</option>`).join('')}</select>
          </label>`;

  const corps = `
    ${bandeau(
      null,
      `<h1>${en ? 'Where to go?' : 'Où partir ?'}</h1>
      <p class="chapo">${
        en
          ? `${publiees.length} destinations, ${nombre} activity ideas. For each: what to do, how long it takes, what it costs, when to go and what budget to plan on the ground.`
          : `${publiees.length} destinations, ${nombre} idées d’activités. Pour chacune : quoi faire, combien de temps, à quel prix, quand y aller et quel budget prévoir sur place.`
      }</p>`,
      langue,
    )}
    <div class="conteneur">
      <form class="filtres" role="search" action="${cheminDuSommaire(langue)}" aria-label="${en ? 'Filter destinations' : 'Filtrer les destinations'}">
          <label class="champ-recherche"><span>${en ? 'Search' : 'Chercher'}</span>
            <input type="search" name="q" autocomplete="off" placeholder="${en ? 'A city, a country…' : 'Une ville, un pays…'}">
          </label>
          <button type="button" class="ouvrir-les-filtres" aria-expanded="false" aria-controls="choix">${en ? 'Filter and sort' : 'Filtrer et trier'}</button>
          <div class="choix" id="choix">${choix('mois', en ? 'When' : 'Quand', en ? 'Any time' : 'Peu importe', MOIS.map((_, index): [string, string] => [String(index + 1), majuscule(nomDuMois(index + 1, langue))]))}${choix(
            'continent',
            en ? 'Continent' : 'Continent',
            en ? 'Everywhere' : 'Partout',
            continents.map((continent): [string, string] => [continent, dire(langue, NOMS_DES_CONTINENTS[continent])]),
          )}${choix(
            'envie',
            en ? 'In the mood for' : 'Envie de',
            en ? 'Anything' : 'Tout',
            [
              ...ENVIES.map((axe): [string, string] => [axe, dire(langue, AXIS_LABELS_FR[axe])]),
              ['baignade', en ? 'Swimming' : 'Baignade'],
            ],
          )}${choix('budget', en ? 'Cost on the ground' : 'Budget sur place', en ? 'Any budget' : 'Tous', [
            ['1', en ? '€ — low' : '€ — doux'],
            ['2', en ? '€€ — average' : '€€ — moyen'],
            ['3', en ? '€€€ — high' : '€€€ — élevé'],
          ])}${choix('tri', en ? 'Sort' : 'Trier', en ? 'Our picks first' : 'Notre sélection', [
            ['nom', en ? 'A to Z' : 'De A à Z'],
            ['prix', en ? 'Cheapest first' : 'Moins cher d’abord'],
          ])}
          </div>
      </form>
      <section aria-labelledby="titre-grille">
        <div class="tete-de-grille">
          <h2 id="titre-grille">${en ? 'The destinations' : 'Les destinations'}</h2>
          <p class="discret compte" role="status" data-un="${en ? '1 destination' : '1 destination'}" data-plusieurs="${en ? '# destinations' : '# destinations'}" data-baignade="${en ? `sea at ${degres(SEUIL_DE_BAIGNADE_C, 'en')} or more` : `mer à ${degres(SEUIL_DE_BAIGNADE_C, 'fr')} ou plus`}">${publiees.length} destinations</p>
          <button type="button" class="effacer" hidden>${en ? 'Clear the filters' : 'Effacer les filtres'}</button>
        </div>
        <p class="voisins" hidden data-texte="${en ? 'Nothing is called “#”. Close names:' : 'Rien ne s’appelle « # ». Des noms voisins :'}"></p>
        <ul class="zones" id="zones" hidden data-pays="${en ? 'Country' : 'Pays'}" data-region="${en ? 'Region' : 'Région'}" data-continent="Continent"></ul>
        <ul class="cartes" id="grille">
        ${cartes.join('\n')}
        </ul>
        <script type="application/json" id="donnees-des-zones">${zonesDeLaRecherche(publiees, langue)}</script>
        <p class="aucune" hidden>${
          en
            ? 'No destination matches all of that. Remove a filter, or let Tripora search for you.'
            : 'Aucune destination ne réunit tout cela. Retirez un filtre, ou laissez Tripora chercher pour vous.'
        }</p>
        <p class="suite"><button type="button" class="bouton bouton-discret" id="plus" hidden>${en ? 'Show more destinations' : 'Afficher plus de destinations'}</button></p>
      </section>
      <section aria-labelledby="titre-par-mois">
        <h2 id="titre-par-mois">${en ? 'By month' : 'Par mois'}</h2>
        ${navigationDesMois(undefined, langue)}
      </section>
    </div>
    ${
      en
        ? appel(
            '<strong>Not sure where to go yet?</strong> Tell Tripora who’s going, from where, when and on what budget: it suggests the destinations that suit the whole group, flight prices included.',
            '/voyages/nouveau?langue=en',
            'Find a destination',
          )
        : appel(
            '<strong>Vous ne savez pas encore où aller ?</strong> Dites à Tripora qui part, d’où, quand et avec quel budget : il propose les destinations qui conviennent au groupe entier, prix des vols compris.',
            '/voyages/nouveau',
            'Trouver une destination',
          )
    }
  `;

  return gabarit({
    titre,
    description,
    langue,
    versions,
    corps,
    donnees: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: en ? 'Where to go?' : 'Où partir ?',
          url: adresse,
          description,
        },
        filDAriane([['Destinations', adresse]]),
      ],
    },
  });
}

/**
 * Ce que `pages.js` lit pour distinguer un pays d'une région et d'une ville :
 * [nature, nom, clés du nom, autres clés, adresse de sa page ou '', villes].
 * Pour un pays et un continent, les villes se retrouvent sur les cartes.
 */
function zonesDeLaRecherche(publiees: readonly Destination[], langue: LangueDesPages): string {
  const connues = new Set(publiees.map((destination) => destination.id));
  const avecPage = new Map(paysAvecUnePage(publiees).map((pays) => [pays.id, cheminDuPays(pays, langue)]));
  const cles = (noms: readonly string[]) => [...new Set(noms.map(cleDeRecherche).filter(Boolean))].join('|');
  return jsonLd([
    ...lesPaysDuCatalogue()
      .filter((pays) => pays.villes.some((ville) => connues.has(ville.id)))
      .map((pays) => [
        'pays', dire(langue, pays.nom), cles([dire(langue, pays.nom)]),
        cles([pays.nom, dire('en', pays.nom), ...(SURNOMS_DES_PAYS[pays.id] ?? [])]),
        avecPage.get(pays.id) ?? '', pays.id,
      ]),
    ...REGIONS.map((region) => [
      'region', dire(langue, region.nom), cles([dire(langue, region.nom)]), cles([region.nom, ...region.autresNoms]),
      '', region.villes.filter((id) => connues.has(id)).join(' '),
    ]),
    ...ORDRE_DES_CONTINENTS.map((continent) => [
      'continent', dire(langue, NOMS_DES_CONTINENTS[continent]), cles([dire(langue, NOMS_DES_CONTINENTS[continent])]),
      '', '', continent,
    ]),
  ]);
}

/** Les envies qui servent de filtre, et la note à partir de laquelle une destination y répond. */
const ENVIES = ['nature', 'culture', 'food', 'relax', 'nightlife', 'adventure', 'shopping', 'offbeat'] as const;
const SEUIL_D_ENVIE = 0.8;

/** Le départ de référence des pages publiques : le plus fréquent chez les visiteurs. */
const PARIS = { name: 'Paris', lat: 48.8566, lng: 2.3522 };

/**
 * L'empreinte carbone du trajet depuis Paris, mode par mode.
 *
 * Le chiffre que presque aucun site de voyage ne donne, et qui change
 * souvent une décision : Barcelone en train plutôt qu'en avion, c'est le même
 * week-end pour une fraction des émissions. Mêmes facteurs que l'application
 * (ADEME, rail européen moyen hors de France).
 */
export function sectionEmpreinte(destination: Destination, langue: LangueDesPages = 'fr'): string {
  if (haversineKm(PARIS, destination) < 80) return '';
  const en = langue === 'en';
  const enFrance = destination.countryCode === 'FR';
  const empreintes = estimateTransportOptions(PARIS, destination, 1)
    .map((option) => empreinteDuTrajet(option.mode, PARIS, destination, { enFrance }))
    .filter((empreinte) => empreinte !== null && empreinte.mode !== 'car')
    .sort((a, b) => a!.kg - b!.kg) as NonNullable<ReturnType<typeof empreinteDuTrajet>>[];
  const [premiere] = empreintes;
  if (!premiere) return '';
  const titre = `<h2 id="titre-empreinte">${en ? 'Getting there from Paris: the carbon footprint' : 'Y aller depuis Paris : l’empreinte carbone'}</h2>`;
  const mode = (empreinte: (typeof empreintes)[number]) => dire(langue, TRANSPORT_LABELS_FR[empreinte.mode]);
  const kg = (empreinte: (typeof empreintes)[number]) => (en ? kgEnAnglais(empreinte.kg) : kgLisibles(empreinte.kg));
  const facteurs = en
    ? 'Factors from ADEME (Impact CO₂); outside France, rail uses the European average published by the European Environment Agency.'
    : 'Facteurs de l’ADEME (Impact CO₂) ; hors de France, le train prend la moyenne du rail européen publiée par l’Agence européenne pour l’environnement.';
  // Une île, un autre continent : rien à comparer, le chiffre se dit en une phrase.
  if (empreintes.length === 1) {
    return `
    <section aria-labelledby="titre-empreinte">
      ${titre}
      <p>${
        en
          ? `${esc(mode(premiere))}: <strong>${esc(kg(premiere))}</strong> of CO₂ equivalent per person, round trip — manufacturing, energy and contrails included.`
          : `${esc(mode(premiere))} : <strong>${esc(kg(premiere))}</strong> d’équivalent CO₂ par personne, aller et retour — fabrication, énergie et traînées de condensation comprises.`
      }</p>
      <p class="discret">${en ? 'Factors from ADEME (Impact CO₂).' : 'Facteurs de l’ADEME (Impact CO₂).'}</p>
    </section>`;
  }
  const comparaison = en ? comparaisonEnAnglais(empreintes) : phraseDeComparaison(empreintes);
  return `
    <section aria-labelledby="titre-empreinte">
      ${titre}
      ${comparaison ? `<p><strong>${esc(comparaison)}</strong></p>` : ''}
      <details class="repli"${comparaison ? '' : ' open'}>
      <summary>${en ? 'Compare the ways to get there' : 'Comparer les façons d’y aller'}</summary>
      <p>${
        en
          ? 'Per person, round trip, in kilograms of CO₂ equivalent — manufacturing, energy and, for flights, contrails included.'
          : 'Par personne, aller et retour, en kilogrammes d’équivalent CO₂ — fabrication, énergie et, pour l’avion, traînées de condensation comprises.'
      }</p>
      <dl class="budget">
        ${empreintes.map((empreinte) => `<div><dt>${esc(mode(empreinte))}</dt><dd>${esc(kg(empreinte))}</dd></div>`).join('\n        ')}
      </dl>
      <p class="discret">${facteurs}</p>
      </details>
    </section>`;
}

/** `kgLisibles`, à l'anglaise : « 1.2 t », « 380 kg ». */
function kgEnAnglais(kg: number): string {
  const format = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });
  return kg >= 1000 ? `${format(kg / 1000)} t` : `${format(kg)} kg`;
}

/** La phrase de `phraseDeComparaison`, en anglais, sur les mêmes règles. */
function comparaisonEnAnglais(empreintes: readonly NonNullable<ReturnType<typeof empreinteDuTrajet>>[]): string | null {
  const avion = empreintes.find((empreinte) => empreinte.mode === 'plane');
  if (!avion) return null;
  const sol = empreintes
    .filter((empreinte) => empreinte.mode === 'train' || empreinte.mode === 'bus')
    .sort((a, b) => a.kg - b.kg)[0];
  if (!sol) return null;
  const ecart = avion.kg - sol.kg;
  if (ecart < 20) return null;
  const rapport = sol.kg > 0 ? Math.round(avion.kg / sol.kg) : null;
  const fois = rapport !== null && rapport >= 3 ? ` (${rapport} times less)` : '';
  const arrondi = ecart >= 1000 ? Math.round(ecart / 100) * 100 : Math.round(ecart / 10) * 10;
  return `By ${sol.mode === 'train' ? 'train' : 'coach'} rather than by plane: ${kgEnAnglais(arrondi)} less CO₂e per person${fois}.`;
}

// ---------------------------------------------------------------------------
// Plan du site et robots
// ---------------------------------------------------------------------------

export function planDuSite(publiees: readonly Destination[], { origine, aujourdhui }: Contexte): string {
  const paires: Versions[] = [
    { fr: '/', en: '/?langue=en' },
    { fr: cheminDuSommaire('fr'), en: cheminDuSommaire('en') },
    { fr: cheminDesCredits('fr'), en: cheminDesCredits('en') },
    ...MOIS.map((_, index) => ({ fr: cheminDuMois(index + 1, 'fr'), en: cheminDuMois(index + 1, 'en') })),
    ...paysAvecUnePage(publiees).map((pays) => ({ fr: cheminDuPays(pays, 'fr'), en: cheminDuPays(pays, 'en') })),
    ...publiees.map((destination) => ({
      fr: cheminDeLaDestination(destination.id, 'fr'),
      en: cheminDeLaDestination(destination.id, 'en'),
    })),
  ];
  // Chaque version nomme toutes les autres, elle comprise, comme Google le
  // demande ; le français reste la version par défaut.
  const entree = (chemin: string, paire: Versions) => `  <url><loc>${esc(origine + chemin)}</loc><lastmod>${aujourdhui}</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="${esc(origine + paire.fr)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${esc(origine + paire.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(origine + paire.fr)}"/>
  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paires.flatMap((paire) => [entree(paire.fr, paire), entree(paire.en, paire)]).join('\n')}
</urlset>
`;
}

/**
 * Ce qu'un robot peut lire. Tout ce qui est derrière une connexion est fermé :
 * il n'y verrait que l'écran de connexion, répété sur des milliers d'adresses,
 * et les liens d'invitation (`/rejoindre/…`) n'ont rien à faire dans un index.
 */
export function robots({ origine }: Contexte): string {
  return `User-agent: *
Allow: /$
Allow: /?langue=
Allow: /destinations
Allow: /ou-partir-en/
Allow: /credits-photos
Allow: /photos/
Allow: /en/
Allow: /confidentialite
Allow: /mentions-legales
Allow: /conditions
Allow: /llms.txt
Allow: /voyages/nouveau$
Disallow: /connexion
Disallow: /voyages
Disallow: /rejoindre
Disallow: /partager
Disallow: /alertes
Disallow: /profil
Disallow: /passeport
Disallow: /budget
Disallow: /carte
Disallow: /explorer
Disallow: /soutenir
Disallow: /applications
Disallow: /retour-app
Disallow: /go/

Sitemap: ${origine}/sitemap.xml
`;
}

/**
 * Tripora expliqué à un assistant (`/llms.txt`).
 *
 * Une intelligence artificielle qu'on envoie découvrir Tripora — pour le
 * résumer, le comparer, en tirer une publicité — lit d'abord ce fichier s'il
 * existe : ce que fait l'application, ce qu'elle ne fait pas, par où
 * l'essayer sans compte, et les pages qui se lisent sans connexion. Le format
 * est une proposition, pas une norme : il ne change rien au référencement,
 * il évite seulement qu'un assistant s'arrête à l'écran de connexion ou
 * invente une fonction. Les chiffres sont calculés à partir du carnet, pour
 * ne jamais vieillir.
 */
export function pourLesAssistants(publiees: readonly Destination[], { origine }: Contexte): string {
  const activites = DESTINATIONS.reduce((total, destination) => total + activitesDe(destination.id).length, 0);
  const destinations = DESTINATIONS.length;
  const arrondi = (n: number) => (n >= 1000 ? `${Math.floor(n / 100) * 100}` : `${Math.floor(n / 10) * 10}`);
  return `# Tripora

> Tripora aide un groupe d'amis à choisir une destination, à s'organiser et à faire ses comptes, dans une seule application gratuite, sans publicité, sur le web, Android et iOS. Plus de ${arrondi(destinations)} destinations et ${arrondi(activites)} activités décrites.

## Essayer sans compte

- [Créer un trip](${origine}/voyages/nouveau) : six questions — avec qui, d'où, où (ou « Tripora propose »), quand, quel budget, quelles envies. Le compte n'est demandé qu'à la toute fin, pour enregistrer le trip ; « Plus tard » le garde sur l'appareil, sans compte ni e-mail.
- [Rejoindre un voyage](${origine}/rejoindre) avec le code reçu d'un ami : aucun compte à créer.
- [L'accueil](${origine}/) présente l'application en une page.

## Ce que fait Tripora

- Propositions de destinations chiffrées pour tout le groupe : vol relevé depuis la ville de départ (avec sa date de relevé), budget sur place, climat du mois, et correspondance avec les envies de chacun.
- Chacun donne ses envies et son budget ; le groupe vote, anonymement, et tranche. Personne ne subit une destination qu'il déteste.
- Les ponts et les vacances scolaires (zones A, B, C) proposés au moment de choisir les dates.
- L'empreinte carbone de chaque trajet (avion, train, car, voiture partagée), par personne et aller-retour, d'après les facteurs de l'ADEME.
- « Découvrir » : les activités défilent comme des cartes ; le groupe voit ce qui plaît, sans savoir qui a dit non.
- Le programme jour par jour, composé à partir des activités qui ont plu, et exportable dans l'agenda.
- La carte du voyage : lieux du programme, adresses et épingles du groupe ; la carte de la destination se télécharge pour servir sans réseau.
- Alertes de prix : suivre le vol d'une proposition ; Tripora relève le prix chaque matin et prévient (notification du navigateur) quand il baisse d'au moins 10 %.
- Notifications du groupe : un message, une dépense partagée, une arrivée, un sondage, la destination arrêtée — prévenu sur le téléphone ou l'ordinateur, catégorie par catégorie ; le contenu est chiffré pour l'appareil, et une notification ne dit jamais qui a voté quoi.
- Réservations : l'e-mail de confirmation (collé, importé, ou partagé depuis la messagerie) remplit la fiche — hôtel, visite ou trajet rangé à la bonne date pour tout le groupe, lu sur l'appareil.
- « Partager vers Tripora » : une vidéo TikTok, un Reel, une fiche Google Maps ou un article partagé à l'application devient des épingles sur la carte du groupe (les lieux cités y sont trouvés et situés).
- Sondages (à bulletin secret si besoin : personne ne voit qui a voté quoi), tâches partagées (« qui fait quoi »), valise à cocher, coffre (codes, wifi, billets, lisibles hors ligne).
- Journal photo partagé : les photos de chacun, rangées par jour du voyage, position GPS effacée avant l'envoi.
- « Qui doit quoi » : dépenses en toutes devises, remboursements calculés au plus simple, liens de paiement ; un ticket de caisse photographié remplit la dépense (lu sur l'appareil).
- Trips ouverts : rejoindre un groupe qui part au même endroit, aux conditions de son organisateur (réservé aux majeurs).
- Passeport du voyageur et bilan du voyage à partager.
- Quatorze langues.

## Ce que Tripora ne fait pas

- Il ne vend aucun voyage, ne réserve rien et ne manipule pas l'argent du groupe. Les réservations se font chez les sites marchands.
- Certains liens sont des liens partenaires, marqués comme tels : ils peuvent rapporter une commission sans changer le prix ni l'ordre des listes.
- Les prix affichés sont des relevés datés ou des estimations, jamais des offres.
- Les noms des personnes ne sont jamais transmis à une intelligence artificielle.

## Pages lisibles sans compte

- [Le carnet des destinations](${origine}/destinations) : ${publiees.length} destinations, chacune avec ses activités, son climat mois par mois et son budget sur place.
${MOIS.map((nom, index) => `- [Où partir en ${nom} ?](${origine}${cheminDuMois(index + 1)})`).join('\n')}

## Informations

- [Conditions d'utilisation](${origine}/conditions)
- [Confidentialité](${origine}/confidentialite)
- [Mentions légales et contact](${origine}/mentions-legales)

## In English

Tripora is a free, ad-free group trip planner (web, Android, iOS), available in English and thirteen other languages. A group picks a destination together from priced proposals (dated flight fares, on-site budget, monthly climate), votes, builds a day-by-day plan from activities they liked, and splits expenses in any currency. Anyone can [start planning a trip without an account](${origine}/voyages/nouveau?langue=en); an account is only offered at the very end, to save it, and "Later" keeps it on the device instead.

- [The destination guide in English](${origine}${cheminDuSommaire('en')}): ${publiees.length} destinations, each with things to do, month-by-month climate and a daily budget.
${MOIS_EN.map((nom, index) => `- [Where to go in ${nom}?](${origine}${cheminDuMois(index + 1, 'en')})`).join('\n')}
`;
}

// ---------------------------------------------------------------------------
// Le gabarit commun
// ---------------------------------------------------------------------------

function gabarit({
  titre,
  description,
  langue,
  versions,
  corps,
  donnees,
  image,
}: {
  titre: string;
  description: string;
  langue: LangueDesPages;
  versions: Versions;
  corps: string;
  donnees: unknown;
  image?: string | undefined;
}): string {
  const en = langue === 'en';
  const adresse = versions[langue];
  const origine = new URL(adresse).origin;
  // L'image de partage par défaut est au format des grands aperçus (1200 × 630,
  // celui que demande `summary_large_image`) ; l'icône carrée y était rognée.
  const visuel = image ?? `${origine}/icons/og-partage${en ? '-en' : ''}.jpg`;
  const tailleDuVisuel = image
    ? ''
    : `\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="${
        en ? 'Tripora — plan a trip with friends' : 'Tripora — organisez un voyage entre amis'
      }">`;
  const autreVersion = versions[en ? 'fr' : 'en'].replace(origine, '');
  const page = `${barre(langue, autreVersion)}
<main id="contenu">
${corps}
</main>
${pied(langue, autreVersion)}`;
  return `<!doctype html>
<html lang="${langue}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(adresse)}">
<link rel="alternate" hreflang="fr" href="${esc(versions.fr)}">
<link rel="alternate" hreflang="en" href="${esc(versions.en)}">
<link rel="alternate" hreflang="x-default" href="${esc(versions.fr)}">
<meta name="theme-color" content="#1a5fb4">
<link rel="icon" type="image/svg+xml" href="/icons/favicon.svg">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="preload" href="/polices/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/pages.css">
<script src="/pages.js"></script>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tripora">
<meta property="og:locale" content="${en ? 'en_US' : 'fr_FR'}">
<meta property="og:locale:alternate" content="${en ? 'fr_FR' : 'en_US'}">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(adresse)}">
<meta property="og:image" content="${esc(visuel)}">${tailleDuVisuel}
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${jsonLd(donnees)}</script>
</head>
<body>
<a class="evitement" href="#contenu">${en ? 'Skip to content' : 'Aller au contenu'}</a>
${typographier(page, langue)}
</body>
</html>
`;
}

/**
 * Les espaces insécables de la page, posées une fois pour toutes :
 * « Stockholm » finissait la ligne, « : que faire ? » ouvrait la suivante, et
 * « 120 » se séparait de ses « km ». Seuls les textes changent, jamais une
 * balise ni un script. La ponctuation haute n'a d'espace qu'en français.
 */
export function typographier(html: string, langue: LangueDesPages): string {
  let code = false;
  // Découpé balise par balise : un temps proportionnel à la page, quel que soit son contenu.
  return html
    .split(/(<[^<>]*>)/u)
    .map((morceau) => {
      if (morceau.startsWith('<')) {
        if (/^<\/?(?:script|style)\b/iu.test(morceau)) code = !morceau.startsWith('</');
        return morceau;
      }
      if (code) return morceau;
      return langue === 'fr' ? insecables(morceau) : lierLesNombres(morceau);
    })
    .join('');
}

/** Les pages de l'application lisent la langue dans l'adresse (`?langue=en`). */
function versLApp(chemin: string, langue: LangueDesPages): string {
  if (langue === 'fr') return chemin;
  const [page, ancre] = chemin.split('#');
  return `${page}?langue=en${ancre ? `#${ancre}` : ''}`;
}

/**
 * La barre du site, la même que celle de l'accueil (`BarreDuSite.tsx`) : les
 * entrées, l'ordre et les mots doivent rester ceux-là des deux côtés. Les
 * menus sont des `<details>` : ils s'ouvrent sans une ligne de JavaScript.
 */
function barre(langue: LangueDesPages, autreVersion: string): string {
  const en = langue === 'en';
  const mois = MOIS.map(
    (_, index) => `<li><a href="${cheminDuMois(index + 1, langue)}">${majuscule(nomDuMois(index + 1, langue))}</a></li>`,
  ).join('');
  const liens = `<a href="${cheminDuSommaire(langue)}">Destinations</a>
      <details class="menu-des-mois"><summary>${en ? 'When to go' : 'Quand partir'}</summary><ul>${mois}</ul></details>
      <a href="${versLApp('/#comment-ca-marche', langue)}">${en ? 'How it works' : 'Comment ça marche'}</a>`;
  const langueLien = `<a class="langue" href="${esc(autreVersion)}" hreflang="${en ? 'fr' : 'en'}" lang="${en ? 'fr' : 'en'}">${en ? 'FR' : 'EN'}</a>`;
  const connexion = `<a href="${versLApp('/connexion', langue)}">${en ? 'Sign in' : 'Se connecter'}</a>`;
  return `<header class="barre">
  <div class="conteneur">
    <a class="marque" href="${versLApp('/', langue)}"><img src="/icons/logo.svg" alt="" width="32" height="32"> Tripora</a>
    <nav class="menu" aria-label="${en ? 'Site' : 'Site'}">
      ${liens}
    </nav>
    <div class="actions">
      ${langueLien}
      ${connexion}
      <a class="bouton bouton-court" href="${versLApp('/voyages/nouveau', langue)}">${en ? 'Create a trip' : 'Créer un voyage'}</a>
    </div>
    <a class="bouton bouton-court bouton-du-tiroir" href="${versLApp('/voyages/nouveau', langue)}">${en ? 'Create a trip' : 'Créer un voyage'}</a>
    <details class="tiroir">
      <summary aria-label="Menu"><span></span><span></span></summary>
      <nav aria-label="Menu">
      ${liens}
      ${connexion}
      ${langueLien}
      </nav>
    </details>
  </div>
</header>`;
}

function pied(langue: LangueDesPages, autreVersion: string): string {
  const en = langue === 'en';
  const colonne = (titre: string, liens: readonly [string, string][]) => `<nav aria-label="${titre}">
      <h2>${titre}</h2>
      <ul>${liens.map(([adresse, texte]) => `<li><a href="${adresse}">${texte}</a></li>`).join('')}</ul>
    </nav>`;
  const app = (chemin: string) => versLApp(chemin, langue);
  const autre = `<a href="${esc(autreVersion)}" hreflang="${en ? 'fr' : 'en'}" lang="${en ? 'fr' : 'en'}">${en ? 'En français' : 'In English'}</a>`;
  return `<footer class="pied">
  <div class="conteneur">
    <div class="colonnes">
    <div>
      <a class="marque" href="${app('/')}"><img src="/icons/logo.svg" alt="" width="32" height="32" loading="lazy"> Tripora</a>
      <p>${en ? 'Trips with friends, from “where to?” to “who owes what?”. Free, no ads.' : 'Le voyage entre amis, du « on part où ? » au « qui doit combien ? ». Gratuit, sans publicité.'}</p>
      <p>${autre}</p>
    </div>
    ${colonne(en ? 'Travel' : 'Voyager', [
      [app('/voyages/nouveau'), en ? 'Create a trip' : 'Créer un voyage'],
      [app('/rejoindre'), en ? 'Join with a code' : 'Rejoindre avec un code'],
      [cheminDuSommaire(langue), en ? 'All destinations' : 'Toutes les destinations'],
    ])}
    ${colonne('Tripora', [
      [app('/#comment-ca-marche'), en ? 'How it works' : 'Comment ça marche'],
      [app('/soutenir'), en ? 'How Tripora is funded' : 'Comment Tripora est financé'],
      [app('/connexion'), en ? 'Sign in' : 'Se connecter'],
    ])}
    ${colonne(en ? 'Information' : 'Informations', [
      [app('/mentions-legales'), en ? 'Legal notice' : 'Mentions légales'],
      [app('/confidentialite'), en ? 'Privacy' : 'Confidentialité'],
      [app('/conditions'), en ? 'Terms of use' : 'Conditions d’utilisation'],
      [cheminDesCredits(langue), en ? 'Photo credits' : 'Crédits photos'],
    ])}
    </div>
    <p class="discret">${
      en
        ? 'Activities and indicative prices from the Tripora guide, checked by hand. Climate: Open-Meteo averages; sea: NOAA OISST, 1991–2020. Detailed descriptions: Wikipedia, under the CC BY-SA license.'
        : 'Activités et prix indicatifs du carnet Tripora, vérifiés à la main. Climat : normales Open-Meteo ; mer : NOAA OISST, 1991–2020. Descriptions détaillées : Wikipédia, sous licence CC BY-SA.'
    }</p>
  </div>
</footer>`;
}

function majuscule(texte: string): string {
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

function filDAriane(etapes: [nom: string, adresse: string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: etapes.map(([name, item], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item,
    })),
  };
}

// ---------------------------------------------------------------------------
// Petits outils, exportés pour les tests
// ---------------------------------------------------------------------------

/** Échappe ce qui entre dans du HTML, texte comme attribut. */
export function esc(texte: string): string {
  return texte
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Du JSON sûr dans une balise `<script>` : un « </script> » dans un résumé
 * fermerait la balise et ouvrirait la page à l'injection.
 */
export function jsonLd(donnees: unknown): string {
  return JSON.stringify(donnees).replaceAll('<', '\\u003c');
}

/** [5, 6, 7, 8, 9] → « de mai à septembre » ; [11, 12, 1, 2] passe l'hiver. */
/** « avr–juin, sept–oct » : la période d'une ville, sur une carte. */
export function periodeCourte(mois: readonly number[], langue: LangueDesPages = 'fr'): string | null {
  const bons = new Set(mois);
  if (bons.size === 0) return null;
  if (bons.size === 12) return langue === 'en' ? 'all year round' : 'toute l’année';
  const nom = (numero: number) => MOIS_COURTS[langue][(numero - 1) % 12]!;
  const plages: string[] = [];
  // On part d'un mois dont le précédent n'est pas bon : l'hiver enjambe janvier.
  for (let debut = 1; debut <= 12; debut += 1) {
    if (!bons.has(debut) || bons.has(((debut + 10) % 12) + 1)) continue;
    let fin = debut;
    while (bons.has((fin % 12) + 1)) fin += 1;
    plages.push(fin === debut ? nom(debut) : `${nom(debut)}–${nom(fin)}`);
  }
  return plages.join(', ');
}

export function periodeLisible(mois: readonly number[], langue: LangueDesPages = 'fr'): string | null {
  const en = langue === 'en';
  const nom = (m: number) => nomDuMois(m, langue);
  const tries = [...new Set(mois)].filter((m) => m >= 1 && m <= 12).sort((a, b) => a - b);
  if (tries.length === 0) return null;
  if (tries.length === 12) return en ? 'all year round' : 'toute l’année';
  if (tries.length === 1) return `${en ? 'in' : 'en'} ${nom(tries[0]!)}`;
  // Une suite continue, éventuellement à cheval sur la nouvelle année : on
  // cherche le mois après lequel commence le seul « trou ».
  const trous = tries.filter((m, i) => {
    const suivant = tries[(i + 1) % tries.length]!;
    return (suivant - m + 12) % 12 !== 1;
  });
  if (trous.length === 1) {
    const fin = trous[0]!;
    const debut = tries[(tries.indexOf(fin) + 1) % tries.length]!;
    if (en) return `from ${nom(debut)} to ${nom(fin)}`;
    // D'avril, d'août, d'octobre.
    return `${/^[ao]/u.test(nom(debut)) ? 'd’' : 'de '}${nom(debut)} à ${nom(fin)}`;
  }
  const noms = tries.map(nom);
  return `${en ? 'in' : 'en'} ${noms.slice(0, -1).join(', ')} ${en ? 'and' : 'et'} ${noms.at(-1)}`;
}

/** Le budget journalier par personne, comme l'application le calcule, arrondi à 5 €. */
export function budgetParJour(destination: Pick<Destination, 'costIndex'>): {
  budget: number;
  mid: number;
  comfort: number;
} {
  const niveau = (cle: keyof typeof DAILY_BASELINE_CENTS) => {
    const base = DAILY_BASELINE_CENTS[cle];
    const total =
      (base.accommodation + base.food + base.localTransport + base.activities) *
      destination.costIndex;
    return Math.round(total / 500) * 500;
  };
  return { budget: niveau('budget'), mid: niveau('mid'), comfort: niveau('comfort') };
}

const LANGUES_DES_ARTICLES = {
  fr: new Intl.DisplayNames(['fr'], { type: 'language' }),
  en: new Intl.DisplayNames(['en'], { type: 'language' }),
};

/**
 * L'article dans la langue de la page quand Wikipédia l'a, sinon celui que
 * cite le carnet : « Sur Wikipédia (en anglais) » n'a de sens que faute de mieux.
 */
export function articleDansLaLangue(etiquette: string, langue: LangueDesPages): string {
  const frere = ARTICLES[langue][etiquette];
  return frere ? `${langue}:${frere}` : etiquette;
}

/** Le lien vers l'article, qui dit sa langue quand ce n'est pas celle de la page. */
function lienWikipedia(etiquette: string, langue: LangueDesPages): string {
  const langueDeLArticle = etiquette.split(':')[0]!;
  const nomDeLaLangue = langueDeLArticle === langue ? null : LANGUES_DES_ARTICLES[langue].of(langueDeLArticle);
  const libelle =
    langue === 'en'
      ? `On Wikipedia${nomDeLaLangue ? ` (in ${nomDeLaLangue})` : ''}`
      : `Sur Wikipédia${nomDeLaLangue ? ` (en ${nomDeLaLangue})` : ''}`;
  return `<a class="source" href="${esc(adresseWikipedia(etiquette))}" hreflang="${esc(langueDeLArticle)}" rel="noopener">${libelle}</a>`;
}

export function adresseWikipedia(etiquette: string): string {
  const [langue, ...reste] = etiquette.split(':');
  const titre = reste.join(':').replaceAll(' ', '_');
  return `https://${langue}.wikipedia.org/wiki/${encodeURIComponent(titre).replaceAll('%2F', '/')}`;
}

function euros(centimes: number, langue: LangueDesPages = 'fr'): string {
  const montant = Math.round(centimes / 100);
  if (langue === 'en') return `€${montant.toLocaleString('en-US')}`;
  // Espace insécable : « 25 » et « € » ne se séparent pas en fin de ligne.
  return `${separateurVisible(montant.toLocaleString('fr-FR'))}\u00a0€`;
}

/** Une température : en Celsius pour le français, Celsius et Fahrenheit pour l'anglais. */
function degres(celsius: number, langue: LangueDesPages): string {
  const c = Math.round(celsius);
  // Insécable : « 25 » en bout de ligne et « °C » à la suivante ne se lisent pas.
  return langue === 'en' ? `${c}\u00a0°C\u00a0/\u00a0${Math.round((celsius * 9) / 5 + 32)}\u00a0°F` : `${c}\u00a0°C`;
}

function dureeLisible(heures: number, langue: LangueDesPages = 'fr'): string {
  const en = langue === 'en';
  if (heures >= 24) {
    const jours = Math.round(heures / 24);
    return en ? `${jours} day${heures >= 48 ? 's' : ''}` : `${jours} jour${heures >= 48 ? 's' : ''}`;
  }
  if (heures < 1) return `${Math.round(heures * 60)} min`;
  const entieres = Math.floor(heures);
  const minutes = Math.round((heures - entieres) * 60);
  if (en) return minutes ? `${entieres} hr ${minutes} min` : `${entieres} hr`;
  return minutes ? `${entieres} h ${minutes}` : `${entieres} h`;
}

function arrondirKm(km: number, langue: LangueDesPages = 'fr'): string {
  return separateurVisible((km < 100 ? Math.round(km) : Math.round(km / 10) * 10).toLocaleString(langue === 'en' ? 'en-US' : 'fr-FR'));
}

/** « Le mont Ulriken » → « le mont Ulriken », au milieu d'une phrase ; « The Louvre » → « the Louvre ». */
function articleEnMinuscule(nom: string, langue: LangueDesPages = 'fr'): string {
  if (langue === 'en') return nom.replace(/^(?:The|An|A)(?=\s)/u, (article) => article.toLowerCase());
  return nom.replace(/^(?:(?:Les|Le|La|Une|Un|Des)(?=\s)|L’)/u, (article) => article.toLowerCase());
}

function tronquer(texte: string, max: number): string {
  if (texte.length <= max) return texte;
  return `${texte.slice(0, max - 1).replace(/\s+\S*$/u, '')}…`;
}
