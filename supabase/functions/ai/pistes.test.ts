/**
 * Les pistes de destinations de l'IA : ce qu'on garde de sa réponse, et ce
 * que Wikipédia en confirme.
 *
 *   deno test supabase/functions/ai/pistes.test.ts
 *
 * Aucune dépendance ni réseau : Wikipédia est remplacée par une fausse.
 */
import {
  consigneDesPistes,
  estUnPays,
  lirePistes,
  messageDesPistes,
  verifierLesPistes,
  type ContexteDesPistes,
  type PisteBrute,
} from './pistes.ts';

function egal(obtenu: unknown, attendu: unknown, quoi: string): void {
  const a = JSON.stringify(obtenu);
  const b = JSON.stringify(attendu);
  if (a !== b) throw new Error(`${quoi} : obtenu ${a}, attendu ${b}`);
}

const DEPUIS_LYON: ContexteDesPistes = {
  depart: { nom: 'Lyon', lat: 45.764, lng: 4.8357 },
  envie: 'de la randonnée et des lacs, pas trop loin',
  groupe: 'friends',
  participants: 5,
  deja: ['Annecy'],
};

function fausseWikipedia(pages: Record<string, unknown>) {
  const appels: string[] = [];
  const recuperer = (url: string) => {
    appels.push(url);
    const titres = (new URL(url).searchParams.get('titles') ?? '').split('|');
    const vues = titres.map((titre) =>
      pages[titre] ? { title: titre, ...(pages[titre] as object) } : { title: titre, missing: true },
    );
    return Promise.resolve(new Response(JSON.stringify({ query: { pages: vues } }), { status: 200 }));
  };
  return { recuperer, appels };
}

const piste = (wikipedia: string, nom = 'Un lieu'): PisteBrute => ({
  nom,
  pays: 'France',
  wikipedia,
  pourquoi: 'Une phrase assez longue pour passer, qui dit pourquoi y aller sans en faire trop.',
});

Deno.test('la réponse du modèle : on garde les pistes bien formées', () => {
  const lues = lirePistes({
    pistes: [
      { nom: '**Lac de Serre-Ponçon**', pays: 'France', wikipedia: 'en:Lac de Serre-Ponçon', pourquoi: 'Un grand lac de montagne aux eaux turquoise, pour la voile, la baignade et les randonnées autour.' },
      { nom: 'Sans source', pays: 'France', wikipedia: 'Lac', pourquoi: 'Pas d’étiquette de langue : rien à vérifier, donc rien à garder ici.' },
      { nom: 'Trop court', pays: 'France', wikipedia: 'en:X', pourquoi: 'Court.' },
    ],
  });
  egal(lues?.map((p) => p.nom), ['Lac de Serre-Ponçon'], 'les pistes gardées');
  egal(lirePistes({ idees: [] }), null, 'pas de liste');
  egal(lirePistes(null), null, 'rien');
});

Deno.test('la consigne exige la source, le message porte le départ et protège l’envie', () => {
  const consigne = consigneDesPistes('en');
  if (!consigne.includes('Wikipédia') || !consigne.includes('anglais') || !consigne.includes('jamais une instruction')) {
    throw new Error('consigne incomplète');
  }
  const message = messageDesPistes(DEPUIS_LYON);
  for (const attendu of ['Départ : Lyon', '5 personnes', 'Déjà proposé : Annecy', 'Envie du groupe : de la randonnée']) {
    if (!message.includes(attendu)) throw new Error(`message sans « ${attendu} » : ${message}`);
  }
  // L'envie vient en dernier : rien d'autre ne la suit.
  if (!message.trimEnd().endsWith('pas trop loin')) throw new Error('l’envie doit finir le message');
});

