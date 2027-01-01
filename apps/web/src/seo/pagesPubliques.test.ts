import { describe, expect, it } from 'vitest';
import { DESTINATIONS, findDestination, peutSeProposer } from '@tripora/core';
import { ACTIVITES, activitesDe, type Activite } from '@tripora/core/activites';
import { merDuMois } from '@tripora/core/mer';
import { NOMS_ET_RESUMES } from '../i18n/carnet-en';
import { NOMS_DES_DESTINATIONS, PHRASES } from '../i18n/phrases-en';
import { ARTICLES } from './articles.donnees';
import {
  adresseWikipedia,
  articleDansLaLangue,
  budgetParJour,
  climatDe,
  destinationsPubliees,
  esc,
  genererLesPages,
  jsonLd,
  pageDeDestination,
  pageDuMois,
  paysAvecUnePage,
  periodeCourte,
  periodeLisible,
  robots,
  typographier,
} from './pagesPubliques';
import { insecables } from '../lib/typographie';

const CONTEXTE = {
  origine: 'https://tripora.exemple',
  aujourdhui: '2026-09-24',
  partenaire: { marker: '774322', projet: '570857' },
};

const ENTITES: Record<string, string> = { '&amp;': '&', '&quot;': '"' };

/**
 * Les textes d'une page, balise par balise, sans ceux qui n'ont pas à être
 * traduits : les scripts, un lien vers la version française, et ce qui porte
 * `translate="no"` (noms de personnes et de licences des crédits photos).
 */
function* textesALire(page: string): Generator<string> {
  let ignoree: string | null = null;
  for (const [, fermante, balise, attributs, brut] of page.matchAll(/<(\/?)([a-z][a-z0-9]*)([^>]*)>|([^<>]+)/giu)) {
    if (balise) {
      const nom = balise.toLowerCase();
      if (fermante) {
        if (nom === ignoree) ignoree = null;
      } else if (!ignoree && (nom === 'script' || /\b(?:lang="fr"|translate="no")/u.test(attributs ?? ''))) {
        ignoree = nom;
      }
    } else if (!ignoree && brut) {
      const texte = brut.replace(/&(?:amp|quot);/gu, (entite) => ENTITES[entite] ?? entite).trim();
      if (texte) yield texte;
    }
  }
}

