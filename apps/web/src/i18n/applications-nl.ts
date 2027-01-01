/**
 * Les applications utiles en néerlandais : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-nl.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google Translate",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Bussen, treinen en veerboten in Azië, vooraf geboekt.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "In Zuidoost-Azië worden plaatsen vaak aan het loket verkocht, contant. Vooraf boeken voorkomt dat je bij een busstation aankomt dat al vol zit.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "Dé kaart voor Centraal-Azië en de Kaukasus.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Werkt volledig offline en kent de winkels, verdiepingen en ingangen die wereldkaarten daar missen.",
  // 99
  "Le VTC brésilien.": "De Braziliaanse taxi-app.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "In Brazilië vaak goedkoper dan Uber, en contant geld mag.",
  // agoda
  "Souvent le plus fourni en Asie.": "Vaak het ruimste aanbod in Azië.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "Het aanbod verschilt per land: een hotel dat je elders niet vindt, staat hier wel, soms goedkoper.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Installeer twee platforms en vergelijk, in plaats van op één te vertrouwen.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "Een data-eSIM, met regionale bundels.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Handig als de reis door meerdere landen gaat: met een bundel “Europa” of “Azië” hoef je niet bij elke grens een nieuwe te kopen. Vergelijk met Saily en Nomad, de prijzen lopen sterk uiteen.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "Een hele woning, om te koken en bij te komen.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "In een week met een groep bespaart een keuken vaak meer dan het prijsverschil met een hotel.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Kijk naar het totaal met schoonmaak- en servicekosten: dat gooit de hele volgorde van de advertenties om.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "De officiële Zwitserse waarschuwingen, bergen inbegrepen.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "Uitgegeven door het federale bureau voor bevolkingsbescherming. In Zwitserland gaat de waarschuwing die voor reizigers telt vaak over het weer of lawines.",
  // alipay
  "Payer en Chine sans compte chinois.": "Betalen in China zonder Chinese rekening.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "Contant geld is bijna verdwenen en buitenlandse kaarten werken slecht. Alipay accepteert internationale kaarten van bezoekers, van de taxi tot het theehuis.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Stel hem vóór vertrek in, met je paspoort: de controle duurt soms een dag.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "Wandelpaden, beschreven door wie er net vandaan komt.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "De route, de hoogtemeters en de staat van het pad. Met de gedownloade kaart ben je in de bergen niet afhankelijk van bereik.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Offline kaarten horen bij het betaalde aanbod: met de gratis versie bereid je de tocht voor vóór je vertrekt.",
  // amap
  "La carte qui fonctionne en Chine.": "De kaart die in China werkt.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Google Maps is er niet bruikbaar. Amap heeft een Engelse interface en geeft routes met het openbaar vervoer.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "De Amerikaanse treinen, panoramische lijnen inbegrepen.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Tussen Boston en Washington wint de trein van de auto en het vliegtuig. De grote lijnen in het westen zijn een reis op zich, maanden van tevoren te boeken.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Je reis melden bij het Franse ministerie van Buitenlandse Zaken, gratis.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "Bij een crisis in het land weet het ministerie dat je er bent en kan het je bereiken. Vijf minuten vóór vertrek, en daarna niets meer te doen.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "Alleen voor mensen met de Franse nationaliteit. Nederland heeft de Reisapp van Buitenlandse Zaken, met een melding als een reisadvies verandert.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "De taxi van Istanbul, zonder onderhandelen.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Roept een officiële taxi op, met de meter aan en de rit vastgelegd: geen verzonnen toeristenprijzen meer.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "Meerijden over lange afstanden, vaak onverslaanbaar.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Waar de trein slecht of duur is, kost een plek in de auto alleen je deel van de benzine. Het netwerk is dicht in Frankrijk, Spanje, Polen, Brazilië en Turkije.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "Wie rijdt, kiest het ontmoetingspunt: ga na of je er met het openbaar vervoer komt, vooral ’s nachts.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Een autorit, vaak goedkoper dan met Uber.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "In zo’n vijftig landen, met de prijs vóór het instappen. In veel steden ook steps en fietsen.",
  // booking
  "Le catalogue le plus large en Europe.": "Het ruimste aanbod in Europa.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "Gratis annuleren kan er vaak: je zet een kamer vast terwijl de groep nog beslist.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "Betalen en geld opnemen in vreemde valuta zonder kosten, met een Franse rekening.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "Afhankelijk van het pakket kosten betalingen en opnames in het buitenland niets — geen commissie, geen vaste kosten. In twee weken reizen betaalt het verschil met een gewone bank het eten.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "Alleen voor volwassenen die nooit klant van BoursoBank zijn geweest. Het bedrag van de bonus en de precieze voorwaarden staan op de officiële pagina van het aanbod en veranderen regelmatig: die zijn bepalend.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Langeafstandsbussen in heel Amerika, te boeken vanuit het buitenland.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Veel Latijns-Amerikaanse busbedrijven weigeren buitenlandse kaarten op hun site. Busbud brengt ze samen en accepteert de jouwe, zonder de dag ervoor naar de terminal te gaan.",
  // bykea
  "La moto-taxi au Pakistan.": "De motortaxi in Pakistan.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Kost een fractie van een autorit en glipt erdoor als niets meer beweegt. Bezorgt ook pakjes.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "De concurrent van Uber in Spanje en Latijns-Amerika.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Prijs vast bij het boeken en vaak comfortabelere auto’s, ook in steden waar Uber zeldzaam is.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "De Europese camperplaatsen, met hun voorzieningen.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Lozen, stroom, tarief en maximale hoogte staan vermeld: geen te lage slagboom bij aankomst.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "De belangrijkste taxi-app in het Midden-Oosten.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Gekocht door Uber maar zelfstandig gebleven, met betere lokale dekking en contante betaling.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "Het openbaar vervoer uitgelegd alsof je er woont.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "Welke metro-uitgang, welk rijtuig en wat de rit kost, in zo’n honderd grote steden.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Dekt alleen grote agglomeraties: elders neemt Moovit het over.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "De makkelijkste manier om zonder auto door Brunei te reizen.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "Het land heeft nauwelijks openbaar vervoer en geen internationale taxi-app. Dart brengt taxi’s en lokale chauffeurs samen, met een prijs die bij het boeken vaststaat.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "De dienstregeling van bijna heel Europa, in één app.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "De Duitse database kent de treinen van veel buurlanden, regionale aansluitingen inbegrepen: het middel om te zien of een verbinding bestaat.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "Voor hele zinnen, als de vertaling moet kloppen.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Sterk in volledige zinnen: je verhuurder schrijven, een e-mail begrijpen, een probleem uitleggen bij de apotheek.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Minder talen dan Google Translate; de fotovertaling leest geen Grieks en geen cyrillisch.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Maaltijden bezorgd, van het Verenigd Koninkrijk tot de Golf.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Goed vertegenwoordigd in het Verenigd Koninkrijk, Ierland, België, de Emiraten en Koeweit. Handig op de avond van aankomst, als niemand de deur nog uit wil.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "De grootste taxi-app van China, ook sterk in Latijns-Amerika.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "In China is de app er in het Engels, en hij helpt je om de chauffeur te begrijpen.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "China heeft een eigen versie, “DiDi Greater China”. In Brazilië gebruik je 99, van dezelfde groep.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "Londen, Brussel en Amsterdam zonder vliegveld.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "Van centrum tot centrum wint de trein van het vliegtuig zodra je de weg naar de luchthavens meetelt. De verkoop opent tien tot elf maanden van tevoren, en goedkope kaartjes gaan snel.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "Wees voor Londen een uur tot vijf kwartier van tevoren aanwezig: de poortjes sluiten dertig minuten voor vertrek.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "De veerboten op de Middellandse Zee, op één plek vergeleken.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Grieks, Italiaans of Turks: elke rederij verkoopt apart. Ferryhopper brengt ze samen en toont de verbindingen tussen eilanden.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "In het hoogseizoen zitten populaire overtochten weken van tevoren vol, vooral met een voertuig.",
  // flixbus
  "Le bus longue distance à petit prix.": "De langeafstandsbus voor weinig geld.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "Vaak veel goedkoper dan de trein tussen dezelfde steden, in ruil voor een paar uur extra.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "Een grote bezorgapp in Zuid- en Zuidoost-Azië.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "In Kuala Lumpur, Manilla, Taipei of Dhaka bezorgt hij tot ver buiten de toeristenwijken en accepteert hij buitenlandse kaarten.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Officiële taxi’s en particuliere ritten in één app.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Handig waar de straattaxi nog regeert: de officiële meter, zonder er een te hoeven aanhouden.",
  // getir
  "Les courses livrées en quelques minutes.": "Boodschappen binnen een paar minuten bezorgd.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Water, ontbijt, iets voor de avond: handig in een huurwoning, als de winkels vroeg sluiten.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Tickets en rondleidingen, vaak annuleerbaar.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Je slaat de rij over bij drukke bezienswaardigheden, en veel boekingen annuleer je gratis tot 24 uur van tevoren.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Vergelijk met de officiële kassa: voor gewone toegangskaarten is het gemak soms duur.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Maaltijden en boodschappen bezorgd, van Zuid-Europa tot Afrika.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "Ook apotheken en supermarkten, wat op een zondag goed uitkomt.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "De Japanse taxi, besteld zonder Japans te spreken.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Dekt bijna heel Japan en accepteert buitenlandse kaarten: geen adres meer uitleggen, geen kleingeld meer zoeken. Goud waard na de laatste trein, rond middernacht.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "De Indonesische rivaal van Grab, vaak goedkoper.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "De twee concurreren in Indonesië en Singapore: prijzen vergelijken kost tien seconden.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "Offline gebieden, klaar te zetten vóór vertrek.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "Een heel gebied download je en gebruik je zonder bereik, gps inbegrepen. Doe het thuis, op wifi.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "In China weinig nuttig, en in Zuid-Korea nog steeds zonder wandel- of autoroutes (december 2026): neem daar een lokale kaart.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "De taal offline, en de camera op het menu.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Download de taal vóór vertrek: dan werkt vertalen zonder bereik. Een gefotografeerd menu of bord wordt meteen vertaald.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Motortaxi’s en auto’s, met de prijs vooraf.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "Over een zémidjan wordt meestal mondeling onderhandeld, en een buitenstaander betaalt vaak meer. Gozem toont de prijs vóór de rit en legt de rit vast.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "De dekking verschilt per stad: controleer je stop voordat je erop rekent.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "De alleskunner van Zuidoost-Azië.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Auto, motortaxi, maaltijden en betalen in één app. De motor kost een fractie van de auto en komt door de files van Bangkok of Jakarta.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Vegetarisch eten, ook waar het lastig is.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Vermeldt vegetarische en veganistische adressen over de hele wereld, tot de kleine eettentjes die grote apps overslaan.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Van huis ruilen in plaats van een hotel betalen.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "Je logeert gratis bij iemand die bij jou logeert, meteen of later dankzij punten. Het lidmaatschap kostte € 175 per jaar (2026).",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "Je hebt een woning nodig om aan te bieden, en voor gewilde bestemmingen een paar maanden voorsprong.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Hostels, voor groepen met een klein budget.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Veel hebben privékamers voor vier of zes: de prijs van een slaapzaal, de privacy van een hotel.",
  // ifood
  "La livraison brésilienne.": "Bezorging op z’n Braziliaans.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "Beheerst de markt: daar zitten de restaurants en de acties.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "Jij noemt je prijs, de chauffeur zegt ja of nee.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "Onderhandelen, maar dan in de app en zonder de taal te spreken. Vaak het goedkoopst in Latijns-Amerika, Centraal-Azië en Afrika.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Waar je met een busje slaapt op de wegen van Amerika.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Wildkampeerplekken, campings, waterpunten en douches, gemeld door wie er net was. Het park4night van Latijns-Amerika en Afrika.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Offline kaarten vragen een abonnement. Ga af op de nieuwste beoordeling: sommige vermeldingen zijn jaren oud.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "De Indiase treinen, vooraf geboekt.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "De grote lijnen zitten weken van tevoren vol. Zelf boeken bespaart je de rijen en de tussenpersonen die commissie rekenen.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "Aanmelden vanuit het buitenland vraagt een code per sms en per e-mail, en een klein bedrag: doe het vóór vertrek.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "De kaart voor metro, tram, bus, kabelspoor en veerboot.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Zonder de kaart kost elke rit duidelijk meer. Je koopt hem voor een paar euro bij de automaten op de stations, laadt hem op in de app en kunt hem met meerdere mensen gebruiken.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Koop hem meteen op het vliegveld. Hij geldt ook op de veerboten over de Bosporus: de mooiste overtocht van de stad, nauwelijks duurder dan een metrorit.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "De particuliere concurrent van de Italiaanse hogesnelheidstreinen.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Rijdt dezelfde grote lijnen als Trenitalia, vaak goedkoper op hetzelfde tijdstip: vergelijk ze vóór je koopt.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Audiotours, gratis.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Duizenden routes opgenomen door musea en toeristenbureaus, om te downloaden en al wandelend te beluisteren.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "De kwaliteit verschilt sterk per stad: controleer het voordat je erop rekent.",
  // kakao-t
  "Le taxi en Corée du Sud.": "De taxi in Zuid-Korea.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "De app die men in Korea gebruikt, in het hele land. Van dezelfde maker is er k.ride, bedoeld voor bezoekers.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "Wordt je kaart geweigerd, kies dan voor betalen in de taxi. Uber werkt ook in Seoul, vaak duurder.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "De kaart die in Zuid-Korea echt werkt.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "Metro-overstappen, genummerde uitgangen en bustijden, met een Engelse interface. Eind 2026 gaven buitenlandse kaarten er nog steeds geen wandelroutes.",
  // klook
  "Les billets et les pass de transport en Asie.": "Tickets en ov-passen in Azië.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Toegangskaarten, maar vooral ov-kaarten, simkaarten en luchthavenvervoer, vaak goedkoper dan aan het loket en zonder rij bij aankomst.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "Vergelijk met GetYourGuide: aanbod en prijzen verschillen per land.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "De touringcar met airco tussen de Jamaicaanse steden.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Een auto huren is duur, en je rijdt er links. Knutsford verbindt Kingston, Montego Bay, Ocho Rios en Negril volgens een vaste dienstregeling, met de bagage in het ruim.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Wandel- en fietsroutes met gesproken navigatie.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Paden, ondergrond, echte hoogtemeters: de kaarten van Europa zijn heel precies, en de gesproken navigatie volgt een zandpad net zo goed als een weg.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "De eerste regio is gratis; voor de andere, met hun offline kaarten, betaal je.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "De bussen van Jersey, dienstregeling en kaartjes.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "Het eiland is prima met de bus te doen, en een dagkaart kost veel minder dan een huurauto.",
  // lyft
  "L’autre VTC nord-américain.": "De andere Noord-Amerikaanse taxi-app.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "De prijzen van Uber en Lyft verschillen per uur en per wijk: vergelijken kost vijftien seconden en scheelt vaak een paar dollar.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "Steps, scooters en taxi’s in Turkije.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "Roept een officiële taxi met meter op, net als BiTaksi: met allebei verdubbel je je kansen in de spits.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "Goedkope ritten, van Tadzjikistan tot Indonesië.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "Actief in Doesjanbe en in veel middelgrote steden die de grote apps vergeten. Bestellen kan zonder de taal te spreken.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "Het Luxemburgse openbaar vervoer, gratis in het hele land.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Bussen, trams en treinen zijn gratis voor iedereen, ook voor bezoekers. De app zegt alleen wat je wanneer moet nemen.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "Niet gratis: de eerste klas en ritten over de grens.",
  // moovit
  "Les transports en commun, même loin des capitales.": "Openbaar vervoer, ook ver van de hoofdsteden.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Dekt duizenden middelgrote steden die grote apps overslaan, met tijden die reizigers vaak zelf bijwerken.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "De kaart die men in Korea gebruikt, met een Engelse versie.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Routes te voet, met de bus en de metro, waar Google Maps onvolledig blijft.",
  // navitime
  "Les trains japonais expliqués en anglais.": "De Japanse treinen, uitgelegd in het Engels.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Geeft het spoor en de overstap, en zegt of de trein onder de Japan Rail Pass valt.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "De officiële Duitse waarschuwingen: noodweer, hoogwater, incidenten.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "Uitgegeven door de federale dienst voor civiele bescherming. Je locatie is genoeg om gewaarschuwd te worden waar je bent, zonder account.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "Een data-eSIM, soms goedkoper dan Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "Een bundel die je vóór vertrek koopt en activeert door een code te scannen. Afhankelijk van het land kost de ene soms twee keer zoveel als de andere: vergelijk.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "Je hebt een geschikte telefoon zonder simlock nodig. Een eSIM geeft data, geen lokaal nummer.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "De Nederlandse treinen, en de toeslag die je niet mag vergeten.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "Het net is dicht en de treinen rijden vaak. Tussen Schiphol en Rotterdam vraagt de Intercity direct een kleine toeslag, veel goedkoper dan de boete.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Bussen tussen Turkse steden, en binnenlandse vluchten.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "Het Turkse busnet is uitstekend en goedkoop, maar elk bedrijf verkoopt apart. Obilet brengt ze samen in één zoekopdracht.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "De kaart die alles betaalt in Hongkong.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Metro, bus, tram en veerboot, maar ook buurtwinkels en automaten. Je zet hem op je telefoon.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "De Oostenrijkse treinen en de nachttreinen.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "Oostenrijk heeft de nachttreinen door Europa nieuw leven ingeblazen: een hotelnacht bespaard en een vlucht minder, hier te boeken.",
  // omio
  "Trains et bus européens, tous opérateurs.": "Europese treinen en bussen, van alle vervoerders.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "Vergelijkt in één zoekopdracht bedrijven die je anders een voor een zou moeten nagaan.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "De kaart van het hele land in je telefoon, zonder bereik of account.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Download hem vóór vertrek en hij werkt in het vliegtuig en diep in een dal. Geen reclame, geen tracking: de gegevens komen van OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Minder beoordelingen en openingstijden dan Google Maps: een middel om de weg te vinden, niet om te ontdekken.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "De vertaler die thuis is in het Koreaans en het Japans.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Houdt de beleefdheidsvorm aan, begrijpt menu’s en vertaalt een foto in een seconde. In de gespreksmodus draait elke schermhelft naar wie hem leest.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Waar je met een busje slaapt, en waar je ’s nachts parkeert.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Honderdduizenden plekken gemeld door reizigers, met water, toiletten, rust en wat er mag.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "Een plek die gedoogd wordt, is dat niet overal en niet het hele jaar: recente reacties zijn meer waard dan de vermelding.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Motortaxi en bezorging in Nepal en Bangladesh.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "In Kathmandu is de motor de snelste manier om de stad door te komen, en met de app hoef je niet bij elke rit te onderhandelen.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "De namen van de bergen, door op de horizon te richten.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Til je camera op en elke top verschijnt met zijn naam en hoogte: precies wat je op een bergpas wilt weten.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "De gratis versie is beperkt tot één plek per dag, zonder offline kaart.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "Maaltijdbezorging in Spaanstalig Latijns-Amerika.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "Van Buenos Aires tot La Paz een app die restaurants echt gebruiken. Bezorgt ook boodschappen, handig in een appartement.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "De tuktuks van Sri Lanka met een zichtbaar tarief, en auto’s.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "In Colombo krijgt een toerist vaak een prijs van meerdere keren het lokale tarief. PickMe toont de zijne vóór vertrek, ook voor tuktuks.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "Het Chinese woordenboek dat karakters leest.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "In China is niet praten het moeilijkst, maar lezen. Teken een karakter met je vinger: Pleco geeft het pinyin en de betekenis, volledig offline.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "Lezen met de camera is een betaalde optie, met een eenmalige aankoop.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "Een gratis vpn, zonder reclame.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Handig op de wifi van een luchthaven of hotel, en om je diensten te bereiken vanuit een land dat ze blokkeert. De gratis versie heeft geen datalimiet en houdt geen activiteiten bij.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Veel gratis vpn’s verkopen je geschiedenis door; Proton leeft van betalende abonnees. Sommige landen beperken vpn’s: zoek het uit vóór vertrek.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "Alle Europese treintijden, offline.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Gemaakt voor Interrail-passen, maar ook zonder nuttig: de dienstregeling van zo’n dertig landen raadpleeg je in een trein zonder bereik.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "De Indiase motortaxi’s, om door de files te komen.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "In de stad is de motor veel sneller dan de auto en veel goedkoper. Rapido heeft ook riksja’s, tegen de getoonde prijs.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "Er is een helm voor wie achterop zit, maar het verkeer blijft ruig: neem hem voor korte ritten. Motortaxi’s zijn niet overal toegestaan.",
  // rappi
  "Livraison et courses en Amérique latine.": "Bezorging en boodschappen in Latijns-Amerika.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Restaurants, supermarkten, apotheken en in sommige landen zelfs contant geld, zonder ’s avonds een automaat te zoeken.",
  // redbus
  "Les bus, en Inde et au-delà.": "Bussen, in India en daarbuiten.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Brengt honderden bedrijven samen, met beoordelingen over de staat van de bussen, wat telt op een rit van twaalf uur.",
  // renfe
  "Les trains espagnols, AVE compris.": "De Spaanse treinen, AVE inbegrepen.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "Het op één na grootste hogesnelheidsnet ter wereld, met echt lage prijzen als je vroeg boekt. Vergelijk met Ouigo en Iryo op dezelfde lijnen.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "Hetzelfde principe als Wise, met een subrekening per valuta.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Handig om het reisbudget apart te zetten en te zien wat er nog over is.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "Met het gratis pakket zijn opnames kosteloos tot € 200 of vijf opnames per maand.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "Hoe je van A naar B komt, met alle middelen.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Trein, bus, vliegtuig, veerboot en auto in één keer, met reistijden en globale prijzen, zelfs voor routes waar niemand aan denkt.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "De prijzen zijn een indicatie: boeken doe je bij de vervoerder.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "De openbare veerboten van de Malediven, voor een paar euro.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "Het watervliegtuig naar een atol kost een paar honderd euro, de openbare veerboot meestal twee tot tien. RTL geeft de tijden en de kaartjes.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "Ze varen niet elke dag, en nooit op vrijdagochtend: controleer dat voordat je je data vastlegt.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "De motortaxi’s van Kampala, met helm en vaste prijs.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "De motor is vaak de enige manier om op tijd door Kampala te komen. SafeBoda geeft de passagier een helm, leidt zijn rijders op en legt de prijs vooraf vast.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "De staat van de wegen en de waarschuwingen, in IJsland.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "Een weg kan binnen een paar uur dichtgaan door wind of sneeuw, op de pistes in het binnenland zelfs in de zomer. Je kunt er ook je route achterlaten voor de hulpdiensten.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "De Japanse waarschuwingen voor aardbevingen, tsunami’s en tyfoons, in het Engels.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "De aardbevingsmelding komt een paar seconden vóór de schok: genoeg om bij een raam weg te gaan. De officiële toerisme-app legt ook uit wat je moet doen.",
  "Quinze langues, mais pas le français.": "Vijftien talen, maar geen Nederlands.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "Een eSIM, vóór vertrek gekocht en bij de landing actief.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Buiten je bundel rekenen veel aanbieders nog per megabyte. Een eSIM kost een paar euro voor een week, zonder winkel of wifi te zoeken.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "Je hebt een geschikte telefoon zonder simlock nodig. Houd je simkaart actief voor gesprekken en codes per sms.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "De Zwitserse treinen, bussen, boten en kabelbanen.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "Het hele land in één dienstregeling, en overstappen van drie minuten worden gehaald. Je koopt er ook de kaartjes met korting: de eenvoudigste manier om minder te betalen.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "Zoek “overal” en laat de prijs beslissen.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "Met flexibele data de beste manier om een goedkope bestemming te vinden als de groep nog geen vast idee heeft.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "De Franse treinen, en de goedkope kaartjes.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "De verkoop opent een paar maanden van tevoren en de laagste tarieven gaan het eerst. Kortingskaarten verdien je snel terug, soms al na twee retourreizen.",
  // suica
  "La carte de transport, directement dans le téléphone.": "De ov-kaart, rechtstreeks in je telefoon.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Je laadt hem op met een bankkaart en betaalt er ook mee in buurtwinkels en bij drankautomaten.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "Op een iPhone voeg je hem direct toe. Met een Android die buiten Japan gekocht is, neem je beter de fysieke kaart, op het station.",
  // swiggy
  "La livraison en Inde.": "Bezorging in India.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Verdeelt het land met Zomato: de restaurants verschillen, vergelijken loont.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "De gids waarmee men in Japan een restaurant kiest.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "De beoordeling is streng: boven 3,5 op 5 is het adres uitstekend. De vermeldingen tonen de prijsklasse voor lunch en diner.",
  // talabat
  "La livraison au Moyen-Orient.": "Bezorging in het Midden-Oosten.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Maaltijden, boodschappen en apotheek, met restaurants die nergens anders te vinden zijn.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "Restaurantreserveringen, vaak met korting.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Reserveer vanuit het buitenland zonder te bellen. De kortingen, van twintig tot vijftig procent, gelden op rustige tijden: vooral bij de lunch.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "Museumkaartjes, zonder wachtrij.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Sagrada Família, Colosseum, Rijksmuseum: het ticket met een vast tijdstip koop je hier en open je op je telefoon.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "De populairste plekken zijn dagen van tevoren uitverkocht: boek vroeg.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "Wat die dag overbleef, voor een derde van de prijs.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Bakkers, winkels en restaurants verkopen goedkoop wat de nacht niet haalt: vaak een echte maaltijd voor vier of vijf euro.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "De tas is een verrassing en haal je op binnen een vast tijdvak: reserveer ’s ochtends voor ’s avonds.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "Het openbaar vervoer van Vilnius en de grote Litouwse steden.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "De tijden van bussen en trolleybussen in Vilnius, Kaunas en Klaipėda. In Vilnius koop je je kaartje ook in de app, zonder een kiosk te zoeken.",
  // trainline
  "Les trains britanniques et européens.": "De Britse en Europese treinen.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "In het Verenigd Koninkrijk kan dezelfde reis drie keer zo duur zijn, afhankelijk van wanneer je koopt: de app toont het goedkoopste tarief van de dag.",
  // transit
  "Les transports en Amérique du Nord.": "Openbaar vervoer in Noord-Amerika.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "Vaak nauwkeuriger dan de officiële apps van de vervoerders, met de echte positie van de bussen.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "De andere Turkse bezorgapp, vaak goedkoper.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "De acties verschillen van die van Yemeksepeti: met allebei bespaar je bij bijna elke bestelling.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "De Italiaanse treinen, en het juiste type trein.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Tussen een Frecciarossa en een Regionale kan dezelfde reis twee uur langer duren en drie keer minder kosten. De app laat dat duidelijk zien.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Valideer je Regionale-kaartje vóór het instappen, bij de automaat of in de app: de boete volgt meteen.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "Chinese treinen en Aziatische vluchten, te boeken vanuit het buitenland.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Verkoopt dezelfde kaartjes als de officiële Chinese site, met je paspoort en een buitenlandse kaart, voor een kleine toeslag.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "Chinese treinkaartjes gaan vijftien dagen van tevoren in de verkoop en zijn rond feestdagen snel weg.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "De taxi’s van Ulaanbaatar, zonder onderhandelen.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Langs de weg een auto aanhouden is er nog gewoon, en over de prijs valt te praten. UBCab noemt het tarief en legt de rit vast.",
  // uber
  "La valeur sûre, là où elle existe.": "De veilige keuze, waar hij bestaat.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Prijs vooraf en rit vastgelegd: dat telt als je de taal niet spreekt en de weg niet kent.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "In meerdere landen afwezig of zeldzaam: controleer dat voordat je erop rekent en houd een lokale app achter de hand.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "Navigatie in de auto die om de files heen stuurt.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Automobilisten melden incidenten in realtime, en de route verandert voordat je in de file staat. Heel nuttig in Italië en Latijns-Amerika.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "De Chinese loper: betalen, een taxi roepen, reserveren.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Veel winkels, musea en wachtrijen werken met zijn miniprogramma’s.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "Een buitenlandse kaart voeg je toe na een identiteitscontrole: doe het vóór vertrek, niet aan de kassa van een restaurant.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Drie woorden voor een plek zonder adres.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "De wereld is verdeeld in vierkanten van drie meter, elk met drie woorden: genoeg om een chauffeur of de hulpdiensten te zeggen waar je bent als de straat geen naam heeft.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "Open wifipunten, met hun wachtwoorden.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Cafés, stations, luchthavens, met codes die andere reizigers delen: genoeg om het uit te houden tot je een simkaart hebt.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "De offline kaart is betaald, en sommige wachtwoorden zijn verouderd. Vermijd betalingen op openbare wifi.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "De gps-tracks van wie er al geweest is.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Waar paden niet gemarkeerd zijn, zijn ze meer waard dan een kaart. Heel ruim aanbod in Spanje, Portugal en Latijns-Amerika.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "Een gedeelde track is geen gecontroleerde route: lees de reacties en kijk naar de datum.",
  // wise
  "Payer et retirer au vrai taux de change.": "Betalen en geld opnemen tegen de echte wisselkoers.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "De kosten staan er gewoon bij, terwijl een klassieke bank 2 tot 3% toevoegt zonder het te zeggen. In twee weken scheelt dat tientallen euro’s.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Weiger altijd de omrekening die de automaat of de terminal voorstelt (“betalen in euro’s?”): daar zit de slechte koers.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Bezorging, van Scandinavië tot de Kaukasus.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Sterk aanwezig in Helsinki, Belgrado of Tbilisi, met restaurants, boodschappen en apotheken.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "De koers van de dag, ook zonder bereik.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Onthoudt de laatst bekende koers: genoeg om op de markt zonder verbinding een prijs na te gaan.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "De taxi-app van Centraal-Azië en de Kaukasus.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "In Tasjkent, Samarkand, Boechara, Almaty of Jerevan zie je de prijs vóór het instappen, en je bestelt zonder de taal te spreken.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Neem contant geld mee: kaarten worden niet overal geaccepteerd. Een dienst van de Russische Yandex-groep.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "De meest gedetailleerde kaart van de Kaukasus en Centraal-Azië.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "In Tbilisi, Bakoe, Tasjkent of Almaty kent hij winkels, openingstijden en minibuslijnen die westerse kaarten missen.",
  "Un service du groupe russe Yandex.": "Een dienst van de Russische Yandex-groep.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "Een taxi-app die sterk staat in Afrikaanse hoofdsteden.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Toont de prijs vóór de rit, terwijl je bij een straattaxi elke keer onderhandelt.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "De dekking verandert snel van land tot land: controleer je stad en houd contant geld achter de hand voor een taxi.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "Ritten en bezorging, ontstaan in Algerije.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "De app waarmee men zich in Algiers verplaatst, met de prijs vóór de rit. Ook in Marokko, Tunesië en Senegal.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "De auto’s van Kigali, tegen een vooraf bekende prijs.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "Het tarief verschijnt vóór de rit en je betaalt met je telefoon: er valt niets meer te onderhandelen.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "Motoren zijn er zeldzaam: spreek op straat de prijs af voordat je opstapt.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "De Turkse klassieker onder de bezorgapps.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Heeft restaurants die de andere apps missen, tot in middelgrote steden.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "De Indiase restaurants, beoordeeld door wie er eet.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Veel recente beoordelingen, bezorging en het onderscheid tussen vegetarisch en “pure veg”, dat in India veel telt.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Verwijzingslink: een bonus voor jou en voor Tripora zodra de rekening echt geopend is, volgens het lopende aanbod. De directe link staat er vlak naast.",
};
