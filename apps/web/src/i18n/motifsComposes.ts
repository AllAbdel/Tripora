import { nomDuLieu } from '@tripora/core';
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
  auDepart: (lieu: string) => string;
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
function lieu(t: Traducteur, expression: string): string {
  const nom = nomDuLieu(expression);
  return t(nom) ?? nom;
}

/**
 * Le complément d'un verbe (« Épingler Bali entre potes ») : traduit s'il est
 * connu, gardé tel quel si c'est un nom propre — un titre de voyage écrit par
 * la personne. Une suite française (« le lien seul ») n'est pas un nom propre :
 * la phrase reste alors entière, plutôt qu'à moitié traduite.
 */
function complement(t: Traducteur, texte: string): string | null {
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
  if ((r = /^en tête de (\d+) points?$/u.exec(m))) return g.enTeteDe(r[1]!);
  if ((r = /^la plus chère, (.+) au-dessus de la moins chère$/u.exec(m))) return g.plusChere(r[1]!);
  if ((r = /^elle devance le lot sur (.+) : (\d+)\/100 contre (\d+) en moyenne$/u.exec(m)) && g.criteres[r[1]!])
    return g.devance(g.criteres[r[1]!]!, r[2]!, r[3]!);
  if ((r = /^au coude à coude avec les autres, avec un léger avantage sur (.+) \((\d+)\/100\)$/u.exec(m)) && g.criteres[r[1]!])
    return g.coudeACoude(g.criteres[r[1]!]!, r[2]!);
  return null;
}

export function motifsComposes(g: Grammaire): Motif[] {
  return [
    [/^Départ ((?:de |d’|du |des ).+)$/u, (t, depart) => g.depart(lieu(t, depart!))],
    [/^(\d+) jours? · au départ ((?:de |d’|du |des ).+)$/u, (t, n, ville) => `${g.jours(n!)} · ${g.auDepart(lieu(t, ville!))}`],
    [/^· (.+) · (\d+) jours? à (\d+) personnes?$/u, (t, ville, j, n) =>
      `· ${t(ville!) ?? ville} · ${g.joursPour(g.jours(j!), g.personnes(n!))}`],
    [/^· (\d+) jours? à (\d+) personnes?$/u, (_, j, n) => `· ${g.joursPour(g.jours(j!), g.personnes(n!))}`],
    [/^(.+) · (\d+) jours?$/u, (t, ville, n) => `${t(ville!) ?? ville} · ${g.jours(n!)}`],
    [/^(\d+) jours? en (\p{L}+)$/u, (_, n, m) => (g.mois[m!] ? g.joursEnMois(g.jours(n!), g.mois[m!]!) : null)],
    [/^(\d+) jours?$/u, (_, n) => g.jours(n!)],
    [/^(\d+) personnes?$/u, (_, n) => g.personnes(n!)],
    // Les deux dates sont déjà écrites dans la langue (`resumeDuBrouillon.ts`).
    [/^(\d+) jours? entre le (.+) et le (.+)$/u, (_, n, debut, fin) => `${g.jours(n!)} (${debut} – ${fin})`],
    [/^(\d+) idées? à glisser$/u, (_, n) => g.ideesAGlisser(n!)],
    [/^(\d+) idées? sur place$/u, (_, n) => g.ideesSurPlace(n!)],
    [/^(\d+) idées? à juger d’un geste, et le classement du groupe$/u, (_, n) => g.ideesAJuger(n!)],
    [/^(\d+) idées? ((?:à |au |aux |en |dans |sur ).+), classées selon les envies du groupe$/u, (t, n, ville) =>
      g.ideesA(n!, lieu(t, ville!))],
    [/^(\d+) lieux? de (.+) (?:sont|est) posés? sur la carte, en petits points dorés\. Touchez-les pour les ouvrir\.$/u, (t, n, ville) =>
      g.lieuxSurLaCarte(n!, t(ville!) ?? ville!)],
    [/^Gardez la carte de (.+) sur cet appareil : les rues, les plages et les lieux du programme restent consultables sans réseau, à l’arrivée comme en itinérance\. Environ (.+), à télécharger de préférence en wifi\.$/u,
      (t, ville, taille) => g.gardezLaCarte(t(ville!) ?? ville!, taille!)],
    [/^Découvrir ((?:à |au |aux |en |dans |sur ).+)$/u, (t, ville) => g.decouvrir(lieu(t, ville!))],
    [/^(\d+) lieux? à voir$/u, (_, n) => g.lieuxAVoir(n!)],
    [/^Encore (un|\d+) pays pour devenir$/u, (_, n) => g.encorePays(n === 'un' ? '1' : n!)],
    [/^Dernière mise à jour : (\d{1,2})(?:er)? (\p{L}+) (\d{4})\.$/u, (_, j, m, a) =>
      (g.mois[m!] ? g.miseAJour(j!, m!, a!) : null)],
    [/^Épingler (.+)$/u, (t, quoi) => { const c = complement(t, quoi!); return c && g.epingler(c); }],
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
    [/^Il reste (.+) sur les (.+) prévus pour (\d+) personnes?\.$/u, (_, reste, prevu, n) => g.ilReste(reste!, prevu!, g.personnes(n!))],
    [/^Seules les envies de (\d+) personnes? sur (\d+) sont prises en compte\. Le classement changera quand les autres auront répondu\.$/u,
      (_, a, b) => g.seulesLesEnvies(a!, b!)],
    [/^Transport : (estimation Tripora|prix non disponible)\. Le reste est estimé à partir du niveau de confort choisi et du coût de la vie sur place\.$/u,
      (_, source) => g.transport(source === 'prix non disponible' ? g.prixNonDisponible : g.estimationTripora)],
    [/^(\d+) (.+?)( \(essentiel\))?$/u, (t, n, quoi, essentiel) => {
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
      return `${morceaux.map((m) => majuscule(m!)).join('. ')}.`;
    }],
  ];
}
