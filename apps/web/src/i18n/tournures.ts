import { dureeDans, localeActive } from '@tripora/core';
import { etiquetteIntl, type Langue } from './langues';
import { traduireCle, type Dictionnaire, type Motif, type Traducteur } from './moteur';
import { complement, estUnPays, nomTraduit, type Grammaire } from './motifsComposes';

/**
 * Les tournures : les phrases que le moteur compose (l'explication d'une
 * étape du programme, les raisons d'un classement, la météo d'un jour, le prix
 * relevé hier…) pour toutes les langues autres que l'anglais.
 *
 * L'anglais les traduisait par des motifs écrits à la main dans
 * `phrases-en.ts` ; les douze autres langues les laissaient en français. Ici,
 * la façon de **lire** le français n'est écrite qu'une fois, et chaque langue
 * ne fournit que ses mots, dans `tournures-<code>.ts`, sur le modèle de
 * `FRANCAIS` ci-dessous.
 *
 * Dans un modèle :
 *  - `{0}`, `{1}`… sont les valeurs, déjà traduites ou mises en forme ;
 *  - `[0:mois|mois]` accorde un mot avec la valeur 0. Deux formes : singulier
 *    et pluriel. Trois (polonais, russe) : un, quelques, beaucoup. Quatre
 *    (arabe) : un, deux, quelques, les autres. Une langue sans pluriel écrit
 *    le mot tel quel, sans crochets.
 *  - la ponctuation et l'espace de tête en font partie : `, à deux pas de {0}.`
 */
