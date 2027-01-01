/**
 * Les applications utiles en russe : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-ru.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google Переводчик",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Автобусы, поезда и паромы в Азии — с бронью заранее.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "В Юго-Восточной Азии места часто продают в кассе, за наличные. Купите заранее, чтобы не приехать на вокзал, где всё уже занято.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "Главная карта Центральной Азии и Кавказа.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Работает полностью офлайн и знает магазины, этажи и входы в здания, которых там нет на мировых картах.",
  // 99
  "Le VTC brésilien.": "Бразильский сервис такси.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "В Бразилии часто дешевле Uber и принимает наличные.",
  // agoda
  "Souvent le plus fourni en Asie.": "В Азии часто самый большой выбор.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "Каталоги в разных странах разные: отель, которого нет нигде, может найтись здесь, иногда дешевле.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Установите два сервиса и сравнивайте, а не полагайтесь на один.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "eSIM для интернета с региональными пакетами.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Удобна, когда маршрут идёт через несколько стран: пакет «Европа» или «Азия» избавит от покупки нового на каждой границе. Сравните с Saily и Nomad: цены сильно различаются.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "Целое жильё, чтобы готовить и отдыхать.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "За неделю компанией кухня часто экономит больше, чем разница в цене с отелем.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Смотрите на итог с уборкой и сервисным сбором: он меняет весь порядок объявлений.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "Официальные оповещения Швейцарии, в том числе в горах.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "Выпускает Федеральное ведомство по защите населения. В Швейцарии путешественнику чаще всего важны погода и лавины.",
  // alipay
  "Payer en Chine sans compte chinois.": "Платить в Китае без китайского счёта.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "Наличные почти исчезли, а иностранные карты проходят плохо. Alipay принимает международные карты гостей — от такси до чайной.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Настройте до отъезда, с паспортом: проверка иногда занимает день.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "Пешие тропы — глазами тех, кто только что вернулся.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "Маршрут, перепад высот и состояние тропы. С загруженной картой вы не зависите от связи в горах.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Офлайн-карты входят в платную версию: с бесплатной подготовьте прогулку до выхода.",
  // amap
  "La carte qui fonctionne en Chine.": "Карта, которая работает в Китае.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Google Maps там не пользоваться. У Amap есть английский интерфейс и маршруты на общественном транспорте.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "Американские поезда, в том числе панорамные линии.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Между Бостоном и Вашингтоном поезд выигрывает и у машины, и у самолёта. Большие линии Запада — отдельное путешествие, бронируйте за несколько месяцев.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Сообщить о поездке в МИД Франции — бесплатно.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "Если в стране случится кризис, министерство знает, что вы там, и может с вами связаться. Пять минут до отъезда — и больше ничего не нужно.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "Только для граждан Франции. В других странах есть похожие службы.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "Стамбульское такси без торга.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Вызывает официальное такси с включённым счётчиком и записью поездки: никаких цен «для туристов».",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "Попутки на дальние расстояния, часто вне конкуренции.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Там, где поезд плох или дорог, место в машине стоит вашу долю бензина. Сеть густая во Франции, Испании, Польше, Бразилии и Турции.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "Место встречи выбирает водитель: проверьте, можно ли доехать туда на транспорте, особенно ночью.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Поездка на машине, часто дешевле, чем с Uber.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "Работает примерно в пятидесяти странах, цена видна до посадки. Во многих городах есть и самокаты с велосипедами.",
  // booking
  "Le catalogue le plus large en Europe.": "Самый большой каталог в Европе.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "Бесплатная отмена там обычное дело: можно держать номер, пока компания решает.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "Платить и снимать в валюте без комиссии с французского счёта.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "В зависимости от тарифа оплата и снятие за границей ничего не стоят — ни комиссии, ни фиксированных сборов. За две недели поездки разница с обычным банком оплачивает еду.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "Только для совершеннолетних, которые никогда не были клиентами BoursoBank. Размер бонуса и точные условия указаны на официальной странице акции и регулярно меняются: действуют именно они.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Дальние автобусы обеих Америк — с бронью из-за границы.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Многие компании Латинской Америки не принимают иностранные карты на своих сайтах. Busbud собирает их вместе и принимает вашу — не нужно ехать на автовокзал накануне.",
  // bykea
  "La moto-taxi au Pakistan.": "Мототакси в Пакистане.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Стоит малую долю цены машины и проскальзывает там, где всё стоит. Возит и посылки.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "Конкурент Uber в Испании и Латинской Америке.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Цена известна при заказе, а машины часто удобнее — даже в городах, где Uber редок.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "Европейские стоянки для автодомов с их услугами.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Слив, электричество, цена и максимальная высота указаны: никаких низких шлагбаумов по приезде.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "Главный сервис такси на Ближнем Востоке.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Куплен Uber, но остался отдельным: покрытие на местах лучше, и можно платить наличными.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "Общественный транспорт — как его знают местные.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "Какой выход из метро, в какой вагон сесть и сколько стоит поездка — примерно в сотне крупных городов.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Только крупные агломерации: в остальных местах выручит Moovit.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "Самый простой способ ездить по Брунею без машины.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "В стране почти нет ни общественного транспорта, ни международных сервисов такси. Dart объединяет такси и местных водителей, цена известна при заказе.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "Расписания почти всей Европы в одном приложении.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "Немецкая база охватывает поезда многих соседних стран вместе с региональными пересадками: так можно узнать, существует ли маршрут.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "Для фраз, когда перевод должен быть точным.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Отлично справляется с целыми предложениями: написать хозяину жилья, понять письмо, объяснить проблему в аптеке.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Языков меньше, чем в Google Переводчике; перевод по фото не читает ни греческий, ни кириллицу.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Доставка еды — от Великобритании до Персидского залива.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Хорошо работает в Великобритании, Ирландии, Бельгии, Эмиратах и Кувейте. Выручает в вечер приезда, когда выходить уже не хочется.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "Главный сервис такси в Китае, популярен и в Латинской Америке.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "В Китае есть английская версия, и приложение помогает понять водителя.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "В Китае своя версия — «DiDi Greater China». В Бразилии пользуйтесь 99 из той же группы.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "Лондон, Брюссель и Амстердам без аэропорта.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "Из центра в центр поезд выигрывает у самолёта, если считать дорогу в аэропорт. Продажи открываются за десять–одиннадцать месяцев, и дешёвые билеты быстро уходят.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "Если едете в Лондон, приходите за час — час с четвертью: турникеты закрываются за тридцать минут до отправления.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "Паромы Средиземного моря в одном сравнении.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Греческие, итальянские или турецкие — каждая компания продаёт сама по себе. Ferryhopper собирает их и показывает пересадки между островами.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "В высокий сезон популярные рейсы заполняются за несколько недель, особенно с машиной.",
  // flixbus
  "Le bus longue distance à petit prix.": "Дешёвые дальние автобусы.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "Часто гораздо дешевле поезда между теми же городами — ценой нескольких лишних часов.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "Крупный сервис доставки в Южной и Юго-Восточной Азии.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "В Куала-Лумпуре, Маниле, Тайбэе или Дакке возит далеко за пределы туристических районов и принимает иностранные карты.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Официальные такси и частные машины в одном приложении.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Удобно там, где по-прежнему правит уличное такси: официальный счётчик, и не нужно ловить машину.",
  // getir
  "Les courses livrées en quelques minutes.": "Продукты за несколько минут.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Вода, завтрак, что-нибудь на вечер: удобно в съёмном жилье, когда магазины рано закрываются.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Билеты и экскурсии, часто с отменой.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Избавляет от очередей в самых людных местах, а многие брони можно бесплатно отменить за 24 часа.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Сравните с официальной кассой: за удобство простых входных билетов иногда переплачивают.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Еда и продукты — от юга Европы до Африки.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "Есть и аптеки с супермаркетами, что выручает в воскресенье.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "Японское такси — без знания японского.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Работает почти по всей Японии и принимает иностранные карты: не нужно объяснять адрес и искать мелочь. Незаменимо после последнего поезда, около полуночи.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Индонезийский соперник Grab, часто дешевле.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "Они конкурируют в Индонезии и Сингапуре: сравнить цены — десять секунд.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "Офлайн-области — подготовьте до отъезда.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "Целую область можно скачать и пользоваться ею без сети, вместе с GPS. Сделайте это дома, по Wi-Fi.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "Мало полезны в Китае, а в Южной Корее до сих пор нет ни пеших, ни автомобильных маршрутов (декабрь 2026 г.): возьмите там местную карту.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "Язык офлайн и камера для меню.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Скачайте язык до отъезда — и перевод будет работать без сети. Сфотографированное меню или вывеска переводится сразу.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Мототакси и машины с ценой, известной заранее.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "О цене земиджана обычно договариваются на словах, и приезжий часто платит больше. Gozem показывает цену до поездки и сохраняет её запись.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "Покрытие зависит от города: проверьте свою остановку, прежде чем рассчитывать на него.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "Всё в одном для Юго-Восточной Азии.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Машина, мототакси, еда и оплата в одном приложении. Мотоцикл стоит малую долю цены машины и проходит сквозь пробки Бангкока и Джакарты.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Вегетарианская еда даже там, где с ней сложно.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Собирает вегетарианские и веганские места со всего мира, вплоть до маленьких закусочных, которых нет в больших приложениях.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Обмен жильём вместо оплаты отеля.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "Вы бесплатно живёте у того, кто поживёт у вас, — сразу или позже, за баллы. Подписка в 2026 году стоила 175 € в год.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "Нужно жильё, которое можно предложить, а для популярных мест — запас в несколько месяцев.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Хостелы — для компании с небольшим бюджетом.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Во многих есть отдельные комнаты на четверых или шестерых: цена общей спальни, уединение отеля.",
  // ifood
  "La livraison brésilienne.": "Доставка по-бразильски.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "Лидер рынка: и рестораны, и акции — там.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "Вы предлагаете цену, водитель соглашается или нет.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "Торг, но в приложении и без знания языка. Часто дешевле всех в Латинской Америке, Центральной Азии и Африке.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Где ночевать в автодоме на дорогах обеих Америк.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Дикие стоянки, кемпинги, вода и душевые — от тех, кто только что там был. Аналог park4night для Латинской Америки и Африки.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Офлайн-карты требуют подписки. Доверяйте самому свежему отзыву: некоторым записям несколько лет.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "Индийские поезда — с бронью заранее.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "Главные линии заполняются за несколько недель. Если бронировать самому, не будет ни очередей, ни посредников с комиссией.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "Для регистрации из-за границы нужны код из SMS и из письма и небольшой сбор: сделайте это до отъезда.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "Карта на метро, трамвай, автобус, фуникулёр и паром.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Без неё каждая поездка заметно дороже. Продаётся в автоматах на станциях за несколько евро, пополняется в приложении и годится на нескольких человек.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Купите её сразу в аэропорту. Она действует и на паромах через Босфор: это самая красивая переправа города, чуть дороже поездки в метро.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "Частный конкурент итальянских скоростных поездов.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Те же главные линии, что у Trenitalia, в то же время часто дешевле: сравните перед покупкой.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Бесплатные аудиогиды.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Тысячи маршрутов, записанных музеями и туристическими центрами: скачайте и слушайте на ходу.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "Качество сильно зависит от города: проверьте, прежде чем рассчитывать на него.",
  // kakao-t
  "Le taxi en Corée du Sud.": "Такси в Южной Корее.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "Приложение, которым корейцы пользуются по всей стране. У той же компании есть k.ride — для приезжих.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "Если карта не проходит, выберите оплату водителю напрямую. Uber в Сеуле тоже работает, но часто дороже.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "Карта, которая в Южной Корее действительно работает.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "Пересадки в метро, номера выходов и расписание автобусов с английским интерфейсом. В конце 2026 года иностранные карты там всё ещё не строили пешие маршруты.",
  // klook
  "Les billets et les pass de transport en Asie.": "Билеты и проездные в Азии.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Входные билеты, но главное — транспортные карты, SIM-карты и трансферы из аэропорта: часто дешевле, чем в кассе, и без очереди по прилёте.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "Сравните с GetYourGuide: каталоги и цены зависят от страны.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "Автобус с кондиционером между городами Ямайки.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Аренда машины дорогая, а движение левостороннее. Knutsford связывает Кингстон, Монтего-Бей, Очо-Риос и Негрил по расписанию, багаж — в отсеке.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Пешие и веломаршруты с голосовой навигацией.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Тропы, покрытие, реальный перепад высот: карты Европы очень подробны, а голос ведёт по грунтовке не хуже, чем по шоссе.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "Первый регион бесплатный; остальные, с их офлайн-картами, платные.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "Автобусы Джерси: расписание и билеты.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "Остров удобно объезжать на автобусе, а дневной проездной гораздо дешевле арендованной машины.",
  // lyft
  "L’autre VTC nord-américain.": "Второй североамериканский сервис такси.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Цены Uber и Lyft расходятся в зависимости от часа и района: сравнение занимает пятнадцать секунд и часто экономит несколько долларов.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "Самокаты, скутеры и такси в Турции.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "Вызывает официальное такси со счётчиком, как BiTaksi: с обоими приложениями шансов в час пик вдвое больше.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "Недорогие поездки — от Таджикистана до Индонезии.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "Есть в Душанбе и во множестве средних городов, о которых забывают большие приложения. Заказать можно без знания языка.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "Транспорт Люксембурга — бесплатный по всей стране.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Автобусы, трамваи и поезда бесплатны для всех, в том числе для гостей. Приложение лишь подсказывает, на чём и когда ехать.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "Первый класс и поездки за пределы страны платные.",
  // moovit
  "Les transports en commun, même loin des capitales.": "Общественный транспорт даже вдали от столиц.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Охватывает тысячи средних городов, которых нет в больших приложениях; расписания часто обновляют сами пассажиры.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "Карта, которой пользуются корейцы, с английской версией.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Маршруты пешком, на автобусе и метро там, где Google Maps пока неполны.",
  // navitime
  "Les trains japonais expliqués en anglais.": "Японские поезда — понятно и по-английски.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Показывает платформу и пересадку и говорит, входит ли поезд в Japan Rail Pass.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "Официальные оповещения Германии: непогода, паводки, происшествия.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "Выпускает федеральное ведомство гражданской защиты. Достаточно геолокации, чтобы получать предупреждения там, где вы находитесь, без учётной записи.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "eSIM для интернета, иногда дешевле Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "Пакет покупают до отъезда и включают сканированием кода. В зависимости от страны один может стоить вдвое дороже другого: сравните.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "Нужен совместимый телефон без привязки к оператору. eSIM даёт интернет, но не местный номер.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "Нидерландские поезда и доплата, о которой важно помнить.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "Сеть густая, поезда частые. Между Схипхолом и Роттердамом Intercity direct требует небольшой доплаты — гораздо меньше штрафа.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Автобусы между турецкими городами и внутренние рейсы.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "Автобусная сеть Турции отличная и недорогая, но каждая компания продаёт сама по себе. Obilet собирает их в одном поиске.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "Карта, которой в Гонконге платят за всё.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Метро, автобус, трамвай и паром, а ещё магазины и автоматы. Её можно добавить в телефон.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "Австрийские поезда и ночные поезда.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "Австрия вернула ночные поезда по всей Европе: минус ночь в отеле и минус один перелёт, бронируйте здесь.",
  // omio
  "Trains et bus européens, tous opérateurs.": "Европейские поезда и автобусы всех перевозчиков.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "В одном поиске сравнивает компании, которые иначе пришлось бы смотреть по одной.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "Карта всей страны в телефоне, без сети и регистрации.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Скачайте до отъезда — и она работает в самолёте и на дне долины. Ни рекламы, ни слежки: данные из OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Отзывов и часов работы меньше, чем в Google Maps: инструмент, чтобы ориентироваться, а не открывать новое.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "Переводчик, который хорошо знает корейский и японский.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Держит вежливый стиль, понимает меню и переводит его фото за секунду. В режиме беседы каждая половина экрана повёрнута к своему читателю.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Где ночевать в автодоме и где оставить машину на ночь.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Сотни тысяч мест от путешественников: вода, туалеты, тишина и то, что разрешено.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "Где-то стоянку терпят, но не везде и не круглый год: свежие комментарии важнее описания.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Мототакси и доставка в Непале и Бангладеш.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "В Катманду мотоцикл — самый быстрый способ пересечь город, а приложение избавляет от торга за каждую поездку.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "Названия гор — наведите телефон на горизонт.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Поднимите камеру, и у каждой вершины появятся имя и высота: именно это хочется знать на перевале.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "Бесплатная версия ограничена одним местом в день, без офлайн-карты.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "Доставка еды в испаноязычной Латинской Америке.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "От Буэнос-Айреса до Ла-Паса — приложение, которым рестораны действительно пользуются. Привозит и продукты, что удобно в квартире.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "Тук-туки Шри-Ланки с видимой ценой, а ещё машины.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "В Коломбо туристу часто называют цену в несколько раз выше местной. PickMe показывает свою до отправления, и для тук-туков тоже.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "Китайский словарь, который читает иероглифы.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "В Китае труднее всего не говорить, а читать. Нарисуйте иероглиф пальцем: Pleco покажет пиньинь и значение, полностью офлайн.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "Чтение через камеру — платная функция, оплачивается один раз.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "Бесплатный VPN без рекламы.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Полезен в Wi-Fi аэропорта или отеля и для доступа к своим сервисам из страны, где их блокируют. В бесплатной версии нет ни лимита данных, ни журнала активности.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Многие бесплатные VPN продают вашу историю; Proton живёт за счёт платных подписчиков. Некоторые страны ограничивают VPN: узнайте об этом до отъезда.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "Все расписания поездов Европы — офлайн.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Создано для проездных Interrail, но полезно и без них: расписания примерно тридцати стран можно посмотреть в поезде без связи.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "Индийские мототакси, чтобы объехать пробки.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "В городе мотоцикл гораздо быстрее машины и намного дешевле. У Rapido есть и рикши по указанной цене.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "Шлем пассажиру дают, но движение тяжёлое: лучше для коротких поездок. Мототакси разрешены не везде.",
  // rappi
  "Livraison et courses en Amérique latine.": "Доставка и покупки в Латинской Америке.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Рестораны, супермаркеты, аптеки, а в некоторых странах даже наличные — не нужно искать банкомат вечером.",
  // redbus
  "Les bus, en Inde et au-delà.": "Автобусы в Индии и не только.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Собирает сотни компаний и отзывы о состоянии автобусов — это важно, когда ехать двенадцать часов.",
  // renfe
  "Les trains espagnols, AVE compris.": "Испанские поезда, в том числе AVE.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "Вторая в мире сеть скоростных линий с действительно низкими ценами при ранней брони. Сравните с Ouigo и Iryo на тех же линиях.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "Тот же принцип, что у Wise, с отдельным счётом для каждой валюты.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Удобно отложить бюджет поездки и видеть, сколько осталось.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "На бесплатном тарифе снятие без комиссии — до 200 € или пяти снятий в месяц.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "Как добраться из А в Б любым способом.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Поезд, автобус, самолёт, паром и машина сразу, с временем в пути и примерной ценой — даже для маршрутов, о которых никто не думает.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "Цены ориентировочные: бронь оформляется у перевозчика.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "Общественные паромы Мальдив за несколько евро.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "Гидросамолёт на атолл стоит несколько сотен евро, общественный паром — обычно от двух до десяти. В RTL есть расписание и билеты.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "Они ходят не каждый день, а в пятницу утром — никогда: проверьте, прежде чем назначать даты.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "Мототакси Кампалы со шлемом и твёрдой ценой.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "Мотоцикл — часто единственный способ вовремя пересечь Кампалу. SafeBoda даёт пассажиру шлем, обучает водителей и заранее называет цену.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "Состояние дорог и оповещения в Исландии.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "Дорогу могут закрыть за несколько часов из-за ветра или снега, а на дорогах внутри острова — даже летом. Там же можно оставить свой маршрут для спасателей.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "Оповещения Японии о землетрясениях, цунами и тайфунах — на английском.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "Сейсмическое предупреждение приходит за несколько секунд до толчка: хватит, чтобы отойти от окна. Официальное туристическое приложение объясняет и что делать.",
  "Quinze langues, mais pas le français.": "Пятнадцать языков, но русского нет.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "eSIM: купите до отъезда, включите после посадки.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Вне пакета многие операторы до сих пор берут плату за мегабайт. eSIM стоит несколько евро за неделю — не нужно искать ни магазин, ни Wi-Fi.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "Нужен совместимый телефон без привязки к оператору. Оставьте свою SIM-карту активной для звонков и кодов из SMS.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "Поезда, автобусы, теплоходы и канатные дороги Швейцарии.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "Вся страна в одном расписании, и трёхминутные пересадки действительно работают. Там же продают билеты со скидкой: самый простой способ платить меньше.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "Ищите «куда угодно», и пусть решает цена.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "Если даты гибкие, это лучший способ найти недорогое направление, пока у компании нет чёткой идеи.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "Французские поезда и дешёвые билеты.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "Продажи открываются за несколько месяцев, и самые низкие цены уходят первыми. Скидочные карты быстро окупаются, иногда уже за две поездки туда и обратно.",
  // suica
  "La carte de transport, directement dans le téléphone.": "Транспортная карта прямо в телефоне.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Пополняется банковской картой, ею платят и в небольших магазинах, и в автоматах с напитками.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "На iPhone добавляется сразу. С Android, купленным не в Японии, лучше взять обычную карту на станции.",
  // swiggy
  "La livraison en Inde.": "Доставка еды в Индии.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Делит страну с Zomato: рестораны разные, сравнить стоит.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "Путеводитель, по которому японцы выбирают ресторан.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "Оценки строгие: выше 3,5 из 5 — уже отличное место. В карточках указан диапазон цен на обед и ужин.",
  // talabat
  "La livraison au Moyen-Orient.": "Доставка на Ближнем Востоке.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Еда, продукты и аптека — с ресторанами, которых больше нигде нет.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "Бронирование ресторанов, часто со скидкой.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Бронируйте из-за границы без звонка. Скидки от двадцати до пятидесяти процентов действуют в спокойные часы: в основном в обед.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "Билеты в музеи без очереди.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Саграда Фамилия, Колизей, Рейксмузеум: билет на определённое время покупают здесь и открывают в телефоне.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "В самые популярные места билеты заканчиваются за несколько дней: бронируйте рано.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "Непроданное за день — за треть цены.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Пекарни, магазины и рестораны дёшево отдают то, что не доживёт до утра: часто это полноценная еда за четыре–пять евро.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "Пакет — сюрприз, а забрать его нужно в указанный промежуток: бронируйте утром на вечер.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "Транспорт Вильнюса и крупных городов Литвы.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "Расписание автобусов и троллейбусов в Вильнюсе, Каунасе и Клайпеде. В Вильнюсе билет можно купить и в приложении, не ища киоск.",
  // trainline
  "Les trains britanniques et européens.": "Британские и европейские поезда.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "В Великобритании одна и та же поездка может стоить втрое дороже — смотря когда купить: приложение показывает самый дешёвый тариф дня.",
  // transit
  "Les transports en Amérique du Nord.": "Общественный транспорт в Северной Америке.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "Часто точнее официальных приложений перевозчиков, с реальным положением автобусов.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "Другая турецкая доставка, часто дешевле.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "Акции здесь не те, что в Yemeksepeti: с обоими приложениями вы экономите почти на каждом заказе.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "Итальянские поезда и нужный тип поезда.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "На Regionale та же поездка может быть на два часа дольше, чем на Frecciarossa, но втрое дешевле. Приложение ясно это показывает.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Прокомпостируйте билет Regionale до посадки — в автомате или в приложении: штраф выписывают сразу.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "Поезда Китая и рейсы по Азии — с бронью из-за границы.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Продаёт те же билеты, что и официальный китайский сайт, по вашему паспорту и иностранной карте, за небольшую комиссию.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "Билеты на китайские поезда появляются за пятнадцать дней до отправления и быстро уходят в праздники.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "Такси Улан-Батора без торга.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Там до сих пор ловят машину у дороги и договариваются о цене. UBCab называет тариф и записывает поездку.",
  // uber
  "La valeur sûre, là où elle existe.": "Надёжный выбор там, где он есть.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Цена известна заранее, поездка записана: это важно, когда не знаешь ни языка, ни дороги.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "В ряде стран его нет или он редок: проверьте заранее и держите в запасе местное приложение.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "Автомобильная навигация в объезд пробок.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Водители сообщают о происшествиях в реальном времени, и маршрут меняется раньше, чем вы встанете в пробку. Очень полезна в Италии и Латинской Америке.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "Китайский ключ ко всему: оплата, такси, бронь.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Многие магазины, музеи и очереди работают через его мини-программы.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "Иностранную карту добавляют после проверки личности: сделайте это до отъезда, а не у кассы ресторана.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Три слова для места без адреса.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "Мир разделён на квадраты со стороной три метра, у каждого — три слова: хватит, чтобы сказать водителю или спасателям, где вы, когда у улицы нет названия.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "Открытые точки Wi-Fi и пароли к ним.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Кафе, вокзалы, аэропорты — с паролями от других путешественников: хватит, чтобы дотянуть до SIM-карты.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "Офлайн-карта платная, а часть паролей устарела. В общественном Wi-Fi избегайте платежей.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "GPS-треки тех, кто уже там прошёл.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Там, где тропы не размечены, они ценнее карты. Особенно много их в Испании, Португалии и Латинской Америке.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "Чужой трек — не проверенный маршрут: читайте комментарии и смотрите на дату.",
  // wise
  "Payer et retirer au vrai taux de change.": "Платить и снимать по настоящему курсу.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "Комиссия видна сразу, а обычный банк добавляет 2–3 % и молчит. За две недели разница — десятки евро.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Всегда отказывайтесь от пересчёта, который предлагает банкомат или терминал («оплатить в своей валюте?»): там и прячется плохой курс.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Доставка — от Северной Европы до Кавказа.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Популярна в Хельсинки, Белграде и Тбилиси: рестораны, продукты и аптеки.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "Курс дня, даже без сети.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Помнит последний известный курс: хватит, чтобы проверить цену на рынке без связи.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "Сервис такси Центральной Азии и Кавказа.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "В Ташкенте, Самарканде, Бухаре, Алматы или Ереване цена видна до посадки, а заказать можно без знания местного языка.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Возьмите наличные: карту принимают не везде. Сервис российской группы «Яндекс».",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "Самая подробная карта Кавказа и Центральной Азии.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "В Тбилиси, Баку, Ташкенте или Алматы знает магазины, часы работы и маршрутки, которых нет на западных картах.",
  "Un service du groupe russe Yandex.": "Сервис российской группы «Яндекс».",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "Сервис такси, который прижился в африканских столицах.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Показывает цену до поездки, тогда как с уличным такси торгуются каждый раз.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "Покрытие быстро меняется от страны к стране: проверьте свой город и держите наличные на такси.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "Такси и доставка родом из Алжира.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "Приложение, которым пользуются жители Алжира, с ценой, известной до поездки. Есть также в Марокко, Тунисе и Сенегале.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "Машины Кигали по известной заранее цене.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "Тариф виден до поездки, а платят с телефона: торговаться больше не о чем.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "Мотоциклов там мало: на улице договоритесь о цене, прежде чем садиться.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "Турецкая классика доставки еды.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Есть рестораны, которых нет в других приложениях, даже в средних городах.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "Рестораны Индии с оценками тех, кто там ест.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Много свежих отзывов, доставка и различие между вегетарианским и «pure veg», которое в Индии очень важно.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Реферальная ссылка: бонус для вас и для Tripora, когда счёт действительно открыт, по условиям текущей акции. Прямая ссылка — рядом.",
};
