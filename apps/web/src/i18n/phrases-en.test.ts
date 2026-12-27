import { describe, expect, it } from 'vitest';
import { normaliser, traduireCle } from './moteur';
import { MOTIFS, PHRASES } from './phrases-en';

/**
 * L'anglais, phrase par phrase : ce que les motifs composent, et surtout ce
 * qu'ils ne doivent pas toucher.
 *
 * Un motif trop large ne se voit pas dans le code : il traduit trois mots
 * d'une phrase qu'il n'a jamais vue et laisse le reste en français
 * (« « Qui owes quoi » est un calcul… »). Les phrases de la seconde liste sont
 * de vraies phrases de Tripora qui ont déjà pris ce chemin, ou qui le
 * prendraient au premier relâchement d'une expression régulière.
 */
const dictionnaire = { phrases: PHRASES, motifs: MOTIFS };
const anglais = (francais: string) => traduireCle(dictionnaire, normaliser(francais));

describe('l’anglais composé par les motifs', () => {
  it.each([
    ['Étape 2 sur 6', 'Step 2 of 6'],
    ['Départ de Paris', 'Leaving from Paris'],
    // Une épingle de la carte : ses deux moitiés sont connues.
    ['La valise — Point de vue', `${PHRASES['La valise']} — ${PHRASES['Point de vue']}`],
    ['Départ de Ubud Villas, 11:00 AM', 'Check-out from Ubud Villas, 11:00 AM'],
    ['3 virements suffisent, au lieu que chacun rembourse chacun.', '3 transfers are enough, instead of everyone paying everyone back.'],
    ['Léa doit €45.20 à Tom', 'Léa owes €45.20 to Tom'],
    ['Léa · Oct 3 · partagé à 3', 'Léa · Oct 3 · split 3 ways'],
    ['Lancé par Léa · un seul choix · 3 votants', 'Started by Léa · single choice · 3 voters'],
    ['Lancé par vous · un seul choix · vote secret · aucun vote', 'Started by you · single choice · secret vote · no votes'],
    [
      'Les résultats s’affichent pour tout le groupe, sans les noms. 4 personnes ont voté. Un vote secret clos ne peut plus être rouvert.',
      'The results will show for the whole group, without names. 4 people have voted. A closed secret vote can’t be reopened.',
    ],
    ['Femme · 28 ans', 'Woman · 28 years old'],
    ['Bali, Indonésie · 5 jours · octobre · départ de Paris', 'Bali, Indonesia · 5 days · October · leaving from Paris'],
    ['Booking.com · arrivée 2:00 PM → départ Fri, Oct 16 11:00 AM · 3 nuits', 'Booking.com · check-in 2:00 PM → check-out Fri, Oct 16 11:00 AM · 3 nights'],
    ['112 (pompiers) · 15 (ambulance)', '112 (fire) · 15 (ambulance)'],
    ['7 jours, avec une lessive sur place. Prévoyez-en une paire de plus si vous marchez beaucoup.', '7 days, with laundry on site. Pack an extra pair if you walk a lot.'],
    ['Prix vu il y a 3 jours (Aviasales)', 'Price seen 3 days ago (Aviasales)'],
    [
      'Cracovie obtient 86/100 : tient dans le budget (72 % de l\'enveloppe), 21 °C en journée, 12 °C la nuit, 3 jours de pluie dans le mois. En revanche : environ 3.5 h de trajet porte à porte.',
      'Kraków scores 86/100: within budget (72% of it), 21 °C by day, 12 °C at night, 3 rainy days in the month. On the other hand: about 3.5 h door to door.',
    ],
    [
      'Les rizières en terrasses de Tegallalang du carnet d’activités, compter 3 h, à 2.5 km de Ubud. Quelqu’un du groupe en a envie.',
      'The Tegallalang rice terraces, from the activity guide, allow 3 hr, 2.5 km from Ubud. Someone in the group wants to go.',
    ],
    [
      'Musée documenté par Wikipédia. Pas dans le même quartier que «\u00a0Lisbonne\u00a0» — comptez un trajet.',
      'Museum, documented on Wikipedia. Not in the same neighborhood as Lisbon — allow for travel.',
    ],
    ['Encore 3 pays pour devenir', '3 more countries to become'],
    ['Où partir en octobre ?', 'Where to go in October?'],
    ['Départ de France (tous les aéroports)', 'Leaving from France (all airports)'],
    // Les prépositions de `deLieu` et `aLieu` : le nom est retrouvé, puis traduit.
    ['Départ d’Alger', 'Leaving from Algiers'],
    ['Départ du Maroc (tous les aéroports)', 'Leaving from Morocco (all airports)'],
    ['Bali, Indonésie · 5 jours · octobre · départ d’Alger', 'Bali, Indonesia · 5 days · October · leaving from Algiers'],
    ['12 idées aux Maldives, classées selon les envies du groupe', '12 ideas in Maldives, ranked by the group’s wishes'],
    ['Vous partez au Caire et aux pyramides, à 2 400 km d’Alger', 'You’re off to Cairo and the pyramids, 2 400 km from Algiers'],
    // Le rappel de visa, traduit avant d'être confié au téléphone.
    ['Visa pour Lisbonne', 'Visa for Lisbon'],
    ['Vacances d’hiver (zone C)', 'Winter holidays (zone C)'],
    ['Vacances de printemps (zone A, B)', 'Spring holidays (zone A, B)'],
    [
      'Visa à demander au consulat : le départ est dans 6 semaines, et les délais se comptent souvent en semaines.',
      'Visa needed from the consulate: you leave in 6 weeks, and processing often takes weeks.',
    ],
    [
      'Aucun trip ouvert de chez vous vers cette destination. Créez le vôtre et publiez-le : c’est comme ça qu’on se trouve.',
      'No open trips from your area to this destination. Create yours and publish it: that’s how people find each other.',
    ],
    ['Tripora vous propose des destinations (Afrique, Asie)', 'Tripora suggests destinations (Africa, Asia)'],
    [
      'Tripora cherche seulement là : Amérique du Sud, Océanie. L’organisateur peut changer ce choix.',
      'Tripora only searches there: South America, Oceania. The organizer can change this choice.',
    ],
    ['Revoir les 12 destinations mises de côté', 'Bring back the 12 destinations set aside'],
  ])('%s', (francais, attendu) => {
    expect(anglais(francais)).toBe(attendu);
  });
});

describe('ce que les motifs laissent en français', () => {
  it.each([
    // Un motif « X doit Y à Z » sans montant.
    '« Qui doit quoi » est un calcul fait à partir de ce que le groupe a saisi, dans les devises indiquées et au taux du jour : une aide, pas un relevé bancaire.',
    // « Du … au … » sans date.
    'Du calcaire à trous, sept cents voies équipées, et l’un des meilleurs spots d’initiation au monde.',
    // Un verbe d'action suivi d'une phrase, pas d'un nom.
    'Descendre le Rhin à la nage',
    'Modifier la dépense',
    // « départ » sans heure ni date : pas une réservation.
    'Un départ de bonne heure, et la ville pour soi',
    // « jusqu’à » dans une phrase.
    'Ouvert jusqu’à minuit pour tout le monde',
  ])('%s', (francais) => {
    expect(anglais(francais)).toBeNull();
  });
});