export const FRANCAIS = {
  // La ponctuation d'une phrase composée de plusieurs.
  fin: '.',
  espace: ' ',
  virgule: ', ',
  /** Entre les éléments d'une énumération sans « et » (le chinois a une virgule pour ça). */
  separateur: ', ',
  deuxPoints: ' : ',
  /** D'un lieu à un autre : la flèche suit le sens de la lecture. */
  fleche: ' → ',
  /** Une ville et son pays : « Lisbonne, Portugal ». L'Asie de l'Est commence par le pays. */
  villeEtPays: '{0}, {1}',
  bonjour: 'Bonjour {0}',

  // Départs et vols.
  chezVous: 'chez vous',
  laDestination: 'la destination',
  volAuDepart: 'Vol au départ de {0}, le moins cher des aéroports comparés.',
  volMoinsCher: 'Le vol le moins cher relevé part de {0} : la recherche de vol part de là.',
  prixCompares: 'Prix comparés au départ de : {0}. Tripora retient le moins cher pour chaque destination.',
  volsDe: 'vols au départ de {0} ({1})',
  vers: 'vers {0}',
  escales: '{0} [0:escale|escales]',
  allerRetour: '{0} aller-retour',
  departA: 'Départ à {0}',
  reference: 'référence {0}',
  departDemain: 'Départ demain pour {0}',

  // Le classement et ses explications.
  proposeDesDestinations: 'Tripora vous propose des destinations ({0})',
  chercheLa: 'Tripora cherche seulement là : {0}. L’organisateur peut changer ce choix.',
  etudiees: '{0} [0:destination étudiée|destinations étudiées] sur {1} examinées. En tête : {2} {3}',
  enLice: '{0} [0:destination|destinations] en lice au départ de {1}',
  obtient: '{0} obtient {1}/100 : {2}.',
  enRevanche: 'En revanche : {0}.',
  repondA: 'Répond à {0} % de vos envies. Ce qui manque : {1}.',
  prioriteDuGroupe: '{0} : une priorité du groupe',
  villeEt: '{0} : {1}, et la ville est à {2}.',
  villeSeule: '{0} : {1}, la ville est à {2}.',
  villeMais: '{0} : {1}, mais la ville n’est qu’à {2}.',
  eviter: '{0} : vous vouliez l’éviter, la ville est à {1}.',
  envieComblee: 'de cette envie, comblé',
  envieCorrecte: 'de cette envie, correct',
  envieFaible: 'de cette envie, faible',
  resteEstime: '{0} · le reste est estimé.',
  parPersonneAllerRetour: 'par personne, aller-retour · {0}',
  rBudgetSerre: 'dépasse le budget le plus serré du groupe',
  rMoinsChere: 'option la moins chère du lot',
  rPlusChere: 'environ {0} % de plus que l’option la moins chère',
  rSansBudget: 'aucun budget renseigné, prix non comparé',
  rSousBudget: 'nettement sous le budget du groupe',
  rDansBudget: 'tient dans le budget ({0} % de l’enveloppe)',
  rDepasse: 'dépasse le budget d’environ {0} %',
  rHorsBudget: 'hors budget pour au moins une personne du groupe',
  rPeriode: 'période non fixée, climat non départageant',
  rBonnePeriode: 'bonne période pour cette destination',
  rSaisonInconnue: 'saisonnalité inconnue',
  rPresqueSaison: 'juste en dehors de la meilleure saison',
  rHorsSaison: 'hors saison idéale',
  rTrajet: '{0} de trajet',
  rPorteAPorte: 'environ {0} de trajet porte à porte',
  rLargement: 'de quoi remplir {0} jours largement',
  rAssez: 'assez d’activités pour {0} jours',
  rLimitee: 'offre limitée pour un séjour de {0} jours',
  rSeulJeu: 'un seul jeu de préférences à satisfaire',
  rTous: 'convient à tout le monde de la même façon',
  rTousSaufUn: 'convient à tous, un peu moins à une personne',
  rClivant: 'choix clivant : une personne y trouverait peu son compte',
  rSansEnvie: 'aucune envie précise renseignée par le groupe',
  rPriorites: 'sur vos priorités : {0}',

  // Les prix relevés.
  hier: 'hier',
  ilYA: 'il y a {0} jours',
  leDate: 'le {0}',
  prixReleve: 'Prix relevé {0} sur {1}',
  releve: 'Relevé {0} sur {1}',
  sourceDatee: 'une source datée',
  venduPar: ', vendu par {0}',
  allerRetourLe: ', pour un aller le {0} et un retour le {1}',
  departLe: ', pour un départ le {0}',
  prixVu: 'Prix vu {0}',
  prixSuivi: 'Prix suivi : {0}',
  chaqueMatin: 'Tripora relève le prix chaque matin et vous prévient s’il baisse d’au moins 10 %.',
  autresBaisses: 'Et {0} [0:autre baisse|autres baisses].',

  // Le climat et la météo.
  jourNuit: '{0} le jour, {1} la nuit',
  pluieDansLeMois: ', {0} [0:jour|jours] de pluie dans le mois',
  joursDePluie: '{0} [0:jour|jours] de pluie',
  pluieEtVent: '{0} de pluie, vent {1}',
  aLAbri: '{0} : prévoyez de quoi faire à l’abri.',
  previsionMet: 'Prévision MET Norway, revue plusieurs fois par jour.',
  previsionPerimee: 'Prévision MET Norway, dernière connue, revue plusieurs fois par jour.',
  plutotALAbri: '{0} — plutôt à l’abri',
  cesJoursCi: 'Ces jours-ci à {0}',

  // Le programme.
  duCarnet: '{0}, du carnet d’activités',
  compter: ', compter {0}',
  surWikipedia: '{0}, documenté par Wikipédia',
  surOsm: '{0}, relevé sur OpenStreetMap',
  journeeConsacree: 'La journée lui est consacrée.',
  aDeuxPas: ', à deux pas de {0}.',
  aDistance: ', à {0} de {1}.',
  autreQuartier: 'Pas dans le même quartier que {0} — comptez un trajet.',
  quelquunEnvie: 'Quelqu’un du groupe en a envie.',
  plusieursEnvie: '{0} personnes du groupe en ont envie.',
  reservePour: 'Réservé pour {0}, dont c’est la première envie',
  momentsGeneriques:
    '{0} [0:moment|moments] du séjour [0:porte|portent] encore un titre générique. Tripora peut y poser des activités qui existent, chacune à son moment — le coucher du soleil le soir, l’excursion à la journée seule dans sa journée — avec son prix réel, et regroupées par quartier pour ne pas traverser la ville quatre fois.',
  arriveePuis: 'Arrivée, puis {0}',
  puisDepart: '{0}, puis départ',
  monter: 'Monter {0}',
  descendre: 'Descendre {0}',
  retirer: 'Retirer {0}',
  leJour: 'Le jour {0}',
  echanger: '{0} se passe dehors et s’annonce {2} ; {1} tient à l’abri et s’annonce au sec. Les échanger ?',
  tempete: 'à la tempête',
  neige: 'à la neige',
  pluie: 'à la pluie',
  grisaille: 'à la grisaille',
  cherchesAutour: 'Les lieux sont cherchés autour de {0}.',
  rechercheDesLieux: 'Recherche des lieux de {0}…',
  arriveeA: 'Arrivée à {0}',
  nuitA: 'Nuit à {0}',
  departDe: 'Départ de {0}',
  fichierAgenda: 'Un fichier pour Google Agenda, Apple ou Outlook, aux heures de {0}.',
  budgetIndicatif: 'Budget indicatif : {0}',
  arriveeAuLogement: 'Arrivée : {0}',
  departDuLogement: 'Départ : {0}',
  numeroDeReservation: 'Réservation n° {0}',
  ecartHoraire: '{0} par rapport à votre heure.',

  // La valise.
  avecLessive: '{0}, avec une lessive sur place',
  paireDePlus: 'Prévoyez-en une paire de plus si vous marchez beaucoup.',
  lessiveMiSejour: '{0} : une lessive à mi-séjour permet d’emporter moitié moins de vêtements.',
  ilFera: 'Il fera {0} : prévoyez large.',
  coupDeSoleil: '{0} : le premier jour de coup de soleil coûte les trois suivants.',
  coton: '{0} : privilégiez le coton ou le lin, qui sèchent et ne collent pas.',
  premiereCouche: '{0} : ils servent de première couche.',
  parapluie: '{0} : un parapluie ne tient pas dans le vent, une capuche si.',
  troisCouches: 'Trois couches fines tiennent plus chaud qu’un seul vêtement épais.',
  prises: 'Les prises y sont de type {0}.',
  prisesPlates: 'Les prises y sont de type {0} : les chargeurs à fiche plate passent, pas les fiches rondes épaisses.',
  adaptateurUniversel: 'Un adaptateur universel suffit pour tout le groupe.',
  typePrise: 'type {0}, {1} V',

  // Le bilan.
  bilanEnImage: 'Le bilan du voyage à {0}, en image',
  nuits: '{0} [0:nuit|nuits]',
  activites: '{0} [0:activité|activités]',
  repas: '{0} [0:repas|repas]',
  soirees: '{0} [0:soirée|soirées]',
  parPersonne: '{0} par personne',
  depenses: '{0} dépensés',
  parJour: '{0} par jour',
  premierPoste: 'Premier poste : {0} ({1} %)',
  coupDeCoeurDuGroupe: 'Le coup de cœur du groupe : {0} ({1} sur {2})',
  coupDeCoeur: 'Le coup de cœur : {0}',
  monVoyage: 'Mon voyage à {0}',

  // Le groupe.
  vousEtAutres: 'Vous et {0} [0:autre|autres] en avez envie',
  sEnPassent: '{0} s’en [0:passerait|passeraient]',
  ontDonneLeurAvis: '{0} [0:personne a|personnes ont] donné son avis. On voit combien ont gardé chaque idée, jamais qui.',
  avecPour: ', avec {0} [0:personne|personnes] pour.',
  calculPlacait: 'Le calcul, lui, plaçait {0} en tête : c’est le groupe qui décide.',
  partirA: 'Partir à {0}',
  toutLeMonde: '{0} · tout le monde est là',
  ilManque: '{0} sur {1} · il manque {2} [2:personne|personnes]',
  pasEncoreRejoint: '{0} [0:personne n’a|personnes n’ont] pas encore rejoint',
  dejaRejoint:
    '{0} [0:personne a|personnes ont] déjà rejoint : le nombre ne peut pas descendre en dessous, sinon les budgets et l’équité du classement se calculeraient sur un groupe qui n’existe pas.',
  doit: '{0} doit {1} à {2}',
  virements: '{0} [0:virement suffit|virements suffisent], au lieu que chacun rembourse chacun.',
  detailLignes: 'Le détail — {0} [0:ligne|lignes]',
  partageA: 'partagé à {0}',
  payerAvec: 'Payer {0} avec {1}',
  montantRempli: ', montant rempli',
  photoDe: 'Photo de {0}',
  photoDUnMembre: 'Photo d’un membre',
  propositionsEnAttente: '{0} [0:proposition|propositions] en attente',
  lancePar: 'Lancé par {0}',
  lanceParVous: 'Lancé par vous',
  votants: '{0} [0:votant|votants]',
  enRetard: 'en retard, prévu {0}',
  avant: 'avant {0}',
  resultatsSecrets:
    'Les résultats s’affichent pour tout le groupe, sans les noms. {0}. Un vote secret clos ne peut plus être rouvert.',
  ontVote: '{0} [0:personne a voté|personnes ont voté]',
  option: 'Option {0} : {1}',
  optionSeule: 'Option {0}',
  premierJour: 'premier jour',
  dernierJour: 'dernier jour',
  lien: 'lien',
  nomFacultatif: 'nom (facultatif)',

  // Les réservations et le coffre.
  reservations: '{0} [0:réservation|réservations]',
  sondages: '{0} [0:sondage|sondages]',
  photos: '{0} [0:photo|photos]',
  candidatures: '{0} [0:candidature|candidatures] à lire',
  engages: '{0} déjà engagés',
  arriveeHeure: 'arrivée {0}',
  departHeure: 'départ {0}',
  jusqua: 'jusqu’à {0}',
  rempliDepuis: 'Rempli depuis {0} : {1}. Vérifiez avant d’enregistrer.',
  sourceEmail: 'les données de réservation cachées dans l’e-mail',
  sourceCalendrier: 'le fichier de calendrier',
  sourceTexte: 'le texte de l’e-mail',
  champNom: 'le nom',
  champDate: 'la date',
  champHeure: 'l’heure',
  champFin: 'la fin',
  champAdresse: 'l’adresse',
  champReference: 'la référence',
  champLien: 'le lien',
  champPrix: 'le prix',
  chez: 'chez {0}',
  verifiez: 'Vérifiez-le avant d’enregistrer.',
  caracteresAuPlus: '« {0} » : {1} caractères au plus.',
  adresses: '{0} [0:adresse|adresses]',
  codes: '{0} [0:code|codes]',
  wifi: '{0} wifi',
  contacts: '{0} [0:contact|contacts]',
  notes: '{0} [0:note|notes]',
  documents: '{0} [0:document|documents]',
  documentsGardes: '{0} [0:document gardé|documents gardés] sur cet appareil ({1}), à ouvrir sans réseau.',
  videSiOuvert: '{0} (vide si le réseau est ouvert)',
  ouvrir: 'Ouvrir {0}',
  ouvrirLeSite: 'Ouvrir le site',
  modifier: 'Modifier {0}',
  surSite: 'Sur {0}',

  // Les trips ouverts.
  codeEnvoye: 'Un code vient d’être envoyé. Patientez {0} [0:seconde|secondes] avant d’en redemander un.',
  signalementEnvoye: 'Signalement envoyé.',
  signalementEtBloque: 'Signalement envoyé, et {0} est bloqué·e.',
  merciSignalement: 'Merci : c’est comme ça que les trips ouverts restent sûrs.',
  signaler: 'Signaler {0}',
  signalePar: 'Signalé par {0} le {1}',
  signaleParPlusieurs: 'signalé·e par {0} personnes différentes',
  encoreCaracteres: 'Encore {0} [0:caractère|caractères] — l’organisateur en demande {1} au minimum.',
  presentezVous: 'Présentez-vous en {0} [0:caractère|caractères] au minimum.',
  dejaNombreux: 'Vous êtes déjà {0}, organisateur compris.',
  onYParle: 'On y parle {0}',
  voyagesVers: 'Des voyages vers {0}, au départ de {1}',
  aucunVoyageOuvert: 'Aucun voyage ouvert vers {0} au départ de {1}. Publiez le vôtre : c’est comme ça qu’on se trouve.',
  aucunTripOuvert: 'Aucun trip ouvert de {0} vers {1}. Créez le vôtre et publiez-le : c’est comme ça qu’on se trouve.',
  cetteDestination: 'cette destination',
  tripsOuverts: '{0} [0:trip ouvert|trips ouverts]',
  valable: 'Valable jusqu’au {0}',
  utilisations: '{0} [0:utilisation restante|utilisations restantes]',
  ans: '{0} ans',
  depuis: 'depuis {0}',

  // Infos pratiques, passeport, partage.
  pays: '{0} pays',
  habitues: 'Ce que les habitués de {0} ont sur leur téléphone.',
  carteDuMonde: 'Carte du monde : {0} pays visités — {1}.',
  drapeau: 'Drapeau : {0}',
  telechargementCarte: 'Téléchargement de la carte de {0}…',
  carteSurAppareil: 'La carte de {0} est sur cet appareil.',
  progression: 'Progression vers {0}',
  demain: ', demain',
  dansJours: ', dans {0} jours',
  visaPour: 'Visa pour {0}',
  delais: '{0} : le départ est dans {1} semaines, et les délais se comptent souvent en semaines.',
  zone: '{0} (zone {1})',
  /** Des vacances et leur région : « Vacances d’automne (Bavière) », « Vacances d’été (3 régions) ». */
  vacancesDe: '{0} ({1})',
  nRegions: '{0} [0:région|régions]',
  deduite: '{0} (déduite)',
  plusDeMonde: '{0} : plus de monde, et des prix souvent plus hauts.',
  joursAPoser: '{0} [0:jour|jours] à poser',
  trouveSur: 'Trouvé sur {0}',
  trouveSurTitre: 'Trouvé sur {0} : « {1} »',
  uneCarte: 'une carte',
  unePageWeb: 'une page web',
  unTexte: 'un texte',
  epinglesAjoutees: '{0} épingles ajoutées pour tout le groupe.',
  epingleAjoutee: 'Épingle ajoutée pour tout le groupe.',
  epinglerLieux: 'Épingler {0} lieux',
  epinglerCeLieu: 'Épingler ce lieu',
  epinglerLeLien: 'Épingler le lien seul',
} as const;

export type CleDeTournure = keyof typeof FRANCAIS;
export type Tournures = Readonly<Record<CleDeTournure, string>>;

/** Quelle catégorie de `Intl.PluralRules` prend chaque forme, selon leur nombre. */
const FORMES: Readonly<Record<number, readonly string[]>> = {
  2: ['one', 'other'],
  3: ['one', 'few', 'many'],
  4: ['one', 'two', 'few', 'other'],
};

