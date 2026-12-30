"""
Les jours fériés et le week-end de chaque pays de départ, pour conges.ts.

La France garde son calendrier écrit à la main (conges.ts : fériés de la
métropole, vacances scolaires officielles). Pour les autres pays du
catalogue, ce script tire les fériés nationaux de la bibliothèque Python
`holidays` (licence MIT, https://github.com/vacanza/holidays) et les écrit
dans src/feries-du-monde.ts, embarqué : rien n'est demandé à un serveur au
moment de choisir ses dates.

    pip install holidays
    python3 packages/core/scripts/feries.py      → packages/core/src/feries-du-monde.ts

À relancer chaque année (le test de conges rappelle quand la dernière année
connue approche), en avançant PREMIERE et DERNIERE.

Ce que les données disent, et ne disent pas :
- les fériés **nationaux** seulement, ceux de tout le pays : un férié propre à
  un État, un Land ou un canton n'y est pas. Exception : le Royaume-Uni, où
  l'on retient l'Angleterre (lundi de Pâques, lundi d'août), où vivent
  84 % des Britanniques ;
- les jours reportés quand un férié tombe le week-end (Royaume-Uni,
  États-Unis…) y sont, marqués comme tels ;
- les fêtes musulmanes suivent l'observation de la lune : leur date est une
  estimation, marquée comme telle ;
- le week-end n'est pas partout le samedi et le dimanche (vendredi et samedi
  en Arabie saoudite, par exemple).
"""
import os
import re
import sys

import holidays

ICI = os.path.dirname(os.path.abspath(__file__))
SORTIE = os.path.join(ICI, '..', 'src', 'feries-du-monde.ts')
DESTINATIONS = os.path.join(ICI, '..', 'src', 'catalog', 'destinations.ts')
PREMIERE, DERNIERE = 2026, 2029
SUBDIVISIONS = {'GB': 'ENG'}