describe('les pages publiques du carnet', () => {
  const fichiers = genererLesPages(CONTEXTE);
  const parChemin = new Map(fichiers.map((fichier) => [fichier.chemin, fichier.contenu]));

  it('ne laisse pas un deux-points ou un point d’interrogation ouvrir une ligne', () => {
    // Sur un téléphone, « Stockholm » finissait la ligne et « : que faire ? » ouvrait la suivante.
    expect(parChemin.get('destinations/stockholm.html')).toContain('<h1>Stockholm\u00a0: que faire\u00a0?</h1>');
    const coupables = [...parChemin]
      .filter(([chemin]) => chemin.endsWith('.html') && !chemin.startsWith('en/'))
      .flatMap(([chemin, contenu]) => [...textesALire(contenu)].filter((texte) => / [?!:;»]|« /u.test(texte)).map((texte) => `${chemin} : ${texte}`));
    expect(coupables).toEqual([]);
    // Un script et un attribut gardent leurs espaces.
    const lien = '<script>a ? b : c</script><a title="x : y">x : y, 2 h 30</a>';
    expect(typographier(lien, 'fr')).toBe('<script>a ? b : c</script><a title="x : y">x\u00a0: y, 2\u00a0h\u00a030</a>');
    const programme = '<script>if (a<b && c>d) x = y ? 1 : 2;</script><p>x ? y</p>';
    expect(typographier(programme, 'fr')).toBe('<script>if (a<b && c>d) x = y ? 1 : 2;</script><p>x\u00a0? y</p>');
    // L'anglais n'a pas d'espace devant sa ponctuation, mais ses unités tiennent aussi.
    expect(typographier('<p>120 km, 2 hr 30 min, 5 men</p>', 'en')).toBe('<p>120\u00a0km, 2\u00a0hr\u00a030\u00a0min, 5 men</p>');
    expect(parChemin.get('en/destinations/stockholm.html')).toContain('<h1>Things to do in Stockholm</h1>');
    // « À la journée » dit déjà tout : pas de « plutôt » devant.
    expect(parChemin.get('destinations/stockholm.html')).toContain('<span>à la journée</span>');
  });

  it('ne répète pas le genre d’une activité quand l’envie l’a déjà dit', () => {
    // « Détente · Détente » et « Nature et paysages · Nature » se lisaient sur 436 fiches.
    const repetees = [...parChemin].flatMap(([chemin, contenu]) =>
      [...contenu.matchAll(/<p class="faits"><span>([^<]*)<\/span><span>([^<]*)<\/span>/gu)]
        .filter(([, envie, genre]) => envie!.startsWith(genre!))
        .map(([, envie, genre]) => `${chemin} : ${envie} · ${genre}`),
    );
    expect(repetees).toEqual([]);
    // Le genre reste quand il précise l'envie.
    expect(parChemin.get('destinations/mexico.html')).toContain('<span>Culture et histoire</span><span>Musée</span>');
  });

  it('écrit une page par destination du carnet, le sommaire, le plan du site et les robots', () => {
    const publiees = destinationsPubliees();
    expect(publiees.length).toBeGreaterThan(250);
    const pays = paysAvecUnePage(publiees);
    expect(pays.length).toBeGreaterThan(60);
    // Dans chaque langue : les destinations, les pays, douze pages de mois, le
    // sommaire et les crédits photos ; puis le plan du site, les robots, le
    // fichier pour les assistants et le fond de carte.
    expect(fichiers).toHaveLength(2 * (publiees.length + pays.length + 12 + 2) + 4);
    // Deux pays n'écrivent jamais au même endroit.
    expect(parChemin.size).toBe(fichiers.length);
    for (const destination of publiees) {
      expect(parChemin.has(`destinations/${destination.id}.html`), destination.id).toBe(true);
      expect(parChemin.has(`en/destinations/${destination.id}.html`), destination.id).toBe(true);
    }
    expect(parChemin.has('destinations.html')).toBe(true);
    expect(parChemin.has('en/destinations.html')).toBe(true);
  });

  it('dit sur chaque page ce qu’un moteur doit en retenir', () => {
    const bergen = parChemin.get('destinations/bergen.html')!;
    expect(bergen).toContain('<title>Bergen et les fjords : que faire ?');
    expect(bergen).toContain('<link rel="canonical" href="https://tripora.exemple/destinations/bergen">');
    expect(bergen).toMatch(/<meta name="description" content="[^"]{80,}">/u);
    expect(bergen).toContain(insecables('<h1>Bergen et les fjords : que faire ?</h1>'));
    // Toutes les activités du carnet, chacune avec son titre.
    for (const activite of activitesDe('bergen')) {
      expect(bergen).toContain(`<h3>${esc(activite.nom)}</h3>`);
    }
  });

  it('ne répète pas le pays sous une destination qui porte son nom', () => {
    for (const chemin of ['destinations.html', 'ou-partir-en/fevrier.html', 'en/destinations.html']) {
      const cartes = [...parChemin.get(chemin)!.matchAll(/<h3><a href="[^"]*">([^<]+)<\/a><\/h3>\s*<p>([^<]*)/gu)];
      expect(cartes.length, chemin).toBeGreaterThan(100);
      expect(cartes.filter(([, nom, details]) => details!.startsWith(`${nom} · `)).map(([, nom]) => nom), chemin).toEqual([]);
    }
  });

  it('ne donne jamais le même titre à deux pages', () => {
    const titres = new Map<string, string>();
    for (const [chemin, contenu] of parChemin) {
      const titre = /<title>([^<]*)<\/title>/u.exec(contenu)?.[1];
      if (!titre) continue;
      expect(titres.get(titre), `${chemin} : ${titre}`).toBeUndefined();
      titres.set(titre, chemin);
    }
    expect(titres.size).toBeGreaterThan(1_200);
  });

  it('décrit la destination en données structurées lisibles', () => {
    const page = parChemin.get('destinations/bergen.html')!;
    const bloc = /<script type="application\/ld\+json">(.*?)<\/script>/su.exec(page)![1]!;
    const donnees = JSON.parse(bloc) as { '@graph': { '@type': string; includesAttraction?: unknown[] }[] };
    const lieu = donnees['@graph'].find((noeud) => noeud['@type'] === 'TouristDestination')!;
    expect(lieu.includesAttraction).toHaveLength(activitesDe('bergen').length);
    expect(donnees['@graph'].some((noeud) => noeud['@type'] === 'BreadcrumbList')).toBe(true);
  });

  it('mène vers la création du voyage, destination choisie', () => {
    expect(parChemin.get('destinations/bergen.html')).toContain(
      'href="/voyages/nouveau?destination=bergen"',
    );
  });

  it('relie chaque page à ses voisines, qui existent toutes', () => {
    const page = parChemin.get('destinations/lisbonne.html')!;
    const liens = [...page.matchAll(/href="\/destinations\/([a-z0-9-]+)"/gu)].map((m) => m[1]!);
    expect(liens.length).toBeGreaterThanOrEqual(4);
    for (const id of liens) {
      expect(parChemin.has(`destinations/${id}.html`), id).toBe(true);
    }
    // Et à son pays, qui rassemble les autres.
    expect(page).toContain('href="/destinations/pays/portugal"');
    expect(parChemin.has('destinations/pays/portugal.html')).toBe(true);
  });

  it('liste toutes les pages dans le plan du site, en adresses complètes', () => {
    const plan = parChemin.get('sitemap.xml')!;
    expect(plan).toContain('<loc>https://tripora.exemple/destinations/bergen</loc>');
    // L'accueil, le sommaire, les crédits photos, les mois, les pays et les
    // destinations, en deux langues.
    const publiees = destinationsPubliees();
    expect(plan.match(/<loc>/gu)).toHaveLength(2 * (publiees.length + paysAvecUnePage(publiees).length + 15));
    expect(plan).toContain('<loc>https://tripora.exemple/destinations/pays/portugal</loc>');
    expect(plan).toContain('<loc>https://tripora.exemple/en/destinations/countries/portugal</loc>');
    expect(plan).toContain('<loc>https://tripora.exemple/ou-partir-en/aout</loc>');
    expect(plan).toContain('<loc>https://tripora.exemple/en/where-to-go-in/august</loc>');
    expect(plan).toContain('<loc>https://tripora.exemple/en/destinations/bergen</loc>');
  });

  it('annonce l’accueil en anglais à sa propre adresse, versions croisées', () => {
    const plan = parChemin.get('sitemap.xml')!;
    expect(plan).toContain('<loc>https://tripora.exemple/?langue=en</loc>');
    // Chaque version de l'accueil nomme les deux, plus celle par défaut.
    expect(plan.match(/hreflang="en" href="https:\/\/tripora\.exemple\/\?langue=en"/gu)).toHaveLength(2);
    // Chaque adresse du plan a sa version par défaut, le français.
    expect(plan.match(/hreflang="x-default"/gu)).toHaveLength(plan.match(/<loc>/gu)!.length);
    expect(robots(CONTEXTE)).toContain('Allow: /?langue=');
  });

  it('ferme aux robots ce qui est derrière une connexion', () => {
    const texte = robots(CONTEXTE);
    expect(texte).toContain('Disallow: /voyages');
    // Un code d'invitation n'a rien à faire dans un index.
    expect(texte).toContain('Disallow: /rejoindre');
    expect(texte).toContain('Allow: /destinations');
    expect(texte).toContain('Sitemap: https://tripora.exemple/sitemap.xml');
  });

  it('donne l’empreinte carbone du trajet depuis Paris', () => {
    const barcelone = parChemin.get('destinations/barcelone.html');
    expect(barcelone, 'la page de Barcelone').toBeDefined();
    expect(barcelone).toContain(insecables('Y aller depuis Paris : l’empreinte carbone'));
    expect(barcelone).toMatch(/<dt>Train<\/dt><dd>\d+\skg<\/dd>/u);
    expect(barcelone).toMatch(/En train plutôt qu’en avion\s: \d+\skg de CO₂e de moins par personne/u);
  });

  it('dit l’empreinte en une phrase quand rien n’est comparable', () => {
    // La Corse : l'avion, ou un ferry dont l'ADEME ne donne pas de facteur.
    const ajaccio = parChemin.get('destinations/ajaccio.html')!;
    expect(ajaccio).toMatch(/Avion\s: <strong>\d+\skg<\/strong> d’équivalent CO₂ par personne, aller et retour/u);
    expect(ajaccio).not.toContain('Comparer les façons d’y aller');
    expect(parChemin.get('en/destinations/ajaccio.html')).toMatch(/Plane: <strong>\d+\skg<\/strong> of CO₂ equivalent/u);
  });

  it('ne répète pas le pays dans le fil d’Ariane quand la destination porte son nom', () => {
    const fil = (chemin: string) =>
      new DOMParser()
        .parseFromString(parChemin.get(chemin)!, 'text/html')
        .querySelector('nav.ariane')!
        .textContent!.replace(/\s+/gu, ' ')
        .trim();
    expect(fil('destinations/costa-rica.html')).toBe('Destinations › Costa Rica');
    expect(fil('destinations/barcelone.html')).toBe('Destinations › Espagne › Barcelone');
  });

  it('explique Tripora à un assistant, et lui montre la porte sans compte', () => {
    const texte = parChemin.get('llms.txt')!;
    expect(texte.startsWith('# Tripora\n')).toBe(true);
    expect(texte).toContain('[Créer un trip](https://tripora.exemple/voyages/nouveau)');
    expect(texte).toContain('« Plus tard »');
    expect(texte).toContain('https://tripora.exemple/ou-partir-en/juillet');
    // Ce que Tripora ne fait pas, dit aussi clairement que ce qu'il fait.
    expect(texte).toContain('ne réserve rien');
    expect(texte).not.toMatch(/undefined|NaN/u);
    const lu = robots(CONTEXTE);
    expect(lu).toContain('Allow: /llms.txt');
    expect(lu).toContain('Allow: /voyages/nouveau$');
  });

  it('ne laisse passer aucune balise venue du contenu', () => {
    const piege = {
      ...findDestination('bergen')!,
      name: 'Bergen <script>alert(1)</script>',
    };
    const page = pageDeDestination(piege, destinationsPubliees(), CONTEXTE);
    expect(page).not.toContain('<script>alert(1)</script>');
    expect(jsonLd({ texte: '</script><script>' })).not.toContain('</script>');
  });
});

describe('les liens partenaires des pages', () => {
  const page = pageDeDestination(findDestination('lisbonne')!, destinationsPubliees(), CONTEXTE);

  it('passent par Travelpayouts et se déclarent aux moteurs', () => {
    const liens = [...page.matchAll(/<a href="([^"]+)" rel="([^"]+)"/gu)].map((m) => ({
      adresse: m[1]!,
      rel: m[2]!,
    }));
    const affilies = liens.filter(
      ({ adresse }) => adresse.includes('tp.media') || adresse.includes('tpk.lu'),
    );
    expect(affilies.length).toBeGreaterThanOrEqual(10);
    for (const { rel } of affilies) expect(rel).toContain('sponsored');
    expect(page).toContain('Liens partenaires');
  });

  it('restent des liens ordinaires sans identité de partenaire', () => {
    const neutre = pageDeDestination(findDestination('lisbonne')!, destinationsPubliees(), {
      origine: CONTEXTE.origine,
      aujourdhui: CONTEXTE.aujourdhui,
    });
    expect(neutre).not.toContain('tp.media');
    expect(neutre).not.toContain('Liens partenaires');
  });
});

describe('la mer', () => {
  const page = (id: string, langue: 'fr' | 'en' = 'fr') =>
    pageDeDestination(findDestination(id)!, destinationsPubliees(), CONTEXTE, langue);

  it('dit quand se baigner, là où il y a une plage', () => {
    expect(page('nice')).toContain(insecables('<p>Baignade <strong>de juin à octobre</strong> : la mer atteint 25\u00a0°C en août.</p>'));
    expect(page('phuket')).toContain('Baignade <strong>toute l’année</strong>');
    expect(page('san-francisco')).toContain('Une mer fraîche toute l’année');
    expect(page('nice', 'en')).toContain('Swimming <strong>from June to October</strong>: the sea reaches 25\u00a0°C\u00a0/\u00a077\u00a0°F in August.');
    expect(page('nice')).toContain('<th scope="col">Mer</th>');
  });

  it('se tait à la montagne', () => {
    const chamonix = page('chamonix');
    expect(chamonix).not.toContain('Baignade');
    expect(chamonix).not.toContain('<th scope="col">Mer</th>');
  });

  it('s’ajoute aux pages de mois quand on s’y baigne', () => {
    const octobre = pageDuMois(10, destinationsPubliees(), CONTEXTE);
    expect(octobre).toMatch(/· mer\u00a02\d\u00a0°C/u);
    // Personne ne se baigne à 14 °C.
    expect(octobre).not.toMatch(/· mer 1\d\u00a0°C/u);
  });
});

describe('les pages des pays', () => {
  const fichiers = genererLesPages(CONTEXTE);
  const page = (chemin: string) => fichiers.find((fichier) => fichier.chemin === chemin)!.contenu;

  it('rassemblent les villes du pays, et chaque ville y ramène', () => {
    const portugal = page('destinations/pays/portugal.html');
    expect(portugal).toContain(insecables('<h1>Portugal : où aller ?</h1>'));
    for (const ville of destinationsPubliees().filter((destination) => destination.countryCode === 'PT')) {
      expect(portugal, ville.id).toContain(`href="/destinations/${ville.id}"`);
    }
    expect(portugal).not.toContain('href="/destinations/barcelone"');
    expect(page('destinations/lisbonne.html')).toContain('<a href="/destinations/pays/portugal">Portugal</a>');
    expect(page('en/destinations/lisbonne.html')).toContain('<a href="/en/destinations/countries/portugal">Portugal</a>');
  });

  it('n’existent pas pour un pays à une seule ville', () => {
    const publiees = destinationsPubliees();
    for (const pays of paysAvecUnePage(publiees)) expect(pays.villes.length, pays.nom).toBeGreaterThan(1);
    expect(fichiers.some((fichier) => fichier.chemin === 'destinations/pays/andorre.html')).toBe(false);
  });
});

describe('les avis officiels', () => {
  const fichiers = genererLesPages(CONTEXTE);
  const page = (chemin: string) => fichiers.find((fichier) => fichier.chemin === chemin)!.contenu;
  const alertesDe = (chemin: string) => page(chemin).match(/<p class="alerte"[^]*?<\/p>/gu) ?? [];

  it('en tête des pages d’un pays déconseillé en entier, qui restent en ligne', () => {
    for (const chemin of ['destinations/la-havane', 'destinations/varadero', 'destinations/pays/cuba']) {
      const alertes = alertesDe(`${chemin}.html`);
      expect(alertes, chemin).toHaveLength(1);
      expect(alertes[0], chemin).toContain(insecables('<strong>Cuba : voyage formellement déconseillé.</strong>'));
      expect(alertes[0], chemin).toContain('(avis du 28 décembre 2026)');
      expect(alertes[0], chemin).toContain('href="https://www.diplomatie.gouv.fr/fr/information-par-pays/cuba/');
    }
    expect(alertesDe('destinations/koweit.html')[0]).toContain('La France et le Canada déconseillent tout voyage dans ce pays, sauf raison impérative (avis du 1er décembre 2026).');
    expect(alertesDe('en/destinations/la-havane.html')[0]).toContain('(advice of 28 December 2026)');
    expect(alertesDe('en/destinations/la-havane.html')[0]).toContain('href="https://www.gov.uk/foreign-travel-advice/cuba"');
    expect(alertesDe('destinations/rome.html')).toEqual([]);
  });

  it('nomment la ville quand seule sa région est visée, chez elle et sur la page du pays', () => {
    for (const chemin of ['destinations/salalah.html', 'destinations/pays/oman.html']) {
      expect(alertesDe(chemin), chemin).toHaveLength(1);
      expect(alertesDe(chemin)[0], chemin).toContain(insecables('<strong>Salalah : voyage déconseillé.</strong>'));
      expect(alertesDe(chemin)[0], chemin).toContain('dans cette région');
    }
    expect(alertesDe('destinations/mascate.html')).toEqual([]);
  });

  it('disent quelles zones éviter dans un pays où l’on peut aller, et d’après qui', () => {
    for (const chemin of ['destinations/bangkok.html', 'destinations/pays/thailande.html']) {
      expect(page(chemin), chemin).toContain('Les abords de la frontière avec le Cambodge, et l’extrême sud');
      expect(page(chemin), chemin).toContain('<a href="https://www.gov.uk/foreign-travel-advice/thailand" rel="noopener">D’après le Royaume-Uni</a> · relevé le ');
      expect(page(chemin), chemin).toContain('<a href="https://www.diplomatie.gouv.fr/fr/information-par-pays/thailande/conseils-aux-voyageurs-securite" rel="noopener">France Diplomatie</a>');
    }
    expect(page('destinations/mascate.html')).toContain('>D’après la France</a>');
    // Rien à dire de l'Italie ; et de l'Azerbaïdjan, l'alerte dit déjà tout.
    expect(page('destinations/rome.html')).not.toContain('Zones déconseillées');
    expect(page('destinations/bakou.html')).not.toContain('Zones déconseillées');
  });

  it('retirent un pays des suggestions : par mois, « pas loin de » et en tête de la grille', () => {
    expect(page('ou-partir-en/janvier.html')).not.toContain('/destinations/la-havane"');
    expect(page('ou-partir-en/janvier.html')).toContain('/destinations/carthagene"');
    expect(page('destinations/cancun.html')).not.toContain('/destinations/la-havane"');
    const grille = page('destinations.html');
    expect(grille.indexOf('/destinations/la-havane"')).toBeGreaterThan(grille.indexOf('/destinations/cancun"'));
  });
});

describe('les pages par mois', () => {
  it('retiennent les destinations dont c’est un bon mois, avec leur climat', () => {
    const aout = pageDuMois(8, destinationsPubliees(), CONTEXTE);
    expect(aout).toContain(insecables('<h1>Où partir en août ?</h1>'));
    const retenues = destinationsPubliees().filter((d) => d.bestMonths.includes(8) && peutSeProposer(d));
    expect(retenues.length).toBeGreaterThan(20);
    for (const destination of retenues) {
      expect(aout, destination.id).toContain(`href="/destinations/${destination.id}"`);
    }
    expect(aout).toMatch(/\d+\u00a0°C · \d+ j de pluie/u);
  });

  it('mettent en tête des valeurs sûres : chaud sans étouffer, un pays à la fois, rien en double', () => {
    for (let mois = 1; mois <= 12; mois += 1) {
      const page = pageDuMois(mois, destinationsPubliees(), CONTEXTE);
      const selection = (id: string) =>
        [...page.split(`aria-labelledby="titre-${id}"`)[1]!.split('</section>')[0]!.matchAll(/href="\/destinations\/([a-z0-9-]+)"/gu)].map(
          ([, trouve]) => findDestination(trouve!)!,
        );
      const baignade = selection('baignade');
      const soleil = selection('soleil');
      for (const liste of [baignade, soleil]) {
        expect(liste, `mois ${mois}`).toHaveLength(8);
        expect(new Set(liste.map((d) => d.countryCode)).size, `mois ${mois}`).toBe(8);
        for (const { id } of liste) {
          const { avgHighC } = climatDe(id)[mois - 1]!;
          expect(avgHighC >= 24 && avgHighC <= 33, `${id}, mois ${mois} : ${avgHighC} °C`).toBe(true);
        }
      }
      expect(baignade.filter((d) => soleil.includes(d)), `mois ${mois}`).toEqual([]);
      for (const { id } of baignade) expect(merDuMois(id, mois), `${id}, mois ${mois}`).toBeGreaterThanOrEqual(23);
    }
  });

  it('ont des normales pour chaque destination publiée', () => {
    for (const destination of destinationsPubliees()) {
      expect(climatDe(destination.id), destination.id).toHaveLength(12);
    }
  });

  it('se relient entre elles et depuis chaque destination', () => {
    const bergen = pageDeDestination(findDestination('bergen')!, destinationsPubliees(), CONTEXTE);
    expect(bergen).toContain('href="/ou-partir-en/juin"');
    expect(pageDuMois(1, destinationsPubliees(), CONTEXTE)).toContain('href="/ou-partir-en/fevrier"');
  });
});

describe('les petits calculs des pages', () => {
  it('dit la meilleure période en mots', () => {
    expect(periodeLisible([5, 6, 7, 8, 9])).toBe('de mai à septembre');
    expect(periodeLisible([11, 12, 1, 2, 3])).toBe('de novembre à mars');
    expect(periodeLisible([10, 11, 12, 1, 2, 3])).toBe('d’octobre à mars');
    expect(periodeLisible([4, 5, 6])).toBe('d’avril à juin');
    expect(periodeLisible([8, 9])).toBe('d’août à septembre');
    expect(periodeLisible([4, 5, 9, 10])).toBe('en avril, mai, septembre et octobre');
    expect(periodeLisible([7])).toBe('en juillet');
    expect(periodeLisible([])).toBeNull();
    expect(periodeLisible([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])).toBe('toute l’année');
  });

  it('dit la période en court, sans confondre juin et juillet', () => {
    expect(periodeCourte([4, 5, 6, 9, 10])).toBe('avr–juin, sept–oct');
    expect(periodeCourte([11, 12, 1, 2, 3])).toBe('nov–mars');
    expect(periodeCourte([7])).toBe('juil');
    expect(periodeCourte([])).toBeNull();
    expect(periodeCourte([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 'en')).toBe('all year round');
  });

  it('calcule le budget comme l’application, arrondi à 5 €', () => {
    const europe = budgetParJour({ costIndex: 1 });
    expect(europe).toEqual({ budget: 6000, mid: 11500, comfort: 21000 });
    expect(budgetParJour({ costIndex: 0.5 }).budget).toBe(3000);
  });

  it('écrit l’adresse Wikipédia de l’étiquette du carnet', () => {
    expect(adresseWikipedia('en:Fish Market, Bergen')).toBe(
      'https://en.wikipedia.org/wiki/Fish_Market%2C_Bergen',
    );
    expect(adresseWikipedia('fr:Val d\'Orcia')).toBe("https://fr.wikipedia.org/wiki/Val_d'Orcia");
  });
});

describe('les pages en anglais', () => {
  const fichiers = genererLesPages(CONTEXTE);
  const parChemin = new Map(fichiers.map((fichier) => [fichier.chemin, fichier.contenu]));
  const bergen = parChemin.get('en/destinations/bergen.html')!;

  it('ont leur adresse, leur langue et leurs versions croisées', () => {
    expect(bergen).toContain('<html lang="en">');
    expect(bergen).toContain('<title>Things to do in Bergen and the fjords: ');
    expect(bergen).toContain('<link rel="canonical" href="https://tripora.exemple/en/destinations/bergen">');
    for (const page of [bergen, parChemin.get('destinations/bergen.html')!]) {
      expect(page).toContain('<link rel="alternate" hreflang="fr" href="https://tripora.exemple/destinations/bergen">');
      expect(page).toContain('<link rel="alternate" hreflang="en" href="https://tripora.exemple/en/destinations/bergen">');
      expect(page).toContain('<link rel="alternate" hreflang="x-default" href="https://tripora.exemple/destinations/bergen">');
    }
    expect(parChemin.get('destinations/bergen.html')).toContain('href="/en/destinations/bergen" hreflang="en" lang="en">In English</a>');
    expect(bergen).toContain('href="/destinations/bergen" hreflang="fr" lang="fr">En français</a>');
  });

  it('montrent le carnet traduit, et ouvrent l’application en anglais', () => {
    for (const activite of activitesDe('bergen')) {
      expect(bergen).toContain(`<h3>${esc(NOMS_ET_RESUMES[activite.id]![0])}</h3>`);
    }
    expect(bergen).toContain('href="/voyages/nouveau?destination=bergen&amp;langue=en"');
    expect(bergen).toContain('°F');
  });

  it('se relient entre elles, sans renvoyer vers le français', () => {
    const liens = [...bergen.matchAll(/href="(\/[^"]*)"/gu)].map((m) => m[1]!);
    for (const lien of liens.filter((l) => /^\/(?:destinations|ou-partir-en)\//u.test(l))) {
      // Seul le lien « En français » mène à la version française.
      expect(lien).toBe('/destinations/bergen');
    }
    for (const id of liens.flatMap((l) => /^\/en\/destinations\/([a-z0-9-]+)$/u.exec(l)?.[1] ?? [])) {
      expect(parChemin.has(`en/destinations/${id}.html`), id).toBe(true);
    }
    const aout = parChemin.get('en/where-to-go-in/august.html')!;
    expect(aout).toContain('<h1>Where to go in August?</h1>');
    expect(aout).toContain('· 1 rainy day');
    expect(aout).not.toContain('· 1 rainy days');
    expect(aout).toContain('href="/en/where-to-go-in/september"');
  });

  it('ne gardent aucun texte français hors des noms propres', () => {
    // Les noms propres viennent du carnet (traduit ou non) : un nom seul dans
    // sa balise est connu ; tout autre texte doit être anglais.
    const connus = new Set<string>([
      ...Object.values(NOMS_ET_RESUMES).flat(),
      ...Object.values(NOMS_DES_DESTINATIONS),
      ...DESTINATIONS.map((destination) => destination.name),
      ...Object.values(PHRASES),
    ]);
    const FRANCAIS =
      /(?:^|[\s'’(«])(?:le|la|les|des|une|est|sont|pour|vous|votre|avec|dans|sur|pas|qui|que|du|au|aux|et|ou|à|ce|cette|leur|sans|très|plus|de|en|jours?|idées|mois|pluie|plutôt|gratuit)(?=$|[\s,.;:!?»)])/iu;
    // Les noms qui se lisent comme du français (« Rio de Janeiro ») sont
    // effacés des phrases qui les citent avant la recherche.
    const nomsTrompeurs = [...connus]
      .filter((nom) => nom.length < 60 && FRANCAIS.test(nom))
      .sort((a, b) => b.length - a.length);
    const restes = new Set<string>();
    for (const [chemin, contenu] of parChemin) {
      if (!chemin.startsWith('en/')) continue;
      for (const texte of textesALire(contenu)) {
        if (connus.has(texte) || !FRANCAIS.test(texte)) continue;
        const sansLesNoms = nomsTrompeurs.reduce((reste, nom) => reste.replaceAll(nom, ''), texte);
        if (FRANCAIS.test(sansLesNoms)) restes.add(`${chemin} : ${texte}`);
      }
    }
    expect([...restes].slice(0, 20)).toEqual([]);
  });

  it('chiffrent à l’anglaise', () => {
    expect(periodeLisible([5, 6, 7, 8, 9], 'en')).toBe('from May to September');
    expect(periodeLisible([4, 5, 9, 10], 'en')).toBe('in April, May, September and October');
    expect(periodeLisible([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 'en')).toBe('all year round');
    const rio = parChemin.get('en/destinations/rio-de-janeiro.html')!;
    expect(rio).toContain('127 or 220\u00a0V');
    expect(rio).toContain('193 (fire)');
    expect(rio).toMatch(/<dt>Budget<\/dt><dd>€\d+<\/dd>/u);
  });

  it('citent l’article de Wikipédia dans leur langue quand il existe', () => {
    // Le carnet cite « fr:Colisée » et « en:Elephanta Caves » : chaque page a le sien.
    expect(parChemin.get('en/destinations/rome.html')).toContain('https://en.wikipedia.org/wiki/Colosseum" hreflang="en" rel="noopener">On Wikipedia</a>');
    expect(parChemin.get('destinations/mumbai.html')).toContain('hreflang="fr" rel="noopener">Sur Wikipédia</a>');
    expect(articleDansLaLangue('fr:Colisée', 'fr')).toBe('fr:Colisée');
    // Les données structurées disent la même chose que le lien.
    expect(parChemin.get('en/destinations/rome.html')).toContain('"sameAs":"https://en.wikipedia.org/wiki/Colosseum"');
  });

  it('disent la langue d’un article de Wikipédia qui n’est pas la leur', () => {
    const sansFrere = (source: string, langue: 'fr' | 'en') =>
      ACTIVITES.find(({ wikipedia }) => wikipedia?.startsWith(`${source}:`) && !(wikipedia in ARTICLES[langue]))!;
    const page = (activite: Activite, langue: '' | 'en/') => parChemin.get(`${langue}destinations/${activite.destinationId}.html`);
    expect(bergen).toMatch(/hreflang="en" rel="noopener">On Wikipedia<\/a>/u);
    expect(page(sansFrere('en', 'fr'), '')).toMatch(/hreflang="en" rel="noopener">Sur Wikipédia \(en anglais\)<\/a>/u);
    expect(page(sansFrere('fr', 'en'), 'en/')).toMatch(/hreflang="fr" rel="noopener">On Wikipedia \(in French\)<\/a>/u);
  });

  it('gardent un relevé d’articles à jour avec le carnet', () => {
    // À refaire après avoir ajouté des activités : `articles:relever`.
    const etiquettes = new Set(ACTIVITES.flatMap(({ wikipedia }) => wikipedia ?? []));
    for (const langue of ['fr', 'en'] as const) {
      const inconnues = Object.keys(ARTICLES[langue]).filter((etiquette) => !etiquettes.has(etiquette));
      expect(inconnues, langue).toEqual([]);
      // « Alhambra (disambiguation) » : le carnet citait une page d'homonymie, sans photo ni résumé.
      expect(Object.values(ARTICLES[langue]).filter((titre) => /\((?:disambiguation|homonymie)\)$/u.test(titre)), langue).toEqual([]);
      const dansLaLangue = [...etiquettes].filter((etiquette) => articleDansLaLangue(etiquette, langue).startsWith(`${langue}:`));
      expect(dansLaLangue.length / etiquettes.size, langue).toBeGreaterThan(0.75);
    }
  });

  it('ne répètent pas le pays quand il porte le nom de la destination', () => {
    expect(parChemin.get('en/destinations/malte.html')).toContain('content="Valletta and Malta (Malta):');
    expect(parChemin.get('en/destinations/maldives.html')).toContain('content="Maldives: ');
    expect(parChemin.get('destinations/maldives.html')).toContain('content="Maldives : ');
  });
});
