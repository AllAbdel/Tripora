import { describe, expect, it } from 'vitest';
import {
  ACTIVITES,
  activitesDe,
  chercherActivites,
  destinationsAvecActivites,
  heureDeLActivite,
  libelleActivite,
  poisDeLaDestination,
  prixMedianCents,
  rechercherLaSortie,
  seReserve,
  trouverActivite,
} from './activites.js';
import { DESTINATIONS, findDestination } from './destinations.js';
import { haversineKm } from '../geo.js';
import { PREFERENCE_AXES } from '../preferences.js';

describe('catalogue d’activités', () => {
  it('ne rattache aucune activité à une destination inconnue', () => {
    for (const activite of ACTIVITES) {
      expect(findDestination(activite.destinationId), activite.id).toBeDefined();
    }
  });

  it('n’a pas deux fois le même identifiant', () => {
    const vus = new Set<string>();
    for (const activite of ACTIVITES) {
      expect(vus.has(activite.id), activite.id).toBe(false);
      vus.add(activite.id);
    }
  });

  /**
   * Les excursions qui s'éloignent vraiment, et pourquoi.
   *
   * Chacune est une journée assumée au départ de la ville, pas une erreur de
   * saisie. Les nommer une par une permet de garder le seuil ordinaire très
   * bas : c'est lui qui attrape la faute de frappe.
   */
  const EXCURSIONS: Record<string, string> = {
    'nairobi-masai-mara/safari-mara': 'la réserve est à cinq heures de route de Nairobi, et le catalogue nomme les deux',
    'la-havane/vinales': 'Viñales est une excursion classique à la journée depuis La Havane',
    'mexico/puebla': 'Puebla est à deux heures de car de Mexico, et se visite à la journée',
    'reykjavik/cote-sud': 'la côte sud est, avec le Cercle d’or, la grande excursion à la journée depuis Reykjavik',
    'hanoi/trang-an': 'Tràng An se fait à la journée depuis Hanoï, par le train ou la route',
    'phuket/similan': 'les Similan se rejoignent en bateau rapide depuis Khao Lak',
    'petra/wadi-rum-excursion': 'le Wadi Rum se fait à la journée depuis Wadi Musa',
    'sydney/blue-mountains': 'deux heures de train depuis Central',
    'reykjavik/cercle-or': 'le Cercle d’or est la boucle d’une journée au départ de Reykjavík',
    'cusco/rainbow': 'Vinicunca demande trois heures de route et un départ avant l’aube',
    'munich/neuschwanstein': 'le château de Louis II se visite à la journée, à deux heures de train de Munich',
    'delhi/taj-mahal': 'Agra est à trois heures de train rapide, et le Taj Mahal se fait dans la journée',
    'sri-lanka/kandy': 'Kandy est l’excursion classique depuis Colombo, trois heures de train dans les collines',
    'sri-lanka/galle': 'le fort de Galle se rejoint en deux heures par l’autoroute du sud',
    'chengdu/leshan': 'le Bouddha de Leshan est à une heure de train rapide de Chengdu',
    'santiago/valparaiso': 'Valparaíso est à une heure et demie de bus, l’aller-retour classique depuis Santiago',
    'cancun/chichen-itza': 'Chichén Itzá se fait à la journée depuis Cancún, trois heures de route',
    'cancun/tulum': 'Tulum est à deux heures de route au sud, sur la Riviera Maya',
    'costa-rica/arenal': 'l’Arenal est à trois heures de route de San José, et se fait d’une traite',
    'las-vegas/grand-canyon': 'la rive ouest du Grand Canyon est l’excursion à la journée depuis Las Vegas',
    'melbourne/douze-apotres': 'la Great Ocean Road se fait en une longue journée au départ de Melbourne',
    'palawan/el-nido': 'Palawan est une île de quatre cents kilomètres : El Nido se rejoint en cinq heures de route depuis Puerto Princesa',
    'belfast/chaussee-des-geants': 'la Chaussée des Géants est l’excursion classique à la journée depuis Belfast, par la route côtière d’Antrim',
    'bergen/naeroyfjord': 'le Nærøyfjord se fait à la journée depuis Bergen, par le train de Flåm et le bateau',
    'kilimandjaro/tarangire': 'le parc de Tarangire se fait en safari d’une journée depuis Arusha, à deux heures de route',
    'kilimandjaro/ngorongoro': 'le cratère du Ngorongoro est le safari à la journée classique depuis Arusha',
    'madagascar/andasibe': 'Andasibe se rejoint en trois à quatre heures de route depuis Antananarivo',
    'nouvelle-caledonie/ile-des-pins': 'l’île des Pins se fait à la journée depuis Nouméa, en bateau rapide ou en vingt minutes d’avion',
    'sumatra/toba': 'le lac Toba est à quatre heures de route de Medan : on y passe au moins une nuit',
    'leh-ladakh/pangong': 'le lac Pangong se fait depuis Leh en une longue journée, ou avec une nuit sur place',
    'almaty/charyn': 'le canyon de Charyn est l’excursion d’une journée classique depuis Almaty, à trois heures de route',
    'zagreb/plitvice': 'les lacs de Plitvice sont l’excursion classique à la journée depuis Zagreb, à deux heures de route',
    'arequipa/colca': 'le canyon de Colca se fait depuis Arequipa en une très longue journée, départ avant l’aube, ou avec une nuit à Chivay',
    'jamaique/dunns-river': 'les chutes de Dunn’s River se font à la journée depuis Montego Bay, par la route côtière jusqu’à Ocho Rios',
    'panama/san-blas': 'les îles San Blas se font à la journée depuis Panama, deux heures et demie de route puis le bateau depuis Cartí',
    'kiruna/aurores': 'Abisko est à une heure et quart de route de Kiruna, et la destination porte les deux noms',
    'charleston/savannah': 'Savannah se fait à la journée depuis Charleston, à deux heures de route vers le sud',
    'utah-parcs/bryce': 'le Bryce Canyon se fait à la journée depuis Zion, à moins de deux heures de route',
    'belize/blue-hole': 'le Grand Trou bleu se fait à la journée en bateau depuis les cayes, ou en survol au départ de la côte',
    'bahamas/cochons': 'les cochons des Exumas se font à la journée depuis Nassau, en bateau rapide ou en petit avion',
    'accra/cape-coast': 'le château de Cape Coast se fait à la journée depuis Accra, à trois heures de route par la côte',
    'chiang-rai/pai': 'la destination porte les deux noms : Pai est à cinq heures de route de Chiang Rai, avec au moins une nuit sur place',
    'malawi/senga-bay': 'Senga Bay est la plage du lac la plus proche de Lilongwe, à deux heures de route, et se fait à la journée',
    'malawi/cape-maclear': 'Cape Maclear est à trois heures et demie de route de Lilongwe, avec au moins une nuit au bord du lac',
    'chiapas/palenque': 'Palenque se fait depuis San Cristóbal en une très longue journée, ou avec une nuit sur place',
    'salta/cafayate': 'Cafayate se fait à la journée depuis Salta, à un peu plus de trois heures de route par la quebrada de las Conchas',
    'salta/tren': 'le Train des nuages part de San Antonio de los Cobres, où l’on monte en car depuis Salta, le tout dans la journée',
    'lesotho/maletsunyane': 'les chutes de Maletsunyane se font à la journée depuis Maseru, à deux heures et demie de route par Semonkong',
    'assinie/assinie': 'la destination porte les deux noms : Assinie est à deux heures de route d’Abidjan, le temps d’une journée ou d’un week-end',
    'ngorongoro/serengeti': 'la destination porte les deux noms : le Serengeti commence à deux heures de piste de Karatu, et l’on y passe au moins une nuit',
    'fiordland/milford': 'la destination porte les deux noms : Milford Sound est au bout de la route de Te Anau, deux heures de car, et se fait dans la journée',
    'perth/pinnacles': 'le désert des Pinnacles est l’excursion classique à la journée depuis Perth, à deux heures de route vers le nord',
    'patagonie/el-chalten': 'El Chaltén est à trois heures de route d’El Calafate : une longue journée pour voir le Fitz Roy, ou une nuit sur place',
    'ouarzazate/dades': 'les gorges du Dadès se font à la journée depuis Ouarzazate, à un peu plus de deux heures de route par la vallée des Roses',
    'uluru/kings-canyon': 'Kings Canyon est l’autre grande marche du Centre rouge : trois heures et demie de route depuis Yulara, dans la journée ou avec une nuit sur place',
    'los-cabos/cabo-pulmo': 'le récif de Cabo Pulmo se fait à la journée depuis Los Cabos, à deux heures de route, la fin sur piste',
    'uyuni/incahuasi': 'l’île d’Incahuasi est l’étape de midi de l’excursion à la journée sur le salar, au départ d’Uyuni',
    'athenes/delphes': 'Delphes est l’excursion classique à la journée depuis Athènes, à deux heures et demie de route',
    'marrakech/essaouira': 'Essaouira se fait à la journée depuis Marrakech, à un peu moins de trois heures de route vers l’océan',
    'dubai/abou-dabi': 'la mosquée Cheikh Zayed se visite à la journée depuis Dubaï, à une heure et demie de route',
    'dubai/hatta': 'Hatta est l’exclave de montagne de Dubaï, à une heure et demie de route, l’excursion fraîche de l’hiver',
    'seville/cordoue': 'Cordoue est à trois quarts d’heure de train rapide de Séville, et se fait dans la journée',
    'le-caire/alexandrie': 'Alexandrie est à deux heures et demie de train du Caire, l’excursion la plus courante vers la mer',
    'montreal/tremblant': 'le mont Tremblant est la grande sortie d’une journée dans les Laurentides, à une heure et demie de route de Montréal',
    'bruxelles/bruges': 'Bruges est à une heure de train direct de Bruxelles, et se fait dans la journée',
    'cracovie/morskie-oko': 'Morskie Oko est l’excursion d’une journée dans les Tatras depuis Cracovie, à deux heures de route',
  };

  /**
   * Plus loin encore : le site que la destination porte dans son nom, qu'on ne
   * rejoint qu'en avion dans la journée ou avec une nuit sur place. Une liste
   * encore plus courte, et un seuil à trois cents kilomètres pour elle seule.
   */
  const LOINTAINES: Record<string, string> = {
    'kaieteur/chutes': 'les chutes se font à la journée en petit avion depuis Georgetown, une heure de vol dans chaque sens',
    'achgabat/darvaza': 'le cratère est à quatre heures de route d’Achgabat : on y dort sous la yourte et l’on rentre le lendemain',
  };

  it('place chaque activité près de sa destination', () => {
    // Le garde-fou contre la faute de frappe sur une coordonnée : une erreur
    // d'un degré sur la longitude déplace un musée de quatre-vingts kilomètres,
    // et l'itinéraire se met à traverser la mer entre deux créneaux.
    //
    // Le seuil ordinaire reste bas. Les quelques excursions qui le dépassent
    // sont nommées au-dessus, avec leur raison : une liste fermée se relit,
    // là où un seuil large laisserait passer la vraie erreur.
    for (const activite of ACTIVITES) {
      const destination = findDestination(activite.destinationId)!;
      const km = haversineKm(destination, activite);
      const limite = activite.id in LOINTAINES ? 300 : activite.id in EXCURSIONS ? 210 : 80;
      expect(km, `${activite.id} est à ${Math.round(km)} km de sa destination`).toBeLessThan(limite);
    }
  });

  it('n’autorise pas une excursion qui n’en est plus une', () => {
    // Si une entrée disparaît du catalogue, sa dérogation doit disparaître
    // avec elle : sinon la liste devient un tapis sous lequel on balaie.
    for (const id of [...Object.keys(EXCURSIONS), ...Object.keys(LOINTAINES)]) {
      expect(trouverActivite(id), id).toBeDefined();
    }
  });

  it('n’annonce que des envies que le moteur connaît', () => {
    for (const activite of ACTIVITES) {
      expect(PREFERENCE_AXES, activite.id).toContain(activite.axis);
    }
  });

  it('n’appelle « à la journée » que ce qui prend la journée', () => {
    // Trois heures à dix-neuf kilomètres, c'est une matinée : le programme y
    // consacrait la journée entière, et l'anglais disait « takes the whole day ».
    const courtes = ACTIVITES.filter((activite) => {
      const trajet = (2 * haversineKm(findDestination(activite.destinationId)!, activite)) / 50;
      return activite.moment === 'journee' && activite.dureeHeures + trajet <= 4.5;
    });
    expect(courtes.map((activite) => activite.id)).toEqual([]);
  });

  it('donne des durées et des prix vraisemblables', () => {
    for (const activite of ACTIVITES) {
      // Une demi-heure au minimum : en dessous ce n'est pas un créneau.
      expect(activite.dureeHeures, activite.id).toBeGreaterThanOrEqual(0.5);
      // Deux nuits : au-delà ce n'est plus une activité, c'est un séjour.
      expect(activite.dureeHeures, activite.id).toBeLessThanOrEqual(48);
      expect(activite.prixCents, activite.id).toBeGreaterThanOrEqual(0);
      expect(activite.prixCents, activite.id).toBeLessThanOrEqual(50_000);
      // Un prix en centimes est un entier : un demi-centime ne se paie pas.
      expect(Number.isInteger(activite.prixCents), activite.id).toBe(true);
    }
  });

  it('écrit ses étiquettes Wikipédia au bon format', () => {
    for (const activite of ACTIVITES) {
      if (!activite.wikipedia) continue;
      expect(activite.wikipedia, activite.id).toMatch(/^[a-z]{2,3}:.{2,}$/u);
    }
  });

  it('écrit ses titres Wikipédia avec l’apostrophe de Wikipédia', () => {
    // Wikipédia titre ses articles avec l'apostrophe droite. Vérifiés un par
    // un le 23 septembre 2026, treize titres introuvables du carnet portaient
    // une apostrophe typographique, et six l'étaient pour cette seule raison
    // — « Lac d’Annecy » au lieu de « Lac d'Annecy ». Leurs activités
    // restaient sans photo. Le reste de l'application veut l'apostrophe
    // typographique ; les titres, non.
    for (const activite of ACTIVITES) {
      if (!activite.wikipedia) continue;
      expect(activite.wikipedia.includes('’'), activite.id).toBe(false);
    }
  });

  it('résume chaque activité sans la vendre', () => {
    for (const activite of ACTIVITES) {
      expect(activite.resume.length, activite.id).toBeGreaterThan(20);
      expect(activite.resume.length, activite.id).toBeLessThan(200);
      // Les apostrophes typographiques partout : le reste de l'application les
      // utilise, et un mélange se voit à l'écran.
      expect(activite.resume.includes("'"), activite.id).toBe(false);
      expect(activite.nom.includes("'"), activite.id).toBe(false);
    }
  });

  it('sait dire quelles destinations il couvre', () => {
    const couvertes = destinationsAvecActivites();
    expect(couvertes.length).toBeGreaterThan(50);
    expect(couvertes).toContain('bali');
    // Le tri rend la liste stable d'un affichage à l'autre.
    expect([...couvertes].sort()).toEqual(couvertes);
  });

  it('donne au moins six idées à chaque destination', () => {
    // Le plancher atteint le 27 décembre 2026 : une destination ajoutée au
    // catalogue arrive avec ses six activités, ou n'arrive pas.
    const troPeu = DESTINATIONS.filter((destination) => activitesDe(destination.id).length < 6);
    expect(troPeu.map((destination) => destination.id)).toEqual([]);
    // L'accueil annonce « plus de 4 000 activités ».
    expect(ACTIVITES.length).toBeGreaterThan(4000);
  });

  it('donne de quoi tenir une semaine aux villes les plus connues', () => {
    // Sept jours font douze créneaux. Six idées en laissaient la moitié sur un
    // titre comme « Musées et monuments » : la vague du 30 décembre 2026 a mené
    // ces villes à une douzaine d'idées ou plus, à tous les moments du jour. Les
    // douze dernières sont celles que l'accueil met en avant au fil des mois.
    const villes = [
      'paris', 'rome', 'barcelone', 'londres', 'lisbonne', 'new-york', 'amsterdam', 'madrid', 'berlin', 'prague',
      'budapest', 'athenes', 'marrakech', 'istanbul', 'tokyo', 'kyoto', 'bangkok', 'dubai', 'venise', 'florence',
      'naples', 'vienne', 'porto', 'seville', 'copenhague', 'dublin', 'edimbourg', 'singapour', 'le-caire', 'montreal',
      'san-francisco', 'los-angeles', 'rio-de-janeiro', 'le-cap', 'sydney', 'milan', 'bruxelles', 'valence', 'cracovie', 'nice',
      'mexico', 'reykjavik', 'madere', 'cancun', 'hanoi', 'phuket', 'agadir', 'tenerife', 'cusco', 'zanzibar', 'bergen', 'carthagene',
    ];
    for (const id of villes) {
      const idees = activitesDe(id);
      const combien = (...moments: string[]) => idees.filter((activite) => moments.includes(activite.moment)).length;
      expect(idees.length, id).toBeGreaterThanOrEqual(11);
      expect(combien('matin'), `${id}, le matin`).toBeGreaterThanOrEqual(3);
      expect(combien('apres-midi', 'soir'), `${id}, après midi`).toBeGreaterThanOrEqual(5);
      expect(combien('journee'), `${id}, à la journée`).toBeGreaterThanOrEqual(1);
      expect(new Set(idees.map((activite) => activite.axis)).size, `${id}, envies`).toBeGreaterThanOrEqual(4);
    }
  });

  it('propose de quoi remplir dix jours à Bali', () => {
    // Le cas qui a révélé la panne : un séjour de dix jours n'affichait que
    // des intitulés neutres, parce qu'aucun lieu réel n'arrivait jamais.
    const bali = activitesDe('bali');
    expect(bali.length).toBeGreaterThanOrEqual(8);
    // Et pas dix fois la même envie : une journée entière de temples lasse.
    expect(new Set(bali.map((activite) => activite.axis)).size).toBeGreaterThanOrEqual(5);
  });

  it('traduit les activités en lieux utilisables par l’itinéraire', () => {
    const lieux = poisDeLaDestination('bali');
    expect(lieux.length).toBe(activitesDe('bali').length);
    for (const lieu of lieux) {
      expect(lieu.id.startsWith('activite:')).toBe(true);
      expect(lieu.name.length).toBeGreaterThan(2);
      expect(lieu.label.length).toBeGreaterThan(2);
    }
  });

  it('ne renvoie rien pour une destination qu’il ne connaît pas', () => {
    expect(activitesDe('destination-inconnue')).toEqual([]);
    expect(poisDeLaDestination('destination-inconnue')).toEqual([]);
    expect(prixMedianCents('destination-inconnue')).toBeNull();
  });

  it('retrouve une activité par son identifiant', () => {
    const batur = trouverActivite('bali/batur');
    expect(batur?.nom).toContain('Batur');
    expect(trouverActivite('bali/inexistant')).toBeUndefined();
  });

  it('cherche sans se soucier des accents ni de la casse', () => {
    expect(chercherActivites('paris', 'EIFFEL').map((a) => a.id)).toContain('paris/tour-eiffel');
    expect(chercherActivites('kyoto', 'bambou').length).toBeGreaterThan(0);
    expect(chercherActivites('paris', '').length).toBe(activitesDe('paris').length);
  });

  it('calcule un prix médian à partir des seules entrées payantes', () => {
    // Les activités gratuites ne doivent pas tirer la médiane vers zéro : une
    // journée où l'on marche dans un quartier ne coûte rien, et ça ne dit rien
    // de ce que coûte un musée.
    const median = prixMedianCents('paris');
    expect(median).not.toBeNull();
    expect(median!).toBeGreaterThan(0);
  });

  it('renvoie vers une recherche, jamais vers un produit ni un affilié', () => {
    const batur = trouverActivite('bali/batur')!;
    const lien = rechercherLaSortie(batur, 'Bali');
    const url = new URL(lien);
    expect(url.protocol).toBe('https:');
    expect(url.searchParams.get('q')).toContain('Batur');
    // Aucun identifiant de partenaire : le lien ne nous rapporte rien, et il
    // ne doit pas avoir l'air de le faire.
    for (const suspect of ['partner_id', 'aid', 'ref', 'utm_source', 'cmp']) {
      expect(url.searchParams.has(suspect), suspect).toBe(false);
    }
  });

  it('distingue ce qui se réserve de ce qui se traverse', () => {
    expect(seReserve(trouverActivite('bali/batur')!)).toBe(true);
    expect(seReserve(trouverActivite('paris/montmartre')!)).toBe(false);
    // Une assiette a un prix, pas de billet ; une dégustation, si.
    expect(seReserve(trouverActivite('lisbonne/pasteis')!)).toBe(false);
    expect(seReserve(trouverActivite('naples/pizza')!)).toBe(false);
    expect(seReserve({ nom: 'Une bodega de Jerez', category: 'boutique', axis: 'food', prixCents: 2_000 })).toBe(true);
  });

  it('dit ce qu’est l’activité, pas la case où OpenStreetMap la range', () => {
    const libelle = (id: string) => libelleActivite(trouverActivite(id)!);
    // « Marché » au-dessus de Trastevere, « Détente » au-dessus d'une pizza.
    expect(libelle('rome/trastevere')).toBe('Sortie du soir');
    expect(libelle('naples/pizza')).toBe('Spécialité');
    expect(libelle('osaka/dotonbori')).toBe('Balade gourmande');
    expect(libelle('cracovie/kazimierz')).toBe('Balade');
    // Un vrai marché reste un marché, dans toutes les langues où il se nomme.
    for (const nom of ['Le marché de Papeete', 'Le souk El Had', 'Le Borough Market', 'Le Mercadão', 'Les halles d’Avignon', 'La feria de San Telmo']) {
      expect(libelleActivite({ nom, category: 'marche', axis: 'shopping', moment: 'matin' }), nom).toBe('Marché');
    }
    expect(libelle('rome/colisee')).toBe('Monument');
  });

  it('lit dans le carnet l’heure de ce qui se voit tôt', () => {
    const heure = (nom: string, resume = '', moment: 'matin' | 'soir' = 'matin') => heureDeLActivite({ nom, resume, moment });
    expect(heure('Le Taj Mahal au lever du soleil')).toBe('06:00');
    expect(heure('Les oiseaux de paradis', 'Avant l’aube dans la forêt.')).toBe('05:00');
    expect(heure('Les torii', 'Avant huit heures, on y est seul.')).toBe('07:30');
    expect(heure('Le sanctuaire', 'Venez tôt : la file est longue.')).toBe('08:00');
    // « Plutôt » n'est pas « tôt », et une nuit « jusqu’à l’aube » n'est pas un matin.
    expect(heure('La mosquée', 'Quelques salles se visitent, plutôt le matin.')).toBeUndefined();
    expect(heure('Un splav', 'Des barges-clubs, jusqu’à l’aube.', 'soir')).toBeUndefined();
    expect(heure('Un bal', 'On danse jusqu’à l’aube.')).toBeUndefined();
    expect(poisDeLaDestination('agra').find((lieu) => lieu.id === 'activite:agra/taj-mahal')?.heure).toBe('06:00');
  });
});