/**
 * « ٢٢ » → 22. Les nombres arrivent déjà écrits dans la langue (`formatNombre`),
 * et l'arabe a ses propres chiffres dans plusieurs pays.
 */
export function nombreLu(texte: string): number {
  return Number(texte.replace(/[\u0660-\u0669\u06F0-\u06F9]/gu, (chiffre) => String(chiffre.charCodeAt(0) & 0xf)));
}

/** Un modèle rempli : les accords d'abord, les valeurs ensuite. */
export function remplir(locale: string, modele: string, valeurs: readonly string[]): string {
  return modele
    .replace(/\[(\d):([^\]]+)\]/gu, (_, rang: string, formes: string) => {
      const choix = formes.split('|');
      const categorie = new Intl.PluralRules(locale).select(nombreLu(valeurs[Number(rang)] ?? ''));
      const place = (FORMES[choix.length] ?? []).indexOf(categorie);
      return choix[place >= 0 ? place : choix.length - 1] ?? '';
    })
    .replace(/\{(\d)\}/gu, (_, rang: string) => valeurs[Number(rang)] ?? '')
    // Une abréviation en fin de phrase (« 30 dk. ») apporte déjà son point.
    .replace(/(^|[^.])\.\.(?!\.)/gu, '$1.');
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOIS_COURTS = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];
const JOURS_COURTS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
/** Les envies, de la plus longue à la plus courte : « culture et histoire » contient un « et ». */
const ENVIES = [
  'Fête et vie nocturne', 'Culture et histoire', 'Nature et paysages', 'Aventure et sport',
  'Gastronomie', 'Shopping', 'Insolite', 'Détente',
];
/** Les langues que nomme l'interface, et leur code pour `Intl.DisplayNames`. */
const CODES_DES_LANGUES: Readonly<Record<string, string>> = {
  français: 'fr', anglais: 'en', espagnol: 'es', italien: 'it', allemand: 'de', portugais: 'pt', turc: 'tr',
  arabe: 'ar', russe: 'ru', chinois: 'zh', japonais: 'ja', coréen: 'ko', néerlandais: 'nl', polonais: 'pl',
};

