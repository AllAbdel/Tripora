/**
 * Les applications utiles en chinois : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-zh.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google 翻译",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "提前预订亚洲的巴士、火车和渡轮。",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "在东南亚，座位往往在窗口用现金出售。提前买好，就不会到了车站才发现已经满座。",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "中亚和高加索地区的首选地图。",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "完全离线可用，连全球地图在当地漏掉的商店、楼层和楼宇入口都有。",
  // 99
  "Le VTC brésilien.": "巴西的打车应用。",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "在巴西往往比 Uber 便宜，还收现金。",
  // agoda
  "Souvent le plus fourni en Asie.": "在亚洲往往房源最多。",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "各国的房源并不一样：别处找不到的酒店会出现在这里，有时还更便宜。",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "装两个平台来比价，不要只信一个。",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "提供区域套餐的流量 eSIM。",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "旅行经过好几个国家时很有用：一个“欧洲”或“亚洲”套餐，就不用每过一次边境再买一张。价格差别很大，记得和 Saily、Nomad 比一比。",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "一整套住处，可以做饭，也可以好好休息。",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "几个人住一周，有厨房省下的钱往往比和酒店的差价还多。",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "看含清洁费和服务费的总价：房源的排序会完全不同。",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "瑞士官方警报，包括山区。",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "由联邦民防局发布。在瑞士，对旅行者最重要的警报往往是天气或雪崩。",
  // alipay
  "Payer en Chine sans compte chinois.": "没有中国账户，也能在中国付款。",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "现金几乎消失，外国银行卡也不好用。支付宝接受访客的国际卡，从出租车到茶馆都行。",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "出发前带着护照设置好：验证有时要一天。",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "刚走回来的人告诉你的徒步路线。",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "路线、爬升和路况一目了然。下载好地图，在山里就不用依赖信号。",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "离线地图属于付费版：用免费版的话，出门前先把路线准备好。",
  // amap
  "La carte qui fonctionne en Chine.": "在中国好用的地图。",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Google 地图在那里用不了。高德地图有英文界面，还能查公共交通路线。",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "美国的火车，包括观景线路。",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "在波士顿和华盛顿之间，火车胜过汽车和飞机。西部的长途线路本身就是一趟旅行，要提前几个月预订。",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "免费向法国外交部登记行程。",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "当地发生危机时，外交部知道你在那里，也能联系到你。出发前花五分钟，之后什么都不用做。",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "仅限法国公民。中国公民可以使用外交部的“中国领事”APP。",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "不用讲价的伊斯坦布尔出租车。",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "叫来的是正规出租车，打表计费，行程有记录：不再有专门开给游客的价。",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "长途拼车，往往便宜得无可匹敌。",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "在火车不便或昂贵的地方，车上一个座位只要分摊油费。法国、西班牙、波兰、巴西和土耳其的网络很密。",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "会合地点由司机决定：先确认能不能坐公共交通到那里，尤其是晚上。",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "叫一辆车，往往比 Uber 便宜。",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "在大约五十个国家可用，上车前就知道价格。很多城市还有滑板车和自行车。",
  // booking
  "Le catalogue le plus large en Europe.": "欧洲房源最多的平台。",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "免费取消很常见：可以先订下房间，等大家慢慢决定。",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "用法国账户在国外付款和取现，不收手续费。",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "视套餐而定，在国外付款和取现都不花钱：没有佣金，也没有固定费用。旅行两周，和普通银行相比省下的钱就够吃饭了。",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "仅限从未是 BoursoBank 客户的成年人。奖励金额和具体条件写在官方活动页面上，并会定期变动：以官方页面为准。",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "美洲的长途巴士，在国外就能预订。",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "拉丁美洲很多公司的网站不收外国卡。Busbud 把它们汇集在一起，也接受你的卡，不用提前一天跑去车站。",
  // bykea
  "La moto-taxi au Pakistan.": "巴基斯坦的摩托车出租。",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "价格只有汽车的一小部分，堵得动不了时也能穿过去。还能送东西。",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "Uber 在西班牙和拉丁美洲的对手。",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "预订时就定好价格，车往往更舒适，在 Uber 很少的城市也能用。",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "欧洲的房车营位及其设施。",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "排污、电源、价格和限高都写清楚了：不会到了才发现栏杆太低。",
  // careem
  "Le VTC de référence au Moyen-Orient.": "中东首选的打车应用。",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "被 Uber 收购但仍独立运营，当地覆盖更好，也收现金。",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "像当地人一样坐公共交通。",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "从哪个地铁口出、坐哪节车厢、票价多少，约一百个大城市都有。",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "只覆盖大城市：其他地方就交给 Moovit。",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "没有车时游文莱最简单的办法。",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "这个国家几乎没有公共交通，也几乎没有国际打车应用。Dart 汇集了出租车和当地司机，预订时就谈定价格。",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "几乎整个欧洲的时刻表，一个应用就够。",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "德国的数据库包含许多邻国的火车和区域换乘：想知道一条路线是否存在，就查它。",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "需要译得准确的句子，就用它。",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "擅长整句翻译：给房东写信、看懂邮件、在药店说明问题。",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "语言比 Google 翻译少；拍照翻译读不了希腊字母和西里尔字母。",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "从英国到海湾地区的外卖。",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "在英国、爱尔兰、比利时、阿联酋和科威特很普及。抵达当晚谁都不想再出门时很方便。",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "中国最大的打车应用，在拉丁美洲也很常见。",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "在中国有英文版，还能帮你和司机沟通。",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "中国有专门的版本“DiDi Greater China”。在巴西请用同一集团的 99。",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "不用去机场，直达伦敦、布鲁塞尔和阿姆斯特丹。",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "从市中心到市中心，算上去机场的时间，火车比飞机快。车票提前十到十一个月开售，便宜票很快卖完。",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "去伦敦要提前一小时到一小时一刻钟到：闸机在发车前三十分钟关闭。",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "在一个地方比较地中海的渡轮。",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "希腊、意大利和土耳其的船公司各卖各的。Ferryhopper 把它们汇集起来，还显示岛屿之间的换乘。",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "旺季时热门航线几周前就满了，带车的更是如此。",
  // flixbus
  "Le bus longue distance à petit prix.": "便宜的长途巴士。",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "同样的两座城市之间，往往比火车便宜得多，只是多花几个小时。",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "南亚和东南亚的大型外卖应用。",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "在吉隆坡、马尼拉、台北和达卡，送餐范围远远超出游客区，也接受外国卡。",
  // free-now
  "Taxis officiels et VTC dans une même application.": "正规出租车和专车，一个应用搞定。",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "在街头出租车仍占主流的地方很实用：不用招手，照样按正规计价器收费。",
  // getir
  "Les courses livrées en quelques minutes.": "几分钟就送到的日用杂货。",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "水、早餐、晚上临时要用的东西：租房住、商店又关得早时很方便。",
  // getyourguide
  "Billets et visites, souvent annulables.": "门票和导览，往往可以取消。",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "热门景点不用排队，很多预订在 24 小时前都能免费取消。",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "和官方售票处比一比：单纯的门票，图方便有时要多花不少钱。",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "从南欧到非洲，送餐也送杂货。",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "药店和超市也有，星期天能救急。",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "不会日语也能叫的日本出租车。",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "几乎覆盖全日本，也接受外国卡：不用解释地址，也不用找零钱。末班车过后的午夜前后特别有用。",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Grab 的印尼对手，往往更便宜。",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "两家在印度尼西亚和新加坡竞争：比价只要十秒。",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "离线区域，出发前先准备好。",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "整片区域都能下载，没有网络也能用，包括 GPS。在家连着 Wi-Fi 下好。",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "在中国用处不大，在韩国仍没有步行和驾车路线（2026 年 12 月）：到那里请用当地地图。",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "离线语言包，还能用相机看菜单。",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "出发前下载语言包，没有网络也能翻译。拍下菜单或招牌，马上就有译文。",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "摩托车出租和汽车，价格事先标明。",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "坐“泽米让”通常靠口头讲价，外地人往往付得更多。Gozem 在出发前显示价格，还保留行程记录。",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "各城市的覆盖情况不同：指望它之前，先查查你要去的地方。",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "东南亚的全能应用。",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "汽车、摩托车出租、外卖和支付都在一个应用里。摩托车只要汽车价格的一小部分，还能穿过曼谷和雅加达的堵车。",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "在不容易的地方也能吃素。",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "收录全世界的素食和纯素餐馆，连大应用忽略的小食堂也有。",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "换房住，不用付酒店钱。",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "你免费住进别人家，对方也来住你家，可以同时，也可以用积分以后再住。2026 年的年费是 175 €。",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "你得有房子可以提供，热门目的地要提前几个月安排。",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "预算不多的一群人，就选青年旅舍。",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "很多都有四人或六人的独立房间：床位的价格，酒店的私密。",
  // ifood
  "La livraison brésilienne.": "巴西式外卖。",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "市场上的老大：餐馆和优惠都在那里。",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "你出价，司机决定接不接受。",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "在应用里讲价，不会当地语言也行。在拉丁美洲、中亚和非洲往往最便宜。",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "在美洲的公路上，房车过夜的地方。",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "野外营地、露营地、取水点和淋浴，由刚经过的人标注。相当于拉丁美洲和非洲的 park4night。",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "离线地图需要订阅。以最新的评价为准：有些信息已经好几年了。",
  // irctc
  "Les trains indiens, réservés à l’avance.": "提前预订印度的火车。",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "主要线路提前几周就满了。自己订票，就不用排队，也不用付佣金给中间人。",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "在国外注册需要短信和邮件验证码，还有一小笔费用：出发前就办好。",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "地铁、电车、公交、缆索铁路和渡轮都能刷的卡。",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "没有它，每一程都明显更贵。在车站的机器上花几欧元就能买到，在应用里充值，几个人可以共用一张。",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "一到机场就买。博斯普鲁斯海峡的渡轮也能用：全城最美的一段水路，只比坐地铁贵一点点。",
  // italo
  "Le concurrent privé des trains rapides italiens.": "意大利高速列车的民营对手。",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "和 Trenitalia 跑同样的主要线路，同一时段往往更便宜：买票前把两家比一比。",
  // izi-travel
  "Des visites guidées audio, gratuites.": "免费的语音导览。",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "博物馆和旅游局录制的几千条路线，下载后边走边听。",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "各城市的质量差别很大：指望它之前先看看。",
  // kakao-t
  "Le taxi en Corée du Sud.": "韩国的出租车。",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "韩国人在全国都用的应用。同一家公司还有专为访客设计的 k.ride。",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "如果卡刷不了，就选择直接付给司机。Uber 在首尔也能用，往往更贵。",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "在韩国真正好用的地图。",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "地铁换乘、编号出口和公交时刻，有英文界面。直到 2026 年底，外国地图在那里仍然没有步行路线。",
  // klook
  "Les billets et les pass de transport en Asie.": "亚洲的门票和交通票券。",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "有门票，更有交通卡、SIM 卡和机场接送，往往比窗口便宜，到了也不用排队。",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "和 GetYourGuide 比一比：各国的产品和价格都不一样。",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "连接牙买加各城市的空调大巴。",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "租车很贵，而且靠左行驶。Knutsford 按固定时刻往返金斯敦、蒙特哥贝、奥乔里奥斯和内格里尔，行李放在行李舱。",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "有语音导航的徒步和骑行路线。",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "小径、路面、真实爬升：欧洲的地图非常细致，语音导航在土路上和公路上一样好用。",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "第一个区域免费；之后的区域和离线地图要付费。",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "泽西岛的公交时刻和车票。",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "坐公交游全岛很方便，一日票比租车便宜得多。",
  // lyft
  "L’autre VTC nord-américain.": "北美的另一个打车应用。",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Uber 和 Lyft 的价格随时段和街区变化：花十五秒比一比，往往能省好几美元。",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "土耳其的滑板车、小摩托和出租车。",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "和 BiTaksi 一样叫来打表的正规出租车：两个都装，高峰时叫到车的机会翻倍。",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "从塔吉克斯坦到印度尼西亚的低价打车。",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "在杜尚别和许多被大应用遗忘的中等城市都能用。不会当地语言也能叫车。",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "全国免费的卢森堡公共交通。",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "公交、电车和火车对所有人免费，包括访客。应用只用来查该坐什么、什么时候坐。",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "一等座和出境的路程不免费。",
  // moovit
  "Les transports en commun, même loin des capitales.": "远离首都也能用的公共交通导航。",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "覆盖大应用忽略的几千座中等城市，时刻往往由乘客自己更新。",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "韩国人用的地图，也有英文版。",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "在 Google 地图仍不完整的地方，提供步行、公交和地铁路线。",
  // navitime
  "Les trains japonais expliqués en anglais.": "用英文讲清楚的日本铁路。",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "告诉你站台和换乘，还说明这趟车能不能用日本铁路通票。",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "德国官方警报：恶劣天气、洪水、突发事件。",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "由联邦民防局发布。打开定位就行，不用注册，也能收到你所在地的警报。",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "有时比 Airalo 便宜的流量 eSIM。",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "出发前买好，扫码启用。不同国家的价格有时相差一倍，记得比较。",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "需要兼容且无锁的手机。eSIM 只提供流量，没有当地号码。",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "荷兰的火车，还有别忘了的附加费。",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "线路密，班次多。在史基浦和鹿特丹之间，坐 Intercity direct 要付一小笔附加费，比罚款便宜得多。",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "土耳其的城际巴士和国内航班。",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "土耳其的巴士网又好又便宜，但各家公司各卖各的。Obilet 一次搜索就能看全。",
  // octopus
  "La carte qui paie tout à Hong Kong.": "在香港什么都能付的卡。",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "地铁、巴士、电车和渡轮，便利店和自动售货机也行。还能加到手机里。",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "奥地利火车和夜班火车。",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "奥地利让夜班火车重新跑遍欧洲：省一晚酒店，少坐一趟飞机，在这里预订。",
  // omio
  "Trains et bus européens, tous opérateurs.": "欧洲各家公司的火车和巴士。",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "一次搜索就能比较，不用一家一家去查。",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "整个国家的地图装进手机，不用网络，也不用账户。",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "出发前下载，在飞机上、在山谷深处都能用。没有广告，也没有追踪：数据来自 OpenStreetMap。",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "评价和营业时间比 Google 地图少：它是用来认路的，不是用来发现新地方的。",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "擅长韩语和日语的翻译应用。",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "能保持敬语，看得懂菜单，一秒就能翻译菜单照片。在对话模式下，屏幕的两半各自朝向读的人。",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "房车在哪里过夜，晚上车停在哪里。",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "旅行者标注的几十万个地点，写明有没有水和厕所、安不安静、允许做什么。",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "被默许的地方，并不是处处如此，也不是全年如此：最新的评论比说明更可靠。",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "尼泊尔和孟加拉国的摩托车出租和配送。",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "在加德满都，摩托车是穿过城市最快的方式，用应用就不用每次讲价。",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "把手机对准天际线，就知道山的名字。",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "举起相机，每座山峰都会显示名字和海拔：在山口上想知道的正是这个。",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "免费版每天只限一个地点，没有离线地图。",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "拉丁美洲西班牙语国家的外卖。",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "从布宜诺斯艾利斯到拉巴斯，餐馆真正在用的应用。还送日用杂货，住公寓时很方便。",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "斯里兰卡的嘟嘟车，价格看得见，也有汽车。",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "在科伦坡，司机对游客报的价往往是当地价的好几倍。PickMe 出发前就显示价格，嘟嘟车也一样。",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "能认字的中文词典。",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "在中国，最难的不是说，而是读。用手指写下一个字，Pleco 就给出拼音和意思，完全离线。",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "用相机认字是付费功能，只需购买一次。",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "没有广告的免费 VPN。",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "在机场或酒店的 Wi-Fi 上很有用，也能让你在屏蔽某些服务的国家继续使用它们。免费版不限流量，也不记录活动。",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "很多免费 VPN 会转卖你的记录；Proton 靠付费用户维持。有些国家限制 VPN：出发前先了解清楚。",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "全欧洲的火车时刻，离线可查。",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "为 Interrail 通票而做，没有通票也有用：约三十个国家的时刻，在没有信号的火车上也能查。",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "穿过堵车的印度摩托车出租。",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "在城里，摩托车比汽车快得多，也便宜得多。Rapido 还有明码标价的三轮车。",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "会给乘客头盔，但路况很乱：适合短途。并不是所有地方都允许摩托车出租。",
  // rappi
  "Livraison et courses en Amérique latine.": "拉丁美洲的配送和代购。",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "餐馆、超市、药店，在有些国家连现金都能送，晚上不用找取款机。",
  // redbus
  "Les bus, en Inde et au-delà.": "印度及其他国家的巴士。",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "汇集几百家公司和对车况的评价，坐十二个小时的车，这很重要。",
  // renfe
  "Les trains espagnols, AVE compris.": "西班牙火车，包括 AVE。",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "世界第二大高铁网，早订票价真的很低。同样的线路可以和 Ouigo、Iryo 比一比。",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "和 Wise 一样的思路，每种货币有单独的子账户。",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "方便把旅行预算单独放好，看还剩多少。",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "免费套餐每月取现 200 € 以内或五次以内不收手续费。",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "从 A 到 B，所有走法都有。",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "火车、巴士、飞机、渡轮和汽车一次看全，附上时间和大致价格，连没人想到的路线也有。",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "价格仅供参考：预订要在运营公司办理。",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "马尔代夫的公共渡轮，只要几欧元。",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "去环礁的水上飞机要几百欧元，公共渡轮多半只要两到十欧元。RTL 提供时刻和船票。",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "不是每天都开，星期五上午更是从不开船：定日期前先查清楚。",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "坎帕拉的摩托车出租，有头盔，有定价。",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "想准时穿过坎帕拉，往往只能坐摩托车。SafeBoda 给乘客头盔，培训司机，并提前定好价格。",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "冰岛的路况和警报。",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "因为风或雪，一条路几小时内就可能封闭，内陆的土路连夏天也会这样。你还可以留下行程，方便救援人员。",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "日本的地震、海啸和台风警报，有中文。",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "地震警报在摇晃前几秒钟送到：足够你离开窗边。这款官方旅游应用还会告诉你该怎么做。",
  "Quinze langues, mais pas le français.": "支持十五种语言，包括中文。",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "出发前买好，落地就能用的 eSIM。",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "没有套餐时，很多运营商仍按兆收费。一张 eSIM 一周只要几欧元，不用找商店，也不用找 Wi-Fi。",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "需要兼容且无锁的手机。保留你自己的 SIM 卡，用来打电话和收短信验证码。",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "瑞士的火车、巴士、游船和缆车。",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "全国都在一张时刻表里，三分钟的换乘真的赶得上。折扣票也在这里买：这是最简单的省钱办法。",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "搜索“任何地方”，让价格来决定。",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "日期灵活、大家又没有固定想法时，这是找到便宜目的地的最好办法。",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "法国的火车和低价票。",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "提前几个月开售，最便宜的票最先卖完。优惠卡很快就能回本，有时往返两次就够了。",
  // suica
  "La carte de transport, directement dans le téléphone.": "直接放进手机的交通卡。",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "用银行卡充值，在便利店和饮料自动售货机也能付款。",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "在 iPhone 上可以直接添加。如果是在日本以外买的 Android 手机，最好在车站买实体卡。",
  // swiggy
  "La livraison en Inde.": "印度的外卖。",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "和 Zomato 平分印度市场：餐馆不同，值得比一比。",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "日本人挑餐馆用的指南。",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "评分很严：满分 5 分，超过 3.5 分就是非常好的店。页面上还有午餐和晚餐的价位。",
  // talabat
  "La livraison au Moyen-Orient.": "中东的外卖。",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "送餐、买菜和买药都行，还有别处找不到的餐馆。",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "预订餐馆，往往还有折扣。",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "在国外不用打电话就能订位。百分之二十到五十的折扣针对空闲时段：主要是午餐。",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "博物馆门票，不用排队。",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "圣家堂、罗马斗兽场、荷兰国家博物馆：定时门票在这里买，在手机上打开。",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "最热门的地方提前几天就售罄：早点订。",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "当天没卖完的食物，三分之一的价格。",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "面包店、食品店和餐馆把留不到明天的东西便宜卖掉：往往四五欧元就是一顿像样的饭。",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "里面是什么要打开才知道，还要在规定时段去取：早上订，晚上取。",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "维尔纽斯和立陶宛各大城市的公共交通。",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "维尔纽斯、考纳斯和克莱佩达的公交和无轨电车时刻。在维尔纽斯还能在应用里买票，不用找售票亭。",
  // trainline
  "Les trains britanniques et européens.": "英国和欧洲的火车。",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "在英国，同一段路程的票价随购买时间可以差三倍：应用会显示当天最便宜的票价。",
  // transit
  "Les transports en Amérique du Nord.": "北美的公共交通。",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "显示公交车的真实位置，往往比官方应用更准。",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "土耳其的另一个外卖应用，往往更便宜。",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "它的优惠和 Yemeksepeti 不一样：两个都装，几乎每一单都能省钱。",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "意大利的火车，以及该选哪种车。",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "同样的路程，Regionale 可能比 Frecciarossa 多花两个小时，价格却只有三分之一。应用里看得很清楚。",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "上车前要在机器上或应用里给 Regionale 车票打票：否则当场罚款。",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "在国外就能订中国火车票和亚洲机票。",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "卖的票和中国官方网站一样，用你的护照和外国卡就能买，只收一点手续费。",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "中国火车票提前十五天开售，节假日很快卖完。",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "乌兰巴托的出租车，不用讲价。",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "在路边拦车至今仍很常见，价格要谈。UBCab 会报出车费并记录行程。",
  // uber
  "La valeur sûre, là où elle existe.": "在有它的地方，这是稳妥的选择。",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "价格事先标明，行程有记录：语言不通、路也不熟时，这才是最重要的。",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "在好几个国家没有或很少见：指望它之前先查一查，并备一个当地的应用。",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "避开堵车的驾车导航。",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "司机实时上报路况，还没堵上，路线就已经改了。在意大利和拉丁美洲非常有用。",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "中国的万能钥匙：付款、叫车、预订。",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "很多商店、博物馆和排队叫号都用它的小程序。",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "外国卡要先验证身份才能添加：出发前就办好，别等到餐馆结账时。",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "用三个词说明一个没有地址的地方。",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "全世界被分成三米见方的格子，每格有三个词：街道没有名字时，也能告诉司机或救援人员你在哪里。",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "开放的 Wi-Fi 和密码。",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "咖啡馆、车站、机场，附上其他旅行者分享的密码：够你撑到买到 SIM 卡。",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "离线地图要付费，有些密码已经过期。在公共 Wi-Fi 上不要付款。",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "走过的人留下的 GPS 轨迹。",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "在没有路标的地方，它比地图更管用。西班牙、葡萄牙和拉丁美洲的内容非常丰富。",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "分享的轨迹不是经过核实的路线：看看评论和日期。",
  // wise
  "Payer et retirer au vrai taux de change.": "按真实汇率付款和取现。",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "手续费明明白白，而普通银行会不声不响地加收 2% 到 3%。两周下来，差额有几十欧元。",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "取款机或刷卡机提出换算时（“用本国货币支付？”），一律拒绝：糟糕的汇率就藏在那里。",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "从北欧到高加索的外卖。",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "在赫尔辛基、贝尔格莱德和第比利斯很普及，有餐馆、杂货和药店。",
  // xe-currency
  "Le taux du jour, même sans réseau.": "没有网络也能查当天汇率。",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "它会记住最近一次的汇率：在市场上没有网络也能核对价格。",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "中亚和高加索的打车应用。",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "在塔什干、撒马尔罕、布哈拉、阿拉木图和埃里温，上车前就能看到价格，不会当地语言也能叫车。",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "带上现金：不是处处都能刷卡。这是俄罗斯 Yandex 集团的服务。",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "高加索和中亚最详细的地图。",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "在第比利斯、巴库、塔什干和阿拉木图，它知道西方地图漏掉的商店、营业时间和小巴路线。",
  "Un service du groupe russe Yandex.": "这是俄罗斯 Yandex 集团的服务。",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "在非洲各国首都很普及的打车应用。",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "出发前就显示价格，而街头出租车每次都要讲价。",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "各国的覆盖情况变化很快：先查你要去的城市，并留些现金坐出租车。",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "诞生于阿尔及利亚的打车和外卖应用。",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "阿尔及尔人出行用的应用，出发前就知道价格。在摩洛哥、突尼斯和塞内加尔也有。",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "基加利的汽车，价格事先知道。",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "出发前显示车费，用手机支付：再也不用讲价。",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "那里摩托车很少：在街上，上车前先谈好价格。",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "土耳其老牌外卖应用。",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "有别的应用没有的餐馆，中等城市也有。",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "由食客打分的印度餐馆。",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "评价多而且新，能送餐，还区分素食和“pure veg”，这在印度非常重要。",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "推荐链接：账户真正开通后，按当前活动，你和 Tripora 都会得到奖励。直接链接就在旁边。",
};
