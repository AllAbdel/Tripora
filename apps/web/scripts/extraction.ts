/**
 * Les textes français du code, relevés par lecture de l'arbre syntaxique.
 *
 * Partagé par `extraire-les-textes.ts` (la liste à traduire d'une langue) et
 * par `src/i18n/textesDuCode.test.ts`, qui refuse un texte sans traduction.
 *
 * Ce qui n'est pas relevé, volontairement : les tests, les dictionnaires
 * eux-mêmes, les pages publiques générées (`src/seo/`, un site à part), ce
 * que le cœur envoie à l'IA (`packages/core/src/ai/`, en français par
 * construction) et les listes de mots que les lecteurs de tickets et
 * d'e-mails cherchent (ce sont des motifs de lecture, pas des textes).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';
import { normaliser } from '../src/i18n/moteur';

export interface Entree {
  texte: string;
  fichier: string;
  ligne: number;
  /**
   *   - `texte`   : un texte JSX d'un seul tenant (« Retour au voyage ») ;
   *   - `chaine`  : une chaîne entre guillemets qui ressemble à du français ;
   *   - `phrase`  : une phrase composée, JSX en morceaux ou gabarit `${…}`,
   *                 écrite avec des trous numérotés (« {1} idées à {2} ») ;
   *   - `refus`   : un `raise exception` de nos fonctions SQL, tel qu'il s'affiche.
   */
  nature: 'texte' | 'chaine' | 'phrase' | 'refus';
  /**
   * Ce que chaque trou peut contenir, quand le code le dit : `${n > 1 ? 's' : ''}`
   * vaut « s » ou rien. `null` : cela dépend des données.
   */
  trous?: (string[] | null)[];
}

const ECARTES = [
  /\.test\.tsx?$/u,
  // Les traductions, et les règles qui les composent.
  /\/i18n\/(?:phrases|carnet|calendrier|tournures|applications)-[a-z]+\.ts$/u,
  /\/i18n\/(?:tournures|motifsComposes|moteur|textes)\.ts$/u,
  /\/seo\//u,
  /\/core\/src\/ai\//u,
  /\/core\/src\/(confirmation|ticket|feries-du-monde)\.ts$/u,
  // Ce que la recherche reconnaît, sans jamais l'afficher : noms étrangers, régions.
  /\/core\/src\/catalog\/(noms-etrangers|recherche|regions)\.ts$/u,
  // Des morceaux que le moteur assemble : `balayage.test.ts` vérifie les phrases finies.
  /\/core\/src\/(distinction|prepositions)\.ts$/u,
  // Les noms de langues s'écrivent dans leur langue ; les noms de devises en
  // français ne servent qu'en français (ailleurs, Intl.DisplayNames).
  /\/i18n\/langues\.ts$/u,
  /\/core\/src\/currency\.ts$/u,
  /\/vite-env\.d\.ts$/u,
];

/**
 * Les attributs JSX qui ne s'affichent jamais. Tous les autres sont lus : une
 * liste de ceux qui s'affichent laissait passer `hint`, `aide` ou `subtitle`,
 * et leurs phrases sont restées en français dans toutes les langues.
 */
const ATTRIBUTS_TECHNIQUES = new Set([
  'className', 'class', 'style', 'variant', 'size', 'type', 'id', 'key', 'ref', 'href', 'to', 'src', 'srcSet', 'sizes',
  'icon', 'icone', 'pastille', 'name', 'role', 'mode', 'tone', 'ton', 'rel', 'target', 'accept', 'pattern', 'autoComplete',
  'inputMode', 'enterKeyHint', 'translate', 'lang', 'dir', 'loading', 'decoding', 'value', 'defaultValue', 'htmlFor',
  'd', 'viewBox', 'fill', 'stroke', 'strokeWidth', 'strokeLinecap', 'strokeLinejoin', 'strokeDasharray', 'transform',
  'points', 'method', 'as', 'media', 'crossOrigin', 'referrerPolicy', 'nomCouleur',
]);
const ATTRIBUTS_DITS = new Set(['aria-label', 'aria-description', 'aria-roledescription', 'aria-valuetext', 'aria-placeholder']);
/** Les propriétés d'objet qui ne sont jamais du texte affiché. */
const PROPRIETES_TECHNIQUES = new Set([
  'className', 'class', 'style', 'variant', 'size', 'type', 'id', 'key', 'href', 'to', 'src', 'icon', 'name', 'role', 'mode', 'tone',
  'wikipedia', 'alias', 'fontFamily',
]);
/** Les appels dont les chaînes sont du code : classes, sélecteurs, clés de stockage, motifs. */
const APPELS_TECHNIQUES =
  /^(cn|classesDeBouton|clsx|require|import|querySelector|querySelectorAll|getElementById|getItem|setItem|removeItem|matchMedia|test|exec|match|replace|split|closest|addEventListener|removeEventListener|createElement|setAttribute|getAttribute)$/u;

