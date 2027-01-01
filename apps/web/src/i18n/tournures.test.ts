import { describe, expect, it } from 'vitest';
import { ACTIVITES, libelleActivite } from '@tripora/core/activites';
import { traduireCle, normaliser, type ModuleDeDictionnaire } from './moteur';
import { FRANCAIS, remplir, type Tournures } from './tournures';
import { chargerLeDictionnaire, traduireTexte } from './traductionAuRendu';
import type { Langue } from './langues';

/**
 * La parité des langues : ce que l'anglais sait dire, les douze autres le
 * disent aussi.
 *
 * Les phrases ci-dessous sont celles que l'application compose vraiment (le
 * programme, le classement, la météo, les prix relevés, les comptes, les trips
 * ouverts) : une par tournure. Aucune ne doit rester en français, dans aucune
 * langue. Une nouvelle phrase composée s'ajoute ici.
 */
const PHRASES_COMPOSEES = [
  'Départ de Paris (tous les aéroports)',
  'Départ de France (tous les aéroports)',
  '5 jours · au départ de France (tous les aéroports)',
  'Paris (tous les aéroports)',
  'Vol au départ de Lyon, le moins cher des aéroports comparés.',
  'Le vol le moins cher relevé part de Lyon : la recherche de vol part de là.',
  'Prix comparés au départ de : Paris, Lyon. Tripora retient le moins cher pour chaque destination.',
  'Tripora vous propose des destinations (Europe, Asie)',
  'Tripora cherche seulement là : Europe, Asie. L’organisateur peut changer ce choix.',
  'Le bilan du voyage à Lisbonne, en image',
  'Lisbonne · 5 jours à 4 personnes',
  'Vous et 2 autres en avez envie',
  'Vous et 1 autre en avez envie',
  '12 destinations étudiées sur 621 examinées. En tête : Lisbonne obtient 82/100 : bonne période pour cette destination. Les prix relevés portent leur date.',
  'Le jour 2 se passe dehors et s’annonce à la pluie ; Le jour 4 tient à l’abri et s’annonce au sec. Les échanger ?',
  '7 jours, 6 nuits',
  '12 activités, 8 repas, 2 soirées',
  '450 € par personne, 64 € par jour',
  '1 800 € dépensés',
  'Premier poste : nourriture (32 %)',
  'Premier poste : transport (32 %)',
  'Premier poste : hébergement (32 %)',
  'Premier poste : activités (32 %)',
  'Premier poste : shopping (32 %)',
  'Premier poste : divers (32 %)',
  'Le coup de cœur du groupe : La tour de Belém (3 sur 4)',
  'Le coup de cœur : La tour de Belém',
  'En train plutôt qu’en avion : 120 kg de CO₂e de moins par personne (8 fois moins).',
  'Monument du carnet d’activités, compter 1 h 30, à deux pas de Lisbonne.',
  'Monument du carnet d’activités, compter 1 h 30, à deux pas de «\u00a0Lisbonne\u00a0».',
  'Marché du carnet d’activités, compter 3 h, à 1,4 km de «\u00a0Lisbonne\u00a0». Quelqu’un du groupe en a envie.',
  'Musée du carnet d’activités, compter 2 h, à 3 km de Lisbonne.',
  'Plage du carnet d’activités, compter 5 h. La journée lui est consacrée.',
  'Musée documenté par Wikipédia. Pas dans le même quartier que Lisbonne — comptez un trajet.',
  'Musée documenté par Wikipédia. Pas dans le même quartier que «\u00a0Lisbonne\u00a0» — comptez un trajet.',
  'Musée relevé sur OpenStreetMap. Quelqu’un du groupe en a envie.',
  'Musée du carnet d’activités, compter 2 h. 3 personnes du groupe en ont envie.',
  'Votre première envie',
  'Réservé pour Vous, dont c’est la première envie',
  'Réservé pour Camille, dont c’est la première envie',
  'Gastronomie : une priorité du groupe',
  'Gastronomie : essentiel pour vous, et la ville est à 9/10.',
  'Gastronomie : vous en vouliez beaucoup, mais la ville n’est qu’à 4/10.',
  'Shopping : vous vouliez l’éviter, la ville est à 8/10.',
  'Arrivée à Hôtel Central, 14:00',
  'Nuit à Hôtel Central',
  'Départ de Hôtel Central, 11:00',
  'Sur Booking.com',
  'Lisbonne obtient 82/100 : tient dans le budget (71 % de l’enveloppe), bonne période pour cette destination. En revanche : offre limitée pour un séjour de 9 jours.',
  'Tient dans le budget (71 % de l’enveloppe)',
  'À surveiller : trajet 14/100.',
  'En tête de 4 points. Aucun avantage net sur les autres ; sa meilleure carte reste envies du groupe (68/100).',
  'Deuxième du classement, sans écart marquant avec les autres.',
  'T-shirts',
  'Hors budget pour au moins une personne du groupe',
  '24 °C en journée, 16 °C la nuit, 4 jours de pluie dans le mois',
  'De quoi remplir 7 jours largement',
  'Convient à tout le monde de la même façon',
  'Sur vos priorités : gastronomie 9/10, détente 7/10',
  '« Nom » : 80 caractères au plus.',
  '3 adresses',
  '1 code',
  '2 documents',
  '7 jours, avec une lessive sur place.',
  '7 jours, avec une lessive sur place. Prévoyez-en une paire de plus si vous marchez beaucoup.',
  'Il fera 28 °C le jour, 22 °C la nuit : prévoyez large.',
  '28 °C le jour, 22 °C la nuit : le premier jour de coup de soleil coûte les trois suivants.',
  '28 °C le jour, 22 °C la nuit : privilégiez le coton ou le lin, qui sèchent et ne collent pas.',
  '8 °C le jour, 2 °C la nuit, 10 jours de pluie dans le mois : un parapluie ne tient pas dans le vent, une capuche si.',
  '8 °C le jour, 2 °C la nuit. Trois couches fines tiennent plus chaud qu’un seul vêtement épais.',
  'Les prises y sont de type C, F : les chargeurs à fiche plate passent, pas les fiches rondes épaisses. Un adaptateur universel suffit pour tout le groupe.',
  'Les prises y sont de type G. Un adaptateur universel suffit pour tout le groupe.',
  'Lisbonne à 4',
  'départ de Paris',
  'vers Lisbonne',
  'en mai',
  'Un code vient d’être envoyé. Patientez 42 secondes avant d’en redemander un.',
  '2 documents gardés sur cet appareil (1,2 Mo) : ils s’ouvrent sans réseau.',
  'chez Monoprix. Vérifiez-le avant d’enregistrer.',
  '. Vérifiez-le avant d’enregistrer.',
  'Signalement envoyé, et Camille est bloqué·e. Merci : c’est comme ça que les trips ouverts restent sûrs.',
  'Signaler Camille',
  'Paris → Lisbonne en mai 2027. Tripora relève le prix chaque matin et vous prévient s’il baisse d’au moins 10 %.',
  'Prix suivi, Paris → Lisbonne en mai 2027.',
  'Transport : relevé hier sur Aviasales. Le reste est estimé à partir du niveau de confort choisi et du coût de la vie sur place.',
  'Relevé hier sur Aviasales',
  'Prix relevé le 8 sept. sur Aviasales, vendu par Kiwi, pour un départ le 12 oct.',
  'Relevé il y a 3 jours sur Aviasales · le reste est estimé.',
  'Tripora ne réserve rien : les prix affichés là-bas font foi, pas les nôtres. Et ne touche rien sur ces liens.',
  'Tripora ne réserve rien : les prix affichés là-bas font foi, pas les nôtres. Les liens marqués « lien partenaire » peuvent nous rapporter une commission si vous réservez — sans rien changer à votre prix, ni à l’ordre de cette liste.',
  '(lien partenaire) (s’ouvre dans un nouvel onglet)',
  '(s’ouvre dans un nouvel onglet)',
  'Prix vu hier (Aviasales)',
  'Prix vu il y a 3 jours',
  'Prix vu aujourd’hui',
  'Samedi et dimanche : prévoyez de quoi faire à l’abri. Prévision MET Norway, revue plusieurs fois par jour.',
  'Rien qui empêche de sortir sur la période annoncée. Prévision MET Norway, dernière connue, revue plusieurs fois par jour.',
  '12 mai : grand soleil, 24 °C le jour, 16 °C la nuit',
  '12 mai : pluie, 18 °C le jour, 12 °C la nuit, 4 mm de pluie, vent 20 km/h',
  'pluie, 18 °',
  '9 jours, sans poser de congé',
  '9 jours, 4 jours à poser',
  '3 réservations',
  '1 réservation',
  '2 sondages',
  '12 photos',
  '2 candidatures à lire',
  'Destinations — Tripora',
  'Payer Camille avec PayPal, montant rempli',
  '+6 h par rapport à votre heure.',
  '−1 h 30 par rapport à votre heure.',
  'Une nuit sans hébergement réservé, du 12 au 13 mai.',
  '3 nuits sans hébergement réservé, du 12 au 15 mai.',
  'Les lieux sont cherchés autour de Lisbonne.',
  'Recherche des lieux de Lisbonne…',
  'Rempli depuis le texte de l’e-mail : le nom, la date, le prix. Vérifiez avant d’enregistrer.',
  'Signalé par Camille le 12 mai · signalé·e par 2 personnes différentes',
  '2 h 30 aller-retour',
  '2 escales',
  '1 escale',
  'par personne, aller-retour · estimation Tripora',
  'par personne, aller-retour · ADEME, voiture thermique partagée à quatre',
  'Photo : Jean Dupont · CC BY-SA 4.0',
  'du voyage, pas sur le prix du billet. Montants estimés. Envies de 3 sur 4.',
  'du voyage, pas sur le prix du billet.',
  '4 voyageurs',
  'type C, F, 230 V',
  'Lisbonne · mai · départ de Paris',
  'Encore 12 caractères — l’organisateur en demande 40 au minimum.',
  'Mai : 24 °C en journée, 16 °C la nuit, 4 jours de pluie',
  'Juillet : 29 °C en journée, 19 °C la nuit, aucun jour de pluie',
  '4 jours de pluie',
  'On y parle portugais, anglais',
  'de cette envie, comblé',
  'Globe-trotter · 12 pays',
  'Paris → Lisbonne en mai 2027 :',
  '. Et 2 autres baisses.',
  'Carte du monde : 3 pays visités — Portugal, Italie, Espagne.',
  'Téléchargement de la carte de Lisbonne…',
  'Portugal · vols au départ de Paris (CDG, ORY)',
  'Portugal · aucun aéroport à proximité',
  'Lancé par vous · 3 votants',
  'Fait par Camille · avant 12 mai',
  'Lancé par Camille',
  'Les résultats s’affichent pour tout le groupe, sans les noms. 3 personnes ont voté. Un vote secret clos ne peut plus être rouvert.',
  'Les résultats s’affichent pour tout le groupe, sans les noms. Personne n’a encore voté. Un vote secret clos ne peut plus être rouvert.',
  'Option 2 : premier jour',
  'Des voyages vers Lisbonne, au départ de Paris',
  'Aucun voyage ouvert vers Lisbonne au départ de Paris. Publiez le vôtre : c’est comme ça qu’on se trouve.',
  '3 destinations en lice au départ de Paris',
  'Portugal · 450 € par personne',
  'Valable jusqu’au 12 mai · 3 utilisations restantes',
  'Gastronomie, Détente · 600 € max',
  'aucune envie marquée · 600 € max',
  'Lisbonne, Portugal · 5 jours · départ de Paris',
  'Destination à décider · 5 jours · départ de Paris',
  'Destination à décider · 5 jours · mai · départ de Paris',
  'Jour 2 — Culture et histoire',
  'Quelqu’un doit 12 € à Camille',
  '112 · 110 (police) · 118 (ambulance)',
  '2 réservations · 450 € déjà engagés',
  'Ouvrir Booking.com',
  'Modifier Hôtel Central',
  'Booking.com · arrivée 14 h → départ 16 juil. 12 h · 3 nuits',
  '3 personnes ont déjà rejoint : le nombre ne peut pas descendre en dessous, sinon les budgets et l’équité du classement se calculeraient sur un groupe qui n’existe pas.',
  '5 moments du séjour portent encore un titre générique. Tripora peut y poser des activités qui existent, chacune à son moment — le coucher du soleil le soir, l’excursion à la journée seule dans sa journée — avec son prix réel, et regroupées par quartier pour ne pas traverser la ville quatre fois.',
  'Un fichier pour Google Agenda, Apple ou Outlook, aux heures de Lisbonne.',
  'Pluie — plutôt à l’abri',
  'Photo de Camille',
  'Photo de un membre',
  '2 proposition(s) en attente',
  '3 virements suffisent, au lieu que chacun rembourse chacun.',
  'Le détail — 4 lignes',
  'Camille · 12 mai · partagé à 4',
  'Mot de passe (vide si le réseau est ouvert)',
  ', avec 3 personnes pour. Le calcul, lui, plaçait Lisbonne en tête : c’est le groupe qui décide.',
  'Partir à Lisbonne',
  '5 jours à partir du 12 mai',
  '5 jours, dates souples',
  '4 participants · tout le monde est là',
  '3 sur 4 · il manque 1 personne',
  'Trouvé sur TikTok : « Un café à Lisbonne »',
  'Trouvé sur une page web',
  '3 épingles ajoutées pour tout le groupe.',
  'Épingle ajoutée pour tout le groupe.',
  'Épingler 3 lieux · Trip 1',
  'Épingler ce lieu',
  'Progression vers Globe-trotter',
  ', demain',
  ', dans 3 jours',
  '2 s’en passeraient',
  'Visa pour Lisbonne',
  'En mai, d’habitude',
  'Ces jours-ci à Lisbonne',
  'Samedi et dimanche : prévoyez de quoi faire à l’abri.',
  'Prévision MET Norway, revue plusieurs fois par jour.',
  'Vacances d’hiver (zone A, C)',
  'Visa : le départ est dans 6 semaines, et les délais se comptent souvent en semaines.',
  'depuis Paris · mai 2027',
  'Femme · 32 ans',
  '4 personnes ont donné son avis. On voit combien ont gardé chaque idée, jamais qui.',
  'Aucun trip ouvert de Paris vers Lisbonne. Créez le vôtre et publiez-le : c’est comme ça qu’on se trouve.',
  '3 trips ouverts',
  'Lisbonne, Portugal · 5 jours · mai · départ de Paris',
  'Mon voyage à Lisbonne',
  'La carte de Lisbonne est sur cet appareil.',
  'Départ demain pour Lisbonne',
  'Départ à 14:30 · référence ABC123',
  'Portugal · LIS, OPO',
  'Lisbonne, Portugal',
  '2 personnes n’ont pas encore rejoint',
  'Répond à 86 % de vos envies. Ce qui manque : fête et vie nocturne.',
  'Répond à 60 % de vos envies. Ce qui manque : fête et vie nocturne, détente et gastronomie.',
  'Monter Dîner',
  'Descendre Dîner',
  'Retirer Dîner',
  'Arrivée, puis nature et paysages',
  'Culture et histoire, puis départ',
  'Culture et histoire et gastronomie',
  'Gastronomie, fête et vie nocturne',
  'Culture et histoire, gastronomie',
  'Détente et shopping',
  '12 activités, 8 repas',
  'La tour de Belém, à 3 km de Lisbonne.',
  '28 °C le jour, 22 °C la nuit, 10 jours de pluie dans le mois',
  '· Gastronomie',
  '27 décembre 2026',
  '27 décembre',
  'lun. 14 déc.',
  ', 4 jours à poser',
  '31 Std. 5 Min. aller-retour',
  '1 234 km · avion 2 h 15',
  '1 234 km · train 5 Std. 30 Min.',
  'Environ 4,5 h de trajet porte à porte',
  '85 min de trajet',
  'Le jour 2 se passe dehors et s’annonce à la tempête ; Le jour 3 tient à l’abri et s’annonce au sec. Les échanger ?',
  '1 document gardé sur cet appareil (120 ko) : il s’ouvre sans réseau.',
  '3 personnes en ont envie',
  'Londres → Lisbonne en juin 2027.',
  'Ascension et Victoire 1945',
  'Pompiers 113',
  'Musée du carnet d’activités, compter 2 jours. La journée lui est consacrée.',
];