# Les noms les plus courants, en français. Un nom absent garde son nom anglais.
FRANCAIS = {
    "New Year's Day": 'Jour de l’an', 'Christmas Day': 'Noël', 'Good Friday': 'Vendredi saint',
    'Easter Monday': 'Lundi de Pâques', 'Labor Day': 'Fête du Travail', 'Labour Day': 'Fête du Travail',
    'Independence Day': 'Fête de l’indépendance', 'Eid al-Fitr': 'Aïd el-Fitr', 'Eid al-Adha': 'Aïd el-Kébir',
    'Boxing Day': 'Boxing Day', 'National Day': 'Fête nationale', 'Ascension Day': 'Ascension',
    "All Saints' Day": 'Toussaint', 'Assumption Day': 'Assomption', 'Pentecost Monday': 'Lundi de Pentecôte',
    'Easter Sunday': 'Pâques', 'Constitution Day': 'Fête de la Constitution', "Prophet's Birthday": 'Mouloud',
    'Victory Day': 'Jour de la Victoire', 'Second Day of Christmas': 'Lendemain de Noël', 'Pentecost': 'Pentecôte',
    'Epiphany': 'Épiphanie', 'Emancipation Day': 'Fête de l’émancipation', 'Republic Day': 'Fête de la République',
    'Eid al-Fitr Holiday': 'Aïd el-Fitr (congé)', 'Eid al-Adha Holiday': 'Aïd el-Kébir (congé)',
    'Maundy Thursday': 'Jeudi saint', 'Islamic New Year': 'Nouvel An musulman',
    'Immaculate Conception': 'Immaculée Conception', 'Corpus Christi': 'Fête-Dieu', 'Armistice Day': 'Armistice',
    "Mother's Day": 'Fête des mères', 'Holy Saturday': 'Samedi saint',
    "International Women's Day": 'Journée internationale des femmes', 'Liberation Day': 'Fête de la Libération',
    'Spring Festival': 'Norouz', 'International Labor Day': 'Fête du Travail', 'Christmas Eve': 'Veille de Noël',
    'Chinese New Year': 'Nouvel An chinois', 'National Heroes Day': 'Fête des héros nationaux', 'May Day': 'Premier mai',
    "King's Birthday": 'Anniversaire du roi', "Isra' and Mi'raj": 'Isra et Miraj', 'Statehood Day': 'Fête de l’État',
    "Saint Stephen's Day": 'Fête de la Saint-Étienne', 'Day of Arafah': 'Jour d’Arafat', "Women's Day": 'Journée des femmes',
    'Ashura': 'Achoura', 'Youth Day': 'Fête de la jeunesse', 'Diwali': 'Diwali', 'Easter': 'Pâques',
    "Children's Day": 'Fête des enfants', "Workers' Day": 'Fête du Travail', "All Souls' Day": 'Jour des morts',
    "International Workers' Day": 'Fête du Travail', "Martyrs' Day": 'Jour des martyrs', 'Family Day': 'Jour de la famille',
    "New Year's Eve": 'Veille du jour de l’an', 'National Independence Day': 'Fête de l’indépendance',
    'Whit Monday': 'Lundi de Pentecôte', 'Carnival Monday': 'Lundi gras', 'Carnival Tuesday': 'Mardi gras',
    'Abolition of Slavery': 'Abolition de l’esclavage', 'Lunar New Year': 'Nouvel An lunaire', 'May Holidays': 'Congés de mai',
    'Armed Forces Day': 'Journée des forces armées', "Worker's Day": 'Fête du Travail',
    "Day after New Year's Day": 'Lendemain du jour de l’an', 'Thanksgiving Day': 'Thanksgiving', 'Carnival': 'Carnaval',
    'Revolution Day': 'Fête de la Révolution', 'New Year Holidays': 'Congé du Nouvel An', 'Memorial Day': 'Memorial Day',
    'Tomb-Sweeping Day': 'Fête des morts (Qingming)', 'ANZAC Day': 'Anzac Day', 'Anzac Day': 'Anzac Day',
    "National Heroes' Day": 'Fête des héros nationaux', 'Remembrance Day': 'Jour du Souvenir',
    'Dragon Boat Festival': 'Fête des bateaux-dragons', 'Dormition of the Mother of God': 'Dormition',
    'Midsummer Day': 'Fête de la Saint-Jean', 'Midsummer Eve': 'Veille de la Saint-Jean', 'Spring Bank Holiday': 'Lundi de printemps',
    'Late Summer Bank Holiday': 'Lundi d’août', 'Summer Bank Holiday': 'Lundi d’août', 'Vesak Day': 'Vesak',
    "Father's Day": 'Fête des pères', 'Nowruz': 'Norouz', 'International Nowruz Day': 'Norouz', 'Nowruz Holiday': 'Norouz (congé)',
    'Chinese New Year (Spring Festival)': 'Nouvel An chinois', "Chinese New Year's Eve": 'Veille du Nouvel An chinois',
    'Europe Day': 'Journée de l’Europe', 'Songkran Festival': 'Songkran', 'Orthodox Christmas Day': 'Noël orthodoxe',
    'First Day of Ramadan': 'Début du ramadan', 'Unity Day': 'Fête de l’unité', "King's Day": 'Fête du roi',
    "Saint Peter and Saint Paul's Day": 'Fête des saints Pierre et Paul', 'Columbus Day': 'Columbus Day',
    'Ash Wednesday': 'Mercredi des Cendres', 'Easter Saturday': 'Samedi saint', 'United Nations Day': 'Journée des Nations unies',
    'National Unity Day': 'Fête de l’unité nationale', 'Holi': 'Holi', 'Freedom Day': 'Fête de la liberté',
    'Veterans Day': 'Veterans Day', 'Mid-Autumn Festival': 'Fête de la mi-automne', 'Day After Christmas': 'Lendemain de Noël',
    "The Buddha's Birthday": 'Anniversaire du Bouddha', 'Juneteenth National Independence Day': 'Juneteenth',
    "Prophet Muhammad's Birthday": 'Mouloud', 'Prophet Mohammed\'s Birthday': 'Mouloud', 'Orthodox Easter Sunday': 'Pâques orthodoxe',
    'Orthodox Easter': 'Pâques orthodoxe', 'Catholic Easter': 'Pâques', 'Catholic Easter Sunday': 'Pâques',
    'Catholic Christmas Day': 'Noël', 'Reformation Day': 'Fête de la Réformation', "Saint Joseph's Day": 'Fête de la Saint-Joseph',
    "Saint Andrew's Day": 'Fête de la Saint-André', 'Martin Luther King Jr. Day': 'Martin Luther King Day', "President's Day": 'Presidents’ Day',
    "Washington's Birthday": 'Presidents’ Day', 'Independence Day Holiday': 'Fête de l’indépendance (congé)',
    'New Year Holiday': 'Congé du Nouvel An', "New Year's Holiday": 'Congé du Nouvel An', "New Year's Day Holiday": 'Congé du Nouvel An',
    # Au Japon, un jour coincé entre deux fériés ; en Pologne, le 1er mai : pas la fête nationale.
    'National Holiday': 'Jour férié national', 'National Day Holiday': 'Fête nationale (congé)', 'Constitution Day Holiday': 'Fête de la Constitution (congé)',
    'Substitute Holiday': 'Jour reporté', 'Day off': 'Jour de pont', 'Laylat al-Qadr': 'Nuit du destin', 'Green Monday': 'Lundi pur',
    'Great Prayer Day': 'Grand jour de prière', 'Whit Sunday': 'Pentecôte', "Saint Patrick's Day": 'Fête de la Saint-Patrick',
    'Early May Bank Holiday': 'Lundi de mai', 'Sunday': 'Dimanche',
    # Des noms propres à un pays, là où des francophones habitent ou s'installent.
    'German Unity Day': 'Jour de l’Unité allemande', 'Assumption Of Mary Day': 'Assomption',
    'Saint Francis of Assisi, Patron Saint of Italy': 'Fête de saint François d’Assise',
    'Day of Portugal, Camões, and the Portuguese Communities': 'Jour du Portugal',
    'Restoration of Independence Day': 'Restauration de l’indépendance', "Saint Brigid's Day": 'Fête de sainte Brigitte',
    'June Bank Holiday': 'Lundi de juin', 'August Bank Holiday': 'Lundi d’août', 'October Bank Holiday': 'Lundi d’octobre',
    'National Day of the Third of May': 'Fête du 3 Mai', 'Christmas': 'Noël', 'National Labor Day': 'Fête du Travail',
    'National Labour Day': 'Fête du Travail', "International Worker's Day": 'Fête du Travail', 'Labour and Solidarity Day': 'Fête du Travail',
    "Labor Day and International Workers' Solidarity Day": 'Fête du Travail', "Heroes' Day": 'Fête des héros',
    'Army Day': 'Fête de l’armée', 'National Youth Day': 'Fête de la jeunesse', "National Women's Day": 'Journée nationale des femmes',
    "International Women's Rights Day": 'Journée internationale des femmes', "National Mother's Day": 'Fête des mères',
    "National Father's Day": 'Fête des pères', "National Children's Day": 'Fête des enfants', 'National Flag Day': 'Fête du drapeau',
    'Africa Day': 'Journée de l’Afrique', 'Human Rights Day': 'Journée des droits de l’homme', 'Heritage Day': 'Fête du patrimoine',
    'Day of Reconciliation': 'Jour de la Réconciliation', 'Day of Goodwill': 'Jour de la Bonne Volonté',
    'National Day of Thanksgiving': 'Journée d’action de grâce', 'Independence and Republic Day': 'Fête de l’indépendance et de la République',
    'Arrival of Indentured Laborers': 'Arrivée des travailleurs engagés', 'Chinese Spring Festival': 'Nouvel An chinois',
    'Diwali (Deepavali)': 'Diwali', 'Coronation Day': 'Jour du Couronnement', 'State Foundation Day': 'Fondation de l’État', 'Founding Day Holiday': 'Fondation de l’État',
    # Le Japon et la Corée du Sud.
    'Coming of Age Day': 'Jour de la majorité', 'Foundation Day': 'Fondation du pays', "Emperor's Birthday": 'Anniversaire de l’empereur',
    'Vernal Equinox Day': 'Équinoxe de printemps', 'Showa Day': 'Jour de Showa', 'Greenery Day': 'Jour de la nature',
    'Marine Day': 'Jour de la mer', 'Mountain Day': 'Jour de la montagne', 'Respect for the Aged Day': 'Jour des personnes âgées',
    'Autumnal Equinox Day': 'Équinoxe d’automne', 'Sports Day': 'Jour du sport', 'Culture Day': 'Jour de la culture',
    'Labor Thanksgiving Day': 'Jour du travail et de la gratitude', 'Korean New Year': 'Nouvel An coréen',
    'The day preceding Korean New Year': 'Veille du Nouvel An coréen', 'The second day of Korean New Year': 'Lendemain du Nouvel An coréen',
    'Independence Movement Day': 'Mouvement du 1er mars', "Buddha's Birthday": 'Anniversaire du Bouddha', 'Local Election Day': 'Élections locales',
    'National Assembly Election Day': 'Élections législatives', 'The day preceding Chuseok': 'Veille de Chuseok',
    'The second day of Chuseok': 'Lendemain de Chuseok', 'National Foundation Day': 'Fondation de la Corée', 'Hangul Day': 'Jour de l’alphabet coréen',
    # La Chine (Hong Kong, Macao, Taïwan), le Vietnam, la Thaïlande, l'Inde, l'Indonésie.
    "Chinese New Year's Day": 'Nouvel An chinois', 'The second day of Chinese New Year': 'Nouvel An chinois, 2e jour',
    'The third day of Chinese New Year': 'Nouvel An chinois, 3e jour', 'The fourth day of Chinese New Year': 'Nouvel An chinois, 4e jour',
    'Chinese New Year (Second Day)': 'Nouvel An chinois, 2e jour', 'The Day following Mid-Autumn Festival': 'Lendemain de la mi-automne',
    'Double Ninth Festival': 'Fête du double neuf', 'Hong Kong S.A.R. Establishment Day': 'Rétrocession de Hong Kong',
    'Macao S.A.R. Establishment Day': 'Rétrocession de Macao', 'The first weekday after Christmas Day': 'Lendemain de Noël',
    'Founding Day of the Republic of China': 'Jour de l’an', 'Peace Memorial Day': 'Jour de la paix', "Confucius' Birthday": 'Anniversaire de Confucius',
    'Taiwan Restoration and Guningtou Victory Memorial Day': 'Rétrocession de Taïwan', "Lunar New Year's Eve": 'Veille du Nouvel An lunaire',
    'Second Day of Lunar New Year': 'Nouvel An lunaire, 2e jour', 'Third Day of Lunar New Year': 'Nouvel An lunaire, 3e jour',
    'Fourth Day of Lunar New Year': 'Nouvel An lunaire, 4e jour', 'Fifth Day of Lunar New Year': 'Nouvel An lunaire, 5e jour',
    "Hung Kings' Commemoration Day": 'Fête des rois Hung', 'Liberation Day/Reunification Day': 'Fête de la réunification',
    'Chakri Memorial Day': 'Jour de Chakri', "HM King Maha Vajiralongkorn's Birthday": 'Anniversaire du roi',
    "HM Queen Suthida's Birthday": 'Anniversaire de la reine', "HM Queen Sirikit The Queen Mother's Birthday": 'Anniversaire de la reine mère',
    'Buddhist Lent Day': 'Début du carême bouddhique', 'HM King Chulalongkorn Memorial Day': 'Mémoire du roi Chulalongkorn',
    'HM King Bhumibol Adulyadej Memorial Day': 'Mémoire du roi Bhumibol', "HM King Bhumibol Adulyadej the Great's Birthday": 'Anniversaire du roi Bhumibol',
    "Mahatma Gandhi's Birthday": 'Anniversaire de Gandhi', "Dr. B. R. Ambedkar's Birthday": 'Anniversaire d’Ambedkar',
    "Guru Nanak's Birthday": 'Anniversaire de Guru Nanak', "Mahavira's Birthday": 'Anniversaire de Mahavira', 'Day of Silence': 'Nyepi, jour du silence',
    'Eid al-Fitr Second Day': 'Aïd el-Fitr, 2e jour', 'Eid al-Fitr (Second Day)': 'Aïd el-Fitr, 2e jour', 'Pancasila Day': 'Jour du Pancasila',
    'Malaysia Day': 'Jour de la Malaisie', 'Birthday of HM Yang di-Pertuan Agong': 'Anniversaire du roi',
    # L'Europe centrale et du Sud, les pays baltes, la Turquie.
    'Saints Cyril and Methodius Day': 'Fête des saints Cyrille et Méthode', 'Jan Hus Day': 'Jour de Jan Hus',
    'Independent Czech State Restoration Day': 'Restauration de l’État tchèque', 'Independent Czechoslovak State Day': 'Indépendance de la Tchécoslovaquie',
    "Struggle for Freedom and Democracy Day and International Students' Day": 'Lutte pour la liberté et la démocratie',
    'Day of the Establishment of the Slovak Republic': 'Création de la République slovaque',
    "Epiphany (Three Kings' Day and Orthodox Christmas)": 'Épiphanie', 'Slovak National Uprising Anniversary': 'Soulèvement national slovaque',
    'Day of Victory over Fascism': 'Victoire sur le fascisme', 'Day of Our Lady of the Seven Sorrows': 'Notre-Dame des Sept Douleurs',
    'Saint John the Baptist': 'Fête de saint Jean-Baptiste', 'Unification of the Romanian Principalities Day': 'Union des principautés roumaines',
    "Saint George's Day, Day of the Bulgarian Army": 'Fête de la Saint-Georges', "Saint George's Day": 'Fête de la Saint-Georges',
    'Day of Slavonic Alphabet, Bulgarian Enlightenment and Culture': 'Fête de l’alphabet cyrillique', 'Unification Day': 'Fête de l’unification',
    'Ohi Day': 'Jour du Non', 'Glorifying Mother of God': 'Lendemain de Noël', 'Anti-Fascist Struggle Day': 'Lutte antifasciste',
    'Victory and Homeland Thanksgiving Day and Croatian Veterans Day': 'Victoire et reconnaissance nationale',
    "Prešeren's Day, the Slovenian Cultural Holiday": 'Fête de la culture slovène', 'Day of Uprising Against Occupation': 'Soulèvement contre l’occupation',
    'Day of Remembrance for the Dead': 'Jour des morts', 'Independence and Unity Day': 'Fête de l’indépendance et de l’unité',
    'First Day of Summer': 'Premier jour de l’été', 'Commerce Day': 'Fête du commerce', 'Independence Restoration Day': 'Restauration de l’indépendance',
    'Day of Restoration of Independence of Lithuania': 'Restauration de l’indépendance', 'Day of Restoration of the State of Lithuania': 'Rétablissement de l’État lituanien',
    'Day of Dew and Saint John': 'Fête de la Saint-Jean', 'Republic of Latvia Proclamation Day': 'Proclamation de la République',
    "National Sovereignty and Children's Day": 'Souveraineté nationale et fête des enfants',
    'Commemoration of Atatürk, Youth and Sports Day': 'Fête d’Atatürk, de la jeunesse et des sports',
    'Democracy and National Unity Day': 'Démocratie et unité nationale',
    # L'Amérique latine.
    'Universal Fraternization Day': 'Jour de l’an', "Tiradentes' Day": 'Jour de Tiradentes', 'Our Lady of Aparecida': 'Notre-Dame d’Aparecida',
    'Republic Proclamation Day': 'Proclamation de la République', 'National Day of Zumbi and Black Awareness': 'Conscience noire',
    "Benito Juárez's birthday": 'Anniversaire de Benito Juárez', 'May Revolution Day': 'Révolution de Mai',
    'National Day of Remembrance for Truth and Justice': 'Journée de la mémoire', "Veteran's Day and the Fallen in the Malvinas War": 'Anciens combattants des Malouines',
    'Respect for Cultural Diversity Day': 'Diversité culturelle', 'National Sovereignty Day': 'Souveraineté nationale',
    'Navy Day': 'Fête de la marine', 'National Indigenous Peoples Day': 'Journée des peuples autochtones', 'Our Lady of Mount Carmel': 'Notre-Dame du Mont-Carmel',
    "Meeting of Two Worlds' Day": 'Rencontre des deux mondes', 'Sacred Heart': 'Sacré-Cœur', 'Battle of Boyacá': 'Bataille de Boyacá',
    'Independence of Cartagena': 'Indépendance de Carthagène', 'Rose of Lima Day': 'Fête de sainte Rose de Lima',
    # Des pays où l'on parle français, dont la bibliothèque ne donne pas les noms en français.
    'Revolution and Youth Day': 'Fête de la Révolution et de la jeunesse', 'Evacuation Day': 'Fête de l’Évacuation',
    'Grand Magal of Touba': 'Grand Magal de Touba', 'Mawlid': 'Mouloud', 'Vodoun Festival': 'Fête du Vodoun',
    "Prince's Day": 'Fête du Prince', "Saint Devote's Day": 'Fête de sainte Dévote', 'Our Lady of Meritxell': 'Notre-Dame de Meritxell',
    'Janmashtami (Vaishnava)': 'Janmashtami', 'Candlemas': 'Chandeleur', 'Nativity of Mary': 'Nativité de Marie', 'Buddha Purnima': 'Anniversaire du Bouddha',
    'Independence (National) Day': 'Fête de l’indépendance', "Workers' Memorial Day": 'Journée du souvenir des travailleurs',
    "Veteran's Day": 'Fête des anciens combattants', 'National Prayer Day': 'Journée nationale de prière',
    'Orthodox Christmas': 'Noël orthodoxe', 'Christmas Day (by old style)': 'Noël orthodoxe', 'Christmas Day (by new style)': 'Noël',
    'Black Saturday': 'Samedi saint', 'Catholic Easter Monday': 'Lundi de Pâques', 'Orthodox Easter Monday': 'Lundi de Pâques orthodoxe',
    'Orthodox Good Friday': 'Vendredi saint orthodoxe', 'Feast of the Assumption': 'Assomption', 'Feast of the Immaculate Conception': 'Immaculée Conception',
    'Feast of Saint Joseph': 'Fête de la Saint-Joseph', 'Feast of Saint Peter and Saint Paul': 'Fête des saints Pierre et Paul',
    'International New Year Day': 'Jour de l’an', "The Day After New Year's Day": 'Lendemain du jour de l’an', 'Presidents Day': 'Presidents’ Day',
    "National Workers' Day": 'Fête du Travail', "Martyr's Day": 'Jour des martyrs', 'Martyrs Day': 'Jour des martyrs', 'Eid-ul-Fitr': 'Aïd el-Fitr',
    'Eid-ul-Adha': 'Aïd el-Kébir', 'Labour Day Holiday': 'Fête du Travail (congé)', 'Boxing Day Holiday': 'Boxing Day (congé)',
    'Eid al-Fitr (additional holiday)': 'Aïd el-Fitr (congé)', "International Workers' Solidarity Day": 'Fête du Travail',
    'Commemoration of the Dead': 'Jour des morts', 'Nowruz Day': 'Norouz', 'Nooruz Holiday': 'Norouz', 'Visaka Bochea Day': 'Vesak',
    'Visakha Bucha': 'Vesak', "Lao New Year's Day": 'Nouvel An lao', "Khmer New Year's Day": 'Nouvel An khmer', 'Lao National Day': 'Fête nationale',
    'Qatar National Day': 'Fête nationale', 'Gibraltar National Day': 'Fête nationale', "National Day of the People's Republic of China": 'Fête nationale',
    'Day After Good Friday': 'Samedi saint', 'Monday before Ash Wednesday': 'Lundi gras', 'Commonwealth Day': 'Journée du Commonwealth',
    'The Second Day following Mid-Autumn Festival': 'Surlendemain de la mi-automne', 'Day after Night of Power': 'Lendemain de la Nuit du destin',
    'Day after the Eid al-Adha': 'Lendemain de la Tabaski', "Day after Prophet's Birthday": 'Lendemain du Maouloud', 'Victory over Fascism Day': 'Victoire sur le fascisme',
}

