import { MENTION_TOUT_LE_PAYS, nomDuLieu } from '@tripora/core';
import type { Motif, Traducteur } from './moteur';

/**
 * Les phrases que l'interface compose avec un nombre, un mois ou un nom
 * (« 12 jours en juillet », « Départ de Paris », « 7 idées à glisser ») :
 * les mêmes motifs pour toutes les langues, chacune ne fournissant que sa
 * grammaire — ses mois, ses pluriels, ses tournures.
 *
 * L'anglais garde ses propres motifs (`phrases-en.ts`), plus nombreux ; ce
 * module couvre ce qui se voit sur les écrans principaux. Une phrase qu'aucun
 * motif ne sait lire reste en français, entière.
 */
export interface Grammaire {
  /** Les mois en minuscules, par leur nom français. */
  mois: Readonly<Record<string, string>>;
  /** « 12 jours », avec l'accord de la langue. */
  jours: (n: string) => string;
  personnes: (n: string) => string;
  idees: (n: string) => string;
  lieux: (n: string) => string;
  depart: (lieu: string) => string;
  joursEnMois: (jours: string, mois: string) => string;
  /** « en juillet », avec le mois tel que l'écrit `mois`. */
  enMois: (mois: string) => string;
  auDepart: (lieu: string) => string;
  /** « France (tous les aéroports) », le pays déjà traduit. */
  tousLesAeroports: (pays: string) => string;
  /** « 12 jours pour 4 personnes ». */
  joursPour: (jours: string, personnes: string) => string;
  ideesAGlisser: (n: string) => string;
  ideesSurPlace: (n: string) => string;
  ideesAJuger: (n: string) => string;
  ideesA: (n: string, lieu: string) => string;
  lieuxSurLaCarte: (n: string, ville: string) => string;
  gardezLaCarte: (ville: string, taille: string) => string;
  drapeau: (pays: string) => string;
  jaiEnvie: string;
  sansMoi: string;
  vousPartez: (ville: string, distance: string, depart: string) => string;
  ilReste: (reste: string, prevu: string, personnes: string) => string;
  seulesLesEnvies: (a: string, b: string) => string;
  essentiel: string;
  transport: (source: string) => string;
  estimationTripora: string;
  prixNonDisponible: string;
  /** Les critères de la note, par leur nom français en minuscules. */
  criteres: Readonly<Record<string, string>>;
  /** Les arguments fixes du classement, par leur texte français en minuscules. */
  arguments: Readonly<Record<string, string>>;
  devance: (critere: string, note: string, moyenne: string) => string;
  coudeACoude: (critere: string, note: string) => string;
  plusChere: (ecart: string) => string;
  enTeteDe: (points: string) => string;
  /** Aucun avantage net : son meilleur critère, faute de mieux. */
  sansAvantage: (critere: string, note: string) => string;
  aSurveiller: (critere: string, note: string) => string;
  /** « deuxième du classement, sans écart marquant avec les autres » : le rang, en chiffre. */
  rangSansEcart: (rang: number) => string;
  /** Entre deux phrases, et à la fin : « . » par défaut, « 。 » en chinois et en japonais. */
  point?: string;
  /** « Découvrir à Bali », le titre de l'écran Découvrir. */
  decouvrir: (lieu: string) => string;
  /** « 12 lieux à voir », sur la carte. */
  lieuxAVoir: (n: string) => string;
  /** « Encore 3 pays pour devenir », suivi du nom du rang (en gras, à part). */
  encorePays: (n: string) => string;
  /** « Dernière mise à jour : 29 novembre 2026. », le mois par son nom français. */
  miseAJour: (jour: string, mois: string, annee: string) => string;
  /** « Épingler Bali entre potes », sur le bouton caché d'une ligne glissante. */
  epingler: (quoi: string) => string;
  supprimer: (quoi: string) => string;
  /** « Infos pratiques · Indonésie », le pays déjà traduit. */
  infosPratiques: (pays: string) => string;
  /** « Photo : Jean Dupont · CC BY-SA 4.0 », le crédit d'une photo de Commons. */
  photo: (credit: string) => string;
}

const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const minuscule = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Un lieu tel que l'écrit le français (« de Paris », « aux Maldives ») : son nom, traduit si connu. */
export function nomTraduit(g: Grammaire, t: Traducteur, expression: string): string {
  const nom = nomDuLieu(expression);
  if (!nom.endsWith(MENTION_TOUT_LE_PAYS)) return t(nom) ?? nom;
  const pays = nom.slice(0, -MENTION_TOUT_LE_PAYS.length);
  return g.tousLesAeroports(t(pays) ?? pays);
}

/**
 * Le complément d'un verbe (« Épingler Bali entre potes ») : traduit s'il est
 * connu, gardé tel quel si c'est un nom propre — un titre de voyage écrit par
 * la personne. Une suite française (« le lien seul ») n'est pas un nom propre :
 * la phrase reste alors entière, plutôt qu'à moitié traduite.
 */
