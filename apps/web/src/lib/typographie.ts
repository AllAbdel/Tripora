/** Un nombre ne se coupe pas, et ne quitte pas son unité : « 2 352 m », « 120 km », « 2 h 30 ». */
export function lierLesNombres(texte: string): string {
  return texte
    .replace(/(\d) (?=\d{3}(?!\d))/gu, '$1\u202f')
    .replace(/(\d) (?=(?:km|kg|m²?|hr?|min|€|%|°C|V)(?![\p{L}\p{N}]))/gu, '$1\u00a0')
    .replace(/(\d\u00a0hr?) (?=\d)/gu, '$1\u00a0');
}

/**
 * Les espaces insécables du français.
 *
 * Un guillemet ou un point d'interrogation seul en début de ligne se remarque
 * tout de suite — « Non merci » coupé après le guillemet ouvrant, « où »
 * séparé de son « ? ». Le navigateur ne peut pas le deviner : c'est à
 * l'espace d'interdire la coupure. On les pose ici plutôt qu'à la main dans
 * chaque texte, où l'on finit toujours par en oublier une.
 */
export function insecables(texte: string): string {
  return lierLesNombres(texte)
    .replace(/« /gu, '«\u00a0')
    .replace(/ »/gu, '\u00a0»')
    .replace(/ ([?!:;])/gu, '\u00a0$1');
}