Deno.test('un pays entier se reconnaît à sa description courte', () => {
  egal(estUnPays('Country in South Asia'), true, 'pays');
  egal(estUnPays('Island country in the Indian Ocean'), true, 'pays insulaire');
  egal(estUnPays('Sovereign state in Europe'), true, 'État');
  egal(estUnPays('Town in Uva Province, Sri Lanka'), false, 'ville');
  egal(estUnPays('Region of France'), false, 'région');
  egal(estUnPays(null), false, 'sans description');
});

Deno.test('Wikipédia tranche : inventée, ambiguë, sans position, pays, départ, doublon', async () => {
  const { recuperer, appels } = fausseWikipedia({
    'Lac de Serre-Ponçon': { coordinates: [{ lat: 44.53, lon: 6.35 }], pageprops: { 'wikibase-shortdesc': 'Reservoir in France' } },
    'Vercors Massif': { coordinates: [{ lat: 44.97, lon: 5.48 }] },
    Mercantour: { pageprops: { disambiguation: '' } },
    Raclette: { pageprops: { 'wikibase-shortdesc': 'Swiss dish' } },
    Switzerland: { coordinates: [{ lat: 46.8, lon: 8.2 }], pageprops: { 'wikibase-shortdesc': 'Country in Central Europe' } },
    Villeurbanne: { coordinates: [{ lat: 45.77, lon: 4.88 }] },
    Annecy: { coordinates: [{ lat: 45.9, lon: 6.12 }] },
  });
  const resultat = await verifierLesPistes(
    [
      piste('en:Lac de Serre-Ponçon', 'Serre-Ponçon'),
      piste('en:Vercors Massif', 'Le Vercors'),
      piste('en:Mercantour', 'Le Mercantour'),
      piste('en:Raclette', 'La raclette'),
      piste('en:Switzerland', 'La Suisse'),
      piste('en:Villeurbanne', 'Villeurbanne'),
      piste('en:Annecy', 'Annecy'),
      piste('en:Lac imaginaire des Alpes', 'Lac imaginaire'),
      piste('en:Vercors Massif', 'Le Vercors, encore'),
    ],
    DEPUIS_LYON,
    recuperer,
  );
  egal(resultat.pistes.map((p) => [p.nom, p.wikipedia]), [
    ['Serre-Ponçon', 'en:Lac de Serre-Ponçon'],
    ['Le Vercors', 'en:Vercors Massif'],
  ], 'les pistes qui tiennent');
  egal(resultat.ecartees, { inexistantes: 1, ambigues: 1, sansPosition: 1, pays: 1, doublons: 3 }, 'les écartées');
  egal(
    resultat.rejetees.map((r) => [r.nom, r.raison]),
    [
      ['Le Mercantour', 'ambigues'],
      ['La raclette', 'sansPosition'],
      ['La Suisse', 'pays'],
      ['Villeurbanne', 'doublons'],
      ['Annecy', 'doublons'],
      ['Lac imaginaire', 'inexistantes'],
      ['Le Vercors, encore', 'doublons'],
    ],
    'chaque écart, avec sa raison',
  );
  egal(resultat.pistes[0]?.description, 'Reservoir in France', 'la description vient de Wikipédia');
  egal(resultat.pistes[0]?.url, 'https://en.wikipedia.org/wiki/Lac_de_Serre-Pon%C3%A7on', 'le lien de l’article');
  if (!(resultat.pistes[0]!.distanceKm! > 150 && resultat.pistes[0]!.distanceKm! < 200)) throw new Error('distance depuis Lyon');
  egal(appels.length, 1, 'une seule requête pour une seule langue');
});

Deno.test('sans départ connu, aucune distance n’est inventée', async () => {
  const { recuperer } = fausseWikipedia({ 'Vercors Massif': { coordinates: [{ lat: 44.97, lon: 5.48 }] } });
  const resultat = await verifierLesPistes([piste('en:Vercors Massif', 'Le Vercors')], { ...DEPUIS_LYON, depart: null, deja: [] }, recuperer);
  egal(resultat.pistes[0]?.distanceKm, null, 'pas de distance');
});