const LANGUES_DES_TOURNURES = ['es', 'it', 'de', 'pt', 'nl', 'pl', 'tr', 'ru', 'ar', 'zh', 'ja', 'ko'] as const;
/** Combien de formes accorde chaque langue ; aucune pour celles qui n'accordent pas un nom avec un nombre. */
const FORMES: Partial<Record<(typeof LANGUES_DES_TOURNURES)[number], number>> = { pl: 3, ru: 3, ar: 4, tr: 0, zh: 0, ja: 0, ko: 0 };

const dictionnaires = import.meta.glob<ModuleDeDictionnaire>('./phrases-*.ts');
const tournures = import.meta.glob<{ TOURNURES: Tournures }>(['./tournures-*.ts']);

async function traducteurDe(langue: string) {
  const { PHRASES, MOTIFS } = await dictionnaires[`./phrases-${langue}.ts`]!();
  return (francais: string) => traduireCle({ phrases: PHRASES, motifs: MOTIFS }, normaliser(francais));
}
/** Les espaces insécables d'`Intl`, resserrés pour comparer. */
const simple = (texte: string | null) => texte?.replace(/\s+/gu, ' ') ?? null;

describe('les tournures de chaque langue', () => {
  it.each(LANGUES_DES_TOURNURES)('%s : les valeurs et les accords du modèle français', async (langue) => {
    const { TOURNURES } = await tournures[`./tournures-${langue}.ts`]!();
    const valeurs = (texte: string) => [...new Set([...texte.matchAll(/\{(\d)\}|\[(\d):/gu)].map((m) => m[1] ?? m[2]))].sort();
    for (const [cle, francais] of Object.entries(FRANCAIS)) {
      const texte = TOURNURES[cle as keyof Tournures];
      expect(valeurs(texte), `${langue} ${cle}`).toEqual(valeurs(francais));
      for (const [, formes] of texte.matchAll(/\[\d:([^\]]+)\]/gu)) {
        expect(formes!.split('|').length, `${langue} ${cle} : ${texte}`).toBe(FORMES[langue] ?? 2);
      }
    }
  });

  it.each(['en', ...LANGUES_DES_TOURNURES])('%s : aucune phrase composée ne reste en français', async (langue) => {
    const traduire = await traducteurDe(langue);
    const restees = PHRASES_COMPOSEES.filter((phrase) => traduire(phrase) === null)
      // Les mêmes mots en anglais : rien à traduire.
      .filter((phrase) => !(langue === 'en' && phrase === '112 · 110 (police) · 118 (ambulance)'));
    expect(restees).toEqual([]);
  }, 20_000);

  it.each(['en', ...LANGUES_DES_TOURNURES])('%s : chaque étiquette du carnet a son mot', async (langue) => {
    const traduire = await traducteurDe(langue);
    const etiquettes = [...new Set(ACTIVITES.map((activite) => libelleActivite(activite)))];
    expect(etiquettes.length).toBeGreaterThan(12);
    expect(etiquettes.filter((etiquette) => traduire(etiquette) === null)).toEqual([]);
  });

  it('accorde les nombres à la façon de chaque langue', () => {
    expect(['1', '3', '5', '22', '25'].map((n) => remplir('pl', '{0} [0:noc|noce|nocy]', [n]))).toEqual(['1 noc', '3 noce', '5 nocy', '22 noce', '25 nocy']);
    expect(['1', '21', '3', '11'].map((n) => remplir('ru', '{0} [0:день|дня|дней]', [n]))).toEqual(['1 день', '21 день', '3 дня', '11 дней']);
    // L'arabe a un duel, et son singulier revient au-delà de dix.
    expect(['1', '2', '7', '14'].map((n) => remplir('ar', '[0:ليلة واحدة|ليلتان|{0} ليالٍ|{0} ليلة]', [n]))).toEqual(['ليلة واحدة', 'ليلتان', '7 ليالٍ', '14 ليلة']);
  });

  it('ne double pas le point d’une abréviation', () => {
    expect(remplir('tr', 'Senin saatine göre {0}.', ['−1 sa. 30 dk.'])).toBe('Senin saatine göre −1 sa. 30 dk.');
    expect(remplir('fr', 'Attendez…', [])).toBe('Attendez…');
  });
});

