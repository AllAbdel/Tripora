/**
 * Les régions qu'on cherche par leur nom : la Toscane, les Cyclades, la Corse.
 *
 * Ni une ville ni un pays, et pourtant ce que les gens tapent. Seulement celles
 * dont le nom sert vraiment à choisir un voyage, avec les destinations du
 * catalogue qui s'y trouvent, la plus demandée d'abord. Un test vérifie que
 * chacune existe et qu'une région en réunit au moins deux — une seule, et la
 * ville suffit : son autre nom est dans `noms-etrangers.ts`.
 */
export interface RegionDuCatalogue {
  id: string;
  nom: string;
  autresNoms: readonly string[];
  villes: readonly string[];
}

export const REGIONS: readonly RegionDuCatalogue[] = [
  // ------------------------------------------------------------- France --
  { id: 'corse', nom: 'Corse', autresNoms: ['Corsica'], villes: ['ajaccio', 'porto-vecchio', 'bastia'] },
  { id: 'provence', nom: 'Provence', autresNoms: ['Provence-Alpes-Côte d’Azur', 'PACA', 'Sud de la France', 'South of France'], villes: ['marseille', 'avignon', 'aix-en-provence', 'nice'] },
  { id: 'bretagne', nom: 'Bretagne', autresNoms: ['Brittany', 'Breizh'], villes: ['saint-malo', 'rennes', 'brest'] },
  { id: 'normandie', nom: 'Normandie', autresNoms: ['Normandy'], villes: ['honfleur', 'caen'] },
  { id: 'alsace', nom: 'Alsace', autresNoms: ['Elsass', 'Marchés de Noël'], villes: ['strasbourg', 'colmar'] },
  { id: 'pays-basque', nom: 'Pays basque', autresNoms: ['Basque Country', 'Euskadi', 'Euskal Herria', 'País Vasco'], villes: ['biarritz', 'saint-sebastien', 'bilbao'] },
  { id: 'occitanie', nom: 'Occitanie', autresNoms: ['Languedoc'], villes: ['toulouse', 'montpellier', 'carcassonne', 'perpignan', 'lourdes'] },
  { id: 'aquitaine', nom: 'Aquitaine', autresNoms: ['Nouvelle-Aquitaine', 'Gironde', 'Landes'], villes: ['bordeaux', 'arcachon', 'biarritz', 'la-rochelle', 'sarlat', 'pau'] },
  { id: 'pyrenees', nom: 'Pyrénées', autresNoms: ['Pyrenees', 'Pirineos'], villes: ['lourdes', 'pau', 'andorre'] },
  { id: 'alpes', nom: 'Alpes', autresNoms: ['Alps', 'Alpen', 'Alpi', 'Haute-Savoie', 'Savoie'], villes: ['chamonix', 'annecy', 'grenoble', 'zermatt', 'interlaken', 'innsbruck', 'dolomites', 'garmisch'] },
  { id: 'bourgogne', nom: 'Bourgogne et Beaujolais', autresNoms: ['Burgundy'], villes: ['dijon', 'lyon'] },
  { id: 'antilles', nom: 'Antilles', autresNoms: ['Caraïbes', 'Caribbean', 'Karibik', 'Caribe', 'Antilles françaises', 'West Indies'], villes: ['guadeloupe', 'martinique', 'saint-barthelemy', 'punta-cana', 'la-havane', 'jamaique', 'bahamas', 'barbade', 'curacao', 'aruba', 'porto-rico', 'soufriere-sainte-lucie', 'english-harbour', 'grand-cayman', 'tobago', 'roseau', 'bequia', 'tortola', 'providenciales', 'saint-georges-grenade', 'basseterre', 'varadero', 'saint-domingue'] },
  // ------------------------------------------------------------ Espagne --
  { id: 'andalousie', nom: 'Andalousie', autresNoms: ['Andalucía', 'Andalusia', 'Costa del Sol'], villes: ['seville', 'grenade', 'cordoue', 'malaga', 'cadix'] },
  { id: 'baleares', nom: 'Baléares', autresNoms: ['Balearic Islands', 'Balearen', 'Islas Baleares'], villes: ['majorque', 'ibiza', 'minorque', 'formentera'] },
  { id: 'canaries', nom: 'Canaries', autresNoms: ['Canary Islands', 'Îles Canaries', 'Kanaren', 'Islas Canarias'], villes: ['tenerife', 'gran-canaria', 'lanzarote', 'fuerteventura', 'la-palma'] },
  { id: 'catalogne', nom: 'Catalogne', autresNoms: ['Catalonia', 'Catalunya', 'Cataluña'], villes: ['barcelone', 'costa-brava'] },
  { id: 'galice', nom: 'Galice', autresNoms: ['Galicia'], villes: ['saint-jacques', 'vigo'] },
  { id: 'nord-espagne', nom: 'Nord de l’Espagne', autresNoms: ['Espagne verte', 'Green Spain', 'Costa Verde'], villes: ['saint-sebastien', 'bilbao', 'santander', 'asturies', 'saint-jacques', 'vigo'] },
  // ------------------------------------------------------------- Italie --
  { id: 'toscane', nom: 'Toscane', autresNoms: ['Tuscany', 'Toscana', 'Toskana'], villes: ['florence', 'sienne', 'pise'] },
  { id: 'sicile', nom: 'Sicile', autresNoms: ['Sicily', 'Sicilia', 'Sizilien'], villes: ['palerme', 'catane', 'taormine', 'syracuse', 'agrigente'] },
  { id: 'sardaigne', nom: 'Sardaigne', autresNoms: ['Sardinia', 'Sardegna', 'Sardinien', 'Cerdeña'], villes: ['cagliari', 'olbia', 'alghero'] },
  { id: 'pouilles', nom: 'Pouilles', autresNoms: ['Puglia', 'Apulia', 'Apulien'], villes: ['bari', 'lecce', 'matera'] },
  { id: 'venetie', nom: 'Vénétie', autresNoms: ['Veneto'], villes: ['venise', 'verone', 'padoue', 'lac-de-garde', 'dolomites'] },
  { id: 'lombardie', nom: 'Lombardie', autresNoms: ['Lombardy', 'Lombardia'], villes: ['milan', 'come', 'bergame', 'lac-de-garde'] },
  { id: 'lacs-italiens', nom: 'Lacs italiens', autresNoms: ['Italian Lakes', 'Lac Majeur', 'Lago Maggiore', 'Laghi'], villes: ['come', 'lac-de-garde', 'lugano'] },
  { id: 'ligurie', nom: 'Ligurie', autresNoms: ['Liguria', 'Riviera italienne', 'Italian Riviera'], villes: ['cinque-terre', 'genes', 'portofino'] },
  { id: 'emilie-romagne', nom: 'Émilie-Romagne', autresNoms: ['Emilia-Romagna'], villes: ['bologne', 'ravenne', 'rimini', 'ferrare'] },
  { id: 'campanie', nom: 'Campanie', autresNoms: ['Campania', 'Pompéi', 'Pompei', 'Vésuve'], villes: ['naples', 'amalfi', 'ischia'] },
  { id: 'ombrie', nom: 'Ombrie', autresNoms: ['Umbria'], villes: ['perouse', 'assise'] },
  // -------------------------------------------------------------- Grèce --
  { id: 'cyclades', nom: 'Cyclades', autresNoms: ['Kykladen', 'Cícladas', 'Cicladi'], villes: ['santorin', 'mykonos', 'naxos', 'paros', 'milos'] },
  { id: 'crete', nom: 'Crète', autresNoms: ['Crete', 'Kreta', 'Creta', 'Kriti'], villes: ['crete-la-canee', 'crete-heraklion'] },
  { id: 'iles-grecques', nom: 'Îles grecques', autresNoms: ['Greek Islands', 'Griechische Inseln', 'Isole greche', 'Islas griegas'], villes: ['santorin', 'mykonos', 'crete-la-canee', 'crete-heraklion', 'rhodes', 'corfou', 'naxos', 'paros', 'milos', 'zakynthos', 'kefalonia', 'kos', 'skiathos', 'lesbos'] },
  { id: 'iles-ioniennes', nom: 'Îles ioniennes', autresNoms: ['Ionian Islands'], villes: ['corfou', 'zakynthos', 'kefalonia'] },
  { id: 'dodecanese', nom: 'Dodécanèse', autresNoms: ['Dodecanese'], villes: ['rhodes', 'kos'] },
  // ------------------------------------------------ Europe du Nord-Ouest --
  { id: 'ecosse', nom: 'Écosse', autresNoms: ['Scotland', 'Schottland', 'Escocia', 'Scozia'], villes: ['edimbourg', 'edimbourg-highlands', 'skye', 'glasgow', 'shetland'] },
  { id: 'angleterre', nom: 'Angleterre', autresNoms: ['England', 'Inglaterra', 'Inghilterra'], villes: ['londres', 'bath', 'oxford', 'cambridge', 'york', 'liverpool', 'manchester', 'cornouailles', 'brighton', 'bristol', 'newcastle'] },
  { id: 'flandre', nom: 'Flandre', autresNoms: ['Flanders', 'Vlaanderen', 'Flandres'], villes: ['bruges', 'gand', 'anvers', 'lille'] },
  { id: 'baviere', nom: 'Bavière', autresNoms: ['Bavaria', 'Bayern', 'Baviera'], villes: ['munich', 'baviere-chateaux', 'nuremberg', 'garmisch'] },
  { id: 'bade', nom: 'Bade et Forêt-Noire', autresNoms: ['Black Forest', 'Schwarzwald', 'Baden'], villes: ['foret-noire', 'heidelberg', 'constance', 'stuttgart'] },
  { id: 'scandinavie', nom: 'Scandinavie', autresNoms: ['Scandinavia', 'Skandinavien', 'Escandinavia', 'Pays nordiques', 'Nordics'], villes: ['copenhague', 'stockholm', 'oslo', 'bergen', 'lofoten', 'tromso', 'helsinki', 'goteborg', 'alesund', 'stavanger', 'rovaniemi', 'malmo', 'visby', 'aarhus', 'kiruna'] },
  { id: 'laponie', nom: 'Laponie', autresNoms: ['Lapland', 'Lappland', 'Laponia', 'Lapponia', 'Aurores boréales', 'Northern Lights'], villes: ['rovaniemi', 'tromso', 'kiruna'] },
  { id: 'fjords', nom: 'Fjords de Norvège', autresNoms: ['Norwegian Fjords', 'Fjord'], villes: ['bergen', 'alesund', 'stavanger', 'lofoten'] },
  { id: 'pays-baltes', nom: 'Pays baltes', autresNoms: ['Baltics', 'Baltic States', 'Baltikum', 'Países bálticos'], villes: ['riga', 'tallinn', 'vilnius', 'tartu', 'parnu', 'kaunas', 'nida'] },
  // -------------------------------------------------- Europe du Sud-Est --
  { id: 'balkans', nom: 'Balkans', autresNoms: ['Balkan', 'Balcanes', 'Balcani'], villes: ['kotor', 'mostar', 'sarajevo', 'ohrid', 'budva', 'belgrade', 'tirana', 'saranda', 'berat', 'skopje', 'pristina', 'novi-sad'] },
  { id: 'dalmatie', nom: 'Dalmatie', autresNoms: ['Dalmatia', 'Dalmatien', 'Côte dalmate'], villes: ['dubrovnik', 'split', 'zadar', 'hvar'] },
  { id: 'transylvanie', nom: 'Transylvanie', autresNoms: ['Transylvania', 'Dracula'], villes: ['brasov', 'sibiu', 'cluj'] },
  { id: 'riviera-turque', nom: 'Côte turque', autresNoms: ['Turkish Riviera', 'Türkische Riviera', 'Côte lycienne'], villes: ['antalya', 'fethiye', 'bodrum'] },
  { id: 'caucase', nom: 'Caucase', autresNoms: ['Caucasus', 'Kaukasus', 'Cáucaso'], villes: ['tbilisi', 'kazbegi', 'batoumi', 'erevan', 'bakou'] },
  // --------------------------------------------- Afrique et Moyen-Orient --
  { id: 'maghreb', nom: 'Maghreb', autresNoms: ['Afrique du Nord', 'North Africa'], villes: ['marrakech', 'fes', 'chefchaouen', 'essaouira', 'tunis', 'djerba', 'alger', 'agadir', 'tanger', 'rabat', 'casablanca', 'oran', 'constantine'] },
  { id: 'sahara', nom: 'Sahara', autresNoms: ['Désert marocain', 'Désert tunisien'], villes: ['merzouga', 'ouarzazate', 'tozeur', 'dakhla'] },
  { id: 'mer-rouge', nom: 'Mer Rouge', autresNoms: ['Red Sea', 'Rotes Meer', 'Mar Rojo', 'Mar Rosso'], villes: ['hurghada', 'charm-el-cheikh', 'djeddah', 'djibouti'] },
  { id: 'ocean-indien', nom: 'Océan Indien', autresNoms: ['Indian Ocean', 'Indischer Ozean', 'Mascareignes'], villes: ['maurice', 'la-reunion', 'seychelles', 'maldives', 'zanzibar', 'madagascar', 'mayotte', 'comores'] },
  { id: 'golfe', nom: 'Golfe Persique', autresNoms: ['Gulf', 'Moyen-Orient', 'Middle East', 'Golfe'], villes: ['dubai', 'abou-dabi', 'doha', 'mascate', 'bahrein', 'koweit', 'riyad'] },
  { id: 'safari', nom: 'Safaris d’Afrique', autresNoms: ['Safari'], villes: ['ngorongoro', 'nairobi-masai-mara', 'kruger', 'okavango', 'kilimandjaro', 'kampala'] },
  // --------------------------------------------------------------- Asie --
  { id: 'asie-du-sud-est', nom: 'Asie du Sud-Est', autresNoms: ['Southeast Asia', 'South East Asia', 'Südostasien', 'Sudeste asiático'], villes: ['bangkok', 'bali', 'siem-reap', 'hanoi', 'luang-prabang', 'singapour', 'chiang-mai', 'ho-chi-minh', 'kuala-lumpur', 'palawan', 'hoi-an', 'phuket', 'krabi', 'penang'] },
  { id: 'iles-thailandaises', nom: 'Îles thaïlandaises', autresNoms: ['Thai Islands', 'Koh'], villes: ['phuket', 'krabi', 'koh-samui', 'koh-chang'] },
  { id: 'himalaya', nom: 'Himalaya', autresNoms: ['Himalayas'], villes: ['katmandou', 'pokhara', 'leh-ladakh', 'paro-bhoutan', 'darjeeling', 'rishikesh'] },
  { id: 'route-de-la-soie', nom: 'Route de la soie', autresNoms: ['Silk Road', 'Asie centrale', 'Central Asia', 'Seidenstraße'], villes: ['samarcande', 'boukhara', 'khiva', 'tachkent', 'almaty', 'bichkek', 'pamir'] },
  { id: 'rajasthan', nom: 'Rajasthan', autresNoms: ['Triangle d’or', 'Golden Triangle'], villes: ['jaipur', 'udaipur', 'agra', 'delhi'] },
  // ----------------------------------------------------------- Amériques --
  { id: 'californie', nom: 'Californie', autresNoms: ['California', 'Kalifornien'], villes: ['san-francisco', 'los-angeles', 'big-sur', 'yosemite', 'san-diego'] },
  { id: 'floride', nom: 'Floride', autresNoms: ['Florida', 'Orlando'], villes: ['miami', 'key-west'] },
  { id: 'ouest-americain', nom: 'Ouest américain', autresNoms: ['American West', 'Wild West', 'Parcs de l’Ouest', 'National Parks'], villes: ['grand-canyon', 'utah-parcs', 'yosemite', 'las-vegas', 'sedona', 'yellowstone', 'denver'] },
  { id: 'hawai', nom: 'Hawaï', autresNoms: ['Hawaii', 'Hawaï'], villes: ['honolulu', 'maui'] },
  { id: 'cote-est', nom: 'Côte est des États-Unis', autresNoms: ['East Coast', 'Nouvelle-Angleterre', 'New England'], villes: ['new-york', 'boston', 'washington', 'philadelphie', 'charleston', 'miami'] },
  { id: 'texas', nom: 'Texas', autresNoms: ['Tejas'], villes: ['austin', 'san-antonio'] },
  { id: 'yucatan', nom: 'Yucatán', autresNoms: ['Riviera Maya', 'Yucatan'], villes: ['merida', 'tulum', 'cancun'] },
  { id: 'patagonie-region', nom: 'Patagonie', autresNoms: ['Patagonia', 'Patagonien'], villes: ['patagonie', 'torres-del-paine', 'ushuaia', 'bariloche'] },
  { id: 'amazonie', nom: 'Amazonie', autresNoms: ['Amazon', 'Amazonas', 'Amazonia'], villes: ['manaus', 'iquitos'] },
  { id: 'andes', nom: 'Andes', autresNoms: ['Cordillère des Andes', 'Altiplano'], villes: ['cusco', 'titicaca', 'uyuni', 'la-paz', 'arequipa', 'quito', 'salta', 'atacama'] },
  { id: 'amerique-centrale', nom: 'Amérique centrale', autresNoms: ['Central America', 'Centroamérica', 'Mittelamerika'], villes: ['costa-rica', 'antigua-guatemala', 'panama', 'granada-nicaragua', 'belize', 'roatan', 'ruta-de-las-flores'] },
  // ------------------------------------------------------------- Océanie --
  { id: 'polynesie', nom: 'Polynésie', autresNoms: ['Polynesia', 'French Polynesia', 'Polynésie française'], villes: ['tahiti', 'bora-bora', 'rarotonga', 'samoa', 'tonga', 'wallis'] },
];