/** Les raisons de la note d'une destination (`scoring.ts`), par la tournure qui les dit. */
const RAISONS: readonly [RegExp, CleDeTournure][] = [
  [/^dépasse le budget le plus serré du groupe$/iu, 'rBudgetSerre'],
  [/^option la moins chère du lot$/iu, 'rMoinsChere'],
  [/^environ (\p{Nd}+) % de plus que l['’]option la moins chère$/iu, 'rPlusChere'],
  [/^aucun budget renseigné, prix non comparé$/iu, 'rSansBudget'],
  [/^nettement sous le budget du groupe$/iu, 'rSousBudget'],
  [/^tient dans le budget \((\p{Nd}+) % de l['’]enveloppe\)$/iu, 'rDansBudget'],
  [/^dépasse le budget d['’]environ (\p{Nd}+) %$/iu, 'rDepasse'],
  [/^hors budget pour au moins une personne du groupe$/iu, 'rHorsBudget'],
  [/^période non fixée, climat non départageant$/iu, 'rPeriode'],
  [/^bonne période pour cette destination$/iu, 'rBonnePeriode'],
  [/^saisonnalité inconnue$/iu, 'rSaisonInconnue'],
  [/^juste en dehors de la meilleure saison$/iu, 'rPresqueSaison'],
  [/^hors saison idéale$/iu, 'rHorsSaison'],
  [/^de quoi remplir (\p{Nd}+) jours largement$/iu, 'rLargement'],
  [/^assez d['’]activités pour (\p{Nd}+) jours$/iu, 'rAssez'],
  [/^offre limitée pour un séjour de (\p{Nd}+) jours$/iu, 'rLimitee'],
  [/^un seul jeu de préférences à satisfaire$/iu, 'rSeulJeu'],
  [/^convient à tout le monde de la même façon$/iu, 'rTous'],
  [/^convient à tous, un peu moins à une personne$/iu, 'rTousSaufUn'],
  [/^choix clivant : une personne y trouverait peu son compte$/iu, 'rClivant'],
  [/^aucune envie précise renseignée par le groupe$/iu, 'rSansEnvie'],
];

/** Un prix tel que l'écrit `Intl` (« 450 € », « US$450 », « 450 zł ») : pas une phrase qui contient un nombre. */
const estUnMontant = (texte: string) => !/[a-zà-ÿœ]{3,}/u.test(texte);

/** Les motifs d'une langue : la lecture du français, et ses mots à elle. */
export function motifsDesTournures(
  langue: Langue,
  textes: Tournures,
  g: Grammaire,
  dictionnaire: () => Dictionnaire,
): Motif[] {
  // Celle des nombres et des dates du reste de l'écran (« ar-SA », « de-AT ») dès que la langue est active.
  const locale = () => (localeActive().toLowerCase().split('-')[0] === langue ? localeActive() : etiquetteIntl(langue));
  const dire = (cle: CleDeTournure, ...valeurs: readonly string[]) => remplir(langue, textes[cle], valeurs);
  /** Des phrases l'une derrière l'autre, à la façon de la langue (le japonais n'y met pas d'espace). */
  const suite = (...phrases: readonly (string | null | false | '')[]) => phrases.filter(Boolean).join(textes.espace);
  /** La phrase et son point — sans le doubler quand elle finit déjà par une abréviation (« 2 Std. »). */
  const clore = (phrase: string) => (phrase.endsWith(textes.fin) ? phrase : `${phrase}${textes.fin}`);
  const liste = (mots: readonly string[]) => new Intl.ListFormat(langue, { type: 'conjunction' }).format(mots);
  const majuscule = (s: string) => s.charAt(0).toLocaleUpperCase(langue) + s.slice(1);
  const minuscule = (s: string) => s.charAt(0).toLocaleLowerCase(langue) + s.slice(1);
  /** Un titre glissé dans une phrase : l'allemand garde la majuscule de ses noms. */
  const enPhrase = (s: string) => (langue === 'de' ? s : minuscule(s));

  const nom = (t: Traducteur, texte: string) => t(texte) ?? texte;
  /** Une partie de phrase, par tout le dictionnaire ; jamais le texte entier qu'on est en train de traduire. */
  const entier = (t: Traducteur, texte: string) => t(texte) ?? traduireCle(dictionnaire(), texte);
  /** « de Paris », « des Maldives » : le nom derrière sa préposition, traduit quand il est connu. */
  const lieu = (t: Traducteur, expression: string) => {
    if (expression === 'de chez vous') return dire('chezVous');
    if (expression === 'de la destination') return dire('laDestination');
    return nomTraduit(g, t, expression);
  };
  const chacun = (t: Traducteur, suiteDeNoms: string) => suiteDeNoms.split(', ').map((x) => nom(t, x)).join(textes.separateur);
  /** « Vacances d’hiver (zone C) », « Congé d’automne (Toussaint) (Communauté française) », « Vacances d’été (3 régions) ». */
  const vacances = (t: Traducteur, texte: string): string | null => {
    const connues = t(texte);
    if (connues) return connues;
    const r = /^(.+) \(([^()]+)\)$/u.exec(texte);
    const quoi = r && t(r[1]!);
    if (!quoi) return null;
    const zones = /^zone ([ABC](?:, [ABC])*)$/u.exec(r[2]!)?.[1];
    if (zones) return dire('zone', quoi, zones);
    const combien = /^(\p{Nd}+) régions$/u.exec(r[2]!)?.[1];
    return dire('vacancesDe', quoi, combien ? dire('nRegions', combien) : chacun(t, r[2]!));
  };

  const date = (options: Intl.DateTimeFormatOptions, annee: number, mois: number, jour: number) =>
    new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', calendar: 'gregory', ...options }).format(Date.UTC(annee, mois, jour));
  const moisSeul = (m: string) => {
    const i = MOIS.indexOf(m.toLocaleLowerCase('fr'));
    return i < 0 ? null : date({ month: 'long' }, 2024, i, 15);
  };
  const moisEtAnnee = (m: string, annee: string) => {
    const i = MOIS.indexOf(m);
    return i < 0 ? null : date({ month: 'long', year: 'numeric' }, nombreLu(annee), i, 15);
  };

  /** « 1 h 30 », « 45 min », « 2 jours » → la même durée, dans la langue. */
  const duree = (texte: string) => {
    const r = /^(?:(\p{Nd}+) h(?: (\p{Nd}{2}))?|(\p{Nd}+) min|(\p{Nd}+) jours?)$/u.exec(texte);
    if (!r) return null;
    if (r[4]) return g.jours(r[4]);
    return dureeDans(locale(), r[3] ? nombreLu(r[3]) : nombreLu(r[1]!) * 60 + nombreLu(r[2] ?? '0'));
  };
  const climat = (t: Traducteur, texte: string) => {
    if (texte === 'climat inconnu pour ce mois') return t(texte);
    const r = /^(.+ (?:°C|°F|K)) (?:le jour|en journée), (.+ (?:°C|°F|K)) la nuit(?:, (\p{Nd}+) jours? de pluie dans le mois)?$/u.exec(texte);
    if (!r) return null;
    return `${dire('jourNuit', r[1]!, r[2]!)}${r[3] ? dire('pluieDansLeMois', r[3]) : ''}`;
  };
  const sejour = (texte: string) => {
    const r = /^(\p{Nd}+) jours?(, avec une lessive sur place)?$/u.exec(texte);
    if (!r) return null;
    return r[2] ? dire('avecLessive', g.jours(r[1]!)) : g.jours(r[1]!);
  };
  const quand = (t: Traducteur, texte: string) => {
    if (texte === 'aujourd’hui') return t(texte);
    if (texte === 'hier') return dire('hier');
    const jours = /^il y a (\p{Nd}+) jours$/u.exec(texte);
    if (jours) return dire('ilYA', jours[1]!);
    const le = /^le (.+)$/u.exec(texte);
    return le ? dire('leDate', le[1]!) : null;
  };
  /** « Relevé hier sur Aviasales », « Prix relevé le 8 sept. sur Aviasales, vendu par Kiwi ». */
  const provenance = (t: Traducteur, texte: string) => {
    const r = /^(Prix relevé|Relevé|relevé) (aujourd’hui|hier|il y a \p{Nd}+ jours|le .+?) sur (.+?)(?:, vendu par (.+?))?(?:, pour un aller le (.+?) et un retour le (.+?)|, pour un départ le (.+?))?(\.?)$/u.exec(texte);
    if (!r) return null;
    const debut = dire(r[1] === 'Prix relevé' ? 'prixReleve' : 'releve', quand(t, r[2]!) ?? r[2]!, r[3] === 'une source datée' ? dire('sourceDatee') : r[3]!);
    const vendeur = r[4] ? dire('venduPar', r[4]) : '';
    const dates = r[5] ? dire('allerRetourLe', r[5], r[6]!) : r[7] ? dire('departLe', r[7]) : '';
    return `${r[1] !== 'relevé' ? majuscule(debut) : textes.releve.startsWith('{1}') ? debut : minuscule(debut)}${vendeur}${dates}${r[8] ? textes.fin : ''}`;
  };

  /** D'où vient un prix : relevé tel jour sur tel site, estimé par Tripora, ou inconnu. */
  const origineDuPrix = (t: Traducteur, texte: string) =>
    provenance(t, texte) ??
    (texte === 'estimation Tripora' ? g.estimationTripora : texte === 'prix non disponible' ? g.prixNonDisponible : t(texte));

  /** « nature et paysages et détente » → les envies une par une, en minuscules. */
  const envies = (t: Traducteur, texte: string): string[] | null => {
    const reste = texte.toLocaleLowerCase('fr');
    const sortie: string[] = [];
    let i = 0;
    while (i < reste.length) {
      const envie = ENVIES.find((e) => reste.startsWith(e.toLocaleLowerCase('fr'), i));
      const traduite = envie && t(envie);
      if (!traduite) return null;
      sortie.push(enPhrase(traduite));
      i += envie.length;
      if (reste.startsWith(' et ', i)) i += 4;
      else if (reste.startsWith(', ', i)) i += 2;
      else if (i < reste.length) return null;
    }
    return sortie.length > 0 ? sortie : null;
  };

  const raison = (t: Traducteur, texte: string): string | null => {
    let dite: string | null = climat(t, texte.charAt(0).toLocaleLowerCase('fr') + texte.slice(1)) ?? climat(t, texte);
    let r: RegExpExecArray | null;
    if (dite === null) {
      for (const [motif, cle] of RAISONS) {
        r = motif.exec(texte);
        if (r) dite = dire(cle, ...r.slice(1));
      }
      if ((r = /^(\p{Nd}+) min de trajet$/iu.exec(texte))) dite = dire('rTrajet', dureeDans(locale(), nombreLu(r[1]!)));
      if ((r = /^environ (.+) h de trajet porte à porte$/iu.exec(texte))) {
        // « 4,5 », « 4.5 », « ٤٫٥ » : le nombre est déjà écrit dans la langue.
        const heures = nombreLu(r[1]!.replace(/[,٫]/u, '.'));
        if (Number.isFinite(heures)) dite = dire('rPorteAPorte', dureeDans(locale(), heures * 60));
      }
      if ((r = /^sur vos priorités : (.+)$/iu.exec(texte))) {
        const notes = r[1]!.split(', ').map((morceau) => {
          const note = /^(.+) (\p{Nd}+)\/10$/u.exec(morceau);
          const envie = note && envies(t, note[1]!);
          return envie?.length === 1 ? `${envie[0]} ${note![2]}/10` : null;
        });
        if (notes.every((note) => note !== null)) dite = dire('rPriorites', notes.join(textes.separateur));
      }
    }
    if (dite === null) return null;
    return /^\p{Lu}/u.test(texte) ? majuscule(dite) : dite;
  };
  /** Deux raisons collées par une virgule, alors qu'une raison peut elle-même en contenir une. */
  const deuxRaisons = (t: Traducteur, texte: string): string | null => {
    const seule = raison(t, texte);
    if (seule) return seule;
    const morceaux = texte.split(', ');
    for (let i = 1; i < morceaux.length; i += 1) {
      const a = raison(t, morceaux.slice(0, i).join(', '));
      const b = a && raison(t, morceaux.slice(i).join(', '));
      if (a && b) return `${a}${textes.virgule}${b}`;
    }
    return null;
  };

  /** Une réservation : « Booking.com · arrivée 14 h → départ 16 juil. 12 h · 3 nuits ». */
  const ligneDeReservation = (texte: string): string | null => {
    let reconnus = 0;
    const sortie = texte.split(' · ').map((morceau, i) => {
      let r: RegExpExecArray | null;
      if ((r = /^(\p{Nd}+) nuits?$/u.exec(morceau))) {
        reconnus += 1;
        return dire('nuits', r[1]!);
      }
      // Une heure ou une date (un chiffre au moins) après « arrivée » et « départ » : pas « départ de Paris ».
      if ((r = /^(?:arrivée ((?=[^→]*\p{Nd}).{1,12}?))?(?:(?: → )?départ ((?=.*\p{Nd})(?!de |d’).{1,30}))?$/u.exec(morceau)) && (r[1] || r[2])) {
        reconnus += 1;
        return [r[1] && dire('arriveeHeure', r[1]), r[2] && dire('departHeure', r[2])].filter(Boolean).join(textes.fleche);
      }
      if ((r = /^(\p{Nd}{1,2}(?:[:.]\p{Nd}{2}| h(?: \p{Nd}{2})?)?(?: ?[AP]M)?)? ?jusqu’(?:au|à) ([^.]{1,24}|[^ ]+\. \p{Nd}{1,2} [^ ]+\.?)$/u.exec(morceau))) {
        reconnus += 1;
        return `${r[1] ? `${r[1]} ` : ''}${dire('jusqua', r[2]!)}`;
      }
      // Le premier morceau peut être le nom du site (Booking.com, Airbnb…).
      return i === 0 ? morceau : null;
    });
    return reconnus > 0 && sortie.every((morceau) => morceau !== null) ? sortie.join(' · ') : null;
  };

  /** « Lancé par Camille · 3 votants » : chaque morceau par une règle ou par le dictionnaire ; rien si l'un résiste. */
  const parMorceaux = (t: Traducteur, texte: string): string | null => {
    const sortie = texte.split(' · ').map((morceau) => {
      let r: RegExpExecArray | null;
      if ((r = /^(\p{Nd}+) votants?$/u.exec(morceau))) return dire('votants', r[1]!);
      if ((r = /^en retard, prévu (.+)$/u.exec(morceau))) return dire('enRetard', r[1]!);
      if ((r = /^avant (.+)$/u.exec(morceau))) return dire('avant', r[1]!);
      return entier(t, morceau);
    });
    return sortie.every((morceau) => morceau !== null) ? sortie.join(' · ') : null;
  };

  const DE = '((?:de |d’|du |des ).+)';
  const CIEL = 'grand soleil|éclaircies|ciel couvert|brouillard|pluie|neige|orage';

  return [
    // Départs et vols.
    [/^(.+) \(tous les aéroports\)$/u, (t, pays) => g.tousLesAeroports(nom(t, pays!))],
    [new RegExp(`^Vol au départ ${DE}, le moins cher des aéroports comparés\\.$`, 'u'), (t, depart) => dire('volAuDepart', lieu(t, depart!))],
    [new RegExp(`^Le vol le moins cher relevé part ${DE} : la recherche de vol part de là\\.$`, 'u'), (t, depart) =>
      dire('volMoinsCher', lieu(t, depart!))],
    [/^Prix comparés au départ de : (.+)\. Tripora retient le moins cher pour chaque destination\.$/u, (t, lieux) =>
      dire('prixCompares', chacun(t, lieux!))],
    [new RegExp(`^(?:(.+) · )?(?:(aucun aéroport à proximité)|vols au départ ${DE} \\((.+)\\))$`, 'u'), (t, pays, aucun, ville, codes) =>
      `${pays ? `${nom(t, pays)} · ` : ''}${aucun ? nom(t, aucun) : dire('volsDe', lieu(t, ville!), codes!)}`],
    [/^(.+) · ([A-Z]{3}(?:, [A-Z]{3})*)$/u, (t, pays, codes) => { const p = t(pays!); return p && `${p} · ${codes}`; }],
    [/^(\p{Lu}[^·,:\p{Nd}]*) à (\p{Nd}+)$/u, (t, ville, n) => `${nom(t, ville!)} · ${g.personnes(n!)}`],
    [/^vers (.+)$/u, (t, ville) => { const v = complement(t, ville!); return v && dire('vers', v); }],
    [/^en (\p{L}+)$/u, (_, m) => (g.mois[m!] ? g.enMois(g.mois[m!]!) : null)],
    [new RegExp(`^départ ${DE}$`, 'u'), (t, depart) => g.auDepart(lieu(t, depart!))],
    [/^(\p{Nd}+) escales?$/u, (_, n) => dire('escales', n!)],
    // Une durée ou une distance, déjà écrite dans la langue ou encore à la française.
    [/^(\p{Nd}.*) aller-retour$/u, (_, quoi) => dire('allerRetour', duree(quoi!) ?? quoi!)],
    [/^(.+ (?:km|mi)) · (avion|train|bus|voiture|ferry) (.+)$/u, (t, distance, mode, temps) => {
      const moyen = t(mode!.charAt(0).toUpperCase() + mode!.slice(1));
      return moyen && `${distance} · ${enPhrase(moyen)} ${duree(temps!) ?? temps}`;
    }],
    [/^Départ à (.+?)(?: · référence (.+))?$/u, (_, heure, ref) => `${dire('departA', heure!)}${ref ? ` · ${dire('reference', ref)}` : ''}`],
    [/^Départ demain pour (.+)$/u, (t, ville) => dire('departDemain', nom(t, ville!))],

    // Le classement et ses explications.
    [/^Tripora vous propose des destinations \((.+)\)$/u, (t, suiteDeLieux) => dire('proposeDesDestinations', chacun(t, suiteDeLieux!))],
    [/^Tripora cherche seulement là : (.+)\. L’organisateur peut changer ce choix\.$/u, (t, suiteDeLieux) => dire('chercheLa', chacun(t, suiteDeLieux!))],
    [/^(\p{Nd}+) destinations? étudiées? sur (\p{Nd}+) examinées\. En tête : (.+) (Les prix affichés sont indicatifs tant qu’aucune source de tarifs n’est reliée\.|Les prix relevés portent leur date\.)$/u, (t, n, total, resume, fiabilite) => {
      const dit = entier(t, resume!);
      return dit && dire('etudiees', n!, total!, dit, nom(t, fiabilite!));
    }],
    [new RegExp(`^(\\p{Nd}+) destinations? en lice au départ ${DE}$`, 'u'), (t, n, ville) => dire('enLice', n!, lieu(t, ville!))],
    [/^(.+) obtient (\p{Nd}+)\/100 : (.+?)\.(?: En revanche : (.+)\.)?$/u, (t, ville, note, meilleures, faiblesse) => {
      const fortes = deuxRaisons(t, meilleures!);
      const faible = faiblesse ? raison(t, faiblesse) : '';
      return fortes && faible !== null
        ? suite(dire('obtient', nom(t, ville!), note!, fortes), faible && dire('enRevanche', faible))
        : null;
    }],
    [/^Répond à (\p{Nd}+) % de vos envies\. Ce qui manque : (.+)\.$/u, (t, n, manque) => {
      const mots = envies(t, manque!);
      return mots && dire('repondA', n!, liste(mots));
    }],
    [/^(.+) : une priorité du groupe$/u, (t, envie) => { const e = t(envie!); return e && dire('prioriteDuGroupe', e); }],
    [/^(.+) : (essentiel pour vous|vous en vouliez beaucoup|vous en vouliez un peu), (et la ville est à|la ville est à|mais la ville n['’]est qu['’]à) (\p{Nd}+(?:[.,]\p{Nd}+)?\/10)\.$/u, (t, envie, demande, lien, note) => {
      const e = t(envie!);
      const d = t(demande!);
      return e && d && dire(lien!.startsWith('et') ? 'villeEt' : lien!.startsWith('mais') ? 'villeMais' : 'villeSeule', e, d, note!);
    }],
    [/^(.+) : vous vouliez l['’]éviter, la ville est à (\p{Nd}+(?:[.,]\p{Nd}+)?\/10)\.$/u, (t, envie, note) => {
      const e = t(envie!);
      return e && dire('eviter', e, note!);
    }],
    [/^de cette envie, (comblé|correct|faible)$/u, (_, mot) =>
      dire(mot === 'comblé' ? 'envieComblee' : mot === 'correct' ? 'envieCorrecte' : 'envieFaible')],
    [/^Transport : (.+)\. Le reste est estimé à partir du niveau de confort choisi et du coût de la vie sur place\.$/u, (t, source) => {
      const dite = origineDuPrix(t, source!);
      return dite && g.transport(dite);
    }],
    [/^(.+) · le reste est estimé\.$/u, (t, source) => {
      const dite = origineDuPrix(t, source!);
      return dite && dire('resteEstime', dite);
    }],
    [/^par personne, aller-retour · (.+)$/u, (t, source) => dire('parPersonneAllerRetour', origineDuPrix(t, source!) ?? source!)],
    [/^(du voyage, pas sur le prix du billet\.)(?: (Montants estimés\.))?(?: (Envies de \p{Nd}+ sur \p{Nd}+\.))?$/u, (t, cout, estimes, comptees) =>
      suite(nom(t, cout!), estimes && nom(t, estimes), comptees && (entier(t, comptees) ?? comptees))],

    // Les prix relevés.
    [/^Prix vu (aujourd’hui|hier|il y a \p{Nd}+ jours|le .+?)(?: \((.+)\))?$/u, (t, vu, site) =>
      `${dire('prixVu', quand(t, vu!) ?? vu!)}${site ? ` (${site})` : ''}`],
    [/^(Prix suivi, )?(.+) → (.+) en (\p{L}+) (\p{Nd}{4})( :|\.)( Tripora relève le prix chaque matin et vous prévient s’il baisse d’au moins 10 %\.)?$/u, (t, suivi, de, vers, m, a, ponctuation, matin) => {
      const quandPart = moisEtAnnee(m!, a!);
      if (!quandPart) return null;
      const trajet = `${nom(t, de!)}${textes.fleche}${nom(t, vers!)}${textes.virgule}${quandPart}`;
      const phrase = suivi ? dire('prixSuivi', trajet) : trajet;
      return suite(ponctuation === '.' ? clore(phrase) : `${phrase}${textes.deuxPoints.trimEnd()}`, matin && dire('chaqueMatin'));
    }],
    // Une étape du trajet : « Paris (CDG) → Londres (LHR) ». Ni chiffre ni deux-points : ce n'est pas un horaire.
    [/^([^\p{Nd}→:]{2,60}?)( \([A-Z]{3}\))? → ([^\p{Nd}→:]{2,60}?)( \([A-Z]{3}\))?$/u, (t, de, codeDe = '', vers, codeVers = '') =>
      `${nom(t, de!)}${codeDe}${textes.fleche}${nom(t, vers!)}${codeVers}`],
    [/^\. Et (\p{Nd}+) autres? baisses?\.$/u, (_, n) => suite(textes.fin, dire('autresBaisses', n!))],
    [/^(Tripora ne réserve rien : les prix affichés là-bas font foi, pas les nôtres\.) (.+)$/u, (t, debut, reste) => {
      const dit = t(reste!);
      return dit && suite(nom(t, debut!), dit);
    }],

    // Le climat et la météo.
    [new RegExp(`^(.+) : (${CIEL}), (.+) le jour, (.+) la nuit(?:, (.+) de pluie, vent (.+))?$`, 'u'), (t, jourDit, ciel, jour, nuit, eau, vent) => {
      const c = t(ciel!);
      return c && [`${nom(t, jourDit!)}${textes.deuxPoints}${c}`, dire('jourNuit', jour!, nuit!), eau && dire('pluieEtVent', eau, vent!)].filter(Boolean).join(textes.virgule);
    }],
    [new RegExp(`^(${CIEL}), (.+) °$`, 'u'), (t, ciel, degres) => { const c = t(ciel!); return c && `${c}${textes.virgule}${degres}°`; }],
    [/^(\p{L}+) : (.+ (?:°C|°F|K)) en journée, (.+ (?:°C|°F|K)) la nuit, (?:(aucun jour de pluie)|(\p{Nd}+) jours? de pluie)$/u, (t, m, jour, nuit, aucun, n) => {
      const mois = moisSeul(m!);
      return mois && `${majuscule(mois)}${textes.deuxPoints}${dire('jourNuit', jour!, nuit!)}${textes.virgule}${aucun ? nom(t, aucun) : dire('joursDePluie', n!)}`;
    }],
    [/^(\p{Nd}+) jours? de pluie$/u, (_, n) => dire('joursDePluie', n!)],
    [/^(?:(.+) : prévoyez de quoi faire à l’abri\.|(Rien qui empêche de sortir sur la période annoncée\.))(?: (Prévision MET Norway(?:, dernière connue)?, revue plusieurs fois par jour\.))?$/u, (t, jours, rien, prevision) =>
      suite(
        rien ? nom(t, rien) : dire('aLAbri', liste(jours!.split(/, | et /u).map((j) => nom(t, j)))),
        prevision && dire(prevision.includes('dernière connue') ? 'previsionPerimee' : 'previsionMet'),
      )],
    [/^Prévision MET Norway(, dernière connue)?, revue plusieurs fois par jour\.$/u, (_, perimee) => dire(perimee ? 'previsionPerimee' : 'previsionMet')],
    [/^(.+) — plutôt à l’abri$/u, (t, meteo) => dire('plutotALAbri', entier(t, meteo!) ?? meteo!)],
    [/^Ces jours-ci à (.+)$/u, (t, ville) => dire('cesJoursCi', nom(t, ville!))],

    // Le programme.
    [/^(.+?) (du carnet d’activités(?:, compter (.+?))?|documenté par Wikipédia|relevé sur OpenStreetMap)(?:\. (La journée lui est consacrée)\.|, à deux pas de (?:«\s)?(.+?)(?:\s»)?\.|, à (.+? (?:km|mi|m|ft)) de (?:«\s)?(.+?)(?:\s»)?\.|\. Pas dans le même quartier que (?:«\s)?(.+?)(?:\s»)? — comptez un trajet\.|(\.))(?: (Quelqu’un du groupe en a envie)\.| (\p{Nd}+) personnes du groupe en ont envie\.)?$/u,
      (t, quoi, source, temps, journee, pres, distance, ancre, loin, _point, quelquun, n) => {
        const q = nom(t, quoi!);
        const origine = source!.startsWith('documenté') ? dire('surWikipedia', q)
          : source!.startsWith('relevé') ? dire('surOsm', q)
          : `${dire('duCarnet', q)}${temps ? dire('compter', duree(temps) ?? temps) : ''}`;
        const premiere = pres ? `${origine}${dire('aDeuxPas', nom(t, pres))}`
          : distance ? `${origine}${dire('aDistance', distance, nom(t, ancre!))}`
          : clore(origine);
        return suite(
          premiere,
          journee && dire('journeeConsacree'),
          loin && dire('autreQuartier', nom(t, loin)),
          quelquun ? dire('quelquunEnvie') : n && dire('plusieursEnvie', n),
        );
      }],
    [/^Réservé pour (.+), dont c’est la première envie$/u, (_, qui) => dire('reservePour', qui!)],
    [/^(\p{Nd}+) moments? du séjour porte(?:nt)? encore un titre générique\. Tripora peut y poser des activités qui existent, .+$/u, (_, n) => dire('momentsGeneriques', n!)],
    [/^Arrivée, puis (.+)$/u, (t, reste) => { const mots = envies(t, reste!); return mots && dire('arriveePuis', liste(mots)); }],
    [/^(.+), puis départ$/u, (t, debut) => { const mots = envies(t, debut!); return mots && majuscule(dire('puisDepart', liste(mots))); }],
    [/^(Monter|Descendre|Retirer) (.+)$/u, (t, verbe, quoi) => {
      const c = complement(t, quoi!);
      return c && dire(verbe === 'Monter' ? 'monter' : verbe === 'Descendre' ? 'descendre' : 'retirer', c);
    }],
    [/^(Jour \p{Nd}+) — (.+)$/u, (t, jour, resume) => `${entier(t, jour!) ?? jour} — ${entier(t, resume!) ?? resume}`],
    [/^(.+) se passe dehors et s’annonce à la (tempête|neige|pluie|grisaille) ; (.+) tient à l’abri et s’annonce au sec\. Les échanger \?$/u, (t, jour, ciel, autre) => {
      const quel = (j: string) => { const r = /^Le jour (\p{Nd}+)$/iu.exec(j); return r ? dire('leJour', r[1]!) : nom(t, j); };
      const temps = { tempête: 'tempete', neige: 'neige', pluie: 'pluie', grisaille: 'grisaille' } as const;
      return dire('echanger', quel(jour!), enPhrase(quel(autre!)), dire(temps[ciel as keyof typeof temps]));
    }],
    [new RegExp(`^Les lieux sont cherchés autour ${DE}\\.$`, 'u'), (t, ville) => dire('cherchesAutour', lieu(t, ville!))],
    [new RegExp(`^Recherche des lieux ${DE}…$`, 'u'), (t, ville) => dire('rechercheDesLieux', lieu(t, ville!))],
    [/^(?:(Arrivée à|Nuit à) (.+?)(?:, (\p{Nd}.*))?|Départ de (.+?), (\p{Nd}.*))$/u, (_, quoi, ou, heure, dOu, heureDeDepart) =>
      dOu
        ? `${dire('departDe', dOu)}${textes.virgule}${heureDeDepart}`
        : `${dire(quoi === 'Arrivée à' ? 'arriveeA' : 'nuitA', ou!)}${heure ? `${textes.virgule}${heure}` : ''}`],
    [new RegExp(`^Un fichier pour Google Agenda, Apple ou Outlook, aux heures ${DE}\\.$`, 'u'), (t, ville) => dire('fichierAgenda', lieu(t, ville!))],
    [/^([+−-])(\p{Nd}+ h(?: \p{Nd}{2})?) par rapport à votre heure\.$/u, (_, signe, ecart) => {
      const d = duree(ecart!);
      return d && dire('ecartHoraire', `${signe}${d}`);
    }],

    // La valise.
    [/^(.+?)\. Prévoyez-en une paire de plus si vous marchez beaucoup\.$/u, (_, temps) => {
      const d = sejour(temps!);
      return d && suite(clore(d), dire('paireDePlus'));
    }],
    [/^(.+) : une lessive à mi-séjour permet d’emporter moitié moins de vêtements\.$/u, (_, temps) => {
      const d = sejour(temps!);
      return d && dire('lessiveMiSejour', d);
    }],
    [/^Il fera (.+) : prévoyez large\.$/u, (t, meteo) => { const c = climat(t, meteo!); return c && dire('ilFera', c); }],
    [/^(.+) : (le premier jour de coup de soleil coûte les trois suivants|privilégiez le coton ou le lin, qui sèchent et ne collent pas|ils servent de première couche|un parapluie ne tient pas dans le vent, une capuche si)\.$/u, (t, meteo, conseil) => {
      const c = climat(t, meteo!);
      const cle = conseil!.startsWith('le premier') ? 'coupDeSoleil' : conseil!.startsWith('privilégiez') ? 'coton'
        : conseil!.startsWith('ils') ? 'premiereCouche' : 'parapluie';
      return c && majuscule(dire(cle, c));
    }],
    [/^(.+?)\. Trois couches fines tiennent plus chaud qu’un seul vêtement épais\.$/u, (t, meteo) => {
      const c = climat(t, meteo!);
      return c && suite(clore(majuscule(c)), dire('troisCouches'));
    }],
    [/^Les prises y sont de type (.+?)(?:( : les chargeurs à fiche plate passent, pas les fiches rondes épaisses)\.|\.) Un adaptateur universel suffit pour tout le groupe\.$/u, (_, type, plates) =>
      suite(dire(plates ? 'prisesPlates' : 'prises', type!), dire('adaptateurUniversel'))],
    [/^type (.+), (\p{Nd}+) V$/u, (_, prises, volts) => dire('typePrise', prises!, volts!)],

    // Le bilan.
    [/^Le bilan du voyage à (.+), en image$/u, (t, ville) => dire('bilanEnImage', nom(t, ville!))],
    [/^(.+) · (\p{Nd}+) jours? à (\p{Nd}+) personnes?$/u, (t, ville, j, n) => `${nom(t, ville!)} · ${g.joursPour(g.jours(j!), g.personnes(n!))}`],
    [/^(\p{Nd}+) jours?, (\p{Nd}+) nuits?$/u, (_, j, n) => `${g.jours(j!)}${textes.virgule}${dire('nuits', n!)}`],
    [/^((?:\p{Nd}+ (?:activités?|repas|soirées?))(?:, \p{Nd}+ (?:activités?|repas|soirées?))*)$/u, (_, tout) =>
      tout!.split(', ').map((morceau) => {
        const [n, quoi] = morceau.split(' ') as [string, string];
        return dire(quoi.startsWith('activit') ? 'activites' : quoi === 'repas' ? 'repas' : 'soirees', n);
      }).join(textes.separateur)],
    [/^([^·]*\p{Nd}[^·]*?) (par personne|dépensés)(?:, (.+) par jour)?$/u, (_, montant, quoi, parJour) =>
      (estUnMontant(montant!)
        ? [dire(quoi === 'dépensés' ? 'depenses' : 'parPersonne', montant!), parJour && dire('parJour', parJour)].filter(Boolean).join(textes.virgule)
        : null)],
    [/^Premier poste : (.+) \((\p{Nd}+) %\)$/u, (t, poste, part) => {
      const dit = t(poste!.charAt(0).toUpperCase() + poste!.slice(1)) ?? t(poste!);
      return dit && dire('premierPoste', enPhrase(dit), part!);
    }],
    [/^Le coup de cœur du groupe : (.+) \((\p{Nd}+) sur (\p{Nd}+)\)$/u, (t, quoi, a, b) => dire('coupDeCoeurDuGroupe', nom(t, quoi!), a!, b!)],
    [/^Le coup de cœur : (.+)$/u, (t, quoi) => dire('coupDeCoeur', nom(t, quoi!))],
    [/^Mon voyage à (.+)$/u, (t, ville) => dire('monVoyage', nom(t, ville!))],

    // Le groupe. « Voyageur » est le nom donné à qui n'en a pas choisi ; les vrais prénoms ne se traduisent pas.
    [/^Bonjour ([^.!?:;]{1,60})$/u, (t, qui) => dire('bonjour', qui === 'Voyageur' ? nom(t, qui) : qui!)],
    [/^Vous êtes déjà (\p{Nd}+), organisateur compris\.$/u, (_, n) => dire('dejaNombreux', n!)],
    [/^Présentez-vous en (\p{Nd}+) caractères? au minimum\.$/u, (_, n) => dire('presentezVous', n!)],
    [/^Vous et (\p{Nd}+) autres? en avez envie$/u, (_, n) => dire('vousEtAutres', n!)],
    [/^(\p{Nd}+) s’en passerai(?:t|ent)$/u, (_, n) => dire('sEnPassent', n!)],
    [/^(\p{Nd}+) personnes? (?:a|ont) donné son avis\. On voit combien ont gardé chaque idée, jamais qui\.$/u, (_, n) => dire('ontDonneLeurAvis', n!)],
    [/^, avec (\p{Nd}+) personnes? pour\.(?: Le calcul, lui, plaçait (.+) en tête : c’est le groupe qui décide\.)?$/u, (t, n, calcul) =>
      suite(dire('avecPour', n!), calcul && dire('calculPlacait', nom(t, calcul)))],
    [/^Partir à (.+)$/u, (t, ville) => dire('partirA', nom(t, ville!))],
    [/^(\p{Nd}+) participants? · tout le monde est là$/u, (_, n) => dire('toutLeMonde', g.personnes(n!))],
    [/^(\p{Nd}+) sur (\p{Nd}+) · il manque (\p{Nd}+) personnes?$/u, (_, a, b, n) => dire('ilManque', a!, b!, n!)],
    [/^(\p{Nd}+) personnes? n’(?:a|ont) pas encore rejoint$/u, (_, n) => dire('pasEncoreRejoint', n!)],
    [/^(\p{Nd}+) personnes? (?:a|ont) déjà rejoint : le nombre ne peut pas descendre en dessous, .+$/u, (_, n) => dire('dejaRejoint', n!)],
    [/^(.{1,60}) doit ((?=[^ ]*\p{Nd})[^ ]+(?: [^ ]+)?) à (.{1,60})$/u, (t, de, combien, a) =>
      dire('doit', de === 'Quelqu’un' ? nom(t, de) : de!, combien!, a === 'quelqu’un' ? nom(t, a) : a!)],
    [/^(\p{Nd}+) virements? suffi(?:t|sent), au lieu que chacun rembourse chacun\.$/u, (_, n) => dire('virements', n!)],
    [/^Le détail — (\p{Nd}+) lignes?$/u, (_, n) => dire('detailLignes', n!)],
    [/^(.+) · (.+) · partagé à (\p{Nd}+)$/u, (t, qui, quandPaye, n) => `${qui === 'Quelqu’un' ? nom(t, qui) : qui} · ${quandPaye} · ${dire('partageA', n!)}`],
    [/^Payer (.+) avec (.+?)(, montant rempli)?$/u, (_, qui, moyen, rempli) => `${dire('payerAvec', qui!, moyen!)}${rempli ? dire('montantRempli') : ''}`],
    [/^Photo de (.+)$/u, (_, qui) => (qui === 'un membre' ? dire('photoDUnMembre') : dire('photoDe', qui!))],
    [/^(\p{Nd}+) proposition\(s\) en attente$/u, (_, n) => dire('propositionsEnAttente', n!)],
    [/^Les résultats s’affichent pour tout le groupe, sans les noms\. (?:(Personne n’a encore voté)|(\p{Nd}+) personnes? (?:a|ont) voté)\. Un vote secret clos ne peut plus être rouvert\.$/u, (t, personne, n) =>
      dire('resultatsSecrets', personne ? nom(t, personne) : dire('ontVote', n!))],
    [/^(?:Option (\p{Nd}+)|(Nouvelle option)) : (premier jour|dernier jour|lien|nom \(facultatif\))$/u, (t, n, nouvelle, champ) => {
      const c = dire(champ === 'premier jour' ? 'premierJour' : champ === 'dernier jour' ? 'dernierJour' : champ === 'lien' ? 'lien' : 'nomFacultatif');
      return n ? dire('option', n, c) : `${nom(t, nouvelle!)}${textes.deuxPoints}${c}`;
    }],
    [/^Option (\p{Nd}+)$/u, (_, n) => dire('optionSeule', n!)],
    [/^Lancé par (.+)$/u, (t, qui) => (qui!.includes(' · ') ? parMorceaux(t, `Lancé par ${qui}`) : qui === 'vous' ? dire('lanceParVous') : dire('lancePar', qui!))],

    // Les réservations et le coffre ; l'agenda exporté, où elles deviennent des rendez-vous.
    [/^(Arrivée|Départ) : (.+)$/u, (_, quoi, logement) => dire(quoi === 'Arrivée' ? 'arriveeAuLogement' : 'departDuLogement', logement!)],
    [/^Réservation n° (.+)$/u, (_, numero) => dire('numeroDeReservation', numero!)],
    [/^Budget indicatif : (.+)$/u, (_, montant) => dire('budgetIndicatif', montant!)],
    [/^Drapeau : (.+)$/u, (t, pays) => dire('drapeau', nom(t, pays!))],
    [/^(\p{Nd}+) (réservations?|sondages?|photos?)$/u, (_, n, quoi) =>
      dire(quoi!.startsWith('r') ? 'reservations' : quoi!.startsWith('s') ? 'sondages' : 'photos', n!)],
    [/^(\p{Nd}+) candidatures? à lire$/u, (_, n) => dire('candidatures', n!)],
    [/^(\p{Nd}+) réservations? · (.+) déjà engagés$/u, (_, n, total) => `${dire('reservations', n!)} · ${dire('engages', total!)}`],
    [/^Une (nuit sans hébergement réservé, .+\.)$/u, (t, reste) => entier(t, `1 ${reste}`)],
    [/^Rempli depuis (les données de réservation cachées dans l’e-mail|le fichier de calendrier|le texte de l’e-mail) : (.+)\. Vérifiez avant d’enregistrer\.$/u, (_, origine, champs) => {
      const cles: Readonly<Record<string, CleDeTournure>> = {
        'le nom': 'champNom', 'la date': 'champDate', 'l’heure': 'champHeure', 'la fin': 'champFin', 'l’adresse': 'champAdresse',
        'la référence': 'champReference', 'le lien': 'champLien', 'le prix': 'champPrix',
      };
      const source = origine!.startsWith('les données') ? 'sourceEmail' : origine!.startsWith('le fichier') ? 'sourceCalendrier' : 'sourceTexte';
      return dire('rempliDepuis', dire(source), champs!.split(', ').map((champ) => (cles[champ] ? dire(cles[champ]) : champ)).join(textes.separateur));
    }],
    [/^(?:chez (.+?))?\. Vérifiez-le avant d’enregistrer\.$/u, (_, commerce) =>
      suite(clore(commerce ? dire('chez', commerce) : ''), dire('verifiez'))],
    [/^« (.+) » : (\p{Nd}+) caractères au plus\.$/u, (t, champ, n) => dire('caracteresAuPlus', nom(t, champ!), n!)],
    [/^(\p{Nd}+) (adresses?|codes?|wifi|contacts?|notes?|documents?)$/u, (_, n, quoi) => {
      const cle = { a: 'adresses', w: 'wifi', n: 'notes', d: 'documents' }[quoi!.charAt(0)] ?? (quoi!.startsWith('code') ? 'codes' : 'contacts');
      return dire(cle as CleDeTournure, n!);
    }],
    [/^(\p{Nd}+) documents? gardés? sur cet appareil \((.+)\) : (?:il s’ouvre|ils s’ouvrent) sans réseau\.$/u, (_, n, taille) => dire('documentsGardes', n!, taille!)],
    [/^(.+) \(vide si le réseau est ouvert\)$/u, (t, champ) => dire('videSiOuvert', nom(t, champ!))],
    [/^Ouvrir (.+)$/u, (t, quoi) => {
      if (quoi === 'le site') return dire('ouvrirLeSite');
      const c = complement(t, quoi!);
      return c && dire('ouvrir', c);
    }],
    [/^Modifier (.+)$/u, (t, quoi) => { const c = complement(t, quoi!); return c && dire('modifier', c); }],
    [/^Sur (.+)$/u, (t, site) => { const c = complement(t, site!); return c && dire('surSite', c); }],

    // Les trips ouverts.
    [/^Un code vient d’être envoyé\. Patientez (\p{Nd}+) secondes? avant d’en redemander un\.$/u, (_, n) => dire('codeEnvoye', n!)],
    [/^Signalement envoyé(?:, et (.+) est bloqué·e)?\. Merci : c’est comme ça que les trips ouverts restent sûrs\.$/u, (_, qui) =>
      suite(qui ? dire('signalementEtBloque', qui) : dire('signalementEnvoye'), dire('merciSignalement'))],
    [/^Signaler (.+)$/u, (t, qui) => { const c = complement(t, qui!); return c && dire('signaler', c); }],
    [/^Signalé par (.+) le (.+?)(?: · signalé·e par (\p{Nd}+) personnes différentes)?$/u, (_, qui, quandSignale, n) =>
      `${dire('signalePar', qui!, quandSignale!)}${n ? ` · ${dire('signaleParPlusieurs', n)}` : ''}`],
    [/^Encore (\p{Nd}+) caractères? — l’organisateur en demande (\p{Nd}+) au minimum\.$/u, (_, n, minimum) => dire('encoreCaracteres', n!, minimum!)],
    [/^On y parle (.+)$/u, (_, langues) => {
      const noms = new Intl.DisplayNames([langue], { type: 'language' });
      return dire('onYParle', langues!.split(', ').map((l) => (CODES_DES_LANGUES[l] ? noms.of(CODES_DES_LANGUES[l]) : l)).join(textes.separateur));
    }],
    [new RegExp(`^Des voyages vers (.+), au départ ${DE}$`, 'u'), (t, ville, depart) => dire('voyagesVers', nom(t, ville!), lieu(t, depart!))],
    [new RegExp(`^Aucun voyage ouvert vers (.+) au départ ${DE}\\. Publiez le vôtre : c’est comme ça qu’on se trouve\\.$`, 'u'), (t, ville, depart) =>
      dire('aucunVoyageOuvert', ville === 'cette destination' ? dire('cetteDestination') : nom(t, ville!), lieu(t, depart!))],
    [/^Aucun trip ouvert ((?:de |d’|du |des ).+?) vers (.+)\. Créez le vôtre et publiez-le : c’est comme ça qu’on se trouve\.$/u, (t, depart, ville) =>
      dire('aucunTripOuvert', lieu(t, depart!), ville === 'cette destination' ? dire('cetteDestination') : nom(t, ville!))],
    [/^(\p{Nd}+) trips? ouverts?$/u, (_, n) => dire('tripsOuverts', n!)],
    [/^Valable jusqu’au (.+) · (\p{Nd}+) utilisations? restantes?$/u, (_, limite, n) => `${dire('valable', limite!)} · ${dire('utilisations', n!)}`],
    [/^([^,·]+), ([^,·]+)$/u, (t, ville, pays) =>
      (estUnPays(pays!) && t(pays!) ? dire('villeEtPays', nom(t, ville!), t(pays!)!) : null)],
    [new RegExp(`^(?:(.+), (.+)|(Destination à décider)) · (\\p{Nd}+) jours?(?: · (\\p{L}+))? · départ ${DE}$`, 'u'), (t, ville, pays, aDecider, n, m, depart) => {
      const mois = m ? moisSeul(m) : '';
      if (mois === null) return null;
      return [ville ? dire('villeEtPays', nom(t, ville), nom(t, pays!)) : nom(t, aDecider!), g.jours(n!), mois, g.auDepart(lieu(t, depart!))].filter(Boolean).join(' · ');
    }],
    [new RegExp(`^([^·]+?)(?: · (\\p{L}+))? · départ ${DE}$`, 'u'), (t, ville, m, depart) => {
      const mois = m ? moisSeul(m) : '';
      return mois === null ? null : [nom(t, ville!), mois, g.auDepart(lieu(t, depart!))].filter(Boolean).join(' · ');
    }],
    [/^(?:(Femme|Homme|Autre) · )?(\p{Nd}+) ans$/u, (t, genre, age) => `${genre ? `${nom(t, genre)} · ` : ''}${dire('ans', age!)}`],
    [/^(depuis )?(.+) · (\p{L}+) (\p{Nd}{4})$/u, (t, depuis, ou, m, a) => {
      const quandPart = moisEtAnnee(m!, a!);
      return quandPart && `${depuis ? dire('depuis', nom(t, ou!)) : nom(t, ou!)} · ${quandPart}`;
    }],

    // Infos pratiques, passeport, partage.
    [/^((?:\p{Nd}+(?: \([^)]+\))?)(?: · \p{Nd}+(?: \([^)]+\))?)*)$/u, (t, tout) => {
      const traduit = tout!.replace(/\(([^)]+)\)/gu, (entre, service: string) => {
        const dit = t(service) ?? t(service.charAt(0).toUpperCase() + service.slice(1));
        return dit ? `(${enPhrase(dit)})` : entre;
      });
      return traduit === tout ? null : traduit;
    }],
    [/^(Police touristique|Police|Ambulance|Pompiers) (\p{Nd}+)$/u, (t, service, numero) => `${nom(t, service!)} ${numero}`],
    [/^(.+) · (?:(aucun pays encore)|(\p{Nd}+) pays)$/u, (t, rang, aucun, n) => `${nom(t, rang!)} · ${aucun ? nom(t, aucun) : dire('pays', n!)}`],
    [/^Ce que les habitués de (.+) ont sur leur téléphone\.$/u, (t, ville) => dire('habitues', nom(t, ville!))],
    [/^Carte du monde : (\p{Nd}+) pays visités? — (.+)\.$/u, (t, n, pays) => dire('carteDuMonde', n!, chacun(t, pays!))],
    [/^Téléchargement de la carte de (.+)…$/u, (t, ville) => dire('telechargementCarte', nom(t, ville!))],
    [/^La carte de (.+) est sur cet appareil\.$/u, (t, ville) => dire('carteSurAppareil', nom(t, ville!))],
    [/^Progression vers (.+)$/u, (t, rang) => dire('progression', nom(t, rang!))],
    [/^, (?:(demain)|dans (\p{Nd}+) jours)$/u, (_, demain, n) => (demain ? dire('demain') : dire('dansJours', n!))],
    [/^Visa pour (.+)$/u, (t, ville) => dire('visaPour', nom(t, ville!))],
    [/^(.+) : le départ est dans (\p{Nd}+) semaines, et les délais se comptent souvent en semaines\.$/u, (t, demarche, n) => dire('delais', nom(t, demarche!), n!)],
    [/^((?:Vacances|Congé|Semaine|Pont) .+ \([^()]+\))$/u, (t, texte) => vacances(t, texte!)],
    [/^(.+) : plus de monde, et des prix souvent plus hauts\.$/u, (t, noms) => dire('plusDeMonde', noms!.split(' · ').map((n) => vacances(t, n) ?? n).join(' · '))],
    [/^(.+) \(déduite\)$/u, (t, zone) => dire('deduite', nom(t, zone!))],
    [/^(\p{Nd}+) jours(?:(, sans poser de congé)|, (\p{Nd}+) jours? à poser)$/u, (t, n, sans, aPoser) =>
      `${g.jours(n!)}${sans ? nom(t, sans) : `${textes.virgule}${dire('joursAPoser', aPoser!)}`}`],
    [/^, (\p{Nd}+) jours? à poser$/u, (_, n) => `${textes.virgule}${dire('joursAPoser', n!)}`],
    [/^Trouvé sur (une carte|TikTok|YouTube|Instagram|une page web|un texte)(?: : « (.+) »)?$/u, (_, source, titre) => {
      const ou = source === 'une carte' ? dire('uneCarte') : source === 'une page web' ? dire('unePageWeb') : source === 'un texte' ? dire('unTexte') : source!;
      return titre ? dire('trouveSurTitre', ou, titre) : dire('trouveSur', ou);
    }],
    [/^(?:(\p{Nd}+) épingles ajoutées|Épingle ajoutée) pour tout le groupe\.$/u, (_, n) => (n ? dire('epinglesAjoutees', n) : dire('epingleAjoutee'))],
    [/^Épingler (?:(\p{Nd}+) lieux|(ce lieu)|le lien seul)(?: · (.+))?$/u, (_, n, ce, voyage) =>
      `${n ? dire('epinglerLieux', n) : dire(ce ? 'epinglerCeLieu' : 'epinglerLeLien')}${voyage ? ` · ${voyage}` : ''}`],

    // Des dates écrites en français, venues d'un texte enregistré.
    [/^(\p{Nd}{1,2}) (\p{L}+)(?: (\p{Nd}{4}))?$/u, (_, j, m, a) => {
      const i = MOIS.indexOf(m!);
      return i < 0 ? null : date({ day: 'numeric', month: 'long', ...(a ? { year: 'numeric' } : {}) }, a ? nombreLu(a) : 2024, i, nombreLu(j!));
    }],
    [/^(lun|mar|mer|jeu|ven|sam|dim)\. (\p{Nd}{1,2}) (\p{L}+)\.?(?: (\p{Nd}{4}))?$/u, (_, j, n, m, a) => {
      const i = Math.max(MOIS_COURTS.indexOf(m!), MOIS.indexOf(m!));
      if (i < 0) return null;
      // Le 1er janvier 2024 est un lundi : le nom du jour vient de là, sans supposer l'année.
      const jour = date({ weekday: 'short' }, 2024, 0, 1 + JOURS_COURTS.indexOf(j!));
      return new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', calendar: 'gregory', weekday: 'short', day: 'numeric', month: 'short', ...(a ? { year: 'numeric' } : {}) })
        .formatToParts(Date.UTC(a ? nombreLu(a) : 2024, i, nombreLu(n!)))
        .map((partie) => (partie.type === 'weekday' ? jour : partie.value))
        .join('');
    }],

    // En dernier, ce qui se reconnaît à son contenu plus qu'à sa forme.
    [/^(.+), à (.+ (?:km|mi)) de (.+)\.$/u, (t, quoi, distance, ancre) => `${nom(t, quoi!)}${dire('aDistance', distance!, nom(t, ancre!))}`],
    [/^(.+) — Tripora$/u, (t, page) => { const dite = t(page!); return dite && `${dite} — Tripora`; }],
    [/^(.+?)\.$/u, (t, texte) => { const d = sejour(texte!) ?? climat(t, texte!); return d && clore(majuscule(d)); }],
    [/^(.+(?: et |, ).+)$/u, (t, tout) => {
      const mots = envies(t, tout!);
      if (!mots || mots.length < 2) return null;
      return tout!.includes(', ') && !tout!.includes(' et ') ? mots.map(majuscule).join(textes.separateur) : majuscule(liste(mots));
    }],
    // « Ascension et Victoire 1945 » : deux noms connus, réunis à la façon de la langue.
    [/^(.+?) et (.+)$/u, (t, a, b) => { const x = t(a!); const y = t(b!); return x && y && liste([x, y]); }],
    [/^· (.+)$/u, (t, quoi) => { const q = t(quoi!); return q && `· ${q}`; }],
    [/^(.+)$/u, (t, texte) => climat(t, texte!) ?? raison(t, texte!) ?? provenance(t, texte!) ?? ligneDeReservation(texte!)],
    [/^(.+ · .+)$/u, (t, ligne) => parMorceaux(t, ligne!)],
  ];
}
