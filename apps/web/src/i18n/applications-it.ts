/**
 * Les applications utiles en italien : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-it.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google Traduttore",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Autobus, treni e traghetti in Asia, prenotati in anticipo.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "Nel Sud-est asiatico i posti si vendono spesso allo sportello, in contanti. Prenotarli prima evita di arrivare a una stazione già piena.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "La mappa di riferimento in Asia centrale e nel Caucaso.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Funziona del tutto offline e conosce i negozi, i piani e gli ingressi dei palazzi che lì le mappe mondiali ignorano.",
  // 99
  "Le VTC brésilien.": "L’app brasiliana per le corse in auto.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "Spesso più economica di Uber in Brasile, e accetta i contanti.",
  // agoda
  "Souvent le plus fourni en Asie.": "Spesso l’offerta più ampia in Asia.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "I cataloghi cambiano da un paese all’altro: un hotel introvabile altrove qui compare, a volte a meno.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Installa due piattaforme e confronta, invece di fidarti di una sola.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "Una eSIM dati, con piani regionali.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Utile quando il viaggio attraversa più paesi: un piano «Europa» o «Asia» evita di comprarne uno a ogni frontiera. Confrontala con Saily e Nomad, i prezzi variano molto.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "Un alloggio intero, per cucinare e riposare.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "In una settimana in gruppo, una cucina fa spesso risparmiare più della differenza di prezzo con l’hotel.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Guarda il totale con le spese di pulizia e di servizio: ribalta l’intera classifica degli annunci.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "Le allerte ufficiali svizzere, montagna compresa.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "Pubblicata dall’Ufficio federale della protezione della popolazione. In Svizzera, l’allerta che conta per chi viaggia riguarda spesso il meteo o le valanghe.",
  // alipay
  "Payer en Chine sans compte chinois.": "Pagare in Cina senza conto cinese.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "I contanti sono quasi spariti e le carte straniere passano a fatica. Alipay accetta le carte internazionali dei visitatori, dal taxi alla sala da tè.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Da configurare prima di partire, con il passaporto: la verifica a volte richiede un giorno.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "I sentieri, descritti da chi ne è appena tornato.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "Il tracciato, il dislivello e lo stato del percorso. Con la mappa scaricata non dipendi dalla rete in montagna.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Le mappe offline fanno parte dell’offerta a pagamento: con la versione gratuita, prepara l’uscita prima di partire.",
  // amap
  "La carte qui fonctionne en Chine.": "La mappa che funziona in Cina.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Lì Google Maps non è utilizzabile. Amap ha un’interfaccia in inglese e dà i percorsi con i mezzi pubblici.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "I treni americani, linee panoramiche comprese.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Tra Boston e Washington il treno batte l’auto e l’aereo. Le grandi linee dell’Ovest sono un viaggio a sé, da prenotare con mesi di anticipo.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Segnalare il viaggio al ministero degli Esteri francese, gratis.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "In caso di crisi nel paese, il ministero sa che sei lì e può contattarti. Cinque minuti prima di partire, e poi più niente da fare.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "Riservato a chi ha la cittadinanza francese. In Italia c’è «Dove siamo nel mondo», nell’app Viaggiare Sicuri della Farnesina.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "Il taxi di Istanbul, senza trattare.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Chiama un taxi ufficiale, con tassametro acceso e corsa registrata: basta prezzi inventati per i turisti.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "I passaggi in auto sulle lunghe distanze, spesso imbattibili.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Dove il treno funziona male o costa caro, un posto in auto costa solo la tua parte di carburante. La rete è fitta in Francia, Spagna, Polonia, Brasile e Turchia.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "È chi guida a scegliere il punto d’incontro: verifica di poterci arrivare con i mezzi, soprattutto di notte.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Una corsa in auto, spesso più economica che con Uber.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "Presente in una cinquantina di paesi, con il prezzo indicato prima di salire. In molte città propone anche monopattini e bici.",
  // booking
  "Le catalogue le plus large en Europe.": "Il catalogo più ampio in Europa.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "La cancellazione gratuita è frequente: si blocca una camera mentre il gruppo decide.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "Pagare e prelevare in valuta senza commissioni, da un conto francese.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "A seconda del piano, pagamenti e prelievi all’estero non costano nulla — né commissioni né spese fisse. Su due settimane di viaggio, la differenza con una banca tradizionale paga i pasti.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "Solo per maggiorenni che non sono mai stati clienti di BoursoBank. L’importo del bonus e le condizioni esatte sono sulla pagina ufficiale dell’offerta e cambiano spesso: fanno fede quelle.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Gli autobus a lunga percorrenza delle Americhe, prenotabili dall’estero.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Molte compagnie latinoamericane rifiutano le carte straniere sul loro sito. Busbud le riunisce e accetta la tua, senza passare dal terminal il giorno prima.",
  // bykea
  "La moto-taxi au Pakistan.": "Il mototaxi in Pakistan.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Costa una frazione dell’auto e s’infila quando nulla si muove più. Serve anche per le consegne.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "Il concorrente di Uber in Spagna e America Latina.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Prezzo fissato alla prenotazione e auto spesso più comode, anche in città dove Uber è raro.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "Le aree di sosta camper europee, con i loro servizi.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Scarico, elettricità, tariffa e altezza massima sono indicati: niente sbarra troppo bassa scoperta all’arrivo.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "L’app di riferimento per le corse in Medio Oriente.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Comprata da Uber ma rimasta distinta, con una copertura locale migliore e il pagamento in contanti.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "I mezzi pubblici spiegati come a chi ci abita.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "L’uscita della metro giusta, la carrozza dove salire e il prezzo del tragitto, in un centinaio di grandi città.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Copre solo le grandi aree urbane: altrove subentra Moovit.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "Il modo più semplice per girare il Brunei senza auto.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "Il paese non ha quasi mezzi pubblici né app internazionali per le corse. Dart riunisce taxi e autisti locali, con un prezzo concordato alla prenotazione.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "Gli orari di quasi tutta l’Europa, in una sola app.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "La banca dati tedesca copre i treni di molti paesi vicini, coincidenze regionali comprese: lo strumento per sapere se un tragitto esiste.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "Per le frasi, quando la traduzione deve essere giusta.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Molto a suo agio con le frasi intere: scrivere a chi ti ospita, capire un’e-mail, spiegare un problema in farmacia.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Meno lingue di Google Traduttore; la traduzione da foto non legge né il greco né il cirillico.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Cibo a domicilio, dal Regno Unito al Golfo.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Ben radicata nel Regno Unito, in Irlanda, in Belgio, negli Emirati e in Kuwait. Utile la sera dell’arrivo, quando uscire di nuovo non è più un’opzione.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "L’app dominante per le corse in Cina, molto presente in America Latina.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "In Cina l’app esiste in inglese e aiuta a capirsi con chi guida.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "La Cina ha una versione propria, «DiDi Greater China». In Brasile usa 99, che appartiene allo stesso gruppo.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "Londra, Bruxelles e Amsterdam senza aeroporto.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "Da centro a centro, il treno batte l’aereo appena si conta il tragitto verso gli aeroporti. Le vendite aprono da dieci a undici mesi prima, e i prezzi bassi finiscono in fretta.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "Per Londra arriva tra un’ora e un’ora e un quarto prima: i varchi chiudono trenta minuti prima della partenza.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "I traghetti del Mediterraneo, confrontati in un solo posto.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Greche, italiane o turche, le compagnie vendono ognuna per conto suo. Ferryhopper le riunisce e mostra i collegamenti tra le isole.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "In alta stagione le traversate più richieste si riempiono con settimane di anticipo, soprattutto con un veicolo.",
  // flixbus
  "Le bus longue distance à petit prix.": "L’autobus a lunga percorrenza a basso prezzo.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "Spesso molto più economico del treno tra le stesse città, in cambio di qualche ora in più.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "Una grande app di consegne in Asia meridionale e sudorientale.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "A Kuala Lumpur, Manila, Taipei o Dacca consegna ben oltre i quartieri turistici e accetta le carte straniere.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Taxi ufficiali e auto con conducente in un’unica app.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Utile dove il taxi di strada resta il re: hai il tassametro ufficiale senza doverlo fermare.",
  // getir
  "Les courses livrées en quelques minutes.": "La spesa consegnata in pochi minuti.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Acqua, colazione, qualcosa per la sera: pratica in appartamento, quando i negozi chiudono presto.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Biglietti e visite, spesso annullabili.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Evita le code nei luoghi più affollati, e molte prenotazioni si annullano gratis fino a 24 ore prima.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Confronta con la biglietteria ufficiale: per gli ingressi semplici, la comodità a volte costa cara.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Pasti e spesa a domicilio, dal Sud Europa all’Africa.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "Copre anche farmacie e supermercati, il che aiuta di domenica.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "Il taxi giapponese, chiamato senza parlare giapponese.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Copre quasi tutto il Giappone e accetta le carte straniere: niente più indirizzi da spiegare né monete da cercare. Preziosa dopo l’ultimo treno, verso mezzanotte.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Il rivale indonesiano di Grab, spesso più economico.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "Le due app si fanno concorrenza in Indonesia e a Singapore: confrontare i prezzi richiede dieci secondi.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "Le zone offline, da preparare prima di partire.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "Una zona intera si scarica e si usa senza rete, GPS compreso. Da fare a casa, in Wi-Fi.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "Poco utile in Cina, e ancora senza percorsi a piedi né in auto in Corea del Sud (dicembre 2026): lì usa una mappa locale.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "La lingua offline, e la fotocamera sui menu.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Scarica la lingua prima di partire: la traduzione funziona così senza rete. Un menu o un cartello fotografato si traduce subito.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Mototaxi e auto, con il prezzo indicato in anticipo.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "Lo zémidjan di solito si tratta a voce, e chi viene da fuori spesso paga di più. Gozem mostra il prezzo prima della corsa e ne tiene traccia.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "La copertura cambia da una città all’altra: verifica la tua tappa prima di farci affidamento.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "Il tutto in uno del Sud-est asiatico.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Auto, mototaxi, cibo a domicilio e pagamenti in una sola app. La moto costa una frazione dell’auto e supera gli ingorghi di Bangkok o Giacarta.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Mangiare vegetariano, anche dove è complicato.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Raccoglie indirizzi vegetariani e vegani di tutto il mondo, fino alle piccole mense che le grandi app ignorano.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Scambiare casa invece di pagare un hotel.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "Dormi gratis da qualcuno che dormirà da te, subito o più avanti grazie ai punti. L’abbonamento costava 175 € l’anno nel 2026.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "Serve una casa da offrire e, per le mete più richieste, diversi mesi di anticipo.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Gli ostelli, per gruppi con un budget ridotto.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Molti hanno camere private da quattro o sei: prezzo da dormitorio, intimità da hotel.",
  // ifood
  "La livraison brésilienne.": "Il cibo a domicilio alla brasiliana.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "Domina il mercato: è lì che trovi i ristoranti e le promozioni.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "Proponi tu il prezzo, chi guida accetta oppure no.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "La contrattazione, ma nell’app e senza parlare la lingua. Spesso la più economica in America Latina, Asia centrale e Africa.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Dove dormire in van sulle strade delle Americhe.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Soste libere, campeggi, punti acqua e docce, segnalati da chi ci è appena passato. Il park4night di America Latina e Africa.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Le mappe offline richiedono un abbonamento. Fidati della recensione più recente: alcune schede hanno diversi anni.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "I treni indiani, prenotati in anticipo.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "Le grandi linee si riempiono con settimane di anticipo. Prenotare da soli evita le code e gli intermediari che prendono una commissione.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "La registrazione dall’estero richiede un codice via SMS e via e-mail, e una piccola spesa: falla prima di partire.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "La carta che apre metro, tram, autobus, funicolare e traghetto.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Senza, ogni corsa costa parecchio di più. Si compra per pochi euro alle macchinette delle stazioni, si ricarica nell’app e può servire a più persone.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Prendila già in aeroporto. Vale anche sui traghetti del Bosforo: la traversata più bella della città, appena più cara di una corsa in metro.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "Il concorrente privato dei treni veloci italiani.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Serve le stesse grandi linee di Trenitalia, spesso a meno allo stesso orario: confronta i due prima di comprare.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Visite guidate audio, gratuite.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Migliaia di percorsi registrati da musei e uffici turistici, da scaricare e poi ascoltare camminando.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "La qualità varia molto da una città all’altra: verifica prima di farci affidamento.",
  // kakao-t
  "Le taxi en Corée du Sud.": "Il taxi in Corea del Sud.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "L’app che si usa in Corea, in tutto il paese. Lo stesso editore propone k.ride, pensata per chi visita il paese.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "Se la carta viene rifiutata, scegli di pagare direttamente in taxi. A Seul funziona anche Uber, spesso più caro.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "La mappa che in Corea del Sud funziona davvero.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "Cambi di metro, uscite numerate e orari degli autobus, con interfaccia in inglese. A fine 2026 le mappe straniere non davano ancora percorsi a piedi.",
  // klook
  "Les billets et les pass de transport en Asie.": "I biglietti e le tessere dei trasporti in Asia.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Ingressi, ma soprattutto tessere dei trasporti, SIM e navette aeroportuali, spesso a meno che allo sportello e senza coda all’arrivo.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "Confronta con GetYourGuide: cataloghi e prezzi cambiano da un paese all’altro.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "Il pullman climatizzato che collega le città giamaicane.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Noleggiare un’auto costa caro, e si guida a sinistra. Knutsford collega Kingston, Montego Bay, Ocho Rios e Negril a orario fisso, con i bagagli in stiva.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Itinerari a piedi e in bici, guidati a voce.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Sentieri, fondo, dislivello reale: la cartografia europea è molto precisa, e la navigazione vocale segue uno sterrato quanto una strada.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "La prima regione è gratis; le altre, con le loro mappe offline, sono a pagamento.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "Gli autobus di Jersey, orari e biglietti.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "L’isola si gira benissimo in autobus, e il biglietto giornaliero costa molto meno di un’auto a noleggio.",
  // lyft
  "L’autre VTC nord-américain.": "L’altra app nordamericana per le corse.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "I prezzi di Uber e Lyft cambiano con l’ora e il quartiere: confrontarli richiede quindici secondi e spesso fa risparmiare diversi dollari.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "Monopattini, scooter e taxi in Turchia.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "Chiama un taxi ufficiale con il tassametro, come BiTaksi: averle entrambe raddoppia le possibilità nelle ore di punta.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "Corse a basso prezzo, dal Tagikistan all’Indonesia.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "Presente a Dušanbe e in molte città medie che le grandi app dimenticano. Si ordina senza parlare la lingua.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "I trasporti lussemburghesi, gratis in tutto il paese.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Autobus, tram e treni sono gratuiti per tutti, visitatori compresi. L’app serve solo a sapere che cosa prendere e quando.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "La gratuità non vale per la prima classe né per i tragitti che escono dal paese.",
  // moovit
  "Les transports en commun, même loin des capitales.": "I mezzi pubblici, anche lontano dalle capitali.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Copre migliaia di città medie che le grandi app ignorano, con orari spesso aggiornati da chi viaggia.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "La mappa che si usa in Corea, con una versione inglese.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Percorsi a piedi, in autobus e in metro, dove Google Maps resta incompleto.",
  // navitime
  "Les trains japonais expliqués en anglais.": "I treni giapponesi spiegati in inglese.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Indica il binario e il cambio, e dice se il treno è incluso nel Japan Rail Pass.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "Le allerte ufficiali tedesche: maltempo, piene, incidenti.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "Pubblicata dall’ufficio federale della protezione civile. Basta la posizione per essere avvisati dove ti trovi, senza creare un account.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "Una eSIM dati, a volte più economica di Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "Un piano comprato prima di partire, attivato con la scansione di un codice. A seconda del paese, uno può costare il doppio dell’altro: confronta.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "Serve un telefono compatibile e sbloccato. Una eSIM fornisce dati, non un numero locale.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "I treni olandesi, e il supplemento da non dimenticare.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "La rete è fitta e frequente. Tra Schiphol e Rotterdam, l’Intercity direct richiede un piccolo supplemento, molto meno caro della multa.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Autobus tra le città turche, e voli interni.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "La rete di autobus turca è ottima ed economica, ma ogni compagnia vende per conto suo. Obilet le riunisce in una ricerca.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "La carta che paga tutto a Hong Kong.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Metro, autobus, tram e traghetto, ma anche minimarket e distributori. Si aggiunge al telefono.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "I treni austriaci e i treni notturni.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "L’Austria ha rilanciato i treni notturni in Europa: una notte d’hotel risparmiata e un volo in meno, da prenotare qui.",
  // omio
  "Trains et bus européens, tous opérateurs.": "Treni e autobus europei, di tutti gli operatori.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "Confronta in una ricerca compagnie che altrimenti andrebbero consultate una per una.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "Tutta la mappa del paese nel telefono, senza rete né account.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Si scarica prima di partire e funziona in aereo come in fondo a una valle. Né pubblicità né tracciamento: i dati vengono da OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Meno recensioni e orari di Google Maps: uno strumento per orientarsi, non per scoprire.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "Il traduttore a suo agio con coreano e giapponese.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Mantiene il registro cortese, capisce i menu e ne traduce una foto in un secondo. In modalità conversazione, ogni metà dello schermo si gira verso chi la legge.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Dove dormire in van, e dove parcheggiare di notte.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Centinaia di migliaia di posti segnalati da chi viaggia, con acqua, bagni, tranquillità e ciò che è consentito.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "Un posto tollerato non lo è ovunque né tutto l’anno: i commenti recenti valgono più della scheda.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Mototaxi e consegne in Nepal e Bangladesh.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "A Kathmandu la moto è il mezzo più rapido per attraversare la città, e l’app evita di trattare ogni corsa.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "Il nome delle montagne, puntando l’orizzonte.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Alza la fotocamera e ogni cima appare con nome e altitudine: proprio quello che ci si chiede da un valico.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "La versione gratuita si limita a un luogo al giorno, senza mappa offline.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "Il cibo a domicilio nell’America Latina di lingua spagnola.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "Da Buenos Aires a La Paz, un’app che i ristoranti usano davvero. Consegna anche la spesa, pratica in appartamento.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "I tuk-tuk dello Sri Lanka a tariffa esposta, e le auto.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "A Colombo il prezzo chiesto a un turista è spesso più volte la tariffa locale. PickMe mostra il suo prima di partire, tuk-tuk compresi.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "Il dizionario cinese che legge i caratteri.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "In Cina la cosa più difficile non è parlare, è leggere. Traccia un carattere con il dito: Pleco dà il pinyin e il significato, del tutto offline.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "La lettura con la fotocamera è un’opzione a pagamento, con un solo acquisto.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "Una VPN gratuita, senza pubblicità.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Utile sul Wi-Fi di un aeroporto o di un hotel, e per raggiungere i tuoi servizi da un paese che li blocca. L’offerta gratuita non ha limiti di dati né registro delle attività.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Molte VPN gratuite rivendono la tua cronologia; Proton vive dei suoi abbonati. Alcuni paesi limitano le VPN: informati prima di partire.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "Tutti gli orari ferroviari europei, offline.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Pensata per i pass Interrail, ma utile anche senza: gli orari di una trentina di paesi si consultano in un treno senza rete.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "I mototaxi indiani, per superare gli ingorghi.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "In città la moto impiega molto meno dell’auto e costa molto meno. Rapido propone anche i risciò, a prezzo esposto.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "Il casco per chi sale dietro è fornito, ma il traffico resta duro: meglio per i tragitti brevi. I mototaxi non sono ammessi ovunque.",
  // rappi
  "Livraison et courses en Amérique latine.": "Consegne e spesa in America Latina.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Ristoranti, supermercati, farmacie e in alcuni paesi perfino contanti, senza cercare uno sportello di sera.",
  // redbus
  "Les bus, en Inde et au-delà.": "Gli autobus, in India e non solo.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Riunisce centinaia di compagnie e le recensioni sullo stato degli autobus, che su dodici ore di viaggio contano.",
  // renfe
  "Les trains espagnols, AVE compris.": "I treni spagnoli, AVE compreso.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "La seconda rete ad alta velocità del mondo, con prezzi davvero bassi se si prenota presto. Confronta con Ouigo e Iryo sulle stesse linee.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "Lo stesso principio di Wise, con sottoconti per valuta.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Pratica per mettere da parte il budget del viaggio e vedere quanto resta.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "Con il piano gratuito, i prelievi sono senza commissioni fino a 200 € o cinque prelievi al mese.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "Come andare da A a B, con ogni mezzo.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Treno, autobus, aereo, traghetto e auto in un colpo solo, con durate e prezzi indicativi, anche per tragitti a cui nessuno pensa.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "I prezzi sono indicativi: si prenota presso l’operatore.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "I traghetti pubblici delle Maldive, per pochi euro.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "L’idrovolante verso un atollo costa qualche centinaio di euro, il traghetto pubblico quasi sempre da due a dieci. RTL ha gli orari e i biglietti.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "Non circolano tutti i giorni, e mai il venerdì mattina: verifica prima di fissare le date.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "I mototaxi di Kampala, con casco e prezzo fissato.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "La moto è spesso l’unico modo per attraversare Kampala in orario. SafeBoda fornisce il casco, forma chi guida e fissa il prezzo in anticipo.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "Lo stato delle strade e le allerte, in Islanda.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "Una strada può chiudere in poche ore per il vento o la neve, anche d’estate sulle piste dell’interno. Puoi anche lasciarvi il tuo itinerario per i soccorsi.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "Le allerte per terremoti, tsunami e tifoni del Giappone, in inglese.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "L’allerta sismica arriva qualche secondo prima della scossa: quanto basta per allontanarsi da una finestra. L’app ufficiale del turismo spiega anche che cosa fare.",
  "Quinze langues, mais pas le français.": "Quindici lingue, ma non l’italiano.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "Una eSIM comprata prima di partire, attiva all’atterraggio.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Fuori dal piano, molti operatori fanno ancora pagare a megabyte. Una eSIM costa pochi euro a settimana, senza negozi né Wi-Fi da cercare.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "Serve un telefono compatibile e sbloccato. Tieni attiva la tua SIM per le chiamate e i codici via SMS.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "I treni, autobus, battelli e funivie svizzeri.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "Tutto il paese in un solo orario, e le coincidenze di tre minuti sono rispettate. Vi si comprano anche i biglietti scontati: il modo più semplice per pagare meno.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "Cercare «ovunque», e lasciare che decida il prezzo.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "Con date flessibili, il modo migliore per trovare una meta economica quando il gruppo non ha un’idea precisa.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "I treni francesi, e i biglietti a poco prezzo.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "Le vendite aprono con diversi mesi di anticipo e le tariffe più basse finiscono per prime. Le tessere sconto si ripagano in fretta, a volte già con due andate e ritorni.",
  // suica
  "La carte de transport, directement dans le téléphone.": "La tessera dei trasporti, direttamente nel telefono.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Si ricarica con la carta bancaria e paga anche nei minimarket e ai distributori di bevande.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "Su iPhone si aggiunge direttamente. Con un Android comprato fuori dal Giappone, meglio la tessera fisica, in stazione.",
  // swiggy
  "La livraison en Inde.": "Il cibo a domicilio in India.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Si divide il paese con Zomato: i ristoranti sono diversi, confrontare conviene.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "La guida con cui in Giappone si sceglie il ristorante.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "I voti sono severi: sopra 3,5 su 5, l’indirizzo è eccellente. Le schede indicano la fascia di prezzo a pranzo e a cena.",
  // talabat
  "La livraison au Moyen-Orient.": "Il cibo a domicilio in Medio Oriente.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Pasti, spesa e farmacia, con ristoranti che non compaiono da nessun’altra parte.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "Le prenotazioni al ristorante, spesso con uno sconto.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Prenota dall’estero senza telefonare. Gli sconti, dal venti al cinquanta per cento, valgono negli orari tranquilli: soprattutto a pranzo.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "I biglietti dei musei, senza coda.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Sagrada Família, Colosseo, Rijksmuseum: il biglietto a orario fisso si compra qui e si apre sul telefono.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "I luoghi più richiesti sono esauriti con diversi giorni di anticipo: prenota presto.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "L’invenduto del giorno, a un terzo del prezzo.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Forni, alimentari e ristoranti svendono ciò che non supererà la notte: spesso un pasto vero per quattro o cinque euro.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "La busta è una sorpresa e si ritira in una fascia precisa: prenota al mattino per la sera.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "I trasporti di Vilnius e delle grandi città lituane.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "Gli orari di autobus e filobus a Vilnius, Kaunas e Klaipėda. A Vilnius il biglietto si compra anche nell’app, senza cercare un chiosco.",
  // trainline
  "Les trains britanniques et européens.": "I treni britannici ed europei.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "Nel Regno Unito lo stesso tragitto può costare il triplo a seconda di quando si compra: l’app mostra la tariffa più bassa della giornata.",
  // transit
  "Les transports en Amérique du Nord.": "I trasporti in Nord America.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "Spesso più precisa delle app ufficiali delle reti, con la posizione reale degli autobus.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "L’altra app turca di consegne, spesso più economica.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "Le sue promozioni non sono quelle di Yemeksepeti: con entrambe risparmi quasi a ogni ordine.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "I treni italiani, e il tipo di treno giusto.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Tra un Frecciarossa e un Regionale, lo stesso tragitto può durare due ore in più e costare tre volte meno. L’app lo mostra chiaramente.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Convalida il biglietto del Regionale prima di salire, alla macchinetta o nell’app: la multa è immediata.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "I treni cinesi e i voli asiatici, prenotabili dall’estero.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Vende gli stessi biglietti del sito ufficiale cinese, con il tuo passaporto e una carta straniera, per una piccola commissione.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "I biglietti dei treni cinesi escono quindici giorni prima e finiscono in fretta durante le feste.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "I taxi di Ulan Bator, senza trattare.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Fermare un’auto sul ciglio della strada è ancora comune, e il prezzo si discute. UBCab indica la tariffa e registra la corsa.",
  // uber
  "La valeur sûre, là où elle existe.": "La scelta sicura, dove esiste.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Prezzo indicato e corsa registrata: ciò che conta quando non si parla la lingua e non si conosce la strada.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "Assente o rara in diversi paesi: verifica prima di farci affidamento e tieni un’app locale di riserva.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "La navigazione in auto che aggira gli ingorghi.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Chi guida segnala gli imprevisti in tempo reale, e il percorso cambia prima che tu finisca in coda. Molto utile in Italia e in America Latina.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "Il passe-partout cinese: pagare, chiamare un taxi, prenotare.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Molti negozi, musei e code passano dai suoi mini-programmi.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "Una carta straniera si aggiunge dopo la verifica dell’identità: fallo prima di partire, non alla cassa di un ristorante.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Tre parole per un luogo senza indirizzo.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "Il mondo è diviso in quadrati di tre metri, ognuno con tre parole: quanto basta per dire a un taxi o ai soccorsi dove sei quando la via non ha nome.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "I punti Wi-Fi aperti, e le loro password.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Bar, stazioni, aeroporti, con i codici condivisi da altri viaggiatori: quanto basta per resistere fino alla SIM.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "La mappa offline è a pagamento, e alcune password sono scadute. Su un Wi-Fi pubblico evita i pagamenti.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "Le tracce GPS di chi ci è già passato.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Dove i sentieri non sono segnati, valgono più di una mappa. Molto fornita in Spagna, Portogallo e America Latina.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "Una traccia condivisa non è un itinerario verificato: leggi i commenti e guarda la data.",
  // wise
  "Payer et retirer au vrai taux de change.": "Pagare e prelevare al vero tasso di cambio.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "La commissione è indicata, mentre una banca tradizionale aggiunge dal 2 al 3 % senza dirlo. In due settimane la differenza è di decine di euro.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Rifiuta sempre la conversione proposta dallo sportello o dal terminale («pagare in euro?»): è lì che si nasconde il cambio cattivo.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Cibo a domicilio, dai paesi nordici al Caucaso.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Molto presente a Helsinki, Belgrado o Tbilisi, con ristoranti, spesa e farmacie.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "Il cambio del giorno, anche senza rete.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Conserva l’ultimo cambio noto: quanto basta per verificare un prezzo al mercato senza connessione.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "L’app per le corse in Asia centrale e nel Caucaso.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "A Tashkent, Samarcanda, Bukhara, Almaty o Erevan il prezzo appare prima di salire, e si ordina senza parlare la lingua.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Porta contanti: la carta non è accettata ovunque. Un servizio del gruppo russo Yandex.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "La mappa più dettagliata del Caucaso e dell’Asia centrale.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "A Tbilisi, Baku, Tashkent o Almaty conosce negozi, orari e linee di minibus che le mappe occidentali ignorano.",
  "Un service du groupe russe Yandex.": "Un servizio del gruppo russo Yandex.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "Un’app per le corse ben radicata nelle capitali africane.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Mostra il prezzo prima della corsa, mentre il taxi di strada si tratta ogni volta.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "La copertura cambia in fretta da un paese all’altro: verifica la tua città e tieni contanti per un taxi.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "Corse e consegne, nate in Algeria.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "L’app con cui ci si sposta ad Algeri, con il prezzo indicato prima della corsa. Presente anche in Marocco, Tunisia e Senegal.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "Le auto di Kigali, a un prezzo noto in anticipo.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "La tariffa appare prima della corsa e si paga con il telefono: non c’è più niente da trattare.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "Le moto vi sono rare: per strada, concorda il prezzo prima di salire.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "Il classico turco del cibo a domicilio.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Copre ristoranti che le altre app non hanno, fin nelle città medie.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "I ristoranti indiani, votati da chi ci mangia.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Recensioni numerose e recenti, consegne e la distinzione tra vegetariano e «pure veg», che in India conta molto.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Link di referral: un bonus per te e per Tripora quando il conto viene davvero aperto, secondo l’offerta in corso. Il link diretto è proprio accanto.",
};
