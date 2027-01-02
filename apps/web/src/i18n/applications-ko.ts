/**
 * Les applications utiles en coréen : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-ko.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google 번역",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "아시아의 버스, 기차, 페리를 미리 예약해요.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "동남아시아에서는 좌석을 창구에서 현금으로 파는 경우가 많아요. 미리 사 두면 이미 만석인 터미널에 도착할 일이 없어요.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "중앙아시아와 캅카스에서 기준이 되는 지도.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "완전히 오프라인으로 작동하고, 세계 지도 앱이 놓치는 가게와 층, 건물 입구까지 알아요.",
  // 99
  "Le VTC brésilien.": "브라질의 차량 호출 앱.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "브라질에서는 Uber보다 싼 경우가 많고 현금도 받아요.",
  // agoda
  "Souvent le plus fourni en Asie.": "아시아에서 선택지가 가장 많은 편이에요.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "나라마다 목록이 달라요. 다른 곳에 없는 호텔이 여기에 있고, 가끔은 더 싸요.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "하나만 믿지 말고 두 곳을 설치해 비교하세요.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "지역 요금제도 있는 데이터용 eSIM.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "여러 나라를 지나는 여행에 좋아요. ‘유럽’이나 ‘아시아’ 요금제면 국경마다 새로 살 필요가 없어요. 가격 차이가 크니 Saily, Nomad와 비교하세요.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "요리하고 쉴 수 있는 집 한 채.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "여럿이 일주일을 보내면 주방 덕분에 호텔과의 가격 차이보다 더 많이 아끼는 경우가 많아요.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "청소비와 서비스 수수료를 더한 총액을 보세요. 숙소 순위가 완전히 달라져요.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "산악 지역까지 포함한 스위스 공식 경보.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "연방 국민보호청이 만들어요. 스위스에서 여행자에게 중요한 경보는 대개 날씨나 눈사태예요.",
  // alipay
  "Payer en Chine sans compte chinois.": "중국 계좌 없이 중국에서 결제해요.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "현금은 거의 사라졌고 외국 카드는 잘 안 돼요. Alipay는 택시부터 찻집까지 방문객의 해외 카드를 받아요.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "출발 전에 여권을 준비해 설정하세요. 확인에 하루가 걸리기도 해요.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "막 다녀온 사람들이 알려 주는 등산로.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "경로, 고도 차, 길 상태를 볼 수 있어요. 지도를 내려받아 두면 산에서 통신망에 기대지 않아도 돼요.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "오프라인 지도는 유료 버전에 있어요. 무료 버전이라면 나서기 전에 미리 준비하세요.",
  // amap
  "La carte qui fonctionne en Chine.": "중국에서 작동하는 지도.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "중국에서는 Google 지도를 쓸 수 없어요. Amap은 영어 화면이 있고 대중교통 경로도 알려 줘요.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "경치 좋은 노선까지, 미국의 기차.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "보스턴과 워싱턴 사이에서는 기차가 자동차와 비행기를 이겨요. 서부의 긴 노선은 그 자체로 여행이니 몇 달 전에 예약하세요.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "프랑스 외교부에 무료로 여행을 알려요.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "그 나라에 위기가 생기면 외교부가 내가 거기 있는 걸 알고 연락할 수 있어요. 출발 전 오 분이면 끝이에요.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "프랑스 국적자만 쓸 수 있어요. 한국에는 외교부의 해외안전여행 앱과 동행서비스가 있어요.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "흥정 없는 이스탄불 택시.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "미터기를 켜고 이동 기록을 남기는 공식 택시를 불러요. 관광객에게 부르는 값은 이제 없어요.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "장거리 카풀, 가격으로는 이기기 힘들어요.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "기차가 불편하거나 비싼 곳에서는 차 한 자리가 기름값을 나눈 만큼만 들어요. 프랑스, 스페인, 폴란드, 브라질, 튀르키예에 특히 많아요.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "만나는 곳은 운전자가 정해요. 특히 밤에는 대중교통으로 갈 수 있는지 확인하세요.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Uber보다 싼 경우가 많은 차량 호출.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "약 오십 개 나라에서 쓸 수 있고, 타기 전에 요금을 알 수 있어요. 많은 도시에서 킥보드와 자전거도 빌려줘요.",
  // booking
  "Le catalogue le plus large en Europe.": "유럽에서 숙소가 가장 많아요.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "무료 취소가 흔해서, 일행이 정하는 동안 방을 잡아 둘 수 있어요.",
  // boursobank
  "Payer en devise sans frais, depuis un compte français.": "프랑스 계좌로 외화 결제를 수수료 없이.",
  "Les paiements par carte en devise ne coûtent rien. Hors zone euro, les cartes gratuites donnent droit à un ou trois retraits sans frais par mois ; les suivants coûtent 1,69 % du montant.": "외화 카드 결제에는 비용이 들지 않아요. 유로존 밖에서는 무료 카드로 한 달에 한 번 또는 세 번까지 수수료 없이 인출할 수 있고, 그다음부터는 금액의 1.69%가 들어요.",
  "La carte Ultim coûte 9 € pour chaque mois sans paiement. La prime est réservée aux personnes majeures qui n’ont jamais été clientes de BoursoBank ; montant et conditions exactes sont sur la page officielle, qui fait foi.": "Ultim 카드는 결제를 한 번도 하지 않은 달마다 9 €가 들어요. 혜택은 BoursoBank 고객이었던 적이 없는 성인만 받을 수 있어요. 금액과 정확한 조건은 공식 페이지에 있고, 그 내용이 기준이에요.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "아메리카 대륙의 장거리 버스를 해외에서 예약해요.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "중남미 버스 회사는 자사 사이트에서 외국 카드를 받지 않는 곳이 많아요. Busbud는 이들을 모아 놓고 내 카드도 받아서, 전날 터미널에 갈 필요가 없어요.",
  // bykea
  "La moto-taxi au Pakistan.": "파키스탄의 오토바이 택시.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "자동차보다 훨씬 싸고, 길이 꽉 막혀도 빠져나가요. 물건도 배달해 줘요.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "스페인과 중남미에서 Uber의 경쟁자.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "요금은 예약할 때 정해지고 차는 더 편한 경우가 많아요. Uber가 드문 도시에서도 쓸 수 있어요.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "유럽의 캠핑카 주차장과 편의 시설.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "오수 처리, 전기, 요금, 최대 높이가 나와 있어요. 도착해서야 낮은 차단기를 발견할 일이 없어요.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "중동의 대표 차량 호출 앱.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Uber가 인수했지만 따로 운영돼요. 현지에서 더 잘 잡히고 현금도 받아요.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "현지인처럼 알려 주는 대중교통.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "어느 지하철 출구로 나갈지, 어느 칸에 탈지, 요금은 얼마인지 약 백 개 대도시에서 알려 줘요.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "대도시권만 지원해요. 다른 곳에서는 Moovit를 쓰세요.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "차 없이 브루나이를 다니는 가장 쉬운 방법.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "대중교통도, 국제적인 차량 호출 앱도 거의 없는 나라예요. Dart는 택시와 현지 기사를 모아 예약할 때 정해진 요금으로 불러 줘요.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "거의 모든 유럽 기차 시간표를 한 앱에서.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "독일 데이터베이스에는 지역 환승까지 포함해 여러 이웃 나라의 기차가 들어 있어요. 어떤 노선이 있는지 알아볼 때 써요.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "번역이 정확해야 하는 문장에.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "긴 문장에 강해요. 숙소 주인에게 글을 쓰거나 이메일을 이해하거나 약국에서 증상을 설명할 때 좋아요.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Google 번역보다 언어가 적고, 사진 번역은 그리스 문자와 키릴 문자를 읽지 못해요.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "영국부터 걸프 지역까지, 음식 배달.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "영국, 아일랜드, 벨기에, 아랍에미리트, 쿠웨이트에서 널리 쓰여요. 다시 나가기 싫은 도착 첫날 저녁에 좋아요.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "중국 1위, 중남미에서도 인기 있는 차량 호출 앱.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "중국에서는 영어로 쓸 수 있고 기사와 말이 통하게 도와줘요.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "중국에는 전용 앱 ‘DiDi Greater China’가 있어요. 브라질에서는 같은 그룹의 99를 쓰세요.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "공항 없이 런던, 브뤼셀, 암스테르담으로.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "공항까지 가는 시간을 더하면 도심에서 도심까지는 기차가 비행기보다 빨라요. 판매는 열 달에서 열한 달 전에 시작되고, 싼 표는 금방 나가요.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "런던행이라면 한 시간에서 한 시간 십오 분 전에 도착하세요. 개찰구는 출발 삼십 분 전에 닫혀요.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "지중해 페리를 한곳에서 비교해요.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "그리스, 이탈리아, 튀르키예의 회사들은 저마다 따로 표를 팔아요. Ferryhopper는 이를 모아 섬 사이 환승까지 보여 줘요.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "성수기에는 인기 노선이 몇 주 전에 차요. 차량을 실을 때는 더 그래요.",
  // flixbus
  "Le bus longue distance à petit prix.": "저렴한 장거리 버스.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "같은 도시 사이라면 기차보다 훨씬 싼 경우가 많지만, 몇 시간 더 걸려요.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "남아시아와 동남아시아의 대형 배달 앱.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "쿠알라룸푸르, 마닐라, 타이베이, 다카에서 관광지를 훌쩍 벗어난 곳까지 배달하고 외국 카드도 받아요.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "공식 택시와 차량 호출을 한 앱에서.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "길거리 택시가 여전히 대세인 곳에서 좋아요. 손을 들지 않아도 공식 미터 요금으로 탈 수 있어요.",
  // getir
  "Les courses livrées en quelques minutes.": "몇 분 만에 오는 장보기.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "물, 아침거리, 저녁에 필요한 것까지. 가게가 일찍 닫는 곳에서 숙소를 빌렸을 때 편해요.",
  // getyourguide
  "Billets et visites, souvent annulables.": "취소할 수 있는 경우가 많은 입장권과 투어.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "붐비는 명소에서 줄을 피할 수 있고, 많은 예약은 24시간 전까지 무료로 취소돼요.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "공식 매표소와 비교하세요. 단순 입장권은 편한 만큼 비쌀 때가 있어요.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "남유럽부터 아프리카까지, 음식과 장보기 배달.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "약국과 슈퍼마켓도 있어서 일요일에 도움이 돼요.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "일본어 없이 부르는 일본 택시.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "일본 거의 전역에서 쓸 수 있고 외국 카드도 받아요. 주소를 설명할 일도 잔돈을 찾을 일도 없어요. 막차가 끊긴 자정 무렵에 고마운 앱이에요.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Grab보다 싼 경우가 많은 인도네시아 라이벌.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "인도네시아와 싱가포르에서 서로 경쟁해요. 요금 비교는 십 초면 돼요.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "출발 전에 준비할 오프라인 지도.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "지역 하나를 통째로 내려받아 통신 없이 GPS까지 쓸 수 있어요. 집에서 Wi-Fi로 미리 하세요.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "중국에서는 별 도움이 안 되고, 한국에서는 아직 도보와 자동차 길찾기가 없어요(2026년 12월 기준). 현지 지도를 쓰세요.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "오프라인 언어와 메뉴를 읽는 카메라.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "출발 전에 언어를 내려받으면 통신 없이도 번역돼요. 메뉴나 표지판은 찍으면 바로 번역돼요.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "요금을 미리 보여 주는 오토바이 택시와 차.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "제미장 요금은 보통 말로 흥정하고, 외지인은 더 내는 경우가 많아요. Gozem은 타기 전에 요금을 보여 주고 이동 기록도 남겨요.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "도시마다 이용 범위가 달라요. 믿고 가기 전에 들를 도시를 확인하세요.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "동남아시아의 만능 앱.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "자동차, 오토바이 택시, 음식 배달, 결제가 한 앱에 있어요. 오토바이는 차보다 훨씬 싸고 방콕이나 자카르타의 정체도 뚫고 가요.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "채식이 어려운 곳에서도 채식을.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "큰 앱이 지나치는 작은 식당까지, 전 세계의 채식과 비건 식당을 모아요.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "호텔비 대신 집을 바꿔요.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "우리 집에 묵을 사람의 집에서 무료로 지내요. 동시에 해도 되고 포인트로 나중에 해도 돼요. 회비는 2026년에 연 175 €였어요.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "내놓을 집이 있어야 하고, 인기 지역은 몇 달 전에 시작해야 해요.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "예산이 적은 일행을 위한 호스텔.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "네 명이나 여섯 명이 쓰는 개인실이 있는 곳이 많아요. 도미토리 가격에 호텔 같은 사생활이에요.",
  // ifood
  "La livraison brésilienne.": "브라질식 음식 배달.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "시장의 1위예요. 식당도 할인도 여기에 모여 있어요.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "요금은 내가 제안하고, 기사가 받을지 정해요.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "흥정을 앱 안에서, 현지 말을 몰라도 할 수 있어요. 중남미, 중앙아시아, 아프리카에서 가장 싼 경우가 많아요.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "아메리카 대륙의 길에서 차박할 곳.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "야영지, 캠핑장, 식수대, 샤워 시설을 막 다녀온 사람들이 알려요. 중남미와 아프리카판 park4night예요.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "오프라인 지도는 구독해야 해요. 가장 최근 평가를 믿으세요. 몇 년 된 정보도 있어요.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "인도 기차를 미리 예약해요.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "주요 노선은 몇 주 전에 차요. 직접 예약하면 줄을 설 일도, 수수료를 떼는 중개인도 없어요.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "해외에서 가입하려면 SMS와 이메일로 받는 코드와 약간의 비용이 필요해요. 출발 전에 해 두세요.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "지하철, 트램, 버스, 푸니쿨라, 배에 쓰는 카드.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "이 카드가 없으면 탈 때마다 훨씬 비싸요. 역 기계에서 몇 유로에 사고 앱에서 충전하며, 여러 명이 함께 쓸 수 있어요.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "공항에서 바로 사세요. 보스포루스 해협의 배에도 쓸 수 있어요. 도시에서 가장 아름다운 뱃길이 지하철보다 조금 비쌀 뿐이에요.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "이탈리아 고속열차의 민간 경쟁사.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Trenitalia와 같은 주요 노선을 달리고, 같은 시간대에 더 싼 경우가 많아요. 사기 전에 둘을 비교하세요.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "무료 오디오 가이드.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "박물관과 관광 안내소가 녹음한 수천 개의 코스를 내려받아 걸으면서 들어요.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "도시마다 품질 차이가 커요. 믿고 가기 전에 확인하세요.",
  // kakao-t
  "Le taxi en Corée du Sud.": "한국의 택시.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "한국 사람들이 전국에서 쓰는 앱이에요. 같은 회사가 방문객을 위한 k.ride도 만들어요.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "카드가 안 되면 기사에게 직접 결제하는 방법을 고르세요. Uber도 서울에서 되지만 더 비싼 경우가 많아요.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "한국에서 제대로 작동하는 지도.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "지하철 환승, 번호가 붙은 출구, 버스 시간을 영어 화면으로 볼 수 있어요. 2026년 말까지도 외국 지도에는 한국의 도보 길찾기가 없었어요.",
  // klook
  "Les billets et les pass de transport en Asie.": "아시아의 입장권과 교통 패스.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "입장권도 있지만 무엇보다 교통카드, SIM 카드, 공항 이동편이 좋아요. 창구보다 싼 경우가 많고 도착해서 줄을 서지 않아요.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "GetYourGuide와 비교하세요. 나라마다 상품과 가격이 달라요.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "자메이카 도시를 잇는 냉방 버스.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "렌터카는 비싸고 좌측통행이에요. Knutsford는 킹스턴, 몬테고베이, 오초리오스, 네그릴을 정해진 시간에 잇고, 짐은 짐칸에 실어요.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "음성으로 안내하는 걷기와 자전거 경로.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "길, 노면, 실제 고도 차까지 유럽 지도가 아주 자세하고, 음성 안내는 흙길도 포장도로만큼 잘 따라가요.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "첫 지역은 무료예요. 그다음 지역과 오프라인 지도는 유료예요.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "저지섬의 버스 시간표와 승차권.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "섬은 버스로 다니기 아주 좋고, 일일권은 렌터카보다 훨씬 싸요.",
  // lyft
  "L’autre VTC nord-américain.": "북미의 또 다른 차량 호출 앱.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Uber와 Lyft의 요금은 시간과 동네에 따라 달라요. 십오 초만 비교해도 몇 달러를 아끼는 경우가 많아요.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "튀르키예의 킥보드, 스쿠터, 택시.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "BiTaksi처럼 미터기를 켜는 공식 택시를 불러요. 둘 다 있으면 붐비는 시간에 잡힐 확률이 두 배예요.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "타지키스탄부터 인도네시아까지, 저렴한 이동.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "두샨베와 큰 앱이 놓치는 여러 중소 도시에서 쓸 수 있어요. 현지 말을 몰라도 부를 수 있어요.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "전국이 무료인 룩셈부르크 대중교통.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "버스, 트램, 기차가 방문객을 포함해 누구에게나 무료예요. 앱은 무엇을 언제 탈지 알아볼 때만 써요.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "일등석과 국경을 넘는 구간은 무료가 아니에요.",
  // moovit
  "Les transports en commun, même loin des capitales.": "수도에서 멀어도 되는 대중교통 안내.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "큰 앱이 놓치는 수천 개의 중소 도시를 다루고, 시간표는 이용자들이 고치는 경우가 많아요.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "한국 사람들이 쓰는 지도, 영어 버전도 있어요.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Google 지도가 아직 부족한 곳에서 도보, 버스, 지하철 경로를 알려 줘요.",
  // navitime
  "Les trains japonais expliqués en anglais.": "영어로 설명하는 일본 기차.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "승강장과 환승을 알려 주고, 재팬 레일 패스로 탈 수 있는 기차인지도 말해 줘요.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "독일 공식 경보: 악천후, 홍수, 사고.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "연방 민방위청이 만들어요. 위치만 켜면 계정 없이도 지금 있는 곳의 경보를 받아요.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "가끔 Airalo보다 싼 데이터용 eSIM.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "출발 전에 사고 코드를 스캔해 켜요. 나라에 따라 한쪽이 두 배 비싸기도 하니 비교하세요.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "호환되고 잠금이 풀린 휴대폰이 필요해요. eSIM은 데이터만 주고 현지 번호는 없어요.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "네덜란드 기차와 잊지 말아야 할 추가 요금.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "노선이 촘촘하고 자주 다녀요. 스히폴과 로테르담 사이의 Intercity direct는 약간의 추가 요금이 있는데, 벌금보다 훨씬 싸요.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "튀르키예 도시 간 버스와 국내선.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "튀르키예의 버스망은 훌륭하고 싸지만 회사마다 따로 팔아요. Obilet은 한 번의 검색으로 모아 줘요.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "홍콩에서 무엇이든 결제하는 카드.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "지하철, 버스, 트램, 페리는 물론 편의점과 자판기에서도 돼요. 휴대폰에 추가할 수도 있어요.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "오스트리아 기차와 야간열차.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "오스트리아는 유럽의 야간열차를 되살렸어요. 호텔 하룻밤과 비행기 한 번을 아낄 수 있고, 예약은 여기서 해요.",
  // omio
  "Trains et bus européens, tous opérateurs.": "모든 회사의 유럽 기차와 버스.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "하나하나 찾아봐야 할 회사들을 한 번의 검색으로 비교해요.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "통신도 계정도 없이, 나라 전체 지도를 휴대폰에.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "출발 전에 내려받으면 비행기 안에서도 골짜기 깊은 곳에서도 돼요. 광고도 추적도 없고, 데이터는 OpenStreetMap에서 와요.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Google 지도보다 후기와 영업시간이 적어요. 새로운 곳을 찾기보다 길을 찾는 도구예요.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "한국어와 일본어에 강한 번역기.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "높임말을 지키고 메뉴를 이해하며 메뉴 사진도 일 초 만에 번역해요. 대화 모드에서는 화면 절반이 각자 읽는 사람을 향해요.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "차박할 곳과 밤에 주차할 곳.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "여행자들이 알려 준 수십만 곳을 물, 화장실, 조용함, 허용되는 것과 함께 보여 줘요.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "눈감아 주는 곳도 어디서나 일 년 내내 그런 건 아니에요. 설명보다 최근 댓글이 더 믿을 만해요.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "네팔과 방글라데시의 오토바이 택시와 배달.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "카트만두를 가로지를 때는 오토바이가 가장 빠르고, 앱을 쓰면 탈 때마다 흥정하지 않아도 돼요.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "지평선을 비추면 나오는 산 이름.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "카메라를 들면 봉우리마다 이름과 높이가 떠요. 고갯마루에서 딱 궁금한 그것이에요.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "무료 버전은 하루에 한 곳만 되고 오프라인 지도는 없어요.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "스페인어권 중남미의 음식 배달.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "부에노스아이레스부터 라파스까지, 식당들이 실제로 쓰는 앱이에요. 장보기도 배달해서 아파트에 묵을 때 편해요.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "요금이 보이는 스리랑카 툭툭과 자동차.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "콜롬보에서는 관광객에게 현지 요금의 몇 배를 부르는 일이 흔해요. PickMe는 툭툭도 출발 전에 요금을 보여 줘요.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "한자를 읽어 주는 중국어 사전.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "중국에서 가장 어려운 건 말하기가 아니라 읽기예요. 손가락으로 한자를 쓰면 Pleco가 병음과 뜻을 완전히 오프라인으로 알려 줘요.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "카메라로 읽는 기능은 유료이고, 한 번만 사면 돼요.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "광고 없는 무료 VPN.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "공항이나 호텔 Wi-Fi에서, 또 서비스를 막는 나라에서 접속할 때 좋아요. 무료 버전도 데이터 제한이 없고 활동 기록을 남기지 않아요.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "많은 무료 VPN은 내 기록을 팔지만, Proton은 유료 가입자로 운영돼요. VPN을 제한하는 나라도 있으니 출발 전에 알아보세요.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "유럽의 모든 기차 시간표를 오프라인으로.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Interrail 패스용으로 만들었지만 없어도 쓸모 있어요. 약 삼십 개 나라의 시간표를 통신이 안 되는 기차 안에서도 봐요.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "정체를 뚫는 인도의 오토바이 택시.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "도심에서는 오토바이가 차보다 훨씬 빠르고 훨씬 싸요. Rapido에는 표시된 요금으로 타는 릭샤도 있어요.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "승객용 헬멧은 있지만 교통이 거칠어서 짧은 거리에 알맞아요. 오토바이 택시가 허용되지 않는 곳도 있어요.",
  // rappi
  "Livraison et courses en Amérique latine.": "중남미의 배달과 장보기.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "식당, 슈퍼마켓, 약국, 일부 나라에서는 현금까지 가져다줘서 밤에 ATM을 찾지 않아도 돼요.",
  // redbus
  "Les bus, en Inde et au-delà.": "인도와 그 밖의 나라의 버스.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "수백 개 회사와 버스 상태에 대한 후기를 모아요. 열두 시간을 타야 할 때는 중요한 정보예요.",
  // renfe
  "Les trains espagnols, AVE compris.": "AVE를 포함한 스페인 기차.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "세계에서 두 번째로 큰 고속철도망이고, 일찍 예약하면 정말 싸요. 같은 노선의 Ouigo, Iryo와 비교하세요.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "Wise와 같은 원리에 통화별 하위 계좌까지.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "여행 예산을 따로 떼어 두고 얼마나 남았는지 보기 좋아요.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "무료 요금제는 한 달에 200 € 또는 다섯 번까지 인출 수수료가 없어요.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "A에서 B까지, 모든 이동 수단.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "기차, 버스, 비행기, 페리, 자동차를 한꺼번에 보여 줘요. 아무도 떠올리지 못하는 길도 소요 시간과 대략의 요금이 나와요.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "요금은 참고용이에요. 예약은 운행사에서 해요.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "몇 유로에 타는 몰디브 공공 페리.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "환초까지 수상비행기는 몇백 유로, 공공 페리는 대개 이 유로에서 십 유로예요. RTL에서 시간표와 표를 볼 수 있어요.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "매일 다니지 않고 금요일 아침에는 절대 없어요. 날짜를 정하기 전에 확인하세요.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "헬멧과 정해진 요금이 있는 캄팔라 오토바이 택시.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "캄팔라를 제시간에 가로지르려면 오토바이뿐일 때가 많아요. SafeBoda는 승객에게 헬멧을 주고, 기사를 교육하고, 요금을 미리 정해요.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "아이슬란드의 도로 상황과 경보.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "바람이나 눈 때문에 몇 시간 만에 길이 막힐 수 있고, 내륙의 비포장도로는 여름에도 그래요. 구조대를 위해 여행 경로를 남겨 둘 수도 있어요.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "일본의 지진, 쓰나미, 태풍 경보를 한국어로.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "지진 경보는 흔들리기 몇 초 전에 와요. 창문에서 떨어지기에는 충분해요. 공식 관광 앱이라 어떻게 행동할지도 알려 줘요.",
  "Quinze langues, mais pas le français.": "한국어를 포함해 열다섯 개 언어를 지원해요.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "출발 전에 사서 착륙하면 켜는 eSIM.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "요금제 밖에서는 아직도 메가바이트 단위로 청구하는 통신사가 많아요. eSIM은 일주일에 몇 유로면 되고, 가게나 Wi-Fi를 찾을 필요가 없어요.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "호환되고 잠금이 풀린 휴대폰이 필요해요. 통화와 SMS 코드를 받도록 원래 SIM 카드도 켜 두세요.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "스위스의 기차, 버스, 배, 케이블카.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "온 나라가 하나의 시간표에 있고, 삼 분 환승도 제대로 이어져요. 할인 승차권도 여기서 팔아요. 덜 내는 가장 쉬운 방법이에요.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "‘어디든지’로 검색하고 가격에 맡겨요.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "날짜가 자유롭다면, 일행이 아직 정한 곳이 없을 때 싼 여행지를 찾는 가장 좋은 방법이에요.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "프랑스 기차와 저렴한 승차권.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "몇 달 전에 판매가 시작되고 가장 싼 표부터 나가요. 할인 카드는 금방 본전을 뽑아서, 왕복 두 번이면 될 때도 있어요.",
  // suica
  "La carte de transport, directement dans le téléphone.": "휴대폰에 바로 넣는 교통카드.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "은행 카드로 충전하고, 편의점과 음료 자판기에서도 결제돼요.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "iPhone에는 바로 추가돼요. 일본 밖에서 산 Android라면 역에서 실물 카드를 사는 편이 나아요.",
  // swiggy
  "La livraison en Inde.": "인도의 음식 배달.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Zomato와 인도를 나눠 갖고 있어요. 식당이 서로 달라서 비교할 만해요.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "일본 사람들이 식당을 고르는 가이드.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "평가가 엄격해요. 5점 만점에 3.5점이 넘으면 아주 좋은 집이에요. 점심과 저녁 가격대도 나와 있어요.",
  // talabat
  "La livraison au Moyen-Orient.": "중동의 배달.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "음식, 장보기, 약국을 다루고, 다른 곳에 없는 식당도 있어요.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "할인도 많은 식당 예약.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "해외에서 전화 없이 예약하세요. 이십에서 오십 퍼센트 할인은 한가한 시간대, 주로 점심에 적용돼요.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "줄 서지 않는 박물관 입장권.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "사그라다 파밀리아, 콜로세움, 암스테르담 국립미술관. 시간이 정해진 표를 여기서 사고 휴대폰에서 열어요.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "인기 있는 곳은 며칠 전에 매진돼요. 일찍 예약하세요.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "그날 남은 음식을 삼분의 일 가격에.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "빵집, 식료품점, 식당이 다음 날까지 못 두는 음식을 싸게 팔아요. 사오 유로에 제대로 된 한 끼가 되는 경우가 많아요.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "무엇이 들었는지는 비밀이고 정해진 시간대에 받아요. 저녁 것은 아침에 예약하세요.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "빌뉴스와 리투아니아 주요 도시의 대중교통.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "빌뉴스, 카우나스, 클라이페다의 버스와 트롤리버스 시간표예요. 빌뉴스에서는 매점을 찾지 않고 앱에서 표를 살 수도 있어요.",
  // trainline
  "Les trains britanniques et européens.": "영국과 유럽의 기차.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "영국에서는 같은 구간도 사는 때에 따라 세 배까지 차이 나요. 앱이 그날 가장 싼 요금을 보여 줘요.",
  // transit
  "Les transports en Amérique du Nord.": "북미의 대중교통.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "버스의 실제 위치를 보여 주고, 공식 앱보다 정확한 경우가 많아요.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "더 싼 경우가 많은 또 하나의 튀르키예 배달 앱.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "할인 행사가 Yemeksepeti와 달라요. 둘 다 있으면 거의 모든 주문에서 아껴요.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "이탈리아 기차와 알맞은 열차 고르기.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Frecciarossa와 Regionale는 같은 구간이라도 두 시간 더 걸리는 대신 값이 삼분의 일일 수 있어요. 앱에서 분명히 비교돼요.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Regionale 승차권은 타기 전에 기계나 앱에서 개찰하세요. 안 하면 바로 벌금이에요.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "중국 기차와 아시아 항공권을 해외에서 예약해요.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "중국 공식 사이트와 같은 승차권을 여권과 외국 카드로 살 수 있고, 수수료는 조금이에요.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "중국 기차표는 출발 십오 일 전에 나오고 연휴에는 금방 매진돼요.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "흥정 없는 울란바토르 택시.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "길가에서 차를 세우는 일이 아직 흔하고 요금은 흥정해요. UBCab은 요금을 알려 주고 이동 기록을 남겨요.",
  // uber
  "La valeur sûre, là où elle existe.": "쓸 수 있는 곳이라면 믿을 만한 선택.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "요금을 미리 알고 이동 기록이 남아요. 말도 길도 모를 때 중요한 점이에요.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "없거나 드문 나라도 여럿 있어요. 믿고 가기 전에 확인하고, 현지 앱도 하나 준비해 두세요.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "막히는 길을 피하는 자동차 내비게이션.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "운전자들이 사고를 실시간으로 알려서, 정체에 갇히기 전에 경로가 바뀌어요. 이탈리아와 중남미에서 아주 유용해요.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "중국의 만능 열쇠: 결제, 택시, 예약.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "많은 가게와 박물관, 대기 줄이 이 앱의 미니 프로그램으로 돌아가요.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "외국 카드는 본인 확인 뒤에 추가돼요. 식당 계산대가 아니라 출발 전에 해 두세요.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "주소 없는 곳을 세 단어로.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "세상을 삼 미터 정사각형으로 나누고 저마다 세 단어를 붙였어요. 길 이름이 없어도 기사나 구조대에 내 위치를 말할 수 있어요.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "열린 Wi-Fi와 비밀번호.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "카페, 역, 공항의 정보를 다른 여행자가 나눈 비밀번호와 함께 보여 줘요. SIM 카드를 구할 때까지 버틸 수 있어요.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "오프라인 지도는 유료이고, 오래된 비밀번호도 있어요. 공공 Wi-Fi에서는 결제하지 마세요.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "먼저 다녀간 사람들의 GPS 기록.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "표시가 없는 길에서는 지도보다 나아요. 스페인, 포르투갈, 중남미에 특히 많아요.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "공유된 기록은 검증된 경로가 아니에요. 댓글과 날짜를 보세요.",
  // wise
  "Payer et retirer au vrai taux de change.": "진짜 환율로 결제하고 인출해요.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "수수료가 분명히 보여요. 일반 은행은 말없이 2~3%를 더하거든요. 이 주면 차이가 수십 유로예요.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "ATM이나 단말기가 권하는 환전(“자국 통화로 결제할까요?”)은 항상 거절하세요. 나쁜 환율이 거기 숨어 있어요.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "북유럽부터 캅카스까지, 배달.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "헬싱키, 베오그라드, 트빌리시에서 많이 쓰고, 식당, 장보기, 약국이 있어요.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "통신이 없어도 그날의 환율.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "마지막으로 받은 환율을 기억해서, 시장에서 연결 없이도 가격을 확인할 수 있어요.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "중앙아시아와 캅카스의 차량 호출 앱.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "타슈켄트, 사마르칸트, 부하라, 알마티, 예레반에서 타기 전에 요금이 보이고, 현지 말을 몰라도 부를 수 있어요.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "현금을 준비하세요. 카드가 안 되는 곳도 있어요. 러시아 Yandex 그룹의 서비스예요.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "캅카스와 중앙아시아에서 가장 자세한 지도.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "트빌리시, 바쿠, 타슈켄트, 알마티에서 서양 지도에 없는 가게, 영업시간, 미니버스 노선까지 알아요.",
  "Un service du groupe russe Yandex.": "러시아 Yandex 그룹의 서비스예요.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "아프리카 수도에 자리 잡은 차량 호출 앱.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "길거리 택시는 매번 흥정해야 하지만, 여기서는 타기 전에 요금이 보여요.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "나라마다 이용 범위가 빨리 바뀌어요. 들를 도시를 확인하고 택시비로 쓸 현금도 남겨 두세요.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "알제리에서 태어난 차량 호출과 배달.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "알제 사람들이 다닐 때 쓰는 앱이고, 타기 전에 요금을 알 수 있어요. 모로코, 튀니지, 세네갈에서도 돼요.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "요금을 미리 아는 키갈리의 차.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "타기 전에 요금이 나오고 휴대폰으로 내요. 더 흥정할 게 없어요.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "오토바이는 드물어요. 길에서 탈 때는 타기 전에 요금을 정하세요.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "튀르키예 음식 배달의 원조.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "다른 앱에 없는 식당이 중소 도시까지 있어요.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "먹어 본 사람들이 평가하는 인도 식당.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "최근 후기가 많고 배달도 돼요. 인도에서 아주 중요한 채식과 ‘pure veg’의 구분도 알려 줘요.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "추천 링크예요. 계좌가 실제로 개설되면 진행 중인 행사에 따라 나와 Tripora에 혜택이 있어요. 직접 링크는 바로 옆에 있어요.",
};
