/**
 * Les applications utiles en allemand : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-de.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google Übersetzer",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Busse, Züge und Fähren in Asien, vorab gebucht.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "In Südostasien werden Plätze oft am Schalter und gegen Bargeld verkauft. Wer vorher bucht, steht nicht vor einem Busbahnhof, an dem schon alles voll ist.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "Die wichtigste Karte in Zentralasien und im Kaukasus.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Funktioniert komplett offline und kennt Geschäfte, Stockwerke und Hauseingänge, die weltweite Karten dort übersehen.",
  // 99
  "Le VTC brésilien.": "Die brasilianische Fahrdienst-App.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "In Brasilien oft günstiger als Uber, und Bargeld wird akzeptiert.",
  // agoda
  "Souvent le plus fourni en Asie.": "Oft die größte Auswahl in Asien.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "Die Kataloge unterscheiden sich von Land zu Land: Ein Hotel, das anderswo nicht auftaucht, findet sich hier, manchmal günstiger.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Installiere zwei Plattformen und vergleiche, statt dich auf eine einzige zu verlassen.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "Eine Daten-eSIM mit regionalen Tarifen.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Praktisch, wenn die Reise durch mehrere Länder führt: Ein Tarif „Europa“ oder „Asien“ erspart es, an jeder Grenze neu zu kaufen. Vergleiche mit Saily und Nomad, die Preise schwanken stark.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "Eine ganze Unterkunft, zum Kochen und Ankommen.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "Bei einer Woche zu mehreren spart eine Küche oft mehr, als der Preisunterschied zum Hotel ausmacht.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Schau auf den Gesamtpreis mit Reinigungs- und Servicegebühr: Er stellt die ganze Rangfolge der Anzeigen auf den Kopf.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "Die offiziellen Schweizer Warnungen, Berge inklusive.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "Herausgegeben vom Bundesamt für Bevölkerungsschutz. In der Schweiz betrifft die Warnung, die für Reisende zählt, oft das Wetter oder Lawinen.",
  // alipay
  "Payer en Chine sans compte chinois.": "In China bezahlen, ohne chinesisches Konto.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "Bargeld ist fast verschwunden, und ausländische Karten werden selten genommen. Alipay akzeptiert die internationalen Karten von Reisenden, vom Taxi bis zum Teehaus.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Vor der Abreise einrichten, mit dem Reisepass: Die Prüfung dauert manchmal einen Tag.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "Wanderwege, beschrieben von denen, die gerade zurück sind.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "Route, Höhenmeter und Zustand des Wegs. Mit der heruntergeladenen Karte hängst du in den Bergen nicht vom Netz ab.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Offline-Karten gehören zum bezahlten Angebot: Mit der Gratisversion bereitest du die Tour vor dem Start vor.",
  // amap
  "La carte qui fonctionne en Chine.": "Die Karte, die in China funktioniert.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Google Maps ist dort nicht nutzbar. Amap hat eine englische Oberfläche und zeigt Verbindungen mit Bus und Bahn.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "Die amerikanischen Züge, Panoramastrecken inklusive.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Zwischen Boston und Washington schlägt der Zug Auto und Flugzeug. Die großen Strecken im Westen sind eine Reise für sich und sollten Monate im Voraus gebucht werden.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Die Reise beim französischen Außenministerium melden, kostenlos.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "Bei einer Krise im Land weiß das Ministerium, dass du dort bist, und kann dich erreichen. Fünf Minuten vor der Abreise, danach ist nichts mehr zu tun.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "Nur für französische Staatsangehörige. Für Deutsche gibt es ELEFAND, die Krisenvorsorgeliste des Auswärtigen Amts.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "Das Istanbuler Taxi, ohne Feilschen.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Ruft ein offizielles Taxi, mit Taxameter und gespeicherter Fahrt: Schluss mit Fantasiepreisen für Reisende.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "Mitfahrgelegenheiten auf langen Strecken, oft unschlagbar.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Wo Züge schlecht oder teuer sind, kostet ein Platz im Auto nur den Anteil am Sprit. Das Netz ist dicht in Frankreich, Spanien, Polen, Brasilien und der Türkei.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "Den Treffpunkt bestimmt die Person am Steuer: Prüfe, ob du mit Bus und Bahn hinkommst, vor allem nachts.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Eine Autofahrt, oft günstiger als mit Uber.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "In rund fünfzig Ländern, mit Preisangabe vor dem Einsteigen. In vielen Städten gibt es auch E-Scooter und Fahrräder.",
  // booking
  "Le catalogue le plus large en Europe.": "Der größte Katalog in Europa.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "Kostenlose Stornierung ist dort üblich: So lässt sich ein Zimmer sichern, während die Gruppe sich entscheidet.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "In Fremdwährung zahlen und abheben ohne Gebühren, mit einem französischen Konto.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "Je nach Tarif kosten Zahlungen und Abhebungen im Ausland nichts — weder Provision noch Fixgebühren. Bei zwei Wochen Reise bezahlt der Unterschied zu einer klassischen Bank das Essen.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "Nur für Volljährige, die noch nie ein Konto bei der BoursoBank hatten. Die Höhe der Prämie und die genauen Bedingungen stehen auf der offiziellen Angebotsseite und ändern sich regelmäßig: Maßgeblich ist diese Seite.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Fernbusse in ganz Amerika, aus dem Ausland buchbar.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Viele lateinamerikanische Busfirmen nehmen auf ihrer Website keine ausländischen Karten. Busbud vereint sie und akzeptiert deine, ohne dass du am Vortag zum Terminal musst.",
  // bykea
  "La moto-taxi au Pakistan.": "Motorradtaxis in Pakistan.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Kostet einen Bruchteil einer Autofahrt und schlängelt sich durch, wenn nichts mehr geht. Liefert auch Sendungen aus.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "Der Uber-Konkurrent in Spanien und Lateinamerika.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Festpreis bei der Buchung und oft bequemere Autos, auch in Städten, in denen Uber selten ist.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "Europas Wohnmobilstellplätze, mit ihren Services.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Entsorgung, Strom, Preis und maximale Höhe sind angegeben: keine zu niedrige Schranke bei der Ankunft.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "Die führende Fahrdienst-App im Nahen Osten.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Von Uber gekauft, aber eigenständig geblieben, mit besserer Abdeckung vor Ort und Barzahlung.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "Nahverkehr erklärt, als wärst du von dort.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "Welcher U-Bahn-Ausgang, welcher Wagen und was die Fahrt kostet, in rund hundert Großstädten.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Deckt nur große Ballungsräume ab: Anderswo übernimmt Moovit.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "Ohne Auto am einfachsten durch Brunei.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "Das Land hat kaum Nahverkehr und keinen internationalen Fahrdienst. Dart vereint Taxis und lokale Fahrdienste, mit einem bei der Buchung vereinbarten Preis.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "Fahrpläne für fast ganz Europa, in einer einzigen App.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "Die deutsche Datenbank kennt die Züge vieler Nachbarländer, samt regionalen Anschlüssen: das Werkzeug, um zu prüfen, ob es eine Verbindung gibt.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "Für ganze Sätze, wenn die Übersetzung stimmen muss.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Stark bei vollständigen Sätzen: der Unterkunft schreiben, eine E-Mail verstehen, in der Apotheke ein Problem erklären.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Weniger Sprachen als Google Übersetzer; die Fotoübersetzung liest weder Griechisch noch Kyrillisch.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Essenslieferung, vom Vereinigten Königreich bis zum Golf.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Gut vertreten im Vereinigten Königreich, in Irland, Belgien, den Emiraten und Kuwait. Praktisch am Ankunftsabend, wenn niemand mehr hinauswill.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "Der führende Fahrdienst in China, stark auch in Lateinamerika.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "In China gibt es die App auf Englisch, und sie hilft dir, dich im Auto zu verständigen.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "China hat eine eigene Version, „DiDi Greater China“. In Brasilien nimmst du 99, das zur selben Gruppe gehört.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "London, Brüssel und Amsterdam ohne Flughafen.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "Von Zentrum zu Zentrum schlägt der Zug das Flugzeug, sobald man die Wege zum Flughafen mitrechnet. Der Verkauf beginnt zehn bis elf Monate vorher, und günstige Tickets sind schnell weg.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "Für London solltest du eine bis eineinviertel Stunden vorher da sein: Die Zugangssperren schließen dreißig Minuten vor der Abfahrt.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "Die Fähren im Mittelmeer, an einem Ort verglichen.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Ob griechisch, italienisch oder türkisch: Jede Reederei verkauft für sich. Ferryhopper vereint sie und zeigt Verbindungen zwischen Inseln.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "In der Hochsaison sind beliebte Überfahrten Wochen im Voraus voll, vor allem mit Fahrzeug.",
  // flixbus
  "Le bus longue distance à petit prix.": "Fernbusse zum kleinen Preis.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "Oft viel günstiger als der Zug zwischen denselben Städten, dafür ein paar Stunden länger.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "Eine große Liefer-App in Süd- und Südostasien.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "In Kuala Lumpur, Manila, Taipeh oder Dhaka liefert sie weit über die Touristenviertel hinaus und akzeptiert ausländische Karten.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Offizielle Taxis und Fahrdienste in einer App.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Praktisch, wo das Straßentaxi noch König ist: offizielles Taxameter, ohne am Straßenrand zu winken.",
  // getir
  "Les courses livrées en quelques minutes.": "Einkäufe, in wenigen Minuten geliefert.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Wasser, Frühstück, etwas für den Abend: praktisch in der Ferienwohnung, wenn die Läden früh schließen.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Tickets und Führungen, oft stornierbar.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Erspart die Schlangen an stark besuchten Orten, und viele Buchungen sind bis 24 Stunden vorher kostenlos stornierbar.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Vergleiche mit der offiziellen Kasse: Bei einfachen Eintritten ist die Bequemlichkeit manchmal teuer.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Essen und Einkäufe geliefert, von Südeuropa bis Afrika.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "Auch Apotheken und Supermärkte sind dabei, was an einem Sonntag aushilft.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "Japanische Taxis, ohne Japanisch bestellt.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Deckt fast ganz Japan ab und akzeptiert ausländische Karten: keine Adresse mehr erklären, kein Kleingeld mehr suchen. Wertvoll nach dem letzten Zug, gegen Mitternacht.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Grabs indonesischer Rivale, oft günstiger.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "Beide konkurrieren in Indonesien und Singapur: Der Preisvergleich dauert zehn Sekunden.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "Offline-Gebiete, vor der Abreise vorbereiten.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "Ein ganzes Gebiet lässt sich herunterladen und ohne Netz nutzen, GPS inklusive. Am besten zu Hause im WLAN.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "In China kaum nützlich, und in Südkorea weiterhin ohne Fuß- und Autorouten (Dezember 2026): Nimm dort eine lokale Karte.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "Die Sprache offline, und die Kamera für Speisekarten.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Lade die Sprache vor der Abreise herunter: Dann klappt die Übersetzung ohne Netz. Eine fotografierte Speisekarte oder ein Schild wird sofort übersetzt.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Motorradtaxis und Autos, mit Preis im Voraus.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "Beim Zémidjan wird sonst mündlich verhandelt, und wer fremd ist, zahlt oft mehr. Gozem zeigt den Preis vor der Fahrt und speichert sie.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "Die Abdeckung ist je nach Stadt verschieden: Prüfe deine Etappe, bevor du darauf baust.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "Der Alleskönner für Südostasien.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Auto, Motorradtaxi, Essenslieferung und Bezahlen in einer einzigen App. Das Motorrad kostet einen Bruchteil des Autos und kommt durch die Staus von Bangkok oder Jakarta.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Vegetarisch essen, auch wo es schwierig ist.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Verzeichnet vegetarische und vegane Adressen weltweit, bis hin zu kleinen Garküchen, die die großen Apps übersehen.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Das Zuhause tauschen, statt ein Hotel zu bezahlen.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "Du wohnst kostenlos bei jemandem, der bei dir wohnt, sofort oder dank Punkten später. Das Jahresabo kostete 175 € (Stand 2026).",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "Du brauchst ein Zuhause zum Anbieten und für gefragte Ziele mehrere Monate Vorlauf.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Hostels, wenn ihr zu mehreren und mit kleinem Budget reist.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Viele haben Privatzimmer für vier oder sechs: Preis wie im Schlafsaal, Privatsphäre wie im Hotel.",
  // ifood
  "La livraison brésilienne.": "Der brasilianische Lieferdienst.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "Beherrscht den Markt: Hier sind die Restaurants und die Aktionen.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "Du nennst deinen Preis, er wird angenommen oder nicht.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "Feilschen, aber in der App und ohne die Sprache zu sprechen. Oft am günstigsten in Lateinamerika, Zentralasien und Afrika.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Wo man im Van auf den Straßen Amerikas schläft.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Freie Stellplätze, Campingplätze, Wasserstellen und Duschen, gemeldet von Leuten, die gerade dort waren. Das park4night für Lateinamerika und Afrika.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Offline-Karten brauchen ein Abo. Verlass dich auf die neueste Bewertung: Manche Einträge sind mehrere Jahre alt.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "Indische Züge, vorab gebucht.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "Die Hauptstrecken sind Wochen im Voraus voll. Selbst zu buchen erspart Schlangen und Vermittler, die Provision nehmen.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "Die Anmeldung aus dem Ausland verlangt einen Code per SMS und E-Mail und eine kleine Gebühr: Erledige das vor der Abreise.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "Die Karte für Metro, Tram, Bus, Standseilbahn und Fähre.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Ohne sie kostet jede Fahrt deutlich mehr. Es gibt sie für ein paar Euro an den Automaten der Stationen, sie wird in der App aufgeladen und reicht für mehrere Personen.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Hol sie dir gleich am Flughafen. Sie gilt auch auf den Bosporus-Fähren: die schönste Überfahrt der Stadt, kaum teurer als eine Metrofahrt.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "Der private Konkurrent der italienischen Schnellzüge.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Fährt dieselben Hauptstrecken wie Trenitalia, zur selben Zeit oft günstiger: Vergleiche beide vor dem Kauf.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Audioguides, kostenlos.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Tausende Rundgänge, aufgenommen von Museen und Tourismusbüros, zum Herunterladen und Anhören unterwegs.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "Die Qualität schwankt je nach Stadt stark: Prüfe sie, bevor du darauf baust.",
  // kakao-t
  "Le taxi en Corée du Sud.": "Taxis in Südkorea.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "Die App, die man in Korea nutzt, im ganzen Land. Vom selben Anbieter gibt es k.ride, gemacht für Gäste aus dem Ausland.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "Wird deine Karte abgelehnt, wähle die direkte Zahlung im Taxi. Uber fährt auch in Seoul, oft teurer.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "Die Karte, die in Südkorea wirklich funktioniert.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "U-Bahn-Umstiege, nummerierte Ausgänge und Buszeiten, mit englischer Oberfläche. Ende 2026 zeigten ausländische Karten dort noch immer keine Fußwege.",
  // klook
  "Les billets et les pass de transport en Asie.": "Tickets und Nahverkehrspässe in Asien.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Eintritte, vor allem aber Fahrkarten, SIM-Karten und Flughafentransfers, oft günstiger als am Schalter und ohne Schlange bei der Ankunft.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "Vergleiche mit GetYourGuide: Angebot und Preise unterscheiden sich von Land zu Land.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "Der klimatisierte Reisebus zwischen Jamaikas Städten.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Ein Mietwagen ist teuer, und es herrscht Linksverkehr. Knutsford verbindet Kingston, Montego Bay, Ocho Rios und Negril nach festem Fahrplan, Gepäck im Laderaum.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Wander- und Radrouten mit Sprachnavigation.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Wege, Belag, echte Höhenmeter: Die Karten für Europa sind sehr genau, und die Sprachnavigation folgt einem Feldweg so gut wie einer Straße.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "Die erste Region ist gratis; weitere kosten, samt ihren Offline-Karten.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "Die Busse auf Jersey, Fahrpläne und Tickets.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "Die Insel lässt sich gut mit dem Bus erkunden, und die Tageskarte kostet viel weniger als ein Mietwagen.",
  // lyft
  "L’autre VTC nord-américain.": "Der andere Fahrdienst in Nordamerika.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Die Preise von Uber und Lyft unterscheiden sich je nach Uhrzeit und Viertel: Vergleichen dauert fünfzehn Sekunden und spart oft mehrere Dollar.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "E-Scooter, Motorroller und Taxis in der Türkei.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "Ruft wie BiTaksi ein offizielles Taxi mit Taxameter: Mit beiden Apps verdoppelst du zur Stoßzeit deine Chancen.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "Ein günstiger Fahrdienst, von Tadschikistan bis Indonesien.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "In Duschanbe und vielen mittelgroßen Städten, die die großen Apps vergessen. Bestellen geht, ohne die Sprache zu sprechen.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "Luxemburgs Nahverkehr, im ganzen Land gratis.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Busse, Trams und Züge sind für alle kostenlos, auch für Gäste. Die App sagt nur, was du wann nehmen musst.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "Nicht gratis sind die erste Klasse und Fahrten über die Grenze.",
  // moovit
  "Les transports en commun, même loin des capitales.": "Nahverkehr, auch fernab der Hauptstädte.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Deckt Tausende mittelgroße Städte ab, die die großen Apps übersehen, mit Fahrplänen, die oft die Fahrgäste selbst pflegen.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "Die Karte, die man in Korea nutzt, mit englischer Version.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Routen zu Fuß, mit Bus und U-Bahn, wo Google Maps lückenhaft bleibt.",
  // navitime
  "Les trains japonais expliqués en anglais.": "Japans Züge, auf Englisch erklärt.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Nennt Gleis und Umstieg und sagt, ob der Zug im Japan Rail Pass enthalten ist.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "Die offiziellen deutschen Warnungen: Unwetter, Hochwasser, Gefahrenlagen.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "Herausgegeben vom Bundesamt für Bevölkerungsschutz und Katastrophenhilfe. Der Standort genügt, um dort gewarnt zu werden, wo du bist, ganz ohne Konto.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "Eine Daten-eSIM, manchmal günstiger als Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "Ein Tarif, vor der Abreise gekauft und per Code-Scan aktiviert. Je nach Land kostet der eine manchmal doppelt so viel wie der andere: Vergleiche.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "Du brauchst ein kompatibles Handy ohne SIM-Lock. Eine eSIM liefert Daten, keine lokale Nummer.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "Die niederländischen Züge, und der Zuschlag, an den man denken muss.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "Das Netz ist dicht und der Takt eng. Zwischen Schiphol und Rotterdam verlangt der Intercity direct einen kleinen Zuschlag, viel günstiger als die Strafe.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Busse zwischen türkischen Städten und Inlandsflüge.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "Das türkische Busnetz ist hervorragend und günstig, aber jede Firma verkauft für sich. Obilet bündelt sie in einer Suche.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "Die Karte, die in Hongkong alles bezahlt.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Metro, Bus, Tram und Fähre, aber auch Minimärkte und Automaten. Sie lässt sich aufs Handy laden.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "Die österreichischen Züge und die Nachtzüge.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "Österreich hat die Nachtzüge durch Europa wiederbelebt: eine Hotelnacht gespart und ein Flug weniger, hier buchbar.",
  // omio
  "Trains et bus européens, tous opérateurs.": "Züge und Busse in Europa, alle Anbieter.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "Vergleicht in einer Suche Unternehmen, die man sonst einzeln abfragen müsste.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "Die ganze Landeskarte im Handy, ohne Netz und ohne Konto.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Vor der Abreise herunterladen, dann funktioniert sie im Flugzeug wie tief im Tal. Keine Werbung, kein Tracking: Die Daten stammen von OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Weniger Bewertungen und Öffnungszeiten als Google Maps: ein Werkzeug zur Orientierung, nicht zum Entdecken.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "Der Übersetzer, der Koreanisch und Japanisch beherrscht.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Trifft die Höflichkeitsform, versteht Speisekarten und übersetzt ein Foto davon in einer Sekunde. Im Gesprächsmodus dreht sich jede Bildschirmhälfte zu der Person, die sie liest.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Wo man im Van schläft und nachts parkt.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Hunderttausende Plätze, gemeldet von Reisenden, mit Wasser, Toiletten, Ruhe und dem, was erlaubt ist.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "Was hier geduldet wird, gilt nicht überall und nicht das ganze Jahr: Neue Kommentare zählen mehr als der Eintrag.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Motorradtaxi und Lieferung in Nepal und Bangladesch.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "In Kathmandu kommt man mit dem Motorrad am schnellsten durch die Stadt, und die App erspart das Feilschen bei jeder Fahrt.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "Die Namen der Berge, mit einem Blick zum Horizont.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Kamera heben, und jeder Gipfel erscheint mit Name und Höhe: genau das, was man auf einem Pass wissen will.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "Die Gratisversion ist auf einen Ort pro Tag begrenzt, ohne Offline-Karte.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "Essenslieferung im spanischsprachigen Lateinamerika.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "Von Buenos Aires bis La Paz eine App, die Restaurants wirklich nutzen. Sie liefert auch Einkäufe, praktisch in der Ferienwohnung.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "Sri Lankas Tuk-Tuks zum angezeigten Preis, und Autos.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "In Colombo wird Reisenden oft ein Mehrfaches des üblichen Preises genannt. PickMe zeigt seinen vor der Abfahrt an, auch für Tuk-Tuks.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "Das chinesische Wörterbuch, das Schriftzeichen liest.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "In China ist nicht das Sprechen am schwersten, sondern das Lesen. Zeichne ein Schriftzeichen mit dem Finger: Pleco nennt Pinyin und Bedeutung, komplett offline.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "Das Lesen per Kamera ist eine kostenpflichtige Option, als einmaliger Kauf.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "Ein kostenloses VPN, ohne Werbung.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Nützlich im WLAN von Flughafen oder Hotel, und um gewohnte Dienste aus einem Land zu erreichen, das sie sperrt. Das Gratisangebot hat kein Datenlimit und führt kein Aktivitätsprotokoll.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Viele Gratis-VPNs verkaufen deinen Verlauf; Proton lebt von zahlenden Abos. Manche Länder schränken VPNs ein: Informiere dich vor der Abreise.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "Alle europäischen Zugfahrpläne, offline.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Für Interrail-Pässe gemacht, aber auch ohne nützlich: Die Fahrpläne von rund dreißig Ländern lassen sich im Zug ohne Netz nachschlagen.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "Indiens Motorradtaxis, um durch den Stau zu kommen.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "In der Stadt ist das Motorrad viel schneller als das Auto und viel günstiger. Rapido bietet auch Rikschas, zum angezeigten Preis.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "Ein Helm für Mitfahrende wird gestellt, doch der Verkehr bleibt rau: eher für kurze Strecken. Motorradtaxis sind nicht überall erlaubt.",
  // rappi
  "Livraison et courses en Amérique latine.": "Lieferung und Einkäufe in Lateinamerika.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Restaurants, Supermärkte, Apotheken und in manchen Ländern sogar Bargeld, ohne abends einen Automaten zu suchen.",
  // redbus
  "Les bus, en Inde et au-delà.": "Busse, in Indien und darüber hinaus.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Vereint Hunderte Busfirmen und Bewertungen zum Zustand der Busse, was auf zwölf Stunden Fahrt zählt.",
  // renfe
  "Les trains espagnols, AVE compris.": "Die spanischen Züge, AVE inklusive.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "Das zweitgrößte Hochgeschwindigkeitsnetz der Welt, mit echten Sparpreisen bei früher Buchung. Vergleiche auf denselben Strecken mit Ouigo und Iryo.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "Dasselbe Prinzip wie Wise, mit Unterkonten je Währung.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Praktisch, um das Reisebudget beiseitezulegen und zu sehen, was noch übrig ist.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "Im Gratistarif sind Abhebungen bis 200 € oder fünf Abhebungen im Monat gebührenfrei.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "Von A nach B, mit allen Verkehrsmitteln.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Zug, Bus, Flugzeug, Fähre und Auto auf einmal, mit Dauer und ungefähren Preisen, selbst für Strecken, an die niemand denkt.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "Die Preise sind Richtwerte: Gebucht wird beim Anbieter.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "Die öffentlichen Fähren der Malediven, für ein paar Euro.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "Das Wasserflugzeug zu einem Atoll kostet einige hundert Euro, die öffentliche Fähre meist zwei bis zehn. RTL hat die Fahrpläne und die Tickets.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "Sie fahren nicht jeden Tag und nie am Freitagvormittag: Prüfe das, bevor du deine Daten festlegst.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "Kampalas Motorradtaxis, mit Helm und Festpreis.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "Oft kommt man nur mit dem Motorrad pünktlich durch Kampala. SafeBoda stellt dir einen Helm, schult sein Fahrpersonal und legt den Preis vorher fest.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "Straßenzustand und Warnungen in Island.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "Eine Straße kann wegen Wind oder Schnee binnen Stunden gesperrt sein, auf den Hochlandpisten selbst im Sommer. Du kannst dort auch deine Route für die Rettungskräfte hinterlegen.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "Japans Warnungen vor Erdbeben, Tsunami und Taifun, auf Englisch.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "Die Erdbebenwarnung kommt einige Sekunden vor den Erschütterungen: genug, um vom Fenster wegzugehen. Die offizielle Tourismus-App erklärt auch, was zu tun ist.",
  "Quinze langues, mais pas le français.": "Fünfzehn Sprachen, aber kein Deutsch.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "Eine eSIM, vor der Abreise gekauft, bei der Landung aktiv.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Außerhalb des Tarifs rechnen viele Anbieter noch pro Megabyte ab. Eine eSIM kostet ein paar Euro für die Woche, ohne Laden oder WLAN suchen zu müssen.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "Du brauchst ein kompatibles Handy ohne SIM-Lock. Lass deine SIM-Karte für Anrufe und SMS-Codes aktiv.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "Schweizer Züge, Busse, Schiffe und Seilbahnen.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "Das ganze Land in einem einzigen Fahrplan, und Anschlüsse von drei Minuten klappen. Auch Spartickets gibt es dort: der einfachste Weg, weniger zu zahlen.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "„Alle Orte“ suchen und den Preis entscheiden lassen.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "Mit flexiblen Daten der beste Weg zu einem günstigen Ziel, wenn die Gruppe noch keine feste Idee hat.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "Die französischen Züge, und günstige Tickets.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "Der Verkauf beginnt mehrere Monate im Voraus, und die niedrigsten Preise sind zuerst weg. Rabattkarten lohnen sich schnell, manchmal schon nach zwei Hin- und Rückfahrten.",
  // suica
  "La carte de transport, directement dans le téléphone.": "Die Fahrkarte direkt im Handy.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Wird per Bankkarte aufgeladen und zahlt auch in Minimärkten und an Getränkeautomaten.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "Auf dem iPhone geht das direkt. Mit einem außerhalb Japans gekauften Android-Handy nimmst du besser die Plastikkarte, am Bahnhof.",
  // swiggy
  "La livraison en Inde.": "Lieferung in Indien.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Teilt sich das Land mit Zomato: Die Restaurants sind verschieden, Vergleichen lohnt sich.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "Der Führer, nach dem man in Japan sein Restaurant wählt.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "Die Bewertung ist streng: Über 3,5 von 5 ist die Adresse ausgezeichnet. Die Einträge zeigen die Preisspanne für mittags und abends.",
  // talabat
  "La livraison au Moyen-Orient.": "Lieferung im Nahen Osten.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Essen, Einkäufe und Apotheke, mit Restaurants, die sonst nirgends auftauchen.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "Restaurantreservierungen, oft mit Rabatt.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Aus dem Ausland reservieren, ohne anzurufen. Die Rabatte von zwanzig bis fünfzig Prozent gelten zu ruhigen Zeiten: vor allem mittags.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "Museumstickets, ohne Schlange.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Sagrada Família, Kolosseum, Rijksmuseum: Das Ticket mit fester Uhrzeit kaufst du hier und öffnest es auf dem Handy.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "Die beliebtesten Orte sind mehrere Tage im Voraus ausverkauft: Buche früh.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "Unverkauftes vom Tag, für ein Drittel des Preises.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Bäckereien, Lebensmittelläden und Restaurants verkaufen billig, was die Nacht nicht übersteht: oft ein richtiges Essen für vier oder fünf Euro.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "Die Tüte ist eine Überraschung und wird in einem festen Zeitfenster abgeholt: morgens für den Abend reservieren.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "Der Nahverkehr in Vilnius und den großen Städten Litauens.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "Bus- und Trolleybuszeiten in Vilnius, Kaunas und Klaipėda. In Vilnius gibt es das Ticket auch in der App, ohne einen Kiosk zu suchen.",
  // trainline
  "Les trains britanniques et européens.": "Britische und europäische Züge.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "Im Vereinigten Königreich kann dieselbe Fahrt je nach Kaufzeitpunkt das Dreifache kosten: Die App zeigt den günstigsten Tarif des Tages.",
  // transit
  "Les transports en Amérique du Nord.": "Nahverkehr in Nordamerika.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "Oft genauer als die offiziellen Apps der Verkehrsbetriebe, mit der echten Position der Busse.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "Der andere türkische Lieferdienst, oft günstiger.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "Seine Aktionen unterscheiden sich von denen bei Yemeksepeti: Mit beiden sparst du bei fast jeder Bestellung.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "Die italienischen Züge, und der richtige Zugtyp.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Zwischen Frecciarossa und Regionale kann dieselbe Strecke zwei Stunden länger dauern und nur ein Drittel kosten. Die App zeigt es klar.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Entwerte das Regionale-Ticket vor dem Einsteigen, am Automaten oder in der App: Die Strafe kommt sofort.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "Chinesische Züge und asiatische Flüge, aus dem Ausland buchbar.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Verkauft dieselben Tickets wie die offizielle chinesische Website, mit deinem Reisepass und einer ausländischen Karte, gegen eine kleine Gebühr.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "Chinesische Zugtickets kommen fünfzehn Tage vor der Abfahrt in den Verkauf und sind an Feiertagen schnell weg.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "Taxis in Ulaanbaatar, ohne Feilschen.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Am Straßenrand ein Auto anzuhalten ist noch üblich, und der Preis ist Verhandlungssache. UBCab nennt den Tarif und speichert die Fahrt.",
  // uber
  "La valeur sûre, là où elle existe.": "Die sichere Wahl, wo es sie gibt.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Preis im Voraus und gespeicherte Fahrt: Das zählt, wenn man die Sprache nicht spricht und den Weg nicht kennt.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "In mehreren Ländern gar nicht oder kaum vertreten: Prüfe das, bevor du darauf baust, und halte eine lokale App bereit.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "Navigation im Auto, die Staus umfährt.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Wer unterwegs ist, meldet Vorfälle in Echtzeit, und die Route ändert sich, bevor du im Stau stehst. Sehr nützlich in Italien und Lateinamerika.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "Chinas Generalschlüssel: bezahlen, Taxi rufen, reservieren.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Viele Geschäfte, Museen und Warteschlangen laufen über seine Mini-Programme.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "Eine ausländische Karte lässt sich nach einer Identitätsprüfung hinzufügen: vor der Abreise, nicht erst an der Restaurantkasse.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Drei Wörter für einen Ort ohne Adresse.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "Die Welt ist in Quadrate von drei Metern geteilt, jedes mit drei Wörtern benannt: So erfahren Taxi oder Rettungsdienst, wo du bist, wenn die Straße keinen Namen hat.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "Offene WLAN-Punkte und ihre Passwörter.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Cafés, Bahnhöfe, Flughäfen, mit Codes, die andere Reisende teilen: genug, um bis zur SIM-Karte durchzuhalten.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "Die Offline-Karte kostet, und manche Passwörter sind veraltet. Vermeide Zahlungen im öffentlichen WLAN.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "GPS-Tracks von Leuten, die schon dort waren.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Wo Wege nicht markiert sind, sind sie mehr wert als eine Karte. Sehr große Auswahl in Spanien, Portugal und Lateinamerika.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "Ein geteilter Track ist keine geprüfte Route: Lies die Kommentare und achte auf das Datum.",
  // wise
  "Payer et retirer au vrai taux de change.": "Zum echten Wechselkurs zahlen und abheben.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "Die Gebühr wird angezeigt, während eine klassische Bank 2 bis 3 % aufschlägt, ohne es zu sagen. In zwei Wochen macht das schnell Dutzende Euro aus.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Lehne die Umrechnung am Automaten oder Terminal immer ab („in Euro bezahlen?“): Genau dort steckt der schlechte Kurs.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Lieferung, von Nordeuropa bis zum Kaukasus.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Stark vertreten in Helsinki, Belgrad oder Tiflis, mit Restaurants, Einkäufen und Apotheken.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "Der Tageskurs, auch ohne Netz.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Merkt sich den letzten bekannten Kurs: genug, um auf dem Markt ohne Verbindung einen Preis zu prüfen.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "Der Fahrdienst in Zentralasien und im Kaukasus.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "In Taschkent, Samarkand, Buchara, Almaty oder Jerewan siehst du den Preis vor dem Einsteigen und bestellst, ohne die Sprache zu sprechen.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Nimm Bargeld mit: Karten werden nicht überall akzeptiert. Ein Dienst der russischen Yandex-Gruppe.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "Die genaueste Karte des Kaukasus und Zentralasiens.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "In Tiflis, Baku, Taschkent oder Almaty kennt sie Geschäfte, Öffnungszeiten und Minibuslinien, die westliche Karten übersehen.",
  "Un service du groupe russe Yandex.": "Ein Dienst der russischen Yandex-Gruppe.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "Ein Fahrdienst, der in Afrikas Hauptstädten gut vertreten ist.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Zeigt den Preis vor der Fahrt, während beim Straßentaxi jedes Mal verhandelt wird.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "Die Abdeckung ändert sich schnell von Land zu Land: Prüfe deine Stadt und behalte Bargeld für ein Taxi.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "Fahrdienst und Lieferung, entstanden in Algerien.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "Damit ist man in Algier unterwegs, mit Preisangabe vor der Fahrt. Auch in Marokko, Tunesien und Senegal.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "Kigalis Autos, zum vorher bekannten Preis.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "Der Tarif erscheint vor der Fahrt und wird per Handy bezahlt: Es gibt nichts mehr zu verhandeln.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "Motorräder sind dort selten: Vereinbare auf der Straße den Preis, bevor du aufsteigst.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "Der Klassiker unter den türkischen Lieferdiensten.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Hat Restaurants, die anderen Apps fehlen, bis in mittelgroße Städte.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "Indiens Restaurants, bewertet von denen, die dort essen.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Viele aktuelle Bewertungen, Lieferung und der Unterschied zwischen vegetarisch und „pure veg“, der in Indien viel zählt.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Empfehlungslink: eine Prämie für dich und für Tripora, sobald das Konto tatsächlich eröffnet ist, je nach laufendem Angebot. Der direkte Link steht gleich daneben.",
};
