/**
 * Les applications utiles en anglais : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-en.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google Translate",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Buses, trains and ferries in Asia, booked ahead.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "In Southeast Asia, seats are often sold at the counter, for cash. Booking ahead saves you from turning up at a bus station that is already full.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "The go-to map in Central Asia and the Caucasus.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Works entirely offline and knows the shops, floors and building entrances that global maps miss there.",
  // 99
  "Le VTC brésilien.": "Brazil’s own ride app.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "Often cheaper than Uber in Brazil, and takes cash.",
  // agoda
  "Souvent le plus fourni en Asie.": "Often the best stocked in Asia.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "Catalogs differ from one country to the next: a hotel you can’t find elsewhere shows up here, sometimes for less.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Install two platforms and compare, rather than relying on just one.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "A data eSIM, with regional plans.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Handy when the trip crosses several countries: a “Europe” or “Asia” plan saves buying a new one at every border. Compare with Saily and Nomad, prices vary a lot.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "A whole place, to cook and settle in.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "Over a week with several people, a kitchen often saves more than the price difference with a hotel.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Look at the total with cleaning and service fees: it completely reshuffles the listings.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "Official Swiss alerts, mountains included.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "Published by the Federal Office for Civil Protection. In Switzerland, the alert that matters to a traveler is often the weather or an avalanche.",
  // alipay
  "Payer en Chine sans compte chinois.": "Paying in China without a Chinese account.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "Cash has almost disappeared and foreign cards are rarely accepted. Alipay takes visitors’ international cards, from the taxi to the tea house.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Set it up before you leave, with your passport: verification sometimes takes a day.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "Hiking trails, described by people just back from them.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "The route, the elevation gain and the state of the path. A downloaded map means you don’t depend on a signal in the mountains.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Offline maps are part of the paid plan: on the free version, prepare your hike before you set off.",
  // amap
  "La carte qui fonctionne en Chine.": "The map that works in China.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Google Maps isn’t usable there. Amap has an English interface and gives public transit directions.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "American trains, scenic routes included.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Between Boston and Washington, the train beats both car and plane. The great lines of the West are a trip in themselves, to be booked months ahead.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Tell the French foreign ministry about your trip, for free.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "If a crisis hits the country, the ministry knows you are there and can reach you. Five minutes before you leave, and nothing more to do.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "For French nationals only. Other countries offer an equivalent: STEP for Americans, for example.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "The Istanbul taxi, no haggling.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Calls an official taxi, meter running and trip on record: no more prices made up for tourists.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "Long-distance carpooling, often unbeatable.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Where trains are poor or expensive, a seat in a car costs your share of the gas. The network is dense in France, Spain, Poland, Brazil and Turkey.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "The driver picks the meeting point: check that you can get there by public transit, especially at night.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "A car ride, often cheaper than with Uber.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "Available in about fifty countries, with the price shown before you get in. Also offers scooters and bikes in many cities.",
  // booking
  "Le catalogue le plus large en Europe.": "The widest catalog in Europe.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "Free cancellation is common: you can hold a room while the group makes up its mind.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "Pay and withdraw in foreign currency without fees, from a French account.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "Depending on the plan, payments and withdrawals abroad cost nothing — no commission, no fixed fees. Over a two-week trip, the gap with a traditional bank pays for the meals.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "For adults who have never been BoursoBank customers. The bonus amount and the exact terms are on the offer’s official page and change regularly: that page is what counts.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Long-distance buses across the Americas, bookable from abroad.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Many Latin American bus companies refuse foreign cards on their sites. Busbud brings them together and accepts yours, with no trip to the terminal the day before.",
  // bykea
  "La moto-taxi au Pakistan.": "Motorcycle taxis in Pakistan.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Costs a fraction of a car ride and slips through when nothing else moves. Also handles deliveries.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "Uber’s rival in Spain and Latin America.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Price set when you book and often more comfortable cars, including in cities where Uber is scarce.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "European motorhome stopovers, with their services.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Waste disposal, power, price and maximum height are all listed: no low barrier to discover on arrival.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "The leading ride app in the Middle East.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Bought by Uber but still separate, with better local coverage and cash accepted.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "Public transit explained as if you were a regular.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "Which subway exit to take, which car to board and what the trip costs, in about a hundred big cities.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Only covers major cities: elsewhere, Moovit takes over.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "The easiest way to get around Brunei without a car.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "The country has almost no public transit and no international ride app. Dart brings together taxis and local drivers, with the price agreed when you book.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "Timetables for almost all of Europe, in a single app.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "The German database covers trains in many neighboring countries, regional connections included: the tool for checking whether a route exists.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "For full sentences, when the translation has to be right.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Very good with whole sentences: writing to a host, understanding an email, explaining a problem at a pharmacy.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Fewer languages than Google Translate; photo translation reads neither Greek nor Cyrillic.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Meal delivery, from the UK to the Gulf.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Well established in the UK, Ireland, Belgium, the Emirates and Kuwait. Handy on your first evening, when going back out is no longer an option.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "China’s dominant ride app, and a big one in Latin America.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "In China, the app is available in English and helps you and the driver understand each other.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "China has its own version, “DiDi Greater China”. In Brazil, use 99, which belongs to the same group.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "London, Brussels and Amsterdam without an airport.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "From center to center, the train beats the plane once you count getting to and from airports. Sales open ten to eleven months ahead, and the cheap fares go fast.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "For London, arrive an hour to an hour and a quarter early: the gates close thirty minutes before departure.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "Mediterranean ferries, compared in one place.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Greek, Italian or Turkish, each company sells separately. Ferryhopper brings them together and shows connections between islands.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "In high season, popular crossings fill up weeks ahead, especially with a vehicle.",
  // flixbus
  "Le bus longue distance à petit prix.": "Long-distance buses at low prices.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "Often much cheaper than the train between the same cities, in exchange for a few extra hours.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "A major delivery app in South and Southeast Asia.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "In Kuala Lumpur, Manila, Taipei or Dhaka, it delivers well beyond the tourist areas and accepts foreign cards.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Official taxis and ride services in one app.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Handy where street taxis still rule: you keep the official meter without having to hail one.",
  // getir
  "Les courses livrées en quelques minutes.": "Groceries delivered in minutes.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Water, breakfast, something for the evening: handy in a rental, when corner shops close early.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Tickets and tours, often cancelable.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Skips the lines at very busy sights, and many bookings can be canceled for free up to 24 hours ahead.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Compare with the official ticket office: convenience can cost a lot for basic entry tickets.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Meals and groceries delivered, from southern Europe to Africa.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "Also covers pharmacies and supermarkets, a lifesaver on a Sunday.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "Japanese taxis, ordered without speaking Japanese.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Covers almost all of Japan and accepts foreign cards: no address to explain, no change to find. Precious after the last train, around midnight.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Grab’s Indonesian rival, often cheaper.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "The two compete in Indonesia and Singapore: comparing prices takes ten seconds.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "Offline areas, to set up before you leave.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "A whole area can be downloaded and used without a signal, GPS included. Do it at home, on Wi-Fi.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "Not much use in China, and still no walking or driving directions in South Korea (December 2026): use a local map there.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "Languages offline, and your camera on menus.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Download the language before you leave: translation then works without a signal. A photographed menu or sign is translated right away.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Motorcycle taxis and cars, at a price shown upfront.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "A zemidjan is usually haggled on the spot, and a foreigner often pays more. Gozem shows the price before the ride and keeps a record of the trip.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "Coverage varies from city to city: check your stop before counting on it.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "Southeast Asia’s all-in-one.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Car, motorcycle taxi, meal delivery and payment in a single app. The motorcycle costs a fraction of the car and slips through the traffic jams of Bangkok or Jakarta.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Eating vegetarian, even where it’s hard.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Lists vegetarian and vegan places all over the world, down to the small canteens the big apps ignore.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Swap homes instead of paying for a hotel.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "You stay for free with someone who will stay at yours, right away or later thanks to points. Membership cost €175 a year in 2026.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "You need a home to offer, and to plan several months ahead for sought-after destinations.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Hostels, for groups on a small budget.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Many have private rooms for four or six: dorm prices, hotel privacy.",
  // ifood
  "La livraison brésilienne.": "Delivery, the Brazilian way.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "It dominates the market: that’s where the restaurants and the deals are.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "You name your price, the driver accepts or not.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "Haggling, but in the app and without speaking the language. Often the cheapest in Latin America, Central Asia and Africa.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Where to sleep in a van on the roads of the Americas.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Wild camping spots, campgrounds, water points and showers, reported by people who have just been there. The park4night of Latin America and Africa.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Offline maps require a subscription. Trust the most recent review: some listings are several years old.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "Indian trains, booked ahead.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "The main routes fill up weeks ahead. Booking it yourself avoids the lines and the middlemen who take a commission.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "Signing up from abroad requires a code sent by text and by email, plus a small fee: do it before you leave.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "The card that opens metro, tram, bus, funicular and ferry.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Without it, every trip costs noticeably more. Buy it from station machines for a few euros, top it up in the app, and share it between several people.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Get it at the airport. It also works on the Bosphorus ferries: the city’s most beautiful crossing, for barely more than a metro ride.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "The private rival to Italy’s fast trains.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Serves the same main routes as Trenitalia, often cheaper at the same time of day: compare the two before buying.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Audio guided tours, free of charge.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Thousands of tours recorded by museums and tourist offices, to download and then listen to as you walk.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "Quality varies a lot from city to city: check before counting on it.",
  // kakao-t
  "Le taxi en Corée du Sud.": "Taxis in South Korea.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "The app Koreans use, all over the country. The same publisher offers k.ride, designed for visitors.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "If your card is declined, choose to pay the driver directly. Uber also works in Seoul, often for more.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "The map that really works in South Korea.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "Subway transfers, numbered exits and bus times, with an English interface. At the end of 2026, foreign maps still gave no walking directions there.",
  // klook
  "Les billets et les pass de transport en Asie.": "Tickets and transit passes in Asia.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Entry tickets, but above all transit cards, SIM cards and airport shuttles, often cheaper than at the counter and with no line on arrival.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "Compare with GetYourGuide: catalogs and prices differ from country to country.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "The air-conditioned coach linking Jamaica’s towns.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Renting a car is expensive, and you drive on the left. Knutsford links Kingston, Montego Bay, Ocho Rios and Negril on a fixed schedule, luggage in the hold.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Hiking and cycling routes, with voice guidance.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Trails, surface, real elevation gain: the European maps are very detailed, and voice navigation follows a dirt track as well as a road.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "The first region is free; the others, and their offline maps, are paid.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "Jersey’s buses, timetables and tickets.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "The island is easy to cross by bus, and the day pass costs far less than a rental car.",
  // lyft
  "L’autre VTC nord-américain.": "The other North American ride app.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Uber and Lyft prices diverge depending on the time and the area: comparing takes fifteen seconds and often saves several dollars.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "E-scooters, mopeds and taxis in Turkey.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "Calls an official taxi with the meter on, like BiTaksi: having both doubles your chances at rush hour.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "A low-cost ride app, from Tajikistan to Indonesia.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "Available in Dushanbe and in plenty of mid-sized cities the big apps forget. You order without speaking the language.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "Luxembourg’s public transport, free across the country.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Buses, trams and trains are free for everyone, visitors included. The app is only there to tell you what to take and when.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "Free travel doesn’t cover first class or trips that leave the country.",
  // moovit
  "Les transports en commun, même loin des capitales.": "Public transit, even far from the capitals.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Covers thousands of mid-sized cities the big apps ignore, with timetables often kept up to date by riders.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "The map Koreans use, with an English version.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Walking, bus and subway directions, where Google Maps is still incomplete.",
  // navitime
  "Les trains japonais expliqués en anglais.": "Japanese trains explained in English.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Gives the platform and the connection, and tells you whether the train is covered by the Japan Rail Pass.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "Official German alerts: severe weather, floods, incidents.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "Published by the federal civil protection office. Sharing your location is enough to be warned wherever you are, with no account to create.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "A data eSIM, sometimes cheaper than Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "A plan bought before you leave, activated by scanning a code. Depending on the country, one can cost twice as much as the other: compare.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "You need a compatible, unlocked phone. An eSIM provides data, not a local number.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "Dutch trains, and the supplement not to forget.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "The network is dense and frequent. Between Schiphol and Rotterdam, the Intercity direct requires a small supplement, far cheaper than the fine.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Buses between Turkish cities, and domestic flights.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "Turkey’s bus network is excellent and cheap, but each company sells separately. Obilet brings them together in one search.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "The card that pays for everything in Hong Kong.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Metro, bus, tram and ferry, but also convenience stores and vending machines. It can be added to your phone.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "Austrian trains, and night trains.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "Austria has revived night trains across Europe: one hotel night saved and one flight fewer, bookable here.",
  // omio
  "Trains et bus européens, tous opérateurs.": "European trains and buses, all operators.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "Compares in one search companies you would otherwise have to check one by one.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "The whole country’s map in your phone, no signal, no account.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Download it before you leave and it works on a plane or deep in a valley. No ads, no tracking: the data comes from OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Fewer reviews and opening hours than Google Maps: a tool for finding your way, not for discovering places.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "The translator at ease in Korean and Japanese.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Handles polite forms, understands menus and translates a photo of one in a second. In conversation mode, each half of the screen turns toward its reader.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Where to sleep in a van, and where to park at night.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Hundreds of thousands of spots reported by travelers, with water, toilets, how quiet it is and what is allowed.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "A spot tolerated here isn’t tolerated everywhere, or all year round: recent comments are worth more than the listing.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Motorcycle taxis and delivery in Nepal and Bangladesh.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "In Kathmandu, a motorcycle is the fastest way across the city, and the app saves haggling over every ride.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "The names of mountains, by aiming at the horizon.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Raise your camera and every summit appears with its name and height: exactly what you want to know from a pass.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "The free version is limited to one place a day, with no offline map.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "Meal delivery in Spanish-speaking Latin America.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "From Buenos Aires to La Paz, an app restaurants really use. It also delivers groceries, handy in an apartment.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "Sri Lanka’s tuk-tuks at a posted fare, and cars too.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "In Colombo, the price quoted to a tourist is often several times the local fare. PickMe shows its own before you leave, tuk-tuks included.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "The Chinese dictionary that reads characters.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "In China, the hardest part isn’t speaking, it’s reading. Draw a character with your finger: Pleco gives the pinyin and the meaning, entirely offline.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "Reading with the camera is a paid option, as a one-time purchase.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "A free VPN, without ads.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Useful on airport or hotel Wi-Fi, and to reach your usual services from a country that blocks them. The free plan has no data limit and keeps no activity log.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Many free VPNs resell your browsing history; Proton lives off its paying subscribers. Some countries restrict VPNs: check before you leave.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "All European train timetables, offline.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Designed for Interrail passes but useful without one: timetables for about thirty countries can be checked on a train with no signal.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "India’s motorcycle taxis, to get through the traffic jams.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "In town, a motorcycle takes far less time than a car and costs far less. Rapido also offers rickshaws, at the posted price.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "A passenger helmet is provided, but traffic is still rough: keep it for short trips. Motorcycle taxis aren’t allowed everywhere.",
  // rappi
  "Livraison et courses en Amérique latine.": "Delivery and groceries in Latin America.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Restaurants, supermarkets, pharmacies, and even cash in some countries, without hunting for an ATM at night.",
  // redbus
  "Les bus, en Inde et au-delà.": "Buses, in India and beyond.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Brings together hundreds of companies and reviews on the state of the buses, which matters on a twelve-hour trip.",
  // renfe
  "Les trains espagnols, AVE compris.": "Spanish trains, AVE included.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "The second-largest high-speed network in the world, with genuinely low fares when you book early. Compare with Ouigo and Iryo on the same routes.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "The same principle as Wise, with sub-accounts by currency.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Handy for setting the trip budget aside and seeing what’s left of it.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "On the free plan, withdrawals are free up to €200 or five withdrawals a month.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "How to get from A to B, by every means.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Train, bus, plane, ferry and car at once, with durations and rough prices, even for routes nobody thinks of.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "Prices are indicative: booking is done with the operator.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "Public ferries in the Maldives, for a few euros.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "A seaplane to an atoll costs a few hundred euros, a public ferry usually two to ten. RTL gives the timetables and the tickets.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "They don’t run every day, and never on Friday mornings: check before you set your dates.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "Kampala’s motorcycle taxis, with a helmet and a set price.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "A motorcycle is often the only way to cross Kampala on time. SafeBoda gives passengers a helmet, trains its drivers and sets the price in advance.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "Road conditions and alerts, in Iceland.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "A road can close within hours because of wind or snow, even in summer on the highland tracks. You can also leave your itinerary there for the rescue services.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "Earthquake, tsunami and typhoon alerts for Japan, in English.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "The earthquake alert arrives a few seconds before the shaking: enough to step away from a window. The official tourism app also explains what to do.",
  "Quinze langues, mais pas le français.": "Available in fifteen languages, English included.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "An eSIM bought before you leave, activated on landing.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Outside your plan, many carriers still charge by the megabyte. An eSIM costs a few euros for the week, with no shop or Wi-Fi to look for.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "You need a compatible, unlocked phone. Keep your SIM card active for calls and codes sent by text.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "Swiss trains, buses, boats and cable cars.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "The whole country in a single timetable, and three-minute connections are kept. Discounted tickets are sold there too: the simplest way to pay less.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "Search “everywhere”, and let the price decide.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "With flexible dates, the best way to find a cheap destination when the group has no fixed idea.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "French trains, and cheap tickets.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "Sales open several months ahead and the lowest fares go first. Discount cards pay off quickly, sometimes after just two round trips.",
  // suica
  "La carte de transport, directement dans le téléphone.": "The transit card, right in your phone.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Top it up with a bank card; it also pays in convenience stores and drink vending machines.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "On iPhone, you add it directly. With an Android bought outside Japan, get the physical card instead, at a station.",
  // swiggy
  "La livraison en Inde.": "Delivery in India.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Shares the country with Zomato: the restaurants differ, so comparing pays off.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "The guide Japanese people use to choose a restaurant.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "Ratings are strict: above 3.5 out of 5, the place is excellent. Listings show the price range for lunch and dinner.",
  // talabat
  "La livraison au Moyen-Orient.": "Delivery in the Middle East.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Meals, groceries and pharmacy, with restaurants that appear nowhere else.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "Restaurant bookings, often with a discount.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Book from abroad without calling. Discounts, from twenty to fifty percent, apply to off-peak slots: mostly lunch.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "Museum tickets, without the line.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Sagrada Família, Colosseum, Rijksmuseum: the timed ticket is bought here and opens on your phone.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "The most popular places sell out several days ahead: book early.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "The day’s unsold food, at a third of the price.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Bakeries, grocery stores and restaurants sell off what won’t keep overnight: often a real meal for four or five euros.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "The bag is a surprise and must be collected in a set time slot: book in the morning for the evening.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "Transit in Vilnius and Lithuania’s larger cities.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "Bus and trolleybus times in Vilnius, Kaunas and Klaipėda. In Vilnius, you can also buy your ticket in the app, with no kiosk to look for.",
  // trainline
  "Les trains britanniques et européens.": "British and European trains.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "In the UK, the price of the same trip can triple depending on when you buy: the app shows the cheapest fare of the day.",
  // transit
  "Les transports en Amérique du Nord.": "Public transit in North America.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "Often more accurate than the transit agencies’ official apps, with the buses’ actual positions.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "Turkey’s other delivery app, often cheaper.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "Its deals differ from Yemeksepeti’s: with both, you save on almost every order.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "Italian trains, and the right type of train.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Between a Frecciarossa and a Regionale, the same trip can take two hours longer and cost a third of the price. The app shows it clearly.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Validate your Regionale ticket before boarding, at the machine or in the app: the fine is immediate.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "Chinese trains and Asian flights, bookable from abroad.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Sells the same tickets as the official Chinese site, with your passport and a foreign card, for a small fee.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "Chinese train tickets go on sale fifteen days before departure and sell fast around holidays.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "Taxis in Ulaanbaatar, without haggling.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Flagging down a car by the roadside is still common, and the price is negotiable. UBCab shows the fare and records the trip.",
  // uber
  "La valeur sûre, là où elle existe.": "The safe choice, where it exists.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Price shown upfront and trip on record: that’s what counts when you don’t speak the language and don’t know the way.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "Missing or rare in several countries: check before counting on it, and keep a local app as a backup.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "Car navigation that steers around traffic jams.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Drivers report incidents in real time, and the route changes before you reach the jam. Very useful in Italy and Latin America.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "China’s all-purpose pass: pay, call a taxi, book.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Many shops, museums and waiting lines run through its mini-programs.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "A foreign card can be added after an identity check: do it before you leave, not at a restaurant’s checkout.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Three words for a place with no address.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "The world is divided into three-meter squares, each named by three words: enough to tell a driver or the rescue services where you are when the street has no name.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "Open Wi-Fi spots, and their passwords.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Cafés, stations, airports, with codes shared by other travelers: enough to get by until you have a SIM card.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "The offline map is paid, and some passwords are out of date. On public Wi-Fi, avoid making payments.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "GPS tracks from people who have already been there.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Where trails aren’t marked, they beat a map. Very well stocked in Spain, Portugal and Latin America.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "A shared track isn’t a verified route: read the comments and check the date.",
  // wise
  "Payer et retirer au vrai taux de change.": "Pay and withdraw at the real exchange rate.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "The fee is shown, where a traditional bank adds 2 to 3% without saying so. Over two weeks, the difference runs into tens of euros.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Always refuse the conversion offered by the ATM or the terminal (“pay in your own currency?”): that’s where the bad rate hides.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Delivery, from the Nordics to the Caucasus.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Widely used in Helsinki, Belgrade or Tbilisi, with restaurants, groceries and pharmacies.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "The day’s rate, even without a signal.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Remembers the last known rate: enough to check a price at the market with no connection.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "The ride app of Central Asia and the Caucasus.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "In Tashkent, Samarkand, Bukhara, Almaty or Yerevan, the price shows before you get in, and you order without speaking the language.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Carry some cash: cards aren’t accepted everywhere. A service of the Russian group Yandex.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "The most detailed map of the Caucasus and Central Asia.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "In Tbilisi, Baku, Tashkent or Almaty, it knows shops, opening hours and minibus lines that Western maps ignore.",
  "Un service du groupe russe Yandex.": "A service of the Russian group Yandex.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "A ride app well established in African capitals.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Shows the price before the ride, where a street taxi is negotiated every time.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "Coverage changes fast from country to country: check your city, and keep enough cash for a taxi.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "The ride and delivery app born in Algeria.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "The app people in Algiers use to get around, with the price shown before the ride. Also available in Morocco, Tunisia and Senegal.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "Kigali’s cars, at a price known in advance.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "The fare shows before the ride and is paid by phone: nothing left to haggle over.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "Motorcycles are rare there: in the street, agree on the price before getting on.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "Turkey’s original meal delivery app.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Covers restaurants the other apps don’t have, even in mid-sized cities.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "Indian restaurants, rated by the people who eat there.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Plenty of recent reviews, delivery, and the distinction between vegetarian and “pure veg”, which matters a lot in India.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Referral link: a bonus for you and for Tripora once the account is actually opened, depending on the current offer. The direct link is right next to it.",
};
