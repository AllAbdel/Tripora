import { resolve } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { extraire, fichiers, formesPlausibles, refusDeLaBase, sansDoublons, type Entree } from '../../scripts/extraction';
import { LANGUES } from './langues';
import { chargerLeCarnet, chargerLeDictionnaire, traduireTexte } from './traductionAuRendu';

/**
 * Tout texte français du code a sa traduction dans chaque langue.
 *
 * Les autres tests regardent ce que le moteur écrit ; celui-ci lit le code. Une
 * aide sous un champ, un `aria-label`, un refus de la base : écrits en français
 * sans traduction, ils ne se voyaient qu'en ouvrant le bon écran dans la bonne
 * langue. « Bonjour {prénom} » est resté français partout pendant des mois.
 *
 * Quand il échoue :
 *  - traduire la phrase dans chaque `phrases-<code>.ts`, ou par une tournure si
 *    elle contient une valeur (voir docs/TRADUCTIONS.md) ;
 *  - si elle se compose à l'écran, écrire sa forme finale dans `FORMES_REELLES` ;
 *  - si elle ne s'affiche jamais, la ranger dans `JAMAIS_AFFICHE`, avec sa raison.
 */
const RACINE = resolve(import.meta.dirname, '../../../..');

/** Les fichiers vérifiés ailleurs, ou qui n'écrivent rien pour l'écran. */
const AILLEURS = [
  // Les noms, les activités, les régions, les jours fériés : `carnets.test.ts`, `calendrier.test.ts`, `avisTraduits.test.ts`.
  /core\/src\/catalog\//u,
  /core\/src\/(?:vacances-du-monde|conges)\.ts$/u,
  /lib\/departsConnus\.ts$/u,
  // Les faits envoyés à l'IA pour qu'elle explique un classement.
  /lib\/explication\.ts$/u,
  // La page de retour de Google : autonome, en français ou en anglais, affichée une seconde.
  /src\/retour-app\.ts$/u,
];