describe('quelques phrases entières', () => {
  const programme = 'Musée du carnet d’activités, compter 1 h 30, à 3 km de Lisbonne.';
  it.each([
    ['es', programme, 'Museo, de la guía de actividades, calcula 1 h 30 min, a 3 km de Lisboa.'],
    // Le nom du lieu voisin arrive entre guillemets, un programme plus ancien n'en a pas.
    ['es', programme.replace('Lisbonne', '«\u00a0Lisbonne\u00a0»'), 'Museo, de la guía de actividades, calcula 1 h 30 min, a 3 km de Lisboa.'],
    ['es', 'Gastronomie, fête et vie nocturne', 'Gastronomía y fiesta y vida nocturna'],
    ['en', 'Culture et histoire, gastronomie', 'Culture and history and food'],
    ['de', 'De quoi souffler entre deux visites', 'Zeit zum Durchatmen zwischen zwei Besichtigungen'],
    ['de', 'Plage du carnet d’activités, compter 5 h. La journée lui est consacrée.', 'Strand, aus dem Aktivitätenführer, Dauer etwa 5 Std. Der ganze Tag gehört dieser Aktivität.'],
    ['ja', programme, '博物館、アクティビティガイドより、所要1 時間 30 分、リスボンから3 kmです。'],
    ['pl', 'en septembre', 'we wrześniu'],
    ['pl', 'en mai', 'w maju'],
    ['it', 'Vous et 1 autre en avez envie', 'Va a te e a un’altra persona'],
    ['ar', '7 jours, 2 nuits', '7 أيام، ليلتان'],
    // « ar-SA », « ar-EG » écrivent leurs propres chiffres : ils s'accordent aussi.
    ['ar', '٧ jours, ٢ nuits', '٧ أيام، ليلتان'],
    ['ar', '٢٢ activités, ٣ repas', '٢٢ نشاطًا، ٣ وجبات'],
    ['ar', 'Environ ٤٫٥ h de trajet porte à porte', 'نحو 4 س 30 د من الباب إلى الباب'],
    ['es', 'Ascension et Victoire 1945', 'Ascensión y Victoria de 1945'],
    ['en', 'Ascension et Victoire 1945', 'Ascension Day and Victory in Europe Day'],
    ['ru', 'Lisbonne obtient 82/100 : tient dans le budget (71 % de l’enveloppe), bonne période pour cette destination.', 'Лиссабон набирает 82/100: укладывается в бюджет (71% от него), хорошее время для этого направления.'],
    ['de', 'Transport : relevé hier sur Aviasales. Le reste est estimé à partir du niveau de confort choisi et du coût de la vie sur place.', 'Anreise: gestern bei Aviasales abgerufen. Der Rest wird anhand des gewählten Komfortniveaus und der Lebenshaltungskosten vor Ort geschätzt.'],
    // Un pays devant le prix, une heure derrière l'hôtel : chacun à sa place.
    ['ja', 'Portugal · 450 € par personne', 'ポルトガル · 1人あたり 450 €'],
    ['es', 'Départ de Hôtel Central, 11:00', 'Salida de Hôtel Central, 11:00'],
    ['es', 'Départ de France (tous les aéroports)', 'Salida desde Francia (todos los aeropuertos)'],
    ['de', '27 décembre', '27. Dezember'],
    ['en', '1 234 km · avion 2 hr 15 min', '1 234 km · plane 2 hr 15 min'],
    ['en', '31 hr 5 min aller-retour', '31 hr 5 min round trip'],
  ])('%s : « %s »', async (langue, francais, attendu) => {
    const traduire = await traducteurDe(langue);
    expect(simple(traduire(francais))).toBe(attendu);
  });

  it('écrit une ville et son pays dans l’ordre et la ponctuation de la langue', async () => {
    const attendu: Partial<Record<Langue, string>> = {
      de: 'Bangkok, Thailand',
      ar: 'بانكوك، تايلاند',
      ja: 'タイ・バンコク',
      zh: '泰国曼谷',
      ko: '태국 방콕',
    };
    for (const [langue, texte] of Object.entries(attendu) as [Langue, string][]) {
      await chargerLeDictionnaire(langue);
      expect(traduireTexte(langue, 'Bangkok, Thaïlande'), langue).toBe(texte);
    }
    // Une phrase coupée par une virgule n'est pas une ville et son pays.
    expect(traduireTexte('ja', 'Bangkok, et la suite')).toBeNull();
  });

  it('laisse en français ce qu’aucune règle ne sait lire', async () => {
    const traduire = await traducteurDe('es');
    expect(traduire('Une phrase tout à fait inconnue')).toBeNull();
    expect(traduire('Retirer la dernière ligne du tableau')).toBeNull();
  });
});
