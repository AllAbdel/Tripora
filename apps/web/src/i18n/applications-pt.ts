/**
 * Les applications utiles en portugais : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-pt.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google Tradutor",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Autocarros, comboios e ferries na Ásia, reservados com antecedência.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "No Sudeste Asiático, os lugares vendem-se muitas vezes ao balcão, em dinheiro. Comprá-los antes evita chegar a um terminal já cheio.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "O mapa de referência na Ásia Central e no Cáucaso.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Funciona totalmente offline e conhece as lojas, os andares e as entradas dos prédios que os mapas mundiais ali ignoram.",
  // 99
  "Le VTC brésilien.": "A aplicação brasileira para pedir carro.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "Muitas vezes mais barata do que a Uber no Brasil, e aceita dinheiro.",
  // agoda
  "Souvent le plus fourni en Asie.": "Muitas vezes a maior oferta na Ásia.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "Os catálogos mudam de país para país: um hotel que não aparece noutro lado surge aqui, por vezes mais barato.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Instala duas plataformas e compara, em vez de confiares numa só.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "Uma eSIM de dados, com tarifários regionais.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Útil quando a viagem atravessa vários países: um tarifário «Europa» ou «Ásia» evita comprar outro em cada fronteira. Compara com a Saily e a Nomad, os preços variam muito.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "Um alojamento inteiro, para cozinhar e descansar.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "Numa semana em grupo, uma cozinha poupa muitas vezes mais do que a diferença de preço para o hotel.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Olha para o total com as taxas de limpeza e de serviço: muda por completo a ordem dos anúncios.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "Os alertas oficiais suíços, montanha incluída.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "Publicada pelo Serviço Federal de Proteção da População. Na Suíça, o alerta que conta para quem viaja é muitas vezes o do tempo ou o das avalanches.",
  // alipay
  "Payer en Chine sans compte chinois.": "Pagar na China sem conta chinesa.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "O dinheiro quase desapareceu e os cartões estrangeiros passam mal. A Alipay aceita os cartões internacionais dos visitantes, do táxi à casa de chá.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Configura-a antes de partir, com o passaporte: a verificação demora por vezes um dia.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "Os trilhos, descritos por quem acaba de voltar.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "O traçado, o desnível e o estado do caminho. Com o mapa descarregado, não dependes da rede na montanha.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Os mapas offline fazem parte da versão paga: com a gratuita, prepara a saída antes de partir.",
  // amap
  "La carte qui fonctionne en Chine.": "O mapa que funciona na China.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Lá, o Google Maps não é utilizável. A Amap tem interface em inglês e dá os percursos em transportes públicos.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "Os comboios americanos, linhas panorâmicas incluídas.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Entre Boston e Washington, o comboio ganha ao carro e ao avião. As grandes linhas do Oeste são uma viagem por si só, a reservar com meses de antecedência.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Comunicar a viagem ao ministério dos Negócios Estrangeiros francês, de graça.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "Em caso de crise no país, o ministério sabe que lá estás e pode contactar-te. Cinco minutos antes de partir, e mais nada a fazer.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "Só para quem tem nacionalidade francesa. Em Portugal existe o Registo Viajante, do Ministério dos Negócios Estrangeiros.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "O táxi de Istambul, sem regatear.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Chama um táxi oficial, com taxímetro ligado e viagem registada: acabaram-se os preços inventados para turistas.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "As boleias de longa distância, muitas vezes imbatíveis.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Onde o comboio funciona mal ou é caro, um lugar no carro custa a tua parte do combustível. A rede é densa em França, em Espanha, na Polónia, no Brasil e na Turquia.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "É quem conduz que escolhe o ponto de encontro: confirma que dá para lá chegar de transportes, sobretudo à noite.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Uma viagem de carro, muitas vezes mais barata do que na Uber.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "Presente em cerca de cinquenta países, com o preço anunciado antes de entrar. Em muitas cidades também tem trotinetes e bicicletas.",
  // booking
  "Le catalogue le plus large en Europe.": "O catálogo mais vasto da Europa.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "O cancelamento gratuito é frequente: guarda-se um quarto enquanto o grupo se decide.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "Pagar e levantar em moeda estrangeira sem comissões, com uma conta francesa.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "Conforme a modalidade, os pagamentos e os levantamentos no estrangeiro não custam nada — nem comissão nem custos fixos. Em duas semanas de viagem, a diferença para um banco clássico paga as refeições.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "Só para maiores de idade que nunca foram clientes do BoursoBank. O valor do prémio e as condições exatas estão na página oficial da oferta e mudam com regularidade: são elas que valem.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Os autocarros de longo curso das Américas, reserváveis do estrangeiro.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Muitas empresas da América Latina recusam cartões estrangeiros no seu site. A Busbud reúne-as e aceita o teu, sem passar pelo terminal na véspera.",
  // bykea
  "La moto-taxi au Pakistan.": "O mototáxi no Paquistão.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Custa uma fração do preço de um carro e passa quando já nada avança. Também serve para entregas.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "A concorrente da Uber em Espanha e na América Latina.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Preço fixado na reserva e carros muitas vezes mais confortáveis, mesmo em cidades onde a Uber é rara.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "As áreas de autocaravanas europeias, com os seus serviços.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Despejo, eletricidade, tarifa e altura máxima estão indicados: nada de descobrir uma barreira baixa à chegada.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "A aplicação de transporte de referência no Médio Oriente.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Comprada pela Uber mas autónoma, com melhor cobertura local e pagamento em dinheiro.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "Os transportes públicos explicados como a quem lá vive.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "A saída de metro certa, a carruagem onde entrar e o preço da viagem, numa centena de grandes cidades.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Só cobre as grandes áreas urbanas: no resto, a Moovit toma conta.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "A forma mais simples de andar pelo Brunei sem carro.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "O país quase não tem transportes públicos nem aplicações internacionais de transporte. A Dart reúne táxis e motoristas locais, com um preço combinado na reserva.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "Os horários de quase toda a Europa, numa só aplicação.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "A base de dados alemã cobre os comboios de muitos países vizinhos, ligações regionais incluídas: a ferramenta para saber se um trajeto existe.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "Para as frases, quando a tradução tem de estar certa.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Muito à vontade com frases inteiras: escrever ao alojamento, perceber um e-mail, explicar um problema na farmácia.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Menos línguas do que o Google Tradutor; a tradução por foto não lê nem o grego nem o cirílico.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Entrega de refeições, do Reino Unido ao Golfo.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Bem implantada no Reino Unido, na Irlanda, na Bélgica, nos Emirados e no Kuwait. Útil na noite da chegada, quando voltar a sair já não é opção.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "A aplicação de transporte dominante na China, muito presente na América Latina.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "Na China existe em inglês e ajuda a entenderes-te com quem conduz.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "A China tem a sua própria versão, «DiDi Greater China». No Brasil, usa a 99, que pertence ao mesmo grupo.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "Londres, Bruxelas e Amesterdão sem aeroporto.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "De centro a centro, o comboio ganha ao avião assim que se conta o acesso aos aeroportos. As vendas abrem dez a onze meses antes, e os preços baixos voam.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "Para Londres, chega entre uma hora e uma hora e um quarto antes: os acessos fecham trinta minutos antes da partida.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "Os ferries do Mediterrâneo, comparados num só sítio.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Gregas, italianas ou turcas, cada companhia vende por sua conta. A Ferryhopper reúne-as e mostra as ligações entre ilhas.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "Na época alta, as travessias mais procuradas esgotam com semanas de antecedência, sobretudo com veículo.",
  // flixbus
  "Le bus longue distance à petit prix.": "O autocarro de longo curso a baixo preço.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "Muitas vezes bem mais barato do que o comboio entre as mesmas cidades, à custa de mais algumas horas.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "Uma grande aplicação de entregas no Sul e no Sudeste da Ásia.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "Em Kuala Lumpur, Manila, Taipé ou Daca, entrega muito para lá dos bairros turísticos e aceita cartões estrangeiros.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Táxis oficiais e carros com motorista numa só aplicação.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Útil onde o táxi de rua ainda é rei: ficas com o taxímetro oficial sem teres de o mandar parar.",
  // getir
  "Les courses livrées en quelques minutes.": "As compras entregues em poucos minutos.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Água, pequeno-almoço, algo para a noite: prático num alojamento, quando as mercearias fecham cedo.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Bilhetes e visitas, muitas vezes canceláveis.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Evita as filas nos locais mais concorridos, e muitas reservas cancelam-se de graça até 24 horas antes.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Compara com a bilheteira oficial: nas entradas simples, a comodidade às vezes sai cara.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Refeições e compras entregues, do Sul da Europa a África.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "Inclui também farmácias e supermercados, o que safa um domingo.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "O táxi japonês, pedido sem falar japonês.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Cobre quase todo o Japão e aceita cartões estrangeiros: nem morada para explicar nem trocos para procurar. Preciosa depois do último comboio, por volta da meia-noite.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "A rival indonésia da Grab, muitas vezes mais barata.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "As duas competem na Indonésia e em Singapura: comparar os preços leva dez segundos.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "As zonas offline, a preparar antes de partir.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "Uma zona inteira descarrega-se e usa-se sem rede, GPS incluído. Faz isso em casa, com Wi-Fi.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "Pouco útil na China, e ainda sem percursos a pé nem de carro na Coreia do Sul (dezembro de 2026): usa lá um mapa local.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "A língua offline, e a câmara nas ementas.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Descarrega a língua antes de partir: assim a tradução funciona sem rede. Uma ementa ou uma placa fotografada traduz-se na hora.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Mototáxis e carros, com o preço indicado antes.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "O zémidjan costuma negociar-se de viva voz, e quem vem de fora paga muitas vezes mais. A Gozem mostra o preço antes da viagem e guarda o registo.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "A cobertura muda de cidade para cidade: verifica a tua etapa antes de contares com ela.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "O tudo-em-um do Sudeste Asiático.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Carro, mototáxi, refeições e pagamentos numa só aplicação. A mota custa uma fração do carro e atravessa os engarrafamentos de Banguecoque ou Jacarta.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Comer vegetariano, mesmo onde é complicado.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Reúne moradas vegetarianas e veganas do mundo inteiro, até às pequenas cantinas que as grandes aplicações ignoram.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Trocar de casa em vez de pagar um hotel.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "Ficas de graça em casa de alguém que ficará na tua, já ou mais tarde graças a pontos. A subscrição custava 175 € por ano em 2026.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "É preciso ter uma casa para oferecer e, nos destinos mais procurados, vários meses de antecedência.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Os hostels, para grupos com pouco orçamento.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Muitos têm quartos privados para quatro ou seis: preço de dormitório, privacidade de hotel.",
  // ifood
  "La livraison brésilienne.": "A entrega de refeições à brasileira.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "Domina o mercado: é lá que estão os restaurantes e as promoções.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "Propões o teu preço, e quem conduz aceita ou não.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "O regateio, mas na aplicação e sem falar a língua. Muitas vezes a mais barata na América Latina, na Ásia Central e em África.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Onde dormir de carrinha pelas estradas das Américas.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Sítios selvagens, parques de campismo, pontos de água e duches, assinalados por quem acabou de passar. O park4night da América Latina e de África.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Os mapas offline exigem uma subscrição. Confia na avaliação mais recente: algumas fichas têm vários anos.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "Os comboios indianos, reservados com antecedência.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "As grandes linhas enchem com semanas de antecedência. Reservar por conta própria evita as filas e os intermediários que cobram comissão.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "O registo a partir do estrangeiro pede um código por SMS e por e-mail, e uma pequena taxa: trata disso antes de partir.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "O cartão que abre metro, elétrico, autocarro, funicular e ferry.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Sem ele, cada viagem custa bem mais. Compra-se nas máquinas das estações por alguns euros, carrega-se na aplicação e pode servir a várias pessoas.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Compra-o logo no aeroporto. Também vale nos ferries do Bósforo: a travessia mais bonita da cidade, pouco mais cara do que uma viagem de metro.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "O concorrente privado dos comboios rápidos italianos.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Faz as mesmas grandes linhas que a Trenitalia, muitas vezes mais barato à mesma hora: compara os dois antes de comprar.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Visitas guiadas em áudio, gratuitas.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Milhares de percursos gravados por museus e postos de turismo, para descarregar e ouvir a caminhar.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "A qualidade varia muito de cidade para cidade: verifica antes de contares com ela.",
  // kakao-t
  "Le taxi en Corée du Sud.": "O táxi na Coreia do Sul.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "A aplicação que se usa na Coreia, em todo o país. A mesma empresa tem a k.ride, pensada para visitantes.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "Se o teu cartão for recusado, escolhe pagar diretamente no táxi. A Uber também funciona em Seul, muitas vezes mais cara.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "O mapa que funciona mesmo na Coreia do Sul.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "Ligações de metro, saídas numeradas e horários de autocarro, com interface em inglês. No fim de 2026, os mapas estrangeiros ainda não davam lá percursos a pé.",
  // klook
  "Les billets et les pass de transport en Asie.": "Os bilhetes e os passes de transporte na Ásia.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Entradas, mas sobretudo cartões de transporte, cartões SIM e transfers de aeroporto, muitas vezes mais baratos do que ao balcão e sem fila à chegada.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "Compara com a GetYourGuide: catálogos e preços mudam de país para país.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "O autocarro climatizado que liga as cidades jamaicanas.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Alugar carro é caro, e conduz-se pela esquerda. A Knutsford liga Kingston, Montego Bay, Ocho Rios e Negril a horas certas, com a bagagem no porão.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Percursos a pé e de bicicleta, guiados por voz.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Trilhos, piso, desnível real: a cartografia europeia é muito precisa, e a navegação por voz segue um caminho de terra tão bem como uma estrada.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "A primeira região é grátis; as seguintes, com os seus mapas offline, são pagas.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "Os autocarros de Jersey, horários e bilhetes.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "A ilha percorre-se muito bem de autocarro, e o passe de um dia custa bem menos do que um carro alugado.",
  // lyft
  "L’autre VTC nord-américain.": "A outra aplicação de transporte norte-americana.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Os preços da Uber e da Lyft mudam com a hora e o bairro: comparar leva quinze segundos e poupa muitas vezes vários dólares.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "Trotinetes, scooters e táxis na Turquia.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "Chama um táxi oficial com taxímetro, como a BiTaksi: ter as duas duplica as hipóteses à hora de ponta.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "Viagens a baixo preço, do Tajiquistão à Indonésia.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "Presente em Duchambé e em muitas cidades médias que as grandes aplicações esquecem. Pede-se sem falar a língua.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "Os transportes do Luxemburgo, gratuitos em todo o país.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Autocarros, elétricos e comboios são gratuitos para toda a gente, visitantes incluídos. A aplicação só serve para saber o que apanhar e quando.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "A gratuitidade não abrange a primeira classe nem as viagens que saem do país.",
  // moovit
  "Les transports en commun, même loin des capitales.": "Os transportes públicos, mesmo longe das capitais.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Cobre milhares de cidades médias que as grandes aplicações ignoram, com horários muitas vezes atualizados por quem os usa.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "O mapa que se usa na Coreia, com versão em inglês.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Percursos a pé, de autocarro e de metro, onde o Google Maps continua incompleto.",
  // navitime
  "Les trains japonais expliqués en anglais.": "Os comboios japoneses explicados em inglês.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Indica o cais e a ligação, e diz se o comboio está incluído no Japan Rail Pass.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "Os alertas oficiais alemães: mau tempo, cheias, incidentes.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "Publicada pelo serviço federal de proteção civil. Basta a localização para receberes avisos onde estiveres, sem criar conta.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "Uma eSIM de dados, por vezes mais barata do que a Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "Um tarifário comprado antes de partir, ativado ao ler um código. Conforme o país, um pode custar o dobro do outro: compara.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "É preciso um telemóvel compatível e desbloqueado. Uma eSIM dá dados, não um número local.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "Os comboios neerlandeses, e o suplemento a não esquecer.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "A rede é densa e frequente. Entre Schiphol e Roterdão, o Intercity direct exige um pequeno suplemento, bem mais barato do que a multa.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Autocarros entre cidades turcas, e voos domésticos.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "A rede de autocarros turca é excelente e barata, mas cada empresa vende por sua conta. A Obilet junta-as numa pesquisa.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "O cartão que paga tudo em Hong Kong.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Metro, autocarro, elétrico e ferry, mas também lojas de conveniência e máquinas automáticas. Adiciona-se ao telemóvel.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "Os comboios austríacos e os comboios noturnos.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "A Áustria relançou os comboios noturnos pela Europa: uma noite de hotel poupada e um voo a menos, a reservar aqui.",
  // omio
  "Trains et bus européens, tous opérateurs.": "Comboios e autocarros europeus, de todos os operadores.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "Compara numa pesquisa empresas que, de outra forma, terias de consultar uma a uma.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "O mapa do país inteiro no telemóvel, sem rede nem conta.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Descarrega-se antes de partir e funciona no avião ou no fundo de um vale. Sem publicidade nem rastreio: os dados vêm do OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Menos avaliações e horários do que o Google Maps: uma ferramenta para te orientares, não para descobrires.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "O tradutor à vontade em coreano e japonês.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Mantém o registo formal, percebe as ementas e traduz uma foto num segundo. No modo conversa, cada metade do ecrã vira-se para quem a lê.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Onde dormir de carrinha e onde estacionar à noite.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Centenas de milhares de locais assinalados por quem viaja, com a água, as casas de banho, o sossego e o que é permitido.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "Um local tolerado não o é em todo o lado nem o ano inteiro: os comentários recentes valem mais do que a ficha.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Mototáxi e entregas no Nepal e no Bangladexe.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "Em Catmandu, a mota é a forma mais rápida de atravessar a cidade, e a aplicação evita negociar cada viagem.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "O nome das montanhas, a apontar para o horizonte.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Levanta a câmara e cada cume aparece com o nome e a altitude: é mesmo o que apetece saber num passo de montanha.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "A versão gratuita limita-se a um local por dia, sem mapa offline.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "Entrega de refeições na América Latina de língua espanhola.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "De Buenos Aires a La Paz, uma aplicação que os restaurantes usam mesmo. Também entrega compras, prático num apartamento.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "Os tuk-tuks do Sri Lanka com tarifa à vista, e os carros.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "Em Colombo, o preço pedido a um turista chega muitas vezes a várias vezes a tarifa local. A PickMe mostra o seu antes da partida, tuk-tuks incluídos.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "O dicionário chinês que lê os caracteres.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "Na China, o mais difícil não é falar, é ler. Desenha um carácter com o dedo: o Pleco dá o pinyin e o sentido, totalmente offline.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "A leitura pela câmara é uma opção paga, numa única compra.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "Uma VPN gratuita, sem publicidade.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Útil no Wi-Fi de um aeroporto ou de um hotel, e para chegar aos teus serviços a partir de um país que os bloqueia. A versão gratuita não tem limite de dados nem registo de atividade.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Muitas VPN gratuitas revendem o teu histórico; a Proton vive dos seus assinantes. Alguns países restringem as VPN: informa-te antes de partir.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "Todos os horários ferroviários europeus, offline.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Pensada para os passes Interrail, mas útil sem eles: os horários de cerca de trinta países consultam-se num comboio sem rede.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "Os mototáxis indianos, para atravessar os engarrafamentos.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "Na cidade, a mota demora muito menos do que o carro e custa muito menos. A Rapido também tem riquexós, com o preço à vista.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "Há capacete para quem vai atrás, mas o trânsito continua duro: melhor para viagens curtas. Os mototáxis não são permitidos em todo o lado.",
  // rappi
  "Livraison et courses en Amérique latine.": "Entregas e compras na América Latina.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Restaurantes, supermercados, farmácias e até dinheiro em alguns países, sem procurar um multibanco à noite.",
  // redbus
  "Les bus, en Inde et au-delà.": "Os autocarros, na Índia e não só.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Reúne centenas de empresas e as opiniões sobre o estado dos autocarros, o que conta em doze horas de viagem.",
  // renfe
  "Les trains espagnols, AVE compris.": "Os comboios espanhóis, AVE incluído.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "A segunda maior rede de alta velocidade do mundo, com preços mesmo baixos para quem reserva cedo. Compara com a Ouigo e a Iryo nas mesmas linhas.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "O mesmo princípio da Wise, com subcontas por moeda.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Prática para pôr de lado o orçamento da viagem e ver o que resta.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "Na modalidade gratuita, os levantamentos não têm comissão até 200 € ou cinco levantamentos por mês.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "Como ir de A a B, por todos os meios.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Comboio, autocarro, avião, ferry e carro de uma vez, com durações e preços aproximados, mesmo para trajetos em que ninguém pensa.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "Os preços são indicativos: a reserva faz-se no operador.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "Os ferries públicos das Maldivas, por alguns euros.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "O hidroavião para um atol custa algumas centenas de euros, o ferry público quase sempre dois a dez. A RTL dá os horários e os bilhetes.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "Não circulam todos os dias, e nunca à sexta-feira de manhã: confirma antes de fixares as datas.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "Os mototáxis de Kampala, com capacete e preço fixado.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "A mota é muitas vezes a única forma de atravessar Kampala a horas. A SafeBoda dá um capacete ao passageiro, forma os condutores e fixa o preço antes.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "O estado das estradas e os alertas, na Islândia.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "Uma estrada pode fechar em poucas horas por causa do vento ou da neve, mesmo no verão nas pistas do interior. Também lá podes deixar o teu itinerário para as equipas de socorro.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "Os alertas de sismo, tsunami e tufão do Japão, em português.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "O alerta sísmico chega alguns segundos antes do abalo: o suficiente para te afastares de uma janela. A aplicação oficial do turismo também explica o que fazer.",
  "Quinze langues, mais pas le français.": "Disponível em quinze línguas, português incluído.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "Uma eSIM comprada antes de partir, ativada à aterragem.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Fora do tarifário, muitos operadores ainda cobram ao megabyte. Uma eSIM custa alguns euros por semana, sem loja nem Wi-Fi para procurar.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "É preciso um telemóvel compatível e desbloqueado. Mantém o teu cartão SIM ativo para as chamadas e os códigos por SMS.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "Os comboios, autocarros, barcos e teleféricos suíços.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "O país inteiro num só horário, e as ligações de três minutos cumprem-se. Também lá se compram os bilhetes com desconto: a forma mais simples de pagar menos.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "Procurar «qualquer lugar» e deixar o preço decidir.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "Com datas flexíveis, a melhor forma de encontrar um destino barato quando o grupo não tem uma ideia fixa.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "Os comboios franceses, e os bilhetes baratos.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "As vendas abrem com vários meses de antecedência e as tarifas mais baixas são as primeiras a ir. Os cartões de desconto compensam depressa, por vezes logo com duas idas e voltas.",
  // suica
  "La carte de transport, directement dans le téléphone.": "O cartão de transporte, diretamente no telemóvel.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Carrega-se com cartão bancário e também paga nas lojas de conveniência e nas máquinas de bebidas.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "No iPhone, adiciona-se diretamente. Com um Android comprado fora do Japão, é melhor o cartão físico, na estação.",
  // swiggy
  "La livraison en Inde.": "A entrega de refeições na Índia.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Divide o país com a Zomato: os restaurantes são diferentes, comparar compensa.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "O guia onde se escolhe restaurante no Japão.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "A avaliação é severa: acima de 3,5 em 5, a casa é excelente. As fichas indicam a faixa de preços do almoço e do jantar.",
  // talabat
  "La livraison au Moyen-Orient.": "A entrega de refeições no Médio Oriente.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Refeições, compras e farmácia, com restaurantes que não aparecem em mais lado nenhum.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "As reservas de restaurante, muitas vezes com desconto.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Reserva do estrangeiro sem telefonar. Os descontos, de vinte a cinquenta por cento, aplicam-se às horas calmas: sobretudo ao almoço.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "Os bilhetes de museus, sem fila.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Sagrada Família, Coliseu, Rijksmuseum: o bilhete com hora marcada compra-se aqui e abre-se no telemóvel.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "Os locais mais procurados esgotam com vários dias de antecedência: reserva cedo.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "O que sobrou do dia, a um terço do preço.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Padarias, mercearias e restaurantes vendem barato o que não passa da noite: muitas vezes uma refeição a sério por quatro ou cinco euros.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "O saco é uma surpresa e levanta-se num horário preciso: reserva de manhã para a noite.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "Os transportes de Vílnius e das grandes cidades lituanas.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "Os horários de autocarros e tróleis em Vílnius, Kaunas e Klaipėda. Em Vílnius, o bilhete também se compra na aplicação, sem procurar um quiosque.",
  // trainline
  "Les trains britanniques et européens.": "Os comboios britânicos e europeus.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "No Reino Unido, a mesma viagem pode custar o triplo conforme o momento da compra: a aplicação mostra a tarifa mais barata do dia.",
  // transit
  "Les transports en Amérique du Nord.": "Os transportes na América do Norte.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "Muitas vezes mais precisa do que as aplicações oficiais das redes, com a posição real dos autocarros.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "A outra aplicação turca de entregas, muitas vezes mais barata.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "As promoções não são as da Yemeksepeti: com as duas, poupas em quase todas as encomendas.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "Os comboios italianos, e o tipo certo de comboio.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Entre um Frecciarossa e um Regionale, a mesma viagem pode demorar mais duas horas e custar três vezes menos. A aplicação mostra-o claramente.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Valida o bilhete Regionale antes de embarcar, na máquina ou na aplicação: a multa é imediata.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "Os comboios chineses e os voos asiáticos, reserváveis do estrangeiro.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Vende os mesmos bilhetes do site oficial chinês, com o teu passaporte e um cartão estrangeiro, por uma pequena comissão.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "Os bilhetes de comboio chineses saem quinze dias antes e esgotam depressa nos feriados.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "Os táxis de Ulan Bator, sem regatear.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Mandar parar um carro à beira da estrada ainda é comum, e o preço discute-se. A UBCab anuncia a tarifa e regista a viagem.",
  // uber
  "La valeur sûre, là où elle existe.": "O valor seguro, onde existe.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Preço anunciado e viagem registada: o que conta quando não se fala a língua nem se conhece o caminho.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "Ausente ou rara em vários países: confirma antes de contares com ela e guarda uma aplicação local de reserva.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "A navegação de carro que contorna os engarrafamentos.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Quem conduz assinala os incidentes em tempo real, e o percurso muda antes de entrares no engarrafamento. Muito útil em Itália e na América Latina.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "A chave-mestra chinesa: pagar, chamar um táxi, reservar.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Muitas lojas, museus e filas de espera passam pelos seus miniprogramas.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "Um cartão estrangeiro adiciona-se após verificação da identidade: faz isso antes de partir, não na caixa de um restaurante.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Três palavras para um sítio sem morada.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "O mundo está dividido em quadrados de três metros, cada um com três palavras: o suficiente para dizeres a um táxi ou aos socorros onde estás, quando a rua não tem nome.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "Os pontos Wi-Fi abertos, e as palavras-passe.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Cafés, estações, aeroportos, com os códigos partilhados por outros viajantes: o suficiente para aguentar até ao cartão SIM.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "O mapa offline é pago, e algumas palavras-passe já não servem. Num Wi-Fi público, evita os pagamentos.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "Os trajetos GPS de quem já lá passou.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Onde os trilhos não estão sinalizados, valem mais do que um mapa. Muito completa em Espanha, em Portugal e na América Latina.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "Um trajeto partilhado não é um itinerário verificado: lê os comentários e vê a data.",
  // wise
  "Payer et retirer au vrai taux de change.": "Pagar e levantar à taxa de câmbio real.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "A comissão está à vista, enquanto um banco clássico acrescenta 2 a 3 % sem o dizer. Em duas semanas, a diferença são dezenas de euros.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Recusa sempre a conversão proposta pelo multibanco ou pelo terminal («pagar em euros?»): é aí que se esconde a má taxa.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Entregas, dos países nórdicos ao Cáucaso.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Muito presente em Helsínquia, Belgrado ou Tbilissi, com restaurantes, compras e farmácias.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "O câmbio do dia, mesmo sem rede.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Guarda a última taxa conhecida: o suficiente para verificar um preço no mercado sem ligação.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "A aplicação de transporte da Ásia Central e do Cáucaso.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "Em Tashkent, Samarcanda, Bucara, Almaty ou Erevan, o preço aparece antes de entrares, e pede-se sem falar a língua.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Leva dinheiro: o cartão não é aceite em todo o lado. Um serviço do grupo russo Yandex.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "O mapa mais detalhado do Cáucaso e da Ásia Central.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "Em Tbilissi, Baku, Tashkent ou Almaty, conhece lojas, horários e linhas de minibus que os mapas ocidentais ignoram.",
  "Un service du groupe russe Yandex.": "Um serviço do grupo russo Yandex.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "Uma aplicação de transporte bem implantada nas capitais africanas.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Mostra o preço antes da viagem, enquanto o táxi de rua se negoceia todas as vezes.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "A cobertura muda depressa de país para país: verifica a tua cidade e guarda dinheiro para um táxi.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "Transporte e entregas, nascidos na Argélia.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "A aplicação com que se anda em Argel, com o preço anunciado antes da viagem. Presente também em Marrocos, na Tunísia e no Senegal.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "Os carros de Kigali, a um preço conhecido antes.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "A tarifa aparece antes da viagem e paga-se pelo telemóvel: já não há nada a negociar.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "As motas são lá raras: na rua, combina o preço antes de subires.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "O clássico turco da entrega de refeições.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Tem restaurantes que as outras aplicações não têm, até nas cidades médias.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "Os restaurantes indianos, avaliados por quem lá come.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Opiniões numerosas e recentes, entregas e a distinção entre vegetariano e «pure veg», que conta muito na Índia.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Link de indicação: um prémio para ti e para a Tripora quando a conta é mesmo aberta, conforme a oferta em vigor. O link direto está mesmo ao lado.",
};
