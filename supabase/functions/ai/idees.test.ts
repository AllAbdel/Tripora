/**
 * Les idées de l'IA : ce qu'on garde de sa réponse, et ce que Wikipédia en
 * confirme.
 *
 *   deno test supabase/functions/ai/idees.test.ts
 *
 * Aucune dépendance ni réseau : Wikipédia est remplacée par une fausse.
 */
import {
  cleDeTitre,
  consigneDesIdees,
  lireIdees,
  lireLEtiquette,
  messageDesIdees,
  verifierLesIdees,
  type IdeeBrute,
} from './idees.ts';

function egal(obtenu: unknown, attendu: unknown, quoi: string): void {
  const a = JSON.stringify(obtenu);
  const b = JSON.stringify(attendu);
  if (a !== b) throw new Error(`${quoi} : obtenu ${a}, attendu ${b}`);
}

const LISBONNE = { id: 'lisbonne', name: 'Lisbonne', country: 'Portugal', lat: 38.7223, lng: -9.1393 };

/** Une Wikipédia de poche : ce qu'elle sait, et les requêtes qu'on lui fait. */
function fausseWikipedia(pages: Record<string, unknown>, redirections: Record<string, string> = {}) {
  const appels: string[] = [];
  const recuperer = (url: string) => {
    appels.push(url);
    const adresse = new URL(url);
    const titres = (adresse.searchParams.get('titles') ?? '').split('|');
    const vues = new Map<string, unknown>();
    const redirects: { from: string; to: string }[] = [];
    for (const titre of titres) {
      const final = redirections[titre] ?? titre;
      if (final !== titre) redirects.push({ from: titre, to: final });
      vues.set(final, pages[final] ? { title: final, ...(pages[final] as object) } : { title: final, missing: true });
    }
    return Promise.resolve(
      new Response(JSON.stringify({ query: { redirects, pages: [...vues.values()] } }), { status: 200 }),
    );
  };
  return { recuperer, appels };
}

const idee = (wikipedia: string, nom = 'Un lieu', axe = 'culture'): IdeeBrute => ({
  nom,
  wikipedia,
  axe: axe as IdeeBrute['axe'],
  pourquoi: 'Une phrase assez longue pour passer, qui dit pourquoi y aller sans en faire trop.',
});

Deno.test('l’étiquette Wikipédia : une langue, deux points, un titre', () => {
  egal(lireLEtiquette('en:Belém Tower'), { langue: 'en', titre: 'Belém Tower' }, 'simple');
  egal(lireLEtiquette('pt:Torre_de_Belém'), { langue: 'pt', titre: 'Torre de Belém' }, 'soulignés');
  egal(lireLEtiquette('Belém Tower'), null, 'sans langue');
  egal(lireLEtiquette('english:Belém'), null, 'langue trop longue');
});

Deno.test('la réponse du modèle : on garde les idées bien formées, on corrige l’envie inconnue', () => {
  const lues = lireIdees({
    idees: [
      { nom: '**Tour de Belém**', wikipedia: 'en:Belém Tower', axe: 'Culture', pourquoi: 'Une tour du XVIe siècle posée sur le Tage, à voir au coucher du soleil depuis le quai.' },
      { nom: 'Sans source', wikipedia: 'Belém', axe: 'culture', pourquoi: 'Pas d’étiquette de langue : on ne pourrait rien vérifier, donc rien garder.' },
      { nom: 'Trop court', wikipedia: 'en:X', axe: 'culture', pourquoi: 'Court.' },
      { nom: 'Envie inconnue', wikipedia: 'en:LX Factory', axe: 'hipster', pourquoi: 'Une ancienne usine reconvertie en rue de boutiques, de cafés et de librairies.' },
    ],
  });
  egal(lues?.map((i) => i.nom), ['Tour de Belém', 'Envie inconnue'], 'les idées gardées');
  egal(lues?.[1]?.axe, 'culture', 'une envie inconnue redevient culture');
  egal(lireIdees({ autre: [] }), null, 'pas de liste');
  egal(lireIdees({ idees: [] }), null, 'liste vide');
  egal(lireIdees('texte'), null, 'pas un objet');
});

