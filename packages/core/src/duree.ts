import { localeActive } from './regional.js';

/**
 * Une durée telle qu'on la dit.
 *
 * Le catalogue d'activités range les durées en heures décimales, parce que
 * c'est ce qui se calcule : additionner une journée revient à additionner des
 * nombres. Personne ne lit « 1,5 h » — on dit « 1 h 30 ». Et au-delà d'une
 * nuit sur place, l'unité change : le trek du Rinjani se compte en jours, pas
 * en trente-six heures.
 *
 * Dans le moteur, et pas dans l'application, parce que le moteur en a besoin
 * lui aussi : c'est lui qui écrit pourquoi une activité est posée là.
 */
export function direLaDuree(heures: number): string {
  if (heures >= 24) {
    const jours = Math.round(heures / 24);
    return `${jours} jour${jours > 1 ? 's' : ''}`;
  }
  return enHeures(Math.round(heures * 60));
}

/** « 45 min », « 3 h », « 1 h 30 », « 31 h 05 », à partir de minutes entières. */
function enHeures(total: number): string {
  const heures = Math.floor(total / 60);
  const minutes = total % 60;
  // Une durée qui s'arrête sur l'heure ne montre pas ses minutes : « 3 h 00 »
  // a l'air d'un horaire de train, « 3 h » d'une durée.
  if (minutes === 0) return `${heures} h`;
  if (heures === 0) return `${minutes} min`;
  return `${heures} h ${String(minutes).padStart(2, '0')}`;
}

/**
 * Une durée, écrite dans une langue donnée : « 1 h 30 » en français,
 * « 1 hr 30 min », « 1 Std. 30 Min. », « 1 س 30 د », « 1 時間 30 分 » ailleurs.
 *
 * Le français garde sa façon de dire (`direLaDuree`), qu'`Intl` ne connaît
 * pas : il écrirait « 1 h 30 min ». `compterEnJours: false` garde les heures
 * au-delà d'un jour : un trajet de trente et une heures n'est pas « 1 jour ».
 */
export function dureeDans(locale: string, minutes: number, compterEnJours = true): string {
  if (locale.startsWith('fr')) return compterEnJours ? direLaDuree(minutes / 60) : enHeures(Math.round(minutes));
  const unite = (unit: 'day' | 'hour' | 'minute', nombre: number) =>
    new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: unit === 'day' ? 'long' : 'short' }).format(nombre);
  const total = Math.round(minutes);
  if (compterEnJours && total >= 24 * 60) return unite('day', Math.round(total / (24 * 60)));
  const heures = Math.floor(total / 60);
  const reste = total % 60;
  if (heures === 0) return unite('minute', reste);
  return reste === 0 ? unite('hour', heures) : `${unite('hour', heures)} ${unite('minute', reste)}`;
}

/**
 * Une durée à l'écran, dans la langue de la personne.
 *
 * `direLaDuree` reste française et sert à ce qui s'enregistre : l'explication
 * d'une étape du programme (« compter 1 h 30 ») est partagée par le groupe,
 * et se traduit à l'affichage, comme le reste de la phrase.
 */
export function formatDuree(heures: number): string {
  return dureeDans(localeActive(), heures * 60);
}

/** Un temps de trajet à l'écran, dans la langue de la personne : toujours en heures (« 31 h 30 »). */
export function formatTempsDeTrajet(minutes: number): string {
  return dureeDans(localeActive(), minutes, false);
}