# Là où un même nom anglais désigne autre chose qu'ailleurs, ou porte un autre nom en français.
PAR_PAYS = {
    # « Memorial Day » : le jour férié américain garde son nom, les autres non.
    **{code: {'Memorial Day': 'Jour du Souvenir'} for code in ('TL', 'TM')},
    'KR': {'Memorial Day': 'Jour du Souvenir', 'Liberation Day': 'Libération de la Corée'},
    # Le premier lundi de mai, et non le 1er mai.
    **{code: {'May Day': 'Lundi de mai'} for code in ('GB', 'IE', 'IM', 'JE')},
    'CO': {'Columbus Day': 'Jour de Christophe Colomb'},
    # « Święto Państwowe », la fête d'État : c'est le 1er mai.
    'PL': {'National Day': 'Fête du Travail'},
    # En Afrique de l'Ouest, l'Aïd el-Kébir est la Tabaski ; au Sénégal, l'Aïd el-Fitr est la Korité.
    **{code: {'Eid al-Adha': 'Tabaski', "Prophet's Birthday": 'Maouloud', 'Mawlid': 'Maouloud'} for code in ('BF', 'BJ', 'CI', 'GN', 'ML', 'NE', 'TG')},
    'SN': {'Eid al-Fitr': 'Korité', 'Eid al-Adha': 'Tabaski', "Prophet's Birthday": 'Maouloud (Gamou)', 'Ashura': 'Tamkharit'},
}