export function fichiers(dossier: string): string[] {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) return fichiers(chemin);
    return /\.tsx?$/u.test(nom) && !ECARTES.some((motif) => motif.test(chemin)) ? [chemin] : [];
  });
}

/** Du français, à vue d'œil : des lettres, et une espace ou un accent ; pas des classes CSS ni un chemin. */
function ressembleAuFrancais(texte: string): boolean {
  const propre = texte.trim();
  if (!/\p{Ll}/u.test(propre) || propre.length < 2) return false;
  if (/^(https?:|mailto:|\/|\.\/|@|#|[a-z]+:\/\/)/u.test(propre)) return false;
  // Un article de Wikipédia (« fr:Île aux Marins »).
  if (/^[a-z]{2,3}:\p{L}/u.test(propre)) return false;
  // Un tracé SVG, une liste de nombres : plus de chiffres que de lettres.
  if ((propre.match(/[\d.\-\s]/gu)?.length ?? 0) > propre.length * 0.5) return false;
  // Une liste de colonnes pour Supabase (« id, trip_id, created_at ») : du code, pas du texte.
  if (/_/u.test(propre) && /^[\w\s,*().:-]+$/u.test(propre)) return false;
  const mots = propre.split(/\s+/u);
  // « text-sm font-semibold px-4 » : des classes, pas une phrase.
  if (mots.every((mot) => /^[a-z0-9:[\]/.%()!#_,-]+$/u.test(mot)) && mots.some((mot) => /[-:[]/u.test(mot))) return false;
  // Un identifiant seul (« veille-du-depart », « tripora.langue »).
  if (mots.length === 1 && /^[\w.-]+$/u.test(propre) && !/[àâçéèêëîïôûùüÿœ]/iu.test(propre)) return /^\p{Lu}\p{Ll}+$/u.test(propre);
  return /\s/u.test(propre) || /[àâçéèêëîïôûùüÿœ’]/iu.test(propre) || /^\p{Lu}\p{Ll}+$/u.test(propre);
}

/** Les textes d'un fichier. */
export function extraire(chemin: string, racine: string): Entree[] {
  const sortie: Entree[] = [];
  const source = ts.createSourceFile(chemin, readFileSync(chemin, 'utf8'), ts.ScriptTarget.Latest, true, chemin.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const fichier = relative(racine, chemin);
  const noter = (texte: string, noeud: ts.Node, nature: Entree['nature'], trous?: (string[] | null)[]) => {
    const propre = normaliser(texte);
    if (!ressembleAuFrancais(propre)) return;
    const ligne = source.getLineAndCharacterOfPosition(noeud.getStart()).line + 1;
    // Un gabarit sans trou est une phrase entière.
    const aTrous = /\{\d+\}/u.test(propre);
    sortie.push({ texte: propre, fichier, ligne, nature: nature === 'phrase' && !aTrous ? 'chaine' : nature, ...(aTrous && trous ? { trous } : {}) });
  };

  /** Le texte d'une expression simple (« 'abc' », « `abc` », « ' ' »), ou null. */
  const litteral = (expression: ts.Expression | undefined): string | null =>
    expression && (ts.isStringLiteral(expression) || ts.isNoSubstitutionTemplateLiteral(expression)) ? expression.text : null;

  /** `'a' + 'b'` (une longue phrase coupée en lignes) → « ab », ou null si l'un des morceaux n'est pas une chaîne. */
  const concatenation = (noeud: ts.Expression): string | null => {
    if (ts.isParenthesizedExpression(noeud)) return concatenation(noeud.expression);
    if (ts.isBinaryExpression(noeud) && noeud.operatorToken.kind === ts.SyntaxKind.PlusToken) {
      const gauche = concatenation(noeud.left);
      const droite = concatenation(noeud.right);
      return gauche !== null && droite !== null ? gauche + droite : null;
    }
    return litteral(noeud);
  };

  /** Les valeurs qu'une expression peut prendre, si le code les écrit toutes ; sinon `null`. */
  const valeursPossibles = (noeud: ts.Expression | undefined): string[] | null => {
    if (!noeud) return null;
    if (ts.isParenthesizedExpression(noeud) || ts.isNonNullExpression(noeud) || ts.isAsExpression(noeud)) return valeursPossibles(noeud.expression);
    const entiere = concatenation(noeud);
    if (entiere !== null) return [entiere];
    if (ts.isConditionalExpression(noeud)) {
      const siVrai = valeursPossibles(noeud.whenTrue);
      const siFaux = valeursPossibles(noeud.whenFalse);
      return siVrai && siFaux ? [...siVrai, ...siFaux] : null;
    }
    // `x && 'texte'` dans du JSX : le texte, ou rien.
    if (ts.isBinaryExpression(noeud) && noeud.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken) {
      const droite = valeursPossibles(noeud.right);
      return droite ? [...droite, ''] : null;
    }
    if (noeud.kind === ts.SyntaxKind.NullKeyword || (ts.isIdentifier(noeud) && noeud.text === 'undefined')) return [''];
    return null;
  };

  /** Un gabarit `a ${b} c` → « a {1} c », ses trous numérotés après ceux qui précèdent. */
  const gabarit = (noeud: ts.TemplateExpression, avant = 0): string =>
    noeud.head.text + noeud.templateSpans.map((span, i) => `{${avant + i + 1}}${span.literal.text}`).join('');
  const trousDuGabarit = (noeud: ts.TemplateExpression) => noeud.templateSpans.map((span) => valeursPossibles(span.expression));

  /** Les enfants d'un élément JSX : chaque suite de textes et d'expressions forme une phrase. */
  const enfantsJsx = (enfants: ts.NodeArray<ts.JsxChild>) => {
    let morceaux: string[] = [];
    let trous: (string[] | null)[] = [];
    let textes = 0;
    let debut: ts.Node | null = null;
    const finir = () => {
      if (debut && textes > 0) noter(morceaux.join(''), debut, trous.length > 0 ? 'phrase' : 'texte', trous);
      morceaux = [];
      trous = [];
      textes = 0;
      debut = null;
    };
    for (const enfant of enfants) {
      if (ts.isJsxText(enfant)) {
        if (enfant.containsOnlyTriviaWhiteSpaces) continue;
        debut ??= enfant;
        morceaux.push(enfant.text);
        textes += 1;
      } else if (ts.isJsxExpression(enfant)) {
        const texte = litteral(enfant.expression);
        if (texte !== null) {
          debut ??= enfant;
          morceaux.push(texte);
          if (/\p{L}/u.test(texte)) textes += 1;
        } else if (enfant.expression && ts.isTemplateExpression(enfant.expression)) {
          debut ??= enfant;
          morceaux.push(gabarit(enfant.expression, trous.length));
          textes += 1;
          trous.push(...trousDuGabarit(enfant.expression));
        } else if (enfant.expression) {
          debut ??= enfant;
          trous.push(valeursPossibles(enfant.expression));
          morceaux.push(`{${trous.length}}`);
        }
      } else {
        // Un élément au milieu : la phrase s'arrête là (la traduction au rendu voit deux morceaux).
        finir();
      }
    }
    finir();
  };

  const visiter = (noeud: ts.Node): void => {
    if (ts.isImportDeclaration(noeud) || ts.isExportDeclaration(noeud)) return;
    if (ts.isJsxElement(noeud)) enfantsJsx(noeud.children);
    if (ts.isJsxFragment(noeud)) enfantsJsx(noeud.children);
    if (ts.isJsxAttribute(noeud)) {
      const nom = noeud.name.getText(source);
      // `aria-label` s'entend ; les autres `aria-` et `data-` portent des identifiants.
      if (ATTRIBUTS_TECHNIQUES.has(nom) || /^data-/u.test(nom)) return;
      if (/^aria-/u.test(nom) && !ATTRIBUTS_DITS.has(nom)) return;
      const valeur = noeud.initializer;
      if (valeur && ts.isStringLiteral(valeur)) noter(valeur.text, valeur, 'chaine');
      if (valeur && ts.isJsxExpression(valeur) && valeur.expression) visiter(valeur.expression);
      return;
    }
    if (ts.isPropertyAssignment(noeud) && PROPRIETES_TECHNIQUES.has(noeud.name.getText(source))) return;
    if (ts.isCallExpression(noeud) && APPELS_TECHNIQUES.test(noeud.expression.getText(source).split('.').pop() ?? '')) return;
    // Les textes JSX sont relevés par phrases, au niveau de l'élément : pas une seconde fois ici.
    if (ts.isJsxExpression(noeud) && noeud.parent && (ts.isJsxElement(noeud.parent) || ts.isJsxFragment(noeud.parent))) {
      const expression = noeud.expression;
      if (expression && (litteral(expression) !== null || ts.isTemplateExpression(expression))) return;
    }
    // Une phrase coupée en plusieurs lignes avec « + » se relève entière, telle qu'elle s'affiche.
    if (ts.isBinaryExpression(noeud) && noeud.operatorToken.kind === ts.SyntaxKind.PlusToken && !ts.isBinaryExpression(noeud.parent)) {
      const entiere = concatenation(noeud);
      if (entiere !== null) {
        noter(entiere, noeud, 'chaine');
        return;
      }
    }
    if (ts.isStringLiteral(noeud) || ts.isNoSubstitutionTemplateLiteral(noeud)) {
      if (!ts.isJsxAttribute(noeud.parent)) noter(noeud.text, noeud, 'chaine');
      return;
    }
    if (ts.isTemplateExpression(noeud)) {
      noter(gabarit(noeud), noeud, 'phrase', trousDuGabarit(noeud));
      return;
    }
    ts.forEachChild(noeud, visiter);
  };
  visiter(source);
  return sortie;
}

/**
 * Les refus écrits dans la base (`raise exception '…'`), tels que `lib/errors.ts`
 * les affiche. Un `%` y tient la place d'une valeur ; « refus:code » n'est pas une phrase.
 */
export function refusDeLaBase(dossier: string, racine: string): Entree[] {
  return readdirSync(dossier)
    .filter((nom) => nom.endsWith('.sql'))
    .flatMap((nom) =>
      [...readFileSync(join(dossier, nom), 'utf8').matchAll(/raise exception '((?:[^']|'')+)'/giu)]
        .map((trouve) => ({ message: trouve[1]!.replaceAll("''", '’'), avant: trouve.index }))
        .filter(({ message }) => /\s/u.test(message))
        .map(({ message, avant }): Entree => {
          let trou = 0;
          return {
            texte: `${message.replace(/%/gu, () => `{${(trou += 1)}}`)}${/[.!?…]$/u.test(message) ? '' : '.'}`,
            fichier: relative(racine, join(dossier, nom)),
            ligne: readFileSync(join(dossier, nom), 'utf8').slice(0, avant).split('\n').length,
            nature: 'refus',
          };
        }),
    );
}

/** Ce qu'un trou peut contenir à l'écran, quand le code ne le dit pas : un nombre, une ville, un prix, une date… */
const VALEURS = ['3', 'Lisbonne', '12 €', '12 mai', 'Inès', 'mai 2027', '2 h 30', '4 jours', '12 km', '18 °', '1', 'Portugal'];

/** Les formes d'une phrase : la phrase elle-même, ou ses trous remplis de valeurs plausibles. */
export function formesPlausibles({ texte, trous = [] }: Pick<Entree, 'texte' | 'trous'>): string[] {
  const nombre = new Set(texte.match(/\{\d+\}/gu) ?? []).size;
  if (nombre === 0) return [texte];
  const inconnus = Array.from({ length: nombre }, (_, rang) => trous[rang] ?? null).filter((valeurs) => valeurs === null).length;
  // Toutes les combinaisons de trois trous inconnus, pas davantage.
  const essais = VALEURS.slice(0, inconnus <= 2 ? VALEURS.length : inconnus === 3 ? 8 : inconnus === 4 ? 4 : 2);
  let formes = [texte];
  for (let rang = 1; rang <= nombre; rang += 1) {
    const valeurs = trous[rang - 1] ?? essais;
    formes = formes.flatMap((forme) => valeurs.map((valeur) => forme.replaceAll(`{${rang}}`, valeur)));
  }
  return [...new Set(formes.map(normaliser))];
}

/** Une même phrase écrite à plusieurs endroits ne compte qu'une fois. */
export function sansDoublons(entrees: readonly Entree[]): Entree[] {
  const vus = new Map<string, Entree>();
  for (const entree of entrees) if (!vus.has(entree.texte)) vus.set(entree.texte, entree);
  return [...vus.values()];
}