Deno.test('la consigne exige la source, et le message rappelle ce qui est déjà proposé', () => {
  const consigne = consigneDesIdees('en');
  if (!consigne.includes('Wikipédia') || !consigne.includes('anglais')) throw new Error('consigne incomplète');
  const message = messageDesIdees(LISBONNE, ['en:Belém Tower', 'Alfama']);
  if (!message.includes('Lisbonne (Portugal)') || !message.includes('en:Belém Tower ; Alfama')) {
    throw new Error(`message : ${message}`);
  }
});

Deno.test('Wikipédia tranche : inventé, ambigu, sans position, trop loin, déjà proposé', async () => {
  const { recuperer, appels } = fausseWikipedia(
    {
      'Belém Tower': { coordinates: [{ lat: 38.6916, lon: -9.216 }], pageprops: { 'wikibase-shortdesc': 'Fortified tower in Lisbon' } },
      'LX Factory': { coordinates: [{ lat: 38.7036, lon: -9.1784 }] },
      Sintra: { coordinates: [{ lat: 38.8029, lon: -9.3817 }] },
      'Pastel de nata': {},
      Mercado: { pageprops: { disambiguation: '' } },
      Louvre: { coordinates: [{ lat: 48.8606, lon: 2.3376 }] },
      'Jerónimos Monastery': { coordinates: [{ lat: 38.6979, lon: -9.2068 }] },
    },
    { 'Torre de Belem': 'Belém Tower' },
  );
  const resultat = await verifierLesIdees(
    [
      idee('en:Torre de Belem', 'Tour de Belém'),
      idee('en:LX Factory', 'LX Factory', 'shopping'),
      idee('en:Sintra', 'Sintra', 'nature'),
      idee('en:Pastel de nata', 'Pastel de nata', 'food'),
      idee('en:Mercado', 'Le marché'),
      idee('en:Louvre', 'Le Louvre'),
      idee('en:Jerónimos Monastery', 'Hiéronymites'),
      idee('en:Musée imaginaire de Lisbonne', 'Musée imaginaire'),
      idee('en:Belém Tower', 'La tour, encore'),
    ],
    LISBONNE,
    ['en:Jerónimos Monastery'],
    recuperer,
  );
  egal(
    resultat.idees.map((i) => [i.nom, i.wikipedia]),
    [
      ['Tour de Belém', 'en:Belém Tower'],
      ['LX Factory', 'en:LX Factory'],
      ['Sintra', 'en:Sintra'],
    ],
    'les idées qui tiennent, titre après redirection',
  );
  egal(resultat.ecartees, { inexistantes: 1, ambigues: 1, sansPosition: 1, tropLoin: 1, doublons: 2 }, 'les écartées');
  egal(
    resultat.rejetees.map((r) => [r.nom, r.raison]),
    [
      ['Pastel de nata', 'sansPosition'],
      ['Le marché', 'ambigues'],
      ['Le Louvre', 'tropLoin'],
      ['Hiéronymites', 'doublons'],
      ['Musée imaginaire', 'inexistantes'],
      ['La tour, encore', 'doublons'],
    ],
    'chaque écart, avec sa raison',
  );
  egal(resultat.idees[0]?.description, 'Fortified tower in Lisbon', 'la description vient de Wikipédia');
  egal(resultat.idees[0]?.url, 'https://en.wikipedia.org/wiki/Bel%C3%A9m_Tower', 'le lien de l’article');
  if (!(resultat.idees[2]!.distanceKm > 20 && resultat.idees[2]!.distanceKm < 30)) throw new Error('distance de Sintra');
  egal(appels.length, 1, 'une seule requête pour une seule langue');
});

Deno.test('la destination elle-même n’est pas une idée', async () => {
  const { recuperer } = fausseWikipedia({ Lisbonne: { coordinates: [{ lat: 38.7223, lon: -9.1393 }] } });
  const resultat = await verifierLesIdees([idee('fr:Lisbonne', 'Lisbonne')], LISBONNE, [], recuperer);
  egal(resultat.idees.length, 0, 'aucune idée');
  egal(resultat.ecartees.doublons, 1, 'comptée comme doublon');
});

Deno.test('les titres se comparent sans accent ni ponctuation', () => {
  egal(cleDeTitre('Jerónimos  Monastery'), cleDeTitre('jeronimos-monastery'), 'accents et tirets');
});