/** Ce qui ressemble à un texte sans jamais s'afficher tel quel, par raison. */
const JAMAIS_AFFICHE: Readonly<Record<string, readonly (string | RegExp)[]>> = {
  'une touche, une police, un sélecteur, un tracé, une classe': [
    'Escape', 'Enter', 'Backspace', /^'(?:Inter Tight|Fraunces)', /u, /^a\[href\], /u, /^<(?:svg|span) /u, /^M\{1\} /u, /^calc\(/u, /^\{1\} bg-/u,
  ],
  'une erreur de programmation ou de stockage': [
    'useAuth doit être utilisé dans un AuthProvider', 'IndexedDB indisponible', 'Avis aux voyageurs indisponibles', 'crédits absents',
    'Élément racine introuvable', 'Centroïde impossible : aucun point', /^Wikimedia HTTP /u,
    /^(?:Un montant doit être un nombre entier|Impossible d'additionner|Nombre de parts invalide|Taux de change invalide|Montant illisible) ?/u,
    /^Les soldes ne s'équilibrent pas /u,
  ],
  'ce que le serveur répond en anglais, lu pour le dire autrement': [
    'rate limit', 'too many', 'signups not allowed', 'user not found', 'error sending', 'not authorized', 'already been registered',
    'already registered', 'already linked', 'identity is already linked', 'manual linking', 'recognizing text', 'Artist',
  ],
  'une liste de colonnes, un en-tête de fichier, un choix interne': ['id, climate', 'discussion, depenses, decisions, groupe', /^PRODID:/u, 'd’abord'],
  'écrit seulement quand Tripora se lit en français (ailleurs, Intl écrit la période)': ['du {1} au {2}'],
  'un nom propre, le même partout': [
    'Edg', 'Firefox', 'Chrome', /^Safari /u, 'Instagram', 'Supabase', 'Paris (eu-west-3)', 'Cloudflare Pages', 'Vercel', 'Open Government Licence v3.0',
    'Data: OpenVan.camp', 'Klook', 'Tiqets', 'Go City', 'Welcome Pickups', 'Kiwitaxi', 'Intui', 'Auto Europe', 'Localrent', 'Airalo', 'Yesim', 'Saily',
    'Drimsim', 'Radical Storage', 'Compensair', 'Agoda', 'Expedia', 'Vrbo / Abritel', 'Viator', 'Civitatis', 'Musement', 'Trainline', 'SNCF Connect',
    '© {1} Tripora',
  ],
  'une unité, traduite par `formatNombre` et ses voisines': [
    '{1} in', '{1} mm', '{1} mph', '{1} km/h', '{1} Ko', '{1} Mo', '{1} h', '{1} min', '{1} h {2}', '{1} t', '{1} kg',
  ],
};
const jamaisAffiche = Object.values(JAMAIS_AFFICHE).flat();

/** Les phrases composées, telles qu'elles s'affichent : leurs morceaux seuls ne disent rien. */
const FORMES_REELLES: readonly string[] = [
  // L'accueil, les listes et les pieds de page.
  'Bonjour Karim', 'Bonjour Camille D.', 'Bonjour Voyageur', 'Paris → Bali en juillet 2027 :', '. Et 2 autres baisses.', '. Et 1 autre baisse.',
  'Changer : je pars de', 'Changer : je vais à', 'Où partir en mai ?', 'Toutes les idées pour mai', 'Dernière mise à jour : 12 mai 2026.',
  '© 2026 Tripora · Données de voyage hébergées à Paris · Aucun cookie publicitaire',
  // Le départ, le trajet et la destination.
  'vols au départ de Lyon (LYS, GNB)', 'Vol au départ de Lyon, le moins cher des aéroports comparés.',
  'Le vol le moins cher relevé part de Lyon : la recherche de vol part de là.', '1 450 km à vol d’oiseau', '1 450 km à vol d’oiseau · sans escale',
  '1 450 km à vol d’oiseau · 1 escale', '1 450 km à vol d’oiseau · 2 escales', '5 jours · au départ de Lyon',
  'Vous partez à Lisbonne, à 1 450 km de Lyon', '6 destinations en lice au départ de Lyon', '1 destination en lice au départ de Lyon',
  // Les réservations et le coffre.
  'Rempli depuis le fichier de calendrier : le nom, la date, l’heure. Vérifiez avant d’enregistrer.',
  'Rempli depuis les données de réservation cachées dans l’e-mail : la fin, l’adresse, la référence, le lien et le prix. Vérifiez avant d’enregistrer.',
  'Une nuit sans hébergement réservé, 12 mai.', '3 nuits sans hébergement réservé, 12–15 mai.', '12 MB sur 50 MB',
  'Arrivée : Hôtel Lisboa', 'Départ : Hôtel Lisboa', 'Réservation n° ABC123', 'Budget indicatif : 45 €',
  // La météo et le climat.
  'lundi 12 mai : ciel dégagé, 28 °C le jour, 18 °C la nuit', 'lundi 12 mai : pluie, 28 °C le jour, 18 °C la nuit, 2 mm de pluie, vent 12 km/h',
  'mai : 18 °C en journée, 9 °C la nuit, 12 jours de pluie', 'mai : 18 °C en journée, 9 °C la nuit, aucun jour de pluie',
  'pluie, 18 °', 'pluie, 18 ° — plutôt à l’abri', 'Prévision MET Norway, dernière connue, revue plusieurs fois par jour.', '+6 h par rapport à votre heure.', '−1 h 30 par rapport à votre heure.',
  'En mai, d’habitude', '28 °C en journée, 18 °C la nuit, 3 jours de pluie dans le mois',
  // Le budget et les tickets.
  'chez Carrefour. Vérifiez-le avant d’enregistrer.', '· Bali · 5 jours à 4 personnes', '2 virements suffisent, au lieu que chacun rembourse chacun.',
  'Karim · 12 mai · partagé à 3', '1 € = 36,50 THB · taux BCE du 12 mai', 'Gastronomie, Détente · 450 € max',
  // Partir avec d'autres.
  'Aucun trip ouvert de Lyon vers Lisbonne. Créez le vôtre et publiez-le : c’est comme ça qu’on se trouve.',
  'Des voyages vers Lisbonne, au départ de Lyon', 'Aucun voyage ouvert vers Lisbonne au départ de Lyon. Publiez le vôtre : c’est comme ça qu’on se trouve.',
  'On y parle français, coréen, néerlandais', 'Signalement envoyé. Merci : c’est comme ça que les trips ouverts restent sûrs.',
  'Signalement envoyé, et Karim est bloqué·e. Merci : c’est comme ça que les trips ouverts restent sûrs.',
  // Le groupe et les sondages.
  '3 personnes ont déjà rejoint : le nombre ne peut pas descendre en dessous, sinon les budgets et l’équité du classement se calculeraient sur un groupe qui n’existe pas.',
  ', avec 3 personnes pour. Le calcul, lui, plaçait Lisbonne en tête : c’est le groupe qui décide.', ', avec 1 personne pour.',
  '1 moment du séjour porte encore un titre générique. Tripora peut y poser des activités qui existent, chacune à son moment — le coucher du soleil le soir, l’excursion à la journée seule dans sa journée — avec son prix réel, et regroupées par quartier pour ne pas traverser la ville quatre fois.',
  'Lancé par Karim · un seul choix · 3 votants', 'Option 1', 'Option 1 : premier jour', 'Option 2 : dernier jour', 'Nouvelle option : lien', 'Nouvelle option : nom (facultatif)', 'Retirer : Option 1',
  'Les résultats s’affichent pour tout le groupe, sans les noms. 1 personne a voté. Un vote secret clos ne peut plus être rouvert.',
  'Pour vous · en retard, prévu 12 mai', 'Pour Karim · avant 12 mai', 'Vous êtes déjà 4, organisateur compris.',
  // Les pistes partagées.
  'Trouvé sur TikTok : « Dix plages »', 'Trouvé sur TikTok', 'Trouvé sur Instagram', 'Trouvé sur une carte', 'Trouvé sur une page web', 'Trouvé sur un texte',
  'Les lieux sont cherchés autour de Lisbonne.', '12 idées à Lisbonne, classées selon les envies du groupe', 'Découvrir à Lisbonne', 'Recherche des lieux de Lisbonne…',
  '3 épingles ajoutées pour tout le groupe.', 'Épingle ajoutée pour tout le groupe.',
  // Le passeport et le bilan.
  'Encore un pays pour devenir', 'Encore 3 pays pour devenir', 'km parcourus', ', dans 3 jours',
  '24 000 km aller-retour, 61 % du tour de la Terre', '41 000 km aller-retour, le tour de la Terre', '90 000 km aller-retour, 2,5 fois le tour de la Terre',
  '8 activités, 5 repas, 1 soirée', '450 € par personne, 90 € par jour', '450 € dépensés, 90 € par jour',
  'En train plutôt qu’en avion : 250 kg de CO₂e de moins par personne (12 fois moins).',
  // Les prix relevés.
  'Prix vu il y a 3 jours (Aviasales)', 'Prix vu le 12 mai', 'Relevé il y a 3 jours sur Aviasales', 'Relevé hier sur une source datée',
  'Prix relevé aujourd’hui sur Aviasales, vendu par Kiwi, pour un aller le 12 mai et un retour le 19 mai.', 'Prix relevé hier sur Aviasales, pour un départ le 12 mai.',
  // Le classement.
  'du voyage, pas sur le prix du billet. Montants estimés. Envies de 2 sur 4.', 'Répond à 62 % de vos envies. Ce qui manque : fête et vie nocturne, détente et gastronomie.',
  'Essayez d’élargir le budget, la période ou la durée, ou choisissez d’autres continents. Avec très peu de temps et très peu de budget, il ne reste parfois rien d’honnête à proposer.',
  'Lisbonne obtient 82/100 : tient dans le budget (71 % de l’enveloppe), bonne période pour cette destination.',
  'Lisbonne obtient 54/100 : tient dans le budget (71 % de l’enveloppe), assez d’activités pour 5 jours. En revanche : 12 °C en journée, 4 °C la nuit, 18 jours de pluie dans le mois.',
  '6 destinations étudiées sur 621 examinées. En tête : Lisbonne obtient 82/100 : tient dans le budget (71 % de l’enveloppe), bonne période pour cette destination. Les prix relevés portent leur date.',
  'Gastronomie : essentiel pour vous, et la ville est à 9/10.', 'Nature : vous en vouliez beaucoup, la ville est à 6/10.', 'Détente : vous en vouliez un peu, mais la ville n’est qu’à 3/10.',
  'Sur vos priorités : gastronomie 8/10, culture et histoire 9/10',
  // La valise.
  '5 jours, avec une lessive sur place.', '5 jours, avec une lessive sur place. Prévoyez-en une paire de plus si vous marchez beaucoup.',
  'Il fera 28 °C le jour, 18 °C la nuit : prévoyez large.', '28 °C le jour, 18 °C la nuit : le premier jour de coup de soleil coûte les trois suivants.',
  '28 °C le jour, 18 °C la nuit : privilégiez le coton ou le lin, qui sèchent et ne collent pas.', '18 °C le jour, 8 °C la nuit : ils servent de première couche.',
  '8 °C le jour, 1 °C la nuit. Trois couches fines tiennent plus chaud qu’un seul vêtement épais.',
  '18 °C le jour, 8 °C la nuit, 12 jours de pluie dans le mois : un parapluie ne tient pas dans le vent, une capuche si.',
  // Le programme.
  'Arrivée, puis gastronomie et détente', 'Gastronomie, culture et histoire, puis départ',
  'Musée du carnet d’activités, compter 2 h. La journée lui est consacrée.', 'Musée documenté par Wikipédia, à deux pas de « Le Colisée ». Quelqu’un du groupe en a envie.',
  'Musée relevé sur OpenStreetMap, à 1,2 km de « Le Colisée ». 3 personnes du groupe en ont envie.',
  'Musée du carnet d’activités, compter 1 h 30. Pas dans le même quartier que « Le Colisée » — comptez un trajet.',
  'Un fichier pour Google Agenda, Apple ou Outlook, aux heures de Lisbonne.',
  'Le jour 2 se passe dehors et s’annonce à la tempête ; Le jour 4 tient à l’abri et s’annonce au sec. Les échanger ?',
  'Le jour 2 se passe dehors et s’annonce à la pluie ; Le jour 4 tient à l’abri et s’annonce au sec. Les échanger ?', 'on roule à gauche', 'on roule à droite',
];

/** La phrase à trous fait-elle partie d'une forme réelle ? Ses espaces de bord appartiennent aux voisins. */
function estIllustree({ texte }: Entree): boolean {
  const motif = new RegExp(texte.split(/\{\d+\}/u).map((morceau) => morceau.trim().replace(/[\\^$.*+?()[\]{}|/]/gu, '\\$&')).join('.*?'), 'u');
  return FORMES_REELLES.some((forme) => motif.test(forme));
}

const entrees = sansDoublons([
  ...[resolve(RACINE, 'apps/web/src'), resolve(RACINE, 'packages/core/src')].flatMap((dossier) =>
    fichiers(dossier).filter((chemin) => !AILLEURS.some((motif) => motif.test(chemin))).flatMap((chemin) => extraire(chemin, RACINE)),
  ),
  ...refusDeLaBase(resolve(RACINE, 'supabase/migrations'), RACINE),
]).filter(({ texte }) => !jamaisAffiche.some((exception) => (typeof exception === 'string' ? exception === texte : exception.test(texte))));

const dit = ({ texte, fichier, ligne }: Entree) => `${fichier}:${ligne} ${texte}`;

describe('les textes du code', () => {
  it('sont bien lus : assez de phrases, dans l’application, le cœur et la base', () => {
    expect(entrees.length).toBeGreaterThan(2_000);
    for (const dossier of ['apps/web/src/routes/', 'packages/core/src/', 'supabase/migrations/']) {
      expect(entrees.some(({ fichier }) => fichier.startsWith(dossier)), dossier).toBe(true);
    }
  });

  describe.each(LANGUES.map((fiche) => fiche.code).filter((code) => code !== 'fr'))('en %s', (langue) => {
    beforeAll(async () => {
      await chargerLeDictionnaire(langue);
      await chargerLeCarnet(langue);
    });

    it('aucun texte ne reste en français', () => {
      const restes = entrees.filter(({ nature }) => nature !== 'phrase').filter((entree) => !estIllustree(entree) && !formesPlausibles(entree).some((forme) => traduireTexte(langue, forme) !== null));
      expect(restes.map(dit)).toEqual([]);
    });

    it('aucune phrase composée non plus', () => {
      expect(FORMES_REELLES.filter((forme) => traduireTexte(langue, forme) === null)).toEqual([]);
      const restes = entrees.filter(({ nature }) => nature === 'phrase').filter((entree) => !estIllustree(entree) && !formesPlausibles(entree).some((forme) => traduireTexte(langue, forme) !== null));
      expect(restes.map(dit)).toEqual([]);
    });
  });
});
