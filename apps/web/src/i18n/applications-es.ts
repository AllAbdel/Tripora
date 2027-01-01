/**
 * Les applications utiles en espagnol : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-es.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Traductor de Google",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Autobuses, trenes y ferris por Asia, reservados con antelación.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "En el Sudeste Asiático las plazas suelen venderse en ventanilla y en efectivo. Reservar antes evita llegar a una estación que ya está completa.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "El mapa de referencia en Asia Central y el Cáucaso.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Funciona por completo sin conexión y conoce los comercios, las plantas y los portales que los mapas mundiales pasan por alto allí.",
  // 99
  "Le VTC brésilien.": "La aplicación de transporte brasileña.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "A menudo más barata que Uber en Brasil, y acepta efectivo.",
  // agoda
  "Souvent le plus fourni en Asie.": "Suele tener la oferta más amplia de Asia.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "Los catálogos cambian de un país a otro: un hotel que no sale en otro sitio aparece aquí, a veces más barato.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Instala dos plataformas y compara, en vez de fiarte de una sola.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "Una eSIM de datos, con tarifas regionales.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Útil cuando el viaje cruza varios países: una tarifa «Europa» o «Asia» evita comprar otra en cada frontera. Compárala con Saily y Nomad, los precios varían mucho.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "Un alojamiento entero, para cocinar y descansar.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "En una semana con varias personas, una cocina suele ahorrar más que la diferencia de precio con el hotel.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Mira el total con los gastos de limpieza y de servicio: cambia por completo el orden de los anuncios.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "Las alertas oficiales suizas, montaña incluida.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "La publica la Oficina Federal de Protección de la Población. En Suiza, la alerta que importa a quien viaja suele ser la del tiempo o la de aludes.",
  // alipay
  "Payer en Chine sans compte chinois.": "Pagar en China sin cuenta china.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "El efectivo casi ha desaparecido y las tarjetas extranjeras pasan mal. Alipay acepta las tarjetas internacionales de los visitantes, del taxi al salón de té.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Configúrala antes de salir, con el pasaporte: la verificación a veces tarda un día.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "Los senderos, descritos por quienes acaban de volver.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "El trazado, el desnivel y el estado del camino. Con el mapa descargado no dependes de la cobertura en la montaña.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Los mapas sin conexión son de pago: con la versión gratuita, prepara la salida antes de ponerte en marcha.",
  // amap
  "La carte qui fonctionne en Chine.": "El mapa que funciona en China.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Google Maps no se puede usar allí. Amap tiene interfaz en inglés y da las rutas en transporte público.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "Los trenes de Estados Unidos, líneas panorámicas incluidas.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Entre Boston y Washington, el tren gana al coche y al avión. Las grandes líneas del Oeste son un viaje en sí mismas y se reservan con meses de antelación.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Avisar de tu viaje al Ministerio de Exteriores francés, gratis.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "Si hay una crisis en el país, el ministerio sabe que estás allí y puede localizarte. Cinco minutos antes de salir, y nada más que hacer.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "Solo para personas de nacionalidad francesa. En España existe el Registro de Viajeros, del Ministerio de Asuntos Exteriores.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "El taxi de Estambul, sin regatear.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Llama a un taxi oficial, con taxímetro y trayecto registrado: se acabaron los precios inventados para turistas.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "Compartir coche en trayectos largos, a menudo imbatible.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Donde el tren va mal o es caro, una plaza en coche cuesta tu parte de la gasolina. La red es densa en Francia, España, Polonia, Brasil y Turquía.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "Quien conduce elige el punto de encuentro: comprueba que se puede llegar en transporte público, sobre todo de noche.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Un trayecto en coche, a menudo más barato que con Uber.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "Presente en unos cincuenta países, con el precio anunciado antes de subir. En muchas ciudades también ofrece patinetes y bicicletas.",
  // booking
  "Le catalogue le plus large en Europe.": "El catálogo más amplio de Europa.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "La cancelación gratuita es frecuente: se bloquea una habitación mientras el grupo se decide.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "Pagar y sacar dinero en divisas sin comisiones, con una cuenta francesa.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "Según la tarifa, los pagos y las retiradas en el extranjero no cuestan nada: ni comisión ni gastos fijos. En dos semanas de viaje, la diferencia con un banco clásico paga las comidas.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "Solo para mayores de edad que nunca han sido clientes de BoursoBank. El importe de la prima y las condiciones exactas figuran en la página oficial de la oferta y cambian con regularidad: son las que valen.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Los autobuses de larga distancia de América, reservables desde el extranjero.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Muchas compañías latinoamericanas rechazan tarjetas extranjeras en su web. Busbud las reúne y acepta la tuya, sin pasar por la terminal la víspera.",
  // bykea
  "La moto-taxi au Pakistan.": "El mototaxi en Pakistán.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Cuesta una fracción de lo que vale un coche y se cuela cuando nada avanza. También sirve para enviar paquetes.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "La competencia de Uber en España y América Latina.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Precio fijado al reservar y coches a menudo más cómodos, también en ciudades donde Uber escasea.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "Las áreas de autocaravanas europeas, con sus servicios.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Vaciado, electricidad, tarifa y altura máxima aparecen indicados: nada de descubrir una barrera baja al llegar.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "La aplicación de transporte de referencia en Oriente Medio.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Comprada por Uber pero independiente, con mejor cobertura local y pago en efectivo.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "El transporte público explicado como a alguien de la ciudad.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "La salida de metro que conviene, el vagón al que subir y el precio del trayecto, en un centenar de grandes ciudades.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Solo cubre las grandes aglomeraciones: en el resto, Moovit toma el relevo.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "La forma más sencilla de moverse por Brunéi sin coche.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "El país casi no tiene transporte público ni aplicaciones internacionales de transporte. Dart reúne taxis y conductores locales, con un precio acordado al reservar.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "Los horarios de casi toda Europa en una sola aplicación.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "La base de datos alemana cubre los trenes de muchos países vecinos, enlaces regionales incluidos: la herramienta para saber si un trayecto existe.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "Para las frases, cuando la traducción tiene que ser exacta.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Muy cómodo con frases enteras: escribir al alojamiento, entender un correo, explicar un problema en una farmacia.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Menos idiomas que el Traductor de Google; la traducción por foto no lee ni el griego ni el cirílico.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Comida a domicilio, del Reino Unido al Golfo.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Bien implantada en el Reino Unido, Irlanda, Bélgica, Emiratos y Kuwait. Útil la noche de llegada, cuando volver a salir ya no es una opción.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "La aplicación de transporte dominante en China, muy presente en América Latina.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "En China existe en inglés y ayuda a entenderse con quien conduce.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "China tiene su propia versión, «DiDi Greater China». En Brasil, usa 99, que pertenece al mismo grupo.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "Londres, Bruselas y Ámsterdam sin aeropuerto.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "De centro a centro, el tren gana al avión en cuanto se cuenta el acceso a los aeropuertos. Las ventas abren de diez a once meses antes, y los precios bajos vuelan.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "Para Londres, llega entre una hora y una hora y cuarto antes: los controles cierran treinta minutos antes de la salida.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "Los ferris del Mediterráneo, comparados en un mismo sitio.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Griegas, italianas o turcas, cada compañía vende por su lado. Ferryhopper las reúne y muestra los enlaces entre islas.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "En temporada alta, las travesías más buscadas se llenan con semanas de antelación, sobre todo con vehículo.",
  // flixbus
  "Le bus longue distance à petit prix.": "El autobús de larga distancia a bajo precio.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "A menudo mucho más barato que el tren entre las mismas ciudades, a cambio de unas horas más.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "Una gran aplicación de reparto en el sur y el sudeste de Asia.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "En Kuala Lumpur, Manila, Taipéi o Daca, reparte mucho más allá de los barrios turísticos y acepta tarjetas extranjeras.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Taxis oficiales y coches con conductor en una misma aplicación.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Útil donde el taxi de la calle sigue mandando: mantienes el taxímetro oficial sin tener que parar uno.",
  // getir
  "Les courses livrées en quelques minutes.": "La compra a domicilio en unos minutos.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Agua, desayuno, algo para la noche: práctico en un alquiler, cuando las tiendas cierran pronto.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Entradas y visitas, a menudo cancelables.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Evita las colas en los lugares más concurridos, y muchas reservas se cancelan gratis hasta 24 horas antes.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Compara con la taquilla oficial: en las entradas sencillas, la comodidad a veces sale cara.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Comida y compra a domicilio, del sur de Europa a África.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "También incluye farmacias y supermercados, lo que salva un domingo.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "El taxi japonés, pedido sin hablar japonés.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Cubre casi todo Japón y acepta tarjetas extranjeras: ni dirección que explicar ni monedas que buscar. Un tesoro tras el último tren, hacia medianoche.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "El rival indonesio de Grab, a menudo más barato.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "Compiten en Indonesia y Singapur: comparar los precios lleva diez segundos.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "Las zonas sin conexión, que se preparan antes de salir.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "Una zona entera se descarga y se usa sin cobertura, GPS incluido. Hazlo en casa, con wifi.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "Poco útil en China, y todavía sin rutas a pie ni en coche en Corea del Sur (diciembre de 2026): usa allí un mapa local.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "El idioma sin conexión, y la cámara para los menús.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Descarga el idioma antes de salir: así la traducción funciona sin cobertura. Un menú o un cartel fotografiado se traduce al instante.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Mototaxis y coches, con el precio por adelantado.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "El zémidjan suele negociarse de viva voz, y quien viene de fuera paga a menudo más. Gozem muestra el precio antes del trayecto y guarda constancia.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "La cobertura cambia de una ciudad a otra: comprueba tu etapa antes de contar con ella.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "El todo en uno del Sudeste Asiático.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Coche, mototaxi, comida a domicilio y pagos en una sola aplicación. La moto cuesta una fracción del coche y atraviesa los atascos de Bangkok o Yakarta.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Comer vegetariano, incluso donde es difícil.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Recoge direcciones vegetarianas y veganas de todo el mundo, hasta los pequeños comedores que las grandes aplicaciones ignoran.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Intercambiar casa en vez de pagar un hotel.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "Te alojas gratis en casa de alguien que se alojará en la tuya, enseguida o más tarde gracias a los puntos. La suscripción costaba 175 € al año en 2026.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "Hace falta tener una vivienda que ofrecer y, para los destinos más buscados, varios meses de antelación.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Los hostales, para grupos con poco presupuesto.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Muchos tienen habitaciones privadas para cuatro o seis: precio de dormitorio, intimidad de hotel.",
  // ifood
  "La livraison brésilienne.": "El reparto a la brasileña.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "Domina el mercado: ahí están los restaurantes y las promociones.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "Tú propones el precio, y quien conduce acepta o no.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "El regateo, pero en la aplicación y sin hablar el idioma. A menudo lo más barato en América Latina, Asia Central y África.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Dónde dormir en furgoneta por las rutas de América.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Acampada libre, campings, puntos de agua y duchas, señalados por quienes acaban de pasar. El park4night de América Latina y África.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Los mapas sin conexión exigen suscripción. Fíate de la nota más reciente: algunas fichas tienen varios años.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "Los trenes indios, reservados con antelación.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "Las grandes líneas se llenan con semanas de antelación. Reservar por tu cuenta evita colas e intermediarios que cobran comisión.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "El registro desde el extranjero pide un código por SMS y por correo, y un pequeño pago: hazlo antes de salir.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "La tarjeta que abre metro, tranvía, autobús, funicular y ferri.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Sin ella, cada trayecto cuesta bastante más. Se compra en las máquinas de las estaciones por unos euros, se recarga en la aplicación y sirve para varias personas.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Cómprala ya en el aeropuerto. También vale en los ferris del Bósforo: la travesía más bonita de la ciudad, apenas más cara que un viaje en metro.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "La competencia privada de los trenes rápidos italianos.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Cubre las mismas grandes líneas que Trenitalia, a menudo más barato a la misma hora: compara los dos antes de comprar.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Audioguías gratuitas.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Miles de recorridos grabados por museos y oficinas de turismo, para descargar y escuchar mientras caminas.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "La calidad varía mucho de una ciudad a otra: compruébala antes de contar con ella.",
  // kakao-t
  "Le taxi en Corée du Sud.": "El taxi en Corea del Sur.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "La aplicación que usa la gente en Corea, en todo el país. La misma empresa ofrece k.ride, pensada para visitantes.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "Si rechaza tu tarjeta, elige pagar directamente en el taxi. Uber también funciona en Seúl, a menudo más caro.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "El mapa que de verdad funciona en Corea del Sur.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "Transbordos de metro, salidas numeradas y horarios de autobús, con interfaz en inglés. A finales de 2026, los mapas extranjeros seguían sin dar allí rutas a pie.",
  // klook
  "Les billets et les pass de transport en Asie.": "Las entradas y los pases de transporte en Asia.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Entradas, pero sobre todo tarjetas de transporte, tarjetas SIM y traslados al aeropuerto, a menudo más baratos que en ventanilla y sin cola al llegar.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "Compara con GetYourGuide: catálogo y precios cambian de un país a otro.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "El autocar climatizado que une las ciudades jamaicanas.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Alquilar un coche es caro, y allí se conduce por la izquierda. Knutsford une Kingston, Montego Bay, Ocho Ríos y Negril a hora fija, con el equipaje en la bodega.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Rutas de senderismo y en bici, guiadas por voz.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Senderos, firme, desnivel real: la cartografía europea es muy precisa, y la navegación por voz sigue un camino de tierra tan bien como una carretera.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "La primera región es gratis; las demás, y sus mapas sin conexión, son de pago.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "Los autobuses de Jersey, horarios y billetes.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "La isla se recorre muy bien en autobús, y el abono de un día cuesta mucho menos que un coche de alquiler.",
  // lyft
  "L’autre VTC nord-américain.": "La otra aplicación de transporte norteamericana.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Los precios de Uber y Lyft varían según la hora y el barrio: comparar lleva quince segundos y suele ahorrar varios dólares.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "Patinetes, motos y taxis en Turquía.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "Llama a un taxi oficial con taxímetro, como BiTaksi: tener las dos duplica las posibilidades en hora punta.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "Transporte a bajo precio, de Tayikistán a Indonesia.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "Presente en Dusambé y en muchas ciudades medianas que las grandes aplicaciones olvidan. Se pide sin hablar el idioma.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "El transporte de Luxemburgo, gratis en todo el país.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Autobuses, tranvías y trenes son gratis para todo el mundo, visitantes incluidos. La aplicación solo sirve para saber qué tomar y cuándo.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "La gratuidad no incluye la primera clase ni los trayectos que salen del país.",
  // moovit
  "Les transports en commun, même loin des capitales.": "El transporte público, incluso lejos de las capitales.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Cubre miles de ciudades medianas que las grandes aplicaciones ignoran, con horarios que a menudo actualizan los propios usuarios.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "El mapa que se usa en Corea, con versión en inglés.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Rutas a pie, en autobús y en metro, donde Google Maps sigue incompleto.",
  // navitime
  "Les trains japonais expliqués en anglais.": "Los trenes japoneses explicados en inglés.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Indica el andén y el transbordo, y dice si el tren está cubierto por el Japan Rail Pass.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "Las alertas oficiales alemanas: temporales, crecidas, incidentes.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "La publica la oficina federal de protección civil. Basta con la ubicación para recibir avisos allí donde estés, sin crear una cuenta.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "Una eSIM de datos, a veces más barata que Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "Una tarifa comprada antes de salir, activada al escanear un código. Según el país, una puede costar el doble que la otra: compara.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "Hace falta un teléfono compatible y liberado. Una eSIM da datos, no un número local.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "Los trenes neerlandeses, y el suplemento que no hay que olvidar.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "La red es densa y frecuente. Entre Schiphol y Róterdam, el Intercity direct exige un pequeño suplemento, mucho más barato que la multa.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Autobuses entre ciudades turcas, y vuelos nacionales.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "La red de autobuses turca es excelente y barata, pero cada compañía vende por su lado. Obilet las reúne en una búsqueda.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "La tarjeta que lo paga todo en Hong Kong.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Metro, autobús, tranvía y ferri, pero también tiendas de barrio y máquinas expendedoras. Se puede añadir al teléfono.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "Los trenes austriacos y los trenes nocturnos.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "Austria ha relanzado los trenes nocturnos por Europa: una noche de hotel ahorrada y un vuelo menos, que se reservan aquí.",
  // omio
  "Trains et bus européens, tous opérateurs.": "Trenes y autobuses europeos, de todos los operadores.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "Compara en una búsqueda compañías que, si no, habría que consultar una a una.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "Todo el mapa del país en el teléfono, sin cobertura ni cuenta.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Se descarga antes de salir y funciona en el avión o en el fondo de un valle. Ni publicidad ni rastreo: los datos vienen de OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Menos opiniones y horarios que Google Maps: una herramienta para orientarse, no para descubrir.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "El traductor que domina el coreano y el japonés.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Mantiene el registro formal, entiende los menús y traduce una foto de la carta en un segundo. En modo conversación, cada mitad de la pantalla se gira hacia quien la lee.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Dónde dormir en furgoneta y dónde aparcar de noche.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Cientos de miles de lugares señalados por viajeros, con el agua, los baños, la tranquilidad y lo que está permitido.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "Un sitio tolerado no lo es en todas partes ni todo el año: los comentarios recientes valen más que la ficha.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Mototaxi y reparto en Nepal y Bangladés.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "En Katmandú, la moto es lo más rápido para cruzar la ciudad, y la aplicación evita negociar cada trayecto.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "El nombre de las montañas, apuntando al horizonte.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Levanta la cámara y cada cima aparece con su nombre y su altitud: justo lo que uno se pregunta desde un puerto de montaña.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "La versión gratuita se limita a un lugar por día, y no guarda mapas sin conexión.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "Comida a domicilio en la América Latina hispanohablante.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "De Buenos Aires a La Paz, una aplicación que los restaurantes usan de verdad. También lleva la compra, práctico en un apartamento.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "Los tuk-tuks de Sri Lanka con la tarifa a la vista, y los coches.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "En Colombo, el precio que se pide a un turista suele ser varias veces la tarifa local. PickMe muestra el suyo antes de salir, tuk-tuks incluidos.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "El diccionario chino que lee los caracteres.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "En China, lo más difícil no es hablar, es leer. Dibuja un carácter con el dedo: Pleco da el pinyin y el significado, por completo sin conexión.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "La lectura con la cámara es una opción de pago, en una sola compra.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "Una VPN gratuita, sin publicidad.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Útil en el wifi de un aeropuerto o de un hotel, y para acceder a tus servicios desde un país que los bloquea. La versión gratuita no tiene límite de datos ni guarda registro de actividad.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Muchas VPN gratuitas revenden tu historial; Proton vive de sus suscriptores. Algunos países restringen las VPN: infórmate antes de salir.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "Todos los horarios de tren europeos, sin conexión.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Pensada para los pases Interrail, pero útil sin ellos: los horarios de una treintena de países se consultan en un tren sin cobertura.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "Los mototaxis indios, para sortear los atascos.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "En la ciudad, la moto tarda mucho menos que el coche y cuesta mucho menos. Rapido también ofrece rickshaws, con el precio a la vista.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "Hay casco para el pasajero, pero el tráfico es duro: mejor para trayectos cortos. Los mototaxis no están permitidos en todas partes.",
  // rappi
  "Livraison et courses en Amérique latine.": "Reparto y compra a domicilio en América Latina.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Restaurantes, supermercados, farmacias e incluso efectivo en algunos países, sin buscar un cajero por la noche.",
  // redbus
  "Les bus, en Inde et au-delà.": "Los autobuses, en la India y más allá.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Reúne cientos de compañías y opiniones sobre el estado de los autobuses, algo que cuenta en un trayecto de doce horas.",
  // renfe
  "Les trains espagnols, AVE compris.": "Los trenes españoles, AVE incluido.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "La segunda red de alta velocidad del mundo, con precios realmente bajos si se reserva pronto. Compara con Ouigo e Iryo en las mismas líneas.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "El mismo principio que Wise, con subcuentas por divisa.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Práctica para apartar el presupuesto del viaje y ver lo que queda.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "Con la tarifa gratuita, las retiradas no tienen comisión hasta 200 € o cinco retiradas al mes.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "Cómo ir de A a B, por todos los medios.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Tren, autobús, avión, ferri y coche de una vez, con duraciones y precios aproximados, incluso para trayectos en los que nadie piensa.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "Los precios son orientativos: la reserva se hace con el operador.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "Los ferris públicos de las Maldivas, por unos euros.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "El hidroavión a un atolón cuesta unos cientos de euros; el ferri público, de dos a diez casi siempre. RTL da los horarios y los billetes.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "No circulan todos los días, y nunca el viernes por la mañana: compruébalo antes de fijar las fechas.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "Los mototaxis de Kampala, con casco y precio fijado.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "La moto suele ser la única forma de cruzar Kampala a tiempo. SafeBoda da un casco al pasajero, forma a sus conductores y fija el precio por adelantado.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "El estado de las carreteras y las alertas, en Islandia.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "Una carretera puede cerrar en pocas horas por el viento o la nieve, incluso en verano en las pistas del interior. También puedes dejar allí tu itinerario para los equipos de rescate.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "Las alertas de terremoto, tsunami y tifón de Japón, en español.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "La alerta sísmica llega unos segundos antes de la sacudida: lo justo para apartarse de una ventana. La aplicación oficial de turismo también explica qué hacer.",
  "Quinze langues, mais pas le français.": "Disponible en quince idiomas, entre ellos el español.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "Una eSIM comprada antes de salir, activada al aterrizar.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Fuera de tarifa, muchos operadores siguen cobrando por megabyte. Una eSIM cuesta unos euros por semana, sin buscar tienda ni wifi.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "Hace falta un teléfono compatible y liberado. Mantén activa tu tarjeta SIM para las llamadas y los códigos por SMS.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "Los trenes, autobuses, barcos y teleféricos suizos.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "Todo el país en un solo horario, y los enlaces de tres minutos se cumplen. También vende los billetes rebajados: la forma más sencilla de pagar menos.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "Buscar «cualquier lugar» y dejar que decida el precio.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "Con fechas flexibles, la mejor forma de encontrar un destino barato cuando el grupo no tiene una idea fija.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "Los trenes franceses, y los billetes baratos.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "Las ventas abren con varios meses de antelación y las tarifas más bajas se van primero. Las tarjetas de descuento se amortizan pronto, a veces con solo dos viajes de ida y vuelta.",
  // suica
  "La carte de transport, directement dans le téléphone.": "La tarjeta de transporte, directamente en el teléfono.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Se recarga con tarjeta bancaria y también paga en tiendas y máquinas de bebidas.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "En iPhone se añade directamente. Con un Android comprado fuera de Japón, mejor la tarjeta física, en la estación.",
  // swiggy
  "La livraison en Inde.": "El reparto a domicilio en la India.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Se reparte el país con Zomato: los restaurantes son distintos, comparar merece la pena.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "La guía con la que se elige restaurante en Japón.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "La puntuación es severa: por encima de 3,5 sobre 5, el sitio es excelente. Las fichas indican la horquilla de precios de mediodía y de noche.",
  // talabat
  "La livraison au Moyen-Orient.": "La comida a domicilio en Oriente Medio.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Comida, compra y farmacia, con restaurantes que no aparecen en ningún otro sitio.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "Reservas de restaurante, a menudo con descuento.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Reserva desde el extranjero sin llamar. Los descuentos, del veinte al cincuenta por ciento, son para las horas tranquilas: sobre todo el almuerzo.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "Las entradas de museos, sin cola.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Sagrada Família, Coliseo, Rijksmuseum: la entrada con hora fija se compra aquí y se abre en el teléfono.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "Los lugares más solicitados se agotan con varios días de antelación: reserva pronto.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "Lo que no se ha vendido en el día, a un tercio del precio.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Panaderías, tiendas y restaurantes venden barato lo que no aguantará la noche: a menudo una comida de verdad por cuatro o cinco euros.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "La bolsa es una sorpresa y se recoge en una franja concreta: reserva por la mañana para la noche.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "El transporte de Vilna y de las grandes ciudades lituanas.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "Los horarios de autobús y trolebús en Vilna, Kaunas y Klaipėda. En Vilna, el billete también se compra en la aplicación, sin buscar un quiosco.",
  // trainline
  "Les trains britanniques et européens.": "Los trenes británicos y europeos.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "En el Reino Unido, el mismo trayecto puede costar el triple según cuándo se compre: la aplicación muestra la tarifa más barata del día.",
  // transit
  "Les transports en Amérique du Nord.": "El transporte en Norteamérica.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "A menudo más precisa que las aplicaciones oficiales de las redes, con la posición real de los autobuses.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "La otra aplicación turca de reparto, a menudo más barata.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "Sus promociones no son las de Yemeksepeti: con las dos, ahorras en casi cada pedido.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "Los trenes italianos, y el tipo de tren adecuado.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Entre un Frecciarossa y un Regionale, el mismo trayecto puede durar dos horas más y costar tres veces menos. La aplicación lo muestra con claridad.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Valida el billete Regionale antes de subir, en la máquina o en la aplicación: la multa es inmediata.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "Los trenes chinos y los vuelos asiáticos, reservables desde el extranjero.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Vende los mismos billetes que la web oficial china, con tu pasaporte y una tarjeta extranjera, por una pequeña comisión.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "Los billetes de tren chinos salen quince días antes y se agotan pronto en los días festivos.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "Los taxis de Ulán Bator, sin regatear.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Parar un coche al borde de la carretera sigue siendo habitual, y el precio se discute. UBCab anuncia la tarifa y registra el trayecto.",
  // uber
  "La valeur sûre, là où elle existe.": "El valor seguro, donde existe.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Precio anunciado y trayecto registrado: lo que cuenta cuando no se habla el idioma ni se conoce el camino.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "Ausente o escasa en varios países: compruébalo antes de contar con ella y ten una aplicación local de reserva.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "La navegación en coche que esquiva los atascos.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Quienes conducen avisan de los incidentes en tiempo real, y la ruta cambia antes de que llegues al atasco. Muy útil en Italia y América Latina.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "La llave maestra china: pagar, pedir un taxi, reservar.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Muchos comercios, museos y colas funcionan con sus miniprogramas.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "Se puede añadir una tarjeta extranjera tras verificar la identidad: hazlo antes de salir, no en la caja de un restaurante.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Tres palabras para un lugar sin dirección.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "El mundo está dividido en cuadrados de tres metros, cada uno con tres palabras: lo justo para decir a un taxi o a los equipos de rescate dónde estás cuando la calle no tiene nombre.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "Los puntos wifi abiertos, y sus contraseñas.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Cafés, estaciones, aeropuertos, con las claves que comparten otros viajeros: lo justo para aguantar hasta la tarjeta SIM.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "El mapa sin conexión es de pago, y algunas contraseñas están caducadas. En un wifi público, evita los pagos.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "Las rutas GPS de quienes ya han pasado.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Donde los senderos no están señalizados, valen más que un mapa. Muy completa en España, Portugal y América Latina.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "Una ruta compartida no es un itinerario verificado: lee los comentarios y mira la fecha.",
  // wise
  "Payer et retirer au vrai taux de change.": "Pagar y sacar dinero al tipo de cambio real.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "La comisión está a la vista, mientras que un banco clásico añade entre un 2 y un 3 % sin decirlo. En dos semanas, la diferencia son decenas de euros.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Rechaza siempre la conversión que propone el cajero o el datáfono («¿pagar en euros?»): ahí se esconde el mal cambio.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Reparto a domicilio, de los países nórdicos al Cáucaso.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Muy presente en Helsinki, Belgrado o Tiflis, con restaurantes, compra y farmacias.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "El cambio del día, incluso sin cobertura.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Guarda el último cambio conocido: lo justo para comprobar un precio en el mercado sin conexión.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "La aplicación de transporte de Asia Central y el Cáucaso.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "En Taskent, Samarcanda, Bujará, Almaty o Ereván, el precio aparece antes de subir, y se pide sin hablar el idioma.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Lleva efectivo: la tarjeta no se acepta en todas partes. Un servicio del grupo ruso Yandex.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "El mapa más detallado del Cáucaso y Asia Central.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "En Tiflis, Bakú, Taskent o Almaty conoce comercios, horarios y líneas de minibús que los mapas occidentales ignoran.",
  "Un service du groupe russe Yandex.": "Un servicio del grupo ruso Yandex.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "Una aplicación de transporte bien implantada en las capitales africanas.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Muestra el precio antes del trayecto, mientras que el taxi de la calle se negocia cada vez.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "La cobertura cambia rápido de un país a otro: comprueba tu ciudad y lleva efectivo para un taxi.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "Transporte y reparto, nacidos en Argelia.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "La aplicación con la que se mueve la gente de Argel, con el precio anunciado antes del trayecto. También en Marruecos, Túnez y Senegal.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "Los coches de Kigali, a un precio conocido de antemano.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "La tarifa aparece antes del trayecto y se paga por teléfono: ya no hay nada que negociar.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "Las motos son raras en ella: en la calle, acuerda el precio antes de subir.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "El clásico turco de la comida a domicilio.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Incluye restaurantes que las demás aplicaciones no tienen, hasta en ciudades medianas.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "Los restaurantes indios, valorados por quienes comen en ellos.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Opiniones numerosas y recientes, reparto y la distinción entre vegetariano y «pure veg», que cuenta mucho en la India.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Enlace de referido: una prima para ti y para Tripora cuando la cuenta se abre de verdad, según la oferta vigente. El enlace directo está justo al lado.",
};
