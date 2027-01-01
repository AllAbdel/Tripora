/**
 * Les applications utiles en polonais : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-pl.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Tłumacz Google",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Autobusy, pociągi i promy w Azji, rezerwowane z wyprzedzeniem.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "W Azji Południowo-Wschodniej bilety często sprzedaje się w kasie, za gotówkę. Kup wcześniej, a nie trafisz na dworzec, na którym wszystko jest już zajęte.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "Podstawowa mapa w Azji Środkowej i na Kaukazie.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Działa całkowicie offline i zna sklepy, piętra i wejścia do budynków, które światowe mapy tam pomijają.",
  // 99
  "Le VTC brésilien.": "Brazylijska aplikacja do przejazdów.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "W Brazylii często tańsza niż Uber, przyjmuje też gotówkę.",
  // agoda
  "Souvent le plus fourni en Asie.": "Często największy wybór w Azji.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "Oferta różni się w zależności od kraju: hotel, którego nie ma gdzie indziej, pojawia się tutaj, czasem taniej.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Zainstaluj dwie platformy i porównuj, zamiast polegać na jednej.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "eSIM z danymi, z pakietami regionalnymi.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Przydatna, gdy podróż prowadzi przez kilka krajów: pakiet „Europa” lub „Azja” oszczędza kupowania nowego na każdej granicy. Porównaj z Saily i Nomad, ceny bardzo się różnią.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "Całe mieszkanie, żeby gotować i odpocząć.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "Przez tydzień w kilka osób kuchnia często pozwala oszczędzić więcej, niż wynosi różnica w cenie z hotelem.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Patrz na sumę z opłatą za sprzątanie i obsługę: zmienia całą kolejność ogłoszeń.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "Oficjalne szwajcarskie ostrzeżenia, także górskie.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "Wydaje ją Federalny Urząd Ochrony Ludności. W Szwajcarii ostrzeżenie ważne dla podróżnych dotyczy często pogody albo lawin.",
  // alipay
  "Payer en Chine sans compte chinois.": "Płacenie w Chinach bez chińskiego konta.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "Gotówka prawie zniknęła, a zagraniczne karty rzadko działają. Alipay przyjmuje międzynarodowe karty gości, od taksówki po herbaciarnię.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Skonfiguruj ją przed wyjazdem, z paszportem: weryfikacja trwa czasem cały dzień.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "Szlaki opisane przez tych, którzy właśnie z nich wrócili.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "Przebieg, przewyższenie i stan ścieżki. Z pobraną mapą nie zależysz w górach od zasięgu.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Mapy offline są w płatnej wersji: z darmową przygotuj wycieczkę przed wyjściem.",
  // amap
  "La carte qui fonctionne en Chine.": "Mapa, która działa w Chinach.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Google Maps nie da się tam używać. Amap ma interfejs po angielsku i podaje trasy komunikacją miejską.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "Amerykańskie pociągi, także na trasach widokowych.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Między Bostonem a Waszyngtonem pociąg wygrywa z samochodem i samolotem. Wielkie trasy na Zachodzie to podróż sama w sobie, do rezerwacji z wielomiesięcznym wyprzedzeniem.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Zgłoszenie podróży francuskiemu MSZ, za darmo.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "W razie kryzysu w kraju ministerstwo wie, że tam jesteś, i może się z tobą skontaktować. Pięć minut przed wyjazdem i nic więcej do zrobienia.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "Tylko dla obywateli Francji. W Polsce działa Odyseusz, serwis MSZ dostępny też w mObywatelu.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "Stambulska taksówka bez targowania się.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Wzywa oficjalną taksówkę, z włączonym taksometrem i zapisanym kursem: koniec z cenami wymyślanymi dla turystów.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "Wspólne przejazdy na długich trasach, często nie do pobicia.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Tam, gdzie pociąg jeździ źle albo drogo, miejsce w aucie kosztuje tyle co udział w paliwie. Sieć jest gęsta we Francji, w Hiszpanii, w Polsce, w Brazylii i w Turcji.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "Miejsce spotkania wybiera osoba prowadząca: sprawdź, czy dojedziesz tam komunikacją, zwłaszcza nocą.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Przejazd autem, często tańszy niż z Uberem.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "Działa w około pięćdziesięciu krajach, z ceną podaną przed wejściem do auta. W wielu miastach ma też hulajnogi i rowery.",
  // booking
  "Le catalogue le plus large en Europe.": "Największa oferta w Europie.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "Bezpłatne odwołanie jest tu częste: można zablokować pokój, zanim grupa się zdecyduje.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "Płacenie i wypłaty w obcej walucie bez opłat, z francuskiego konta.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "Zależnie od planu płatności i wypłaty za granicą nic nie kosztują — ani prowizji, ani opłat stałych. Przez dwa tygodnie podróży różnica względem zwykłego banku opłaca posiłki.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "Tylko dla osób pełnoletnich, które nigdy nie były klientami BoursoBank. Kwota premii i dokładne warunki są na oficjalnej stronie oferty i regularnie się zmieniają: to one są wiążące.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Autobusy dalekobieżne obu Ameryk, do rezerwacji z zagranicy.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Wiele firm z Ameryki Łacińskiej nie przyjmuje zagranicznych kart na swoich stronach. Busbud zbiera je w jednym miejscu i przyjmuje twoją, bez wizyty na dworcu dzień wcześniej.",
  // bykea
  "La moto-taxi au Pakistan.": "Mototaksówka w Pakistanie.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Kosztuje ułamek ceny auta i przeciska się, gdy nic już nie jedzie. Służy też do przesyłek.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "Konkurent Ubera w Hiszpanii i Ameryce Łacińskiej.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Cena ustalona przy rezerwacji i często wygodniejsze auta, także w miastach, w których Ubera jest mało.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "Europejskie miejsca postojowe dla kamperów, z udogodnieniami.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Zrzut ścieków, prąd, cena i maksymalna wysokość są podane: żadnego zbyt niskiego szlabanu po przyjeździe.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "Główna aplikacja do przejazdów na Bliskim Wschodzie.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Kupiona przez Ubera, ale odrębna, z lepszym zasięgiem lokalnym i płatnością gotówką.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "Komunikacja miejska wyjaśniona jak komuś stąd.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "Które wyjście z metra, do którego wagonu wsiąść i ile kosztuje przejazd, w około stu dużych miastach.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Obejmuje tylko wielkie aglomeracje: gdzie indziej zastępuje ją Moovit.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "Najprostszy sposób poruszania się po Brunei bez auta.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "W kraju prawie nie ma komunikacji publicznej ani międzynarodowych aplikacji do przejazdów. Dart łączy taksówki i lokalnych kierowców, z ceną ustaloną przy rezerwacji.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "Rozkłady prawie całej Europy w jednej aplikacji.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "Niemiecka baza obejmuje pociągi wielu sąsiednich krajów, z połączeniami regionalnymi: narzędzie, by sprawdzić, czy dana trasa istnieje.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "Do zdań, gdy tłumaczenie musi być trafne.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Świetnie radzi sobie z całymi zdaniami: napisać do gospodarza, zrozumieć e-mail, opisać problem w aptece.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Mniej języków niż w Tłumaczu Google; tłumaczenie ze zdjęcia nie czyta ani greki, ani cyrylicy.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Dostawa posiłków, od Wielkiej Brytanii po Zatokę Perską.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Mocna pozycja w Wielkiej Brytanii, Irlandii, Belgii, Emiratach i Kuwejcie. Przydatna w wieczór przyjazdu, gdy nikt już nie chce wychodzić.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "Główna aplikacja do przejazdów w Chinach, popularna też w Ameryce Łacińskiej.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "W Chinach działa po angielsku i pomaga dogadać się z kierowcą.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "Chiny mają własną wersję, „DiDi Greater China”. W Brazylii użyj 99, z tej samej grupy.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "Londyn, Bruksela i Amsterdam bez lotniska.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "Z centrum do centrum pociąg wygrywa z samolotem, gdy doliczy się dojazdy na lotniska. Sprzedaż rusza dziesięć–jedenaście miesięcy wcześniej, a tanie bilety szybko znikają.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "Do Londynu przyjdź godzinę albo godzinę i kwadrans wcześniej: bramki zamyka się trzydzieści minut przed odjazdem.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "Promy na Morzu Śródziemnym, porównane w jednym miejscu.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Greckie, włoskie czy tureckie: każda firma sprzedaje osobno. Ferryhopper zbiera je razem i pokazuje połączenia między wyspami.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "W szczycie sezonu popularne rejsy zapełniają się z wielotygodniowym wyprzedzeniem, zwłaszcza z pojazdem.",
  // flixbus
  "Le bus longue distance à petit prix.": "Tani autobus dalekobieżny.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "Często dużo tańszy niż pociąg między tymi samymi miastami, kosztem kilku dodatkowych godzin.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "Duża aplikacja z dostawą w Azji Południowej i Południowo-Wschodniej.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "W Kuala Lumpur, Manili, Tajpej czy Dhace dowozi daleko poza dzielnice turystyczne i przyjmuje zagraniczne karty.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Oficjalne taksówki i przejazdy prywatne w jednej aplikacji.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Przydatna tam, gdzie wciąż rządzi zwykła taksówka: masz oficjalny taksometr, bez machania na ulicy.",
  // getir
  "Les courses livrées en quelques minutes.": "Zakupy dostarczone w kilka minut.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Woda, śniadanie, coś na wieczór: wygodne w wynajętym mieszkaniu, gdy sklepy wcześnie zamykają.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Bilety i zwiedzanie, często z możliwością odwołania.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Omija kolejki w najbardziej obleganych miejscach, a wiele rezerwacji można bezpłatnie odwołać do 24 godzin wcześniej.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Porównaj z oficjalną kasą: przy zwykłych biletach wygoda bywa droga.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Posiłki i zakupy z dostawą, od południa Europy po Afrykę.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "Obejmuje też apteki i supermarkety, co ratuje w niedzielę.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "Japońska taksówka, zamówiona bez znajomości japońskiego.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Obejmuje prawie całą Japonię i przyjmuje zagraniczne karty: nie trzeba tłumaczyć adresu ani szukać drobnych. Bezcenna po ostatnim pociągu, około północy.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Indonezyjski rywal Graba, często tańszy.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "Obie aplikacje konkurują w Indonezji i Singapurze: porównanie cen zajmuje dziesięć sekund.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "Obszary offline, do przygotowania przed wyjazdem.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "Cały obszar można pobrać i używać bez zasięgu, razem z GPS. Zrób to w domu, na Wi-Fi.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "Mało przydatna w Chinach, a w Korei Południowej wciąż bez tras pieszych i samochodowych (grudzień 2026): użyj tam lokalnej mapy.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "Język offline i aparat na menu.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Pobierz język przed wyjazdem: tłumaczenie zadziała wtedy bez zasięgu. Sfotografowane menu lub szyld tłumaczy się od razu.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Mototaksówki i auta, z ceną podaną z góry.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "Cenę zémidjana zwykle ustala się na słowo, a przyjezdny często płaci więcej. Gozem pokazuje ją przed kursem i zachowuje jego ślad.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "Zasięg różni się w zależności od miasta: sprawdź swój przystanek, zanim na niej polegasz.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "Wszystko w jednym w Azji Południowo-Wschodniej.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Auto, mototaksówka, dostawa jedzenia i płatności w jednej aplikacji. Motocykl kosztuje ułamek ceny auta i przejeżdża przez korki Bangkoku czy Dżakarty.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Jeść wegetariańsko, nawet tam, gdzie to trudne.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Zbiera wegetariańskie i wegańskie adresy z całego świata, aż po małe jadłodajnie, które pomijają duże aplikacje.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Zamiana domu zamiast płacenia za hotel.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "Nocujesz za darmo u kogoś, kto zatrzyma się u ciebie, od razu albo później dzięki punktom. Abonament kosztował 175 € rocznie w 2026 r.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "Trzeba mieć mieszkanie do zaoferowania, a przy obleganych kierunkach działać z kilkumiesięcznym wyprzedzeniem.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Hostele, dla grup z małym budżetem.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Wiele z nich ma prywatne pokoje dla czterech lub sześciu osób: cena jak we wspólnej sali, prywatność jak w hotelu.",
  // ifood
  "La livraison brésilienne.": "Dostawa jedzenia po brazylijsku.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "Dominuje na rynku: to tam są restauracje i promocje.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "Ty podajesz cenę, kierowca się zgadza albo nie.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "Targowanie się, ale w aplikacji i bez znajomości języka. Często najtańsza w Ameryce Łacińskiej, Azji Środkowej i Afryce.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Gdzie spać w vanie na drogach obu Ameryk.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Dzikie miejsca, kempingi, punkty z wodą i prysznice, zgłoszone przez tych, którzy właśnie tam byli. Odpowiednik park4night dla Ameryki Łacińskiej i Afryki.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Mapy offline wymagają abonamentu. Ufaj najnowszej opinii: niektóre wpisy mają kilka lat.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "Indyjskie pociągi, rezerwowane z wyprzedzeniem.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "Główne trasy zapełniają się na wiele tygodni naprzód. Samodzielna rezerwacja oszczędza kolejek i pośredników, którzy biorą prowizję.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "Rejestracja z zagranicy wymaga kodu z SMS-a i z e-maila oraz niewielkiej opłaty: załatw to przed wyjazdem.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "Karta na metro, tramwaj, autobus, kolejkę i prom.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Bez niej każdy przejazd kosztuje wyraźnie więcej. Kupisz ją za kilka euro w automatach na stacjach, doładujesz w aplikacji, a korzystać może kilka osób.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Kup ją już na lotnisku. Działa też na promach przez Bosfor: to najpiękniejsza przeprawa w mieście, niewiele droższa od przejazdu metrem.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "Prywatny konkurent włoskich szybkich pociągów.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Obsługuje te same główne trasy co Trenitalia, często taniej o tej samej porze: porównaj obie przed zakupem.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Bezpłatne audioprzewodniki.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Tysiące tras nagranych przez muzea i biura turystyczne, do pobrania i słuchania w czasie spaceru.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "Jakość bardzo się różni w zależności od miasta: sprawdź, zanim na nich polegasz.",
  // kakao-t
  "Le taxi en Corée du Sud.": "Taksówka w Korei Południowej.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "Aplikacja, z której korzysta cała Korea. Ta sama firma oferuje k.ride, stworzoną dla odwiedzających.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "Jeśli karta zostanie odrzucona, wybierz płatność bezpośrednio w taksówce. W Seulu działa też Uber, często droższy.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "Mapa, która w Korei Południowej naprawdę działa.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "Przesiadki w metrze, numerowane wyjścia i godziny autobusów, z interfejsem po angielsku. Pod koniec 2026 r. zagraniczne mapy wciąż nie podawały tam tras pieszych.",
  // klook
  "Les billets et les pass de transport en Asie.": "Bilety i karty komunikacyjne w Azji.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Wstępy, ale przede wszystkim karty komunikacyjne, karty SIM i transfery z lotniska, często taniej niż w kasie i bez kolejki po przylocie.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "Porównaj z GetYourGuide: oferta i ceny różnią się w zależności od kraju.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "Klimatyzowany autokar łączący jamajskie miasta.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Wynajem auta jest drogi, a jeździ się po lewej. Knutsford łączy Kingston, Montego Bay, Ocho Rios i Negril o stałych godzinach, z bagażem w luku.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Trasy piesze i rowerowe z nawigacją głosową.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Ścieżki, nawierzchnia, prawdziwe przewyższenie: mapy Europy są bardzo dokładne, a nawigacja głosowa prowadzi polną drogą równie dobrze jak szosą.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "Pierwszy region jest darmowy; kolejne, wraz z mapami offline, są płatne.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "Autobusy na Jersey, rozkłady i bilety.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "Wyspę świetnie zwiedza się autobusem, a bilet dzienny kosztuje dużo mniej niż wynajęte auto.",
  // lyft
  "L’autre VTC nord-américain.": "Druga północnoamerykańska aplikacja do przejazdów.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Ceny Ubera i Lyfta różnią się w zależności od pory i dzielnicy: porównanie zajmuje piętnaście sekund i często oszczędza kilka dolarów.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "Hulajnogi, skutery i taksówki w Turcji.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "Wzywa oficjalną taksówkę z taksometrem, jak BiTaksi: z obiema aplikacjami masz dwa razy większe szanse w godzinach szczytu.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "Tanie przejazdy, od Tadżykistanu po Indonezję.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "Działa w Duszanbe i w wielu średnich miastach, o których duże aplikacje zapominają. Zamówisz bez znajomości języka.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "Luksemburska komunikacja, darmowa w całym kraju.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Autobusy, tramwaje i pociągi są bezpłatne dla wszystkich, także dla gości. Aplikacja podpowiada tylko, czym i kiedy jechać.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "Darmowe nie są pierwsza klasa ani przejazdy za granicę.",
  // moovit
  "Les transports en commun, même loin des capitales.": "Komunikacja miejska, nawet z dala od stolic.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Obejmuje tysiące średnich miast, które pomijają duże aplikacje, z rozkładami często aktualizowanymi przez pasażerów.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "Mapa, której używa się w Korei, z wersją angielską.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Trasy piesze, autobusem i metrem, tam gdzie Google Maps wciąż ma luki.",
  // navitime
  "Les trains japonais expliqués en anglais.": "Japońskie pociągi wyjaśnione po angielsku.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Podaje peron i przesiadkę oraz mówi, czy pociąg jest objęty Japan Rail Pass.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "Oficjalne niemieckie ostrzeżenia: burze, powodzie, zdarzenia.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "Wydaje ją federalny urząd ochrony ludności. Wystarczy lokalizacja, by dostać ostrzeżenie tam, gdzie jesteś, bez zakładania konta.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "eSIM z danymi, czasem tańsza niż Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "Pakiet kupiony przed wyjazdem, aktywowany po zeskanowaniu kodu. Zależnie od kraju jedna bywa dwa razy droższa od drugiej: porównaj.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "Potrzebny jest zgodny telefon bez simlocka. eSIM daje dane, nie lokalny numer.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "Holenderskie pociągi i dopłata, o której trzeba pamiętać.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "Sieć jest gęsta, a pociągi częste. Między Schiphol a Rotterdamem Intercity direct wymaga małej dopłaty, dużo tańszej niż mandat.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Autobusy między tureckimi miastami i loty krajowe.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "Turecka sieć autobusów jest świetna i tania, ale każda firma sprzedaje osobno. Obilet zbiera je w jednym wyszukiwaniu.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "Karta, którą w Hongkongu zapłacisz za wszystko.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Metro, autobus, tramwaj i prom, ale też sklepy osiedlowe i automaty. Można ją dodać do telefonu.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "Austriackie pociągi i pociągi nocne.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "Austria przywróciła nocne pociągi w Europie: jedna noc w hotelu mniej i jeden lot mniej, do zarezerwowania tutaj.",
  // omio
  "Trains et bus européens, tous opérateurs.": "Europejskie pociągi i autobusy wszystkich przewoźników.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "Porównuje w jednym wyszukiwaniu firmy, które inaczej trzeba by sprawdzać po kolei.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "Mapa całego kraju w telefonie, bez zasięgu i bez konta.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Pobierz ją przed wyjazdem, a zadziała w samolocie i na dnie doliny. Bez reklam i śledzenia: dane pochodzą z OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Mniej opinii i godzin otwarcia niż w Google Maps: narzędzie do orientacji, nie do odkrywania.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "Tłumacz, który dobrze czuje się w koreańskim i japońskim.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Trzyma formę grzecznościową, rozumie menu i w sekundę tłumaczy jego zdjęcie. W trybie rozmowy każda połowa ekranu obraca się do osoby, która ją czyta.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Gdzie spać w vanie i gdzie zaparkować na noc.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Setki tysięcy miejsc zgłoszonych przez podróżnych: woda, toalety, spokój i to, co jest dozwolone.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "Miejsce tolerowane nie jest takie wszędzie ani przez cały rok: świeże komentarze są więcej warte niż opis.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Mototaksówki i dostawy w Nepalu i Bangladeszu.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "W Katmandu motocykl to najszybszy sposób, by przejechać miasto, a aplikacja oszczędza targowania się o każdy kurs.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "Nazwy gór, gdy skierujesz telefon na horyzont.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Unieś aparat, a każdy szczyt pojawi się z nazwą i wysokością: dokładnie to, co chce się wiedzieć na przełęczy.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "Darmowa wersja ogranicza się do jednego miejsca dziennie, bez mapy offline.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "Dostawa jedzenia w hiszpańskojęzycznej Ameryce Łacińskiej.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "Od Buenos Aires po La Paz aplikacja, z której restauracje naprawdę korzystają. Dowozi też zakupy, wygodne w apartamencie.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "Tuk-tuki na Sri Lance z widoczną ceną, a także auta.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "W Kolombo turysta często słyszy cenę kilka razy wyższą od lokalnej. PickMe pokazuje swoją przed odjazdem, także dla tuk-tuków.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "Chiński słownik, który czyta znaki.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "W Chinach najtrudniej nie mówić, lecz czytać. Narysuj znak palcem: Pleco poda pinyin i znaczenie, całkowicie offline.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "Czytanie aparatem to płatna opcja, kupowana jednorazowo.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "Darmowy VPN, bez reklam.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Przydatny w Wi-Fi na lotnisku lub w hotelu oraz by połączyć się ze swoimi usługami z kraju, który je blokuje. Darmowa wersja nie ma limitu danych ani rejestru aktywności.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Wiele darmowych VPN-ów sprzedaje twoją historię; Proton żyje z płacących abonentów. Niektóre kraje ograniczają VPN-y: sprawdź to przed wyjazdem.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "Wszystkie europejskie rozkłady pociągów, offline.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Stworzona dla biletów Interrail, ale przydatna i bez nich: rozkłady około trzydziestu krajów sprawdzisz w pociągu bez zasięgu.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "Indyjskie mototaksówki, by przebić się przez korki.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "W mieście motocykl jedzie znacznie krócej niż auto i kosztuje dużo mniej. Rapido ma też riksze, w podanej cenie.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "Pasażer dostaje kask, ale ruch jest trudny: lepiej na krótkie trasy. Mototaksówki nie wszędzie są dozwolone.",
  // rappi
  "Livraison et courses en Amérique latine.": "Dostawa i zakupy w Ameryce Łacińskiej.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Restauracje, supermarkety, apteki, a w niektórych krajach nawet gotówka, bez szukania bankomatu wieczorem.",
  // redbus
  "Les bus, en Inde et au-delà.": "Autobusy w Indiach i nie tylko.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Zbiera setki firm i opinie o stanie autobusów, co ma znaczenie przy dwunastogodzinnej trasie.",
  // renfe
  "Les trains espagnols, AVE compris.": "Hiszpańskie pociągi, w tym AVE.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "Druga co do długości sieć dużych prędkości na świecie, z naprawdę niskimi cenami przy wczesnej rezerwacji. Porównaj z Ouigo i Iryo na tych samych trasach.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "Ta sama zasada co w Wise, z subkontami w różnych walutach.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Wygodna, by odłożyć budżet na podróż i widzieć, ile z niego zostało.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "W darmowym planie wypłaty są bez opłat do 200 € lub pięciu wypłat miesięcznie.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "Jak dostać się z A do B, każdym środkiem.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Pociąg, autobus, samolot, prom i auto naraz, z czasem i orientacyjną ceną, nawet na trasach, o których nikt nie myśli.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "Ceny są orientacyjne: rezerwuje się u przewoźnika.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "Publiczne promy na Malediwach, za kilka euro.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "Hydroplan na atol kosztuje kilkaset euro, publiczny prom zwykle od dwóch do dziesięciu. W RTL są rozkłady i bilety.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "Nie kursują codziennie, a w piątek rano nigdy: sprawdź to, zanim ustalisz daty.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "Mototaksówki w Kampali, z kaskiem i ustaloną ceną.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "Motocykl to często jedyny sposób, by przejechać Kampalę na czas. SafeBoda daje pasażerowi kask, szkoli kierowców i ustala cenę z góry.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "Stan dróg i ostrzeżenia na Islandii.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "Droga może zostać zamknięta w kilka godzin przez wiatr lub śnieg, a w głębi wyspy nawet latem. Możesz tam też zostawić swoją trasę dla ratowników.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "Japońskie ostrzeżenia o trzęsieniach ziemi, tsunami i tajfunach, po angielsku.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "Ostrzeżenie sejsmiczne przychodzi kilka sekund przed wstrząsem: dość, by odsunąć się od okna. Oficjalna aplikacja turystyczna wyjaśnia też, co robić.",
  "Quinze langues, mais pas le français.": "Piętnaście języków, ale nie polski.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "eSIM kupiona przed wyjazdem, aktywna po wylądowaniu.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Poza pakietem wielu operatorów wciąż liczy za megabajt. eSIM kosztuje kilka euro za tydzień, bez szukania sklepu ani Wi-Fi.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "Potrzebny jest zgodny telefon bez simlocka. Zostaw swoją kartę SIM aktywną na połączenia i kody z SMS-ów.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "Szwajcarskie pociągi, autobusy, statki i kolejki linowe.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "Cały kraj w jednym rozkładzie, a trzyminutowe przesiadki naprawdę działają. Kupisz tu też bilety ze zniżką: najprostszy sposób, by zapłacić mniej.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "Szukaj „wszędzie” i niech zdecyduje cena.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "Przy elastycznych datach to najlepszy sposób na tani kierunek, gdy grupa nie ma jeszcze pomysłu.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "Francuskie pociągi i tanie bilety.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "Sprzedaż rusza kilka miesięcy wcześniej, a najniższe ceny znikają pierwsze. Karty zniżkowe szybko się zwracają, czasem już po dwóch podróżach w obie strony.",
  // suica
  "La carte de transport, directement dans le téléphone.": "Karta na komunikację, prosto w telefonie.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Doładujesz ją kartą bankową i zapłacisz nią też w małych sklepach i automatach z napojami.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "Na iPhonie dodasz ją od razu. Z Androidem kupionym poza Japonią lepiej wziąć kartę fizyczną, na stacji.",
  // swiggy
  "La livraison en Inde.": "Dostawa jedzenia w Indiach.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Dzieli kraj z Zomato: restauracje są różne, warto porównać.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "Przewodnik, z którym w Japonii wybiera się restaurację.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "Oceny są surowe: powyżej 3,5 na 5 lokal jest znakomity. Wpisy podają przedział cen na obiad i kolację.",
  // talabat
  "La livraison au Moyen-Orient.": "Dostawa na Bliskim Wschodzie.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Posiłki, zakupy i apteka, z restauracjami, których nie ma nigdzie indziej.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "Rezerwacje w restauracjach, często ze zniżką.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Rezerwuj z zagranicy bez dzwonienia. Zniżki, od dwudziestu do pięćdziesięciu procent, dotyczą spokojniejszych godzin: głównie lunchu.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "Bilety do muzeów, bez kolejki.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Sagrada Família, Koloseum, Rijksmuseum: bilet na konkretną godzinę kupisz tutaj i otworzysz w telefonie.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "Najbardziej oblegane miejsca wyprzedają się kilka dni wcześniej: rezerwuj wcześnie.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "Niesprzedane jedzenie z danego dnia, za jedną trzecią ceny.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Piekarnie, sklepy i restauracje wyprzedają to, co nie doczeka rana: często prawdziwy posiłek za cztery lub pięć euro.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "Paczka to niespodzianka, a odbiera się ją w określonych godzinach: rezerwuj rano na wieczór.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "Komunikacja w Wilnie i dużych miastach Litwy.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "Rozkłady autobusów i trolejbusów w Wilnie, Kownie i Kłajpedzie. W Wilnie kupisz bilet także w aplikacji, bez szukania kiosku.",
  // trainline
  "Les trains britanniques et européens.": "Brytyjskie i europejskie pociągi.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "W Wielkiej Brytanii ta sama podróż może kosztować trzy razy więcej, zależnie od chwili zakupu: aplikacja pokazuje najtańszą taryfę dnia.",
  // transit
  "Les transports en Amérique du Nord.": "Komunikacja miejska w Ameryce Północnej.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "Często dokładniejsza niż oficjalne aplikacje przewoźników, z rzeczywistą pozycją autobusów.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "Druga turecka aplikacja z dostawą, często tańsza.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "Jej promocje różnią się od tych w Yemeksepeti: z obiema oszczędzasz przy prawie każdym zamówieniu.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "Włoskie pociągi i właściwy rodzaj pociągu.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Między Frecciarossa a Regionale ta sama trasa może trwać dwie godziny dłużej i kosztować trzy razy mniej. Aplikacja jasno to pokazuje.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Skasuj bilet na Regionale przed wejściem do pociągu, w automacie lub w aplikacji: mandat jest natychmiastowy.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "Chińskie pociągi i azjatyckie loty, do rezerwacji z zagranicy.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Sprzedaje te same bilety co oficjalna chińska strona, z twoim paszportem i zagraniczną kartą, za niewielką prowizję.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "Chińskie bilety kolejowe trafiają do sprzedaży piętnaście dni przed odjazdem i szybko znikają w święta.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "Taksówki w Ułan Bator, bez targowania się.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Zatrzymywanie auta przy drodze jest wciąż powszechne, a cenę się negocjuje. UBCab podaje taryfę i zapisuje kurs.",
  // uber
  "La valeur sûre, là où elle existe.": "Pewny wybór tam, gdzie działa.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Cena podana z góry i zapisany kurs: to się liczy, gdy nie znasz języka ani drogi.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "W niektórych krajach nieobecny lub rzadki: sprawdź, zanim na nim polegasz, i miej w zapasie lokalną aplikację.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "Nawigacja samochodowa, która omija korki.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Kierowcy zgłaszają zdarzenia na bieżąco, a trasa zmienia się, zanim utkniesz w korku. Bardzo przydatna we Włoszech i Ameryce Łacińskiej.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "Chińska aplikacja do wszystkiego: płatność, taksówka, rezerwacja.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Wiele sklepów, muzeów i kolejek działa przez jej miniprogramy.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "Zagraniczną kartę dodasz po weryfikacji tożsamości: zrób to przed wyjazdem, nie przy kasie w restauracji.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Trzy słowa na miejsce bez adresu.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "Świat podzielono na kwadraty o boku trzech metrów, każdy nazwany trzema słowami: wystarczy, by powiedzieć kierowcy lub ratownikom, gdzie jesteś, gdy ulica nie ma nazwy.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "Otwarte punkty Wi-Fi i hasła do nich.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Kawiarnie, dworce, lotniska, z hasłami od innych podróżnych: wystarczy, by dotrwać do karty SIM.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "Mapa offline jest płatna, a część haseł nieaktualna. W publicznym Wi-Fi unikaj płatności.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "Ślady GPS tych, którzy już tam przeszli.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Tam, gdzie szlaki nie są oznakowane, są więcej warte niż mapa. Bardzo bogata w Hiszpanii, Portugalii i Ameryce Łacińskiej.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "Udostępniony ślad to nie sprawdzona trasa: przeczytaj komentarze i spójrz na datę.",
  // wise
  "Payer et retirer au vrai taux de change.": "Płacenie i wypłaty po prawdziwym kursie.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "Opłata jest podana, podczas gdy zwykły bank dolicza 2–3% bez uprzedzenia. W dwa tygodnie różnica to dziesiątki euro.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Zawsze odrzucaj przeliczenie proponowane przez bankomat lub terminal („zapłacić w swojej walucie?”): tam kryje się zły kurs.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Dostawa, od krajów nordyckich po Kaukaz.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Bardzo popularna w Helsinkach, Belgradzie czy Tbilisi, z restauracjami, zakupami i aptekami.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "Kurs dnia, nawet bez zasięgu.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Zapamiętuje ostatni znany kurs: wystarczy, by sprawdzić cenę na targu bez połączenia.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "Aplikacja do przejazdów w Azji Środkowej i na Kaukazie.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "W Taszkencie, Samarkandzie, Bucharze, Ałmaty czy Erywaniu cena pojawia się przed wejściem do auta, a zamówisz bez znajomości języka.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Miej przy sobie gotówkę: karta nie wszędzie jest przyjmowana. Usługa rosyjskiej grupy Yandex.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "Najdokładniejsza mapa Kaukazu i Azji Środkowej.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "W Tbilisi, Baku, Taszkencie czy Ałmaty zna sklepy, godziny otwarcia i linie minibusów, które zachodnie mapy pomijają.",
  "Un service du groupe russe Yandex.": "Usługa rosyjskiej grupy Yandex.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "Aplikacja do przejazdów z mocną pozycją w afrykańskich stolicach.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Pokazuje cenę przed kursem, podczas gdy z uliczną taksówką trzeba się targować za każdym razem.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "Zasięg szybko się zmienia w zależności od kraju: sprawdź swoje miasto i miej gotówkę na taksówkę.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "Przejazdy i dostawy, zrodzone w Algierii.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "Aplikacja, którą jeździ się po Algierze, z ceną podaną przed kursem. Działa też w Maroku, Tunezji i Senegalu.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "Auta w Kigali, w znanej z góry cenie.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "Taryfa pojawia się przed kursem, a płaci się telefonem: nie ma już czego negocjować.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "Motocykli jest tam mało: na ulicy ustal cenę, zanim wsiądziesz.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "Turecki klasyk dostawy jedzenia.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Ma restauracje, których brakuje innym aplikacjom, nawet w średnich miastach.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "Indyjskie restauracje, oceniane przez tych, którzy w nich jedzą.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Dużo świeżych opinii, dostawa i rozróżnienie między wegetariańskim a „pure veg”, które w Indiach wiele znaczy.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Link polecający: premia dla ciebie i dla Tripory po faktycznym otwarciu konta, zgodnie z bieżącą ofertą. Bezpośredni link jest tuż obok.",
};