# La bibliothèque donne des noms français à une vingtaine de pays, chacun à sa façon :
# un même jour porte ici un même nom, écrit comme ailleurs dans Tripora. Le nom nu d'un
# saint est aussi celui d'une ville (Saint-Étienne) : la fête dit qu'elle en est une.
UNIFIES = {
    'Jour de l’an': ('Nouvel An', 'Nouvel an', '1er janvier', "Jour de l'An", "Jour de l'An Grégorien"),
    'Noël': ('Fête de Noël', 'Jour de Noël'),
    'Fête du Travail': ('Fête du travail', 'Journée du Travail'),
    'Vendredi saint': ('Vendredi Saint',), 'Pâques': ('Dimanche de Pâques',),
    'Ascension': ("Fête de l'Ascension", "Jour de l'Ascension"),
    'Assomption': ("Fête de l'Assomption", 'Assomption de Notre-Dame', 'Assomption de Marie'),
    'Toussaint': ('Fête de la Toussaint',), 'Fête nationale': ('Fête Nationale',),
    'Fête de l’indépendance': ("Fête de l'Indépendance", "Journée de l'Indépendance", "Jour de l'indépendance", "Fête de l'Indépendance Nationale"),
    'Aïd el-Fitr': ('Aïd-Al-Fitr', 'Eid al-Fitr', 'Fête de la rupture du jeûne', 'Fête de fin du Ramadan', 'Fin du Ramadan', "l'Aïd El-Fitr"),
    'Aïd el-Fitr, 2e jour': ('Eid al-Fitr deuxième jour',), 'Aïd el-Kébir, 2e jour': ('Eid al-Adha deuxième jour',),
    'Fête de l’indépendance, 2e jour': ("Fête de l'indépendance deuxième jour",),
    'Aïd el-Kébir': ('Aïd el-Adha', 'Aïd Al-Adha', 'Aïd al-Adha', 'Eid al-Adha', 'Fête du sacrifice'), 'Tabaski': ('Fête de la Tabaski',),
    'Mouloud': ('Anniversaire du prophète', 'Naissance du Prophète', 'Anniversaire du prophète Muhammad', 'El-Mawlid Ennabawi Echarif'),
    'Nouvel An musulman': ('Nouvel an musulman', 'Awal Moharram', "Fête de l'Hégire"),
    'Nouvel An amazigh': ('Nouvel an Amazigh', "Jour de l'An Amazigh"), 'Jour d’Arafat': ("Le jour d'Arafat", 'Arafat'),
    'Isra et Miraj': ('Al Isra et Al Mirague',), 'Début du ramadan': ('Ramadan',), 'Cham el-Nessim': ('Cham Al-Nessim',),
    'Victoire 1945': ('Fête de la Victoire',), 'Armistice': ("Jour de l'Armistice",), 'Jour des martyrs': ('Fête des Martyrs',),
    'Fête de la jeunesse': ('Fête de la Jeunesse',), 'Journée des forces armées': ('Fête des Forces Armées',),
    'Fête de la Libération': ('Journée de la Libération',), 'Fête des héros nationaux': ('Journée Nationale des Héros',),
    'Journée de l’Europe': ("Jour de l'Europe",), 'Lendemain de Noël': ('Le lendemain de Noël',),
    'Lendemain du jour de l’an': ('Le lendemain du Nouvel An',), 'Fête des saints Pierre et Paul': ('Saints Pierre et Paul',),
    'Journée des femmes': ('Journée des droits de la femme',), 'Journée nationale de la paix': ('Journée Nationale de la Paix',),
    'Révolution du roi et du peuple': ('La révolution du roi et du peuple',), 'Marche verte': ('La marche verte',),
    'Allégeance d’Oued Eddahab': ('Allégeance Oued Eddahab',), 'Libération du Sinaï': ('Fête de la Libération du Sinaï',),
    'Révolution du 25 janvier': ('Révolution de 25 Janvier et la fête de la Police',),
    'Révolution du 30 juin': ('Fête de la Révolution du 30 Juin',), 'Révolution du 23 juillet': ('Fête de la Révolution du 23 Juillet',),
    'Lendemain de la Tabaski': ('Lendemain de la Fête de la Tabaski',), 'Lendemain de la Nuit du destin': ('Lendemain de la Nuit du Destin',),
    'Lendemain du Maouloud': ("Lendemain de l'Anniversaire de la Naissance du Prophète Mahomet",),
    'Commémoration du génocide des Tutsi': ('Journée commémorative du Génocide perpétré contre les Tutsi en 1994',),
    'Umuganura': ("Journée d'Umuganura",), 'Fête de la citoyenneté': ('Fête de la Citoyenneté',),
    'Journée mondiale des enfants': ("Journée mondiale de l'enfance",),
    'Fête des héros nationaux et de la nationalité': ('Journée de la nationalité et des héros nationaux',),
    'Fête de la liberté et de la démocratie': ('Journée de la liberté et de la démocratie',),
    'Fête de Victor Schœlcher': ('Fête de Victor Schoelcher',),
    'Fête de saint Pierre Chanel': ('Saint Pierre Chanel',), 'Fête de la Saint-Étienne': ('Saint-Étienne',),
}
UNIFIER = {variante: nom for nom, variantes in UNIFIES.items() for variante in variantes}