export function complement(t: Traducteur, texte: string): string | null {
  return t(texte) ??
    (/^(?:le|la|les|un|une|des|du|de|ce|cet|cette|ces|mon|ma|mes|votre|vos|son|sa|ses|leur|leurs|sur|dans|avec|pour|à|au|aux|en|chez|par)\s/iu.test(texte) ||
    /^(?:l’|d’|l'|d')/iu.test(texte)
      ? null
      : texte);
}

/**
 * Les noms français des pays, pour ne traduire « Bali, Indonésie » que
 * lorsque la seconde moitié est bien un pays : une phrase quelconque coupée
 * par une virgule ne doit pas ressortir à moitié traduite.
 */
let paysFrancais: Set<string> | null = null;
function estUnPays(nom: string): boolean {
  if (!paysFrancais) {
    paysFrancais = new Set();
    const noms = new Intl.DisplayNames(['fr'], { type: 'region' });
    const lettres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (const a of lettres) {
      for (const b of lettres) {
        const n = noms.of(a + b);
        if (n && n !== a + b) paysFrancais.add(n);
      }
    }
  }
  return paysFrancais.has(nom);
}

function argument(g: Grammaire, morceau: string): string | null {
  const m = minuscule(morceau);
  if (g.arguments[m]) return g.arguments[m]!;
  let r: RegExpExecArray | null;
  if ((r = /^en tête de (\p{Nd}+) points?$/u.exec(m))) return g.enTeteDe(r[1]!);
  if ((r = /^la plus chère, (.+) au-dessus de la moins chère$/u.exec(m))) return g.plusChere(r[1]!);
  if ((r = /^elle devance le lot sur (.+) : (\p{Nd}+)\/100 contre (\p{Nd}+) en moyenne$/u.exec(m)) && g.criteres[r[1]!])
    return g.devance(g.criteres[r[1]!]!, r[2]!, r[3]!);
  if ((r = /^au coude à coude avec les autres, avec un léger avantage sur (.+) \((\p{Nd}+)\/100\)$/u.exec(m)) && g.criteres[r[1]!])
    return g.coudeACoude(g.criteres[r[1]!]!, r[2]!);
  if ((r = /^aucun avantage net sur les autres ; sa meilleure carte reste (.+) \((\p{Nd}+)\/100\)$/u.exec(m)) && g.criteres[r[1]!])
    return g.sansAvantage(g.criteres[r[1]!]!, r[2]!);
  if ((r = /^à surveiller : (.+) (\p{Nd}+)\/100$/u.exec(m)) && g.criteres[r[1]!])
    return g.aSurveiller(g.criteres[r[1]!]!, r[2]!);
  if ((r = /^(\p{L}+) du classement, sans écart marquant avec les autres$/u.exec(m)) && RANGS.includes(r[1]!))
    return g.rangSansEcart(RANGS.indexOf(r[1]!) + 1);
  return null;
}

/** Les rangs tels que les écrit `distinction.ts`, dans le cœur. */
const RANGS = ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième', 'dixième'];