ENTETE = '''/**
 * Les jours fériés nationaux et le week-end des pays de départ, hors France.
 *
 * Généré par `packages/core/scripts/feries.py` depuis la bibliothèque Python
 * `holidays` {version} (licence MIT) : ne pas modifier à la main. Années
 * {premiere} à {derniere}.
 *
 * Format compact, pour peser peu : `n` liste les noms ([français, anglais],
 * l'anglais omis quand il est identique) ; `d` liste les jours par année,
 * « 2027:0101 0,0326 1,… » sans les espaces — « MMJJ » suivi de l'indice du
 * nom et d'une marque éventuelle : `r` jour reporté (le férié tombe un
 * week-end), `e` date estimée (fêtes réglées sur la lune) ; `;` sépare les années.
 * `w` : les jours du week-end, numérotés comme `Date.getUTCDay()` (0 = dimanche).
 */
export interface FeriesDUnPays {{
  w: readonly number[];
  n: readonly (readonly [string] | readonly [string, string])[];
  d: string;
}}

export const FERIES_CONNUS = {{ premiere: {premiere}, derniere: {derniere} }} as const;

export const FERIES_DU_MONDE: Readonly<Record<string, FeriesDUnPays>> = {{
'''


def codes_du_catalogue():
    texte = open(DESTINATIONS, encoding='utf-8').read()
    return sorted(set(re.findall(r"make\(\s*'[^']*',\s*'(?:[^'\\]|\\.)*',\s*'(?:[^'\\]|\\.)*',\s*'([A-Z]{2})'", texte)) - {'FR'})


def morceaux(nom):
    """« Christmas Day (observed) » → ('Christmas Day', 'r') ; un jour peut porter plusieurs noms."""
    for partie in nom.split('; '):
        marque = ''
        if re.search(r'\((observed|substitute|in lieu|observée?|reportée?)', partie, re.I):
            marque = 'r'
        elif re.search(r'\((estimated|estimée?)\)', partie, re.I):
            marque = 'e'
        base = re.sub(r'\s*\((observed|estimated|substitute|in lieu|observée?|estimée?|reportée?)[^)]*\)', '', partie, flags=re.I).strip()
        base = re.sub(r'^(Day off|Bridge holiday|Bridge Public Holiday|Additional public holiday|Additional day off|Non-working day)\b.*', 'Day off', base)
        # La Corée nomme ses reports : « Alternative holiday for Liberation Day ».
        reporte = re.match(r'Alternative holiday for (.+)', base)
        if reporte:
            base, marque = reporte[1], 'r'
        yield base, marque


def js(texte):
    # L'apostrophe typographique, comme partout dans Tripora.
    return "'" + texte.replace('\\', '\\\\').replace("'", '’') + "'"


def pays(code, localisees):
    langues = localisees.get(code, [])
    kw = {'years': range(PREMIERE, DERNIERE + 1)}
    if code in SUBDIVISIONS:
        kw['subdiv'] = SUBDIVISIONS[code]
    en = holidays.country_holidays(code, **kw, **({'language': 'en_US'} if 'en_US' in langues else {}))
    fr = holidays.country_holidays(code, **kw, language='fr') if 'fr' in langues else None
    # Les noms d'un même jour sont rangés par ordre alphabétique, dans chaque langue :
    # le premier en anglais n'est pas forcément le premier en français. On apprend donc
    # les couples des jours à un seul nom, et les autres jours s'en servent.
    couples = {}
    for date in en:
        a, b = list(morceaux(en.get(date))), list(morceaux((fr or {}).get(date) or ''))
        if len(a) == len(b) == 1 and b[0][0]:
            couples[a[0][0]] = b[0][0]
    propres = PAR_PAYS.get(code, {})

    def en_francais(base):
        nom = propres.get(base) or couples.get(base) or FRANCAIS.get(base, base)
        return UNIFIER.get(nom, nom)

    noms, indices, jours = [], {}, []
    for date in sorted(en):
        for base, marque in morceaux(en.get(date)):
            # Certains pays comptent chaque dimanche comme férié : sans intérêt ici.
            if base == 'Sunday':
                continue
            cle = (en_francais(base), base)
            if cle not in indices:
                indices[cle] = len(noms)
                noms.append(cle)
            jours.append((date.year, f'{date:%m%d}{indices[cle]}{marque}'))
    # Python : lundi = 0 ; Date.getUTCDay() : dimanche = 0.
    weekend = sorted((j + 1) % 7 for j in en.weekend)
    n = ', '.join('[' + js(f) + (', ' + js(e) if e != f else '') + ']' for f, e in noms)
    annees = sorted({annee for annee, _ in jours})
    d = ';'.join(f"{annee}:" + ','.join(j for a, j in jours if a == annee) for annee in annees)
    return f"  {code}: {{ w: {weekend}, n: [{n}], d: '{d}' }},\n"


def main():
    localisees = holidays.list_localized_countries()
    codes = codes_du_catalogue()
    corps = ''.join(pays(code, localisees) for code in codes)
    with open(SORTIE, 'w', encoding='utf-8') as f:
        f.write(ENTETE.format(version=holidays.__version__, premiere=PREMIERE, derniere=DERNIERE) + corps + '};\n')
    print(f'{len(codes)} pays, {os.path.getsize(SORTIE) // 1024} Ko → {os.path.relpath(SORTIE)}', file=sys.stderr)


if __name__ == '__main__':
    main()