export function motifsComposes(g: Grammaire): Motif[] {
  const lieu = (t: Traducteur, expression: string) => nomTraduit(g, t, expression);
  return [
    // « Départ de Paris », pas « Départ de l’hôtel, 11:00 » (l'heure de départ d'une réservation).
    [/^Départ ((?:de |d’|du |des )(?:(?!, \p{Nd}).)+)$/u, (t, depart) => g.depart(lieu(t, depart!))],
    [/^(\p{Nd}+) jours? · au départ ((?:de |d’|du |des ).+)$/u, (t, n, ville) => `${g.jours(n!)} · ${g.auDepart(lieu(t, ville!))}`],
    [/^· (.+) · (\p{Nd}+) jours? à (\p{Nd}+) personnes?$/u, (t, ville, j, n) =>
      `· ${t(ville!) ?? ville} · ${g.joursPour(g.jours(j!), g.personnes(n!))}`],
    [/^· (\p{Nd}+) jours? à (\p{Nd}+) personnes?$/u, (_, j, n) => `· ${g.joursPour(g.jours(j!), g.personnes(n!))}`],
    [/^(.+) · (\p{Nd}+) jours?$/u, (t, ville, n) => `${t(ville!) ?? ville} · ${g.jours(n!)}`],
    [/^(\p{Nd}+) jours? en (\p{L}+)$/u, (_, n, m) => (g.mois[m!] ? g.joursEnMois(g.jours(n!), g.mois[m!]!) : null)],
    [/^(\p{Nd}+) jours?$/u, (_, n) => g.jours(n!)],
    [/^(\p{Nd}+) personnes?$/u, (_, n) => g.personnes(n!)],
    // Les deux dates sont déjà écrites dans la langue (`resumeDuBrouillon.ts`).
    [/^(\p{Nd}+) jours? entre le (.+) et le (.+)$/u, (_, n, debut, fin) => `${g.jours(n!)} (${debut} – ${fin})`],
    [/^(\p{Nd}+) idées? à glisser$/u, (_, n) => g.ideesAGlisser(n!)],
    [/^(\p{Nd}+) idées? sur place$/u, (_, n) => g.ideesSurPlace(n!)],
    [/^(\p{Nd}+) idées? à juger d’un geste, et le classement du groupe$/u, (_, n) => g.ideesAJuger(n!)],
    [/^(\p{Nd}+) idées? ((?:à |au |aux |en |dans |sur ).+), classées selon les envies du groupe$/u, (t, n, ville) =>
      g.ideesA(n!, lieu(t, ville!))],
    [/^(\p{Nd}+) lieux? de (.+) (?:sont|est) posés? sur la carte, en petits points dorés\. Touchez-les pour les ouvrir\.$/u, (t, n, ville) =>
      g.lieuxSurLaCarte(n!, t(ville!) ?? ville!)],
    [/^Gardez la carte de (.+) sur cet appareil : les rues, les plages et les lieux du programme restent consultables sans réseau, à l’arrivée comme en itinérance\. Environ (.+), à télécharger de préférence en wifi\.$/u,
      (t, ville, taille) => g.gardezLaCarte(t(ville!) ?? ville!, taille!)],
    [/^Découvrir ((?:à |au |aux |en |dans |sur ).+)$/u, (t, ville) => g.decouvrir(lieu(t, ville!))],
    [/^(\p{Nd}+) lieux? à voir$/u, (_, n) => g.lieuxAVoir(n!)],
    [/^Encore (un|\p{Nd}+) pays pour devenir$/u, (_, n) => g.encorePays(n === 'un' ? '1' : n!)],
    [/^Dernière mise à jour : (\p{Nd}{1,2})(?:er)? (\p{L}+) (\p{Nd}{4})\.$/u, (_, j, m, a) =>
      (g.mois[m!] ? g.miseAJour(j!, m!, a!) : null)],
    [/^Épingler (?!\p{Nd}+ lieux)(.+)$/u, (t, quoi) => { const c = complement(t, quoi!); return c && g.epingler(c); }],
    [/^Supprimer (.+)$/u, (t, quoi) => { const c = complement(t, quoi!); return c && g.supprimer(c); }],
    [/^Infos pratiques · (.+)$/u, (t, pays) => (estUnPays(pays!) && t(pays!) ? g.infosPratiques(t(pays!)!) : null)],
    [/^Photo : (.+)$/u, (_, credit) => g.photo(credit!)],
    // Une distance et un pays, une ville et son pays : seuls les noms changent.
    [/^(.+ (?:km|mi)) · (.+)$/u, (t, distance, pays) => (estUnPays(pays!) && t(pays!) ? `${distance} · ${t(pays!)}` : null)],
    [/^([^,]+), ([^,]+)$/u, (t, ville, pays) => (estUnPays(pays!) && t(pays!) ? `${t(ville!) ?? ville}, ${t(pays!)}` : null)],
    [/^Drapeau : (.+)$/u, (t, pays) => (t(pays!) ? g.drapeau(t(pays!)!) : null)],
    [/^(J’ai envie|Sans moi) : (.+)$/u, (t, choix, quoi) => `${choix === 'Sans moi' ? g.sansMoi : g.jaiEnvie}: ${t(quoi!) ?? quoi}`],
    [/^Vous partez ((?:à |au |aux |en |dans |sur ).+?), à (.+ (?:km|mi)) ((?:de |d’|du |des ).+)$/u, (t, ville, distance, depart) =>
      g.vousPartez(lieu(t, ville!), distance!, lieu(t, depart!))],
    [/^Il reste (.+) sur les (.+) prévus pour (\p{Nd}+) personnes?\.$/u, (_, reste, prevu, n) => g.ilReste(reste!, prevu!, g.personnes(n!))],
    [/^Seules les envies de (\p{Nd}+) personnes? sur (\p{Nd}+) sont prises en compte\. Le classement changera quand les autres auront répondu\.$/u,
      (_, a, b) => g.seulesLesEnvies(a!, b!)],
    [/^Transport : (estimation Tripora|prix non disponible)\. Le reste est estimé à partir du niveau de confort choisi et du coût de la vie sur place\.$/u,
      (_, source) => g.transport(source === 'prix non disponible' ? g.prixNonDisponible : g.estimationTripora)],
    [/^(\p{Nd}+) (.+?)( \(essentiel\))?$/u, (t, n, quoi, essentiel) => {
      // « 27 décembre » est une date, pas vingt-sept décembres : `tournures.ts` l'écrit.
      if (g.mois[quoi!]) return null;
      const traduit = t(quoi!);
      return traduit ? `${n} ${traduit}${essentiel ? ` (${g.essentiel})` : ''}` : null;
    }],
    [/^(.+) \(essentiel\)$/u, (t, quoi) => {
      const traduit = t(quoi!);
      return traduit ? `${traduit} (${g.essentiel})` : null;
    }],
    // Les explications du classement : des morceaux reliés par des points.
    [/^(.+)\.$/u, (_, phrase) => {
      const morceaux = phrase!.split('. ').map((morceau) => argument(g, morceau));
      if (morceaux.some((m) => m === null)) return null;
      const point = g.point ?? '. ';
      return `${morceaux.map((m) => majuscule(m!)).join(point)}${point.trim()}`;
    }],
  ];
}
