/**
 * Les applications utiles en turc : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-tr.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google Çeviri",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "Asya’da otobüs, tren ve feribot, önceden rezervasyonla.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "Güneydoğu Asya’da yerler çoğu zaman gişede, nakit satılır. Önceden almak, dolu bir otogara varmanı önler.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "Orta Asya ve Kafkasya’nın başvuru haritası.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "Tamamen çevrimdışı çalışır; dünya haritalarının orada atladığı dükkânları, katları ve bina girişlerini bilir.",
  // 99
  "Le VTC brésilien.": "Brezilya’nın araç çağırma uygulaması.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "Brezilya’da çoğu zaman Uber’den ucuz, nakit de geçer.",
  // agoda
  "Souvent le plus fourni en Asie.": "Asya’da çoğu zaman en geniş seçenek.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "Oteller ülkeden ülkeye değişir: başka yerde bulunmayan bir otel burada çıkar, bazen daha ucuza.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "Tek birine güvenmek yerine iki uygulama yükle ve karşılaştır.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "Bölgesel paketleri olan bir veri eSIM’i.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "Gezi birkaç ülkeden geçiyorsa işe yarar: “Avrupa” ya da “Asya” paketi her sınırda yenisini almaktan kurtarır. Saily ve Nomad ile karşılaştır, fiyatlar çok değişir.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "Yemek yapmak ve dinlenmek için koca bir ev.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "Birkaç kişiyle bir haftada, mutfak çoğu zaman otelle aradaki farktan fazlasını kazandırır.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "Temizlik ve hizmet ücretleri dahil toplama bak: ilanların sırası baştan değişir.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "İsviçre’nin resmî uyarıları, dağlar dahil.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "Federal Nüfus Koruma Dairesi yayımlar. İsviçre’de gezgin için önemli uyarı çoğu zaman hava durumu ya da çığdır.",
  // alipay
  "Payer en Chine sans compte chinois.": "Çin’de Çin hesabı olmadan ödeme.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "Nakit neredeyse kalmadı, yabancı kartlar da zor geçiyor. Alipay ziyaretçilerin uluslararası kartlarını taksiden çay evine kadar kabul eder.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "Yola çıkmadan, pasaportunla kur: doğrulama bazen bir gün sürer.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "Yürüyüş yolları, oradan yeni dönenlerin anlatımıyla.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "Rota, yükselti ve yolun durumu. Haritayı indirirsen dağda şebekeye bağlı kalmazsın.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "Çevrimdışı haritalar ücretli sürümde: ücretsiz sürümle yürüyüşünü yola çıkmadan hazırla.",
  // amap
  "La carte qui fonctionne en Chine.": "Çin’de çalışan harita.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "Google Maps orada kullanılamıyor. Amap’in İngilizce arayüzü var ve toplu taşıma rotalarını gösteriyor.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "Amerikan trenleri, manzaralı hatlar dahil.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "Boston ile Washington arasında tren, arabayı da uçağı da geçer. Batı’nın büyük hatları başlı başına bir gezidir; aylar öncesinden ayırt.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "Gezini Fransa Dışişleri Bakanlığı’na ücretsiz bildir.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "Ülkede bir kriz olursa bakanlık orada olduğunu bilir ve sana ulaşabilir. Yola çıkmadan beş dakika, sonrası kendiliğinden.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "Yalnızca Fransız vatandaşları için. Başka ülkelerin de benzer hizmetleri var.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "Pazarlıksız İstanbul taksisi.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "Taksimetresi açık, yolculuğu kayıtlı resmî bir taksi çağırır: turiste göre fiyat biter.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "Uzun yolda yolculuk paylaşımı, çoğu zaman rakipsiz.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "Trenin kötü ya da pahalı olduğu yerde arabada bir koltuk, yakıttaki payın kadar tutar. Ağ Fransa, İspanya, Polonya, Brezilya ve Türkiye’de sıktır.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "Buluşma yerini sürücü seçer: özellikle gece, oraya toplu taşımayla gidilip gidilmediğine bak.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Araçla yolculuk, çoğu zaman Uber’den ucuz.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "Elli kadar ülkede var, fiyatı binmeden söyler. Birçok şehirde scooter ve bisikleti de var.",
  // booking
  "Le catalogue le plus large en Europe.": "Avrupa’daki en geniş seçenek.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "Ücretsiz iptal sık görülür: grup karar verirken bir oda ayırtılır.",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "Fransız hesabıyla dövizde komisyonsuz ödeme ve nakit çekme.",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "Pakete göre yurt dışında ödeme ve nakit çekme hiçbir şey tutmaz: ne komisyon ne sabit ücret. İki haftalık gezide, klasik bir bankayla aradaki fark yemek paranı çıkarır.",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "Yalnızca hiç BoursoBank müşterisi olmamış yetişkinler için. Ödülün tutarı ve kesin koşullar kampanyanın resmî sayfasındadır ve düzenli olarak değişir: geçerli olan onlardır.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "Amerika kıtasının uzun yol otobüsleri, yurt dışından rezervasyonla.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "Birçok Latin Amerika firması kendi sitesinde yabancı kart kabul etmez. Busbud onları bir araya getirir ve seninkini kabul eder; bir gün önce terminale gitmen gerekmez.",
  // bykea
  "La moto-taxi au Pakistan.": "Pakistan’ın moto taksisi.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "Araba fiyatının küçük bir kısmına gelir ve trafik kilitlenince aradan süzülür. Paket de taşır.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "Uber’in İspanya ve Latin Amerika’daki rakibi.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "Fiyat rezervasyonda belli, araçlar çoğu zaman daha rahat; Uber’in az olduğu şehirlerde bile.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "Avrupa’nın karavan alanları, hizmetleriyle.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "Atık boşaltma, elektrik, ücret ve en fazla yükseklik yazılıdır: vardığında alçak bir bariyer sürprizi yok.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "Orta Doğu’nun başlıca araç çağırma uygulaması.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Uber satın aldı ama ayrı kaldı; yerel kapsamı daha iyi ve nakit kabul ediyor.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "Toplu taşıma, orada yaşayana anlatır gibi.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "Metrodan hangi çıkış, hangi vagon ve yolculuk kaça; yüz kadar büyük şehirde.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "Yalnızca büyük kentleri kapsar: başka yerde Moovit devreye girer.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "Brunei’de arabasız dolaşmanın en kolay yolu.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "Ülkede neredeyse ne toplu taşıma ne de uluslararası bir araç çağırma uygulaması var. Dart, taksileri ve yerel sürücüleri rezervasyonda belli olan bir fiyatla bir araya getirir.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "Neredeyse tüm Avrupa’nın tarifeleri tek uygulamada.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "Alman veri tabanı, bölgesel aktarmalarla birlikte birçok komşu ülkenin trenlerini kapsar: bir hattın var olup olmadığını öğrenmenin yolu.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "Cümleler için, çevirinin doğru olması gerektiğinde.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "Tam cümlelerde çok iyidir: ev sahibine yazmak, bir e-postayı anlamak, eczanede bir sorunu anlatmak.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "Google Çeviri’den az dil bilir; fotoğraf çevirisi Yunan ve Kiril harflerini okumaz.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "Yemek teslimatı, Birleşik Krallık’tan Körfez’e.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "Birleşik Krallık, İrlanda, Belçika, BAE ve Kuveyt’te yaygın. Vardığın akşam, kimse dışarı çıkmak istemediğinde işe yarar.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "Çin’in en büyük araç çağırma uygulaması, Latin Amerika’da da güçlü.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "Çin’de İngilizcesi var ve sürücüyle anlaşmana yardım eder.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "Çin’in kendi sürümü var: “DiDi Greater China”. Brezilya’da aynı gruptan 99’u kullan.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "Havalimanı olmadan Londra, Brüksel ve Amsterdam.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "Merkezden merkeze, havalimanına gidiş de sayılınca tren uçağı geçer. Satışlar on ila on bir ay önce açılır, ucuz biletler çabuk biter.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "Londra için bir saat ile bir saat on beş dakika önce orada ol: kapılar kalkıştan otuz dakika önce kapanır.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "Akdeniz feribotları, tek yerde karşılaştırmalı.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "Yunan, İtalyan ya da Türk, her firma ayrı satar. Ferryhopper onları toplar ve adalar arası aktarmaları gösterir.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "Yüksek sezonda gözde seferler haftalar önce dolar, özellikle araçla.",
  // flixbus
  "Le bus longue distance à petit prix.": "Uygun fiyatlı uzun yol otobüsü.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "Aynı şehirler arasında çoğu zaman trenden çok daha ucuz; karşılığında birkaç saat fazla yol.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "Güney ve Güneydoğu Asya’nın büyük teslimat uygulaması.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "Kuala Lumpur, Manila, Taipei ya da Dakka’da turistik semtlerin çok ötesine gider ve yabancı kart kabul eder.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "Resmî taksiler ve özel araçlar tek uygulamada.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "Sokak taksisinin hâlâ hüküm sürdüğü yerde iyi: el kaldırmadan resmî taksimetre.",
  // getir
  "Les courses livrées en quelques minutes.": "Birkaç dakikada kapında market alışverişi.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "Su, kahvaltılık, akşam için bir şeyler: bakkalların erken kapandığı yerde kiralık evde pratik.",
  // getyourguide
  "Billets et visites, souvent annulables.": "Biletler ve turlar, çoğu zaman iptal edilebilir.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "Kalabalık yerlerde kuyruğu atlatır; birçok rezervasyon 24 saat öncesine kadar ücretsiz iptal edilir.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "Resmî gişeyle karşılaştır: basit giriş biletlerinde kolaylık bazen pahalıya gelir.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "Yemek ve market, Güney Avrupa’dan Afrika’ya.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "Eczaneler ve süpermarketler de var; pazar günü hayat kurtarır.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "Japonca bilmeden çağrılan Japon taksisi.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "Neredeyse tüm Japonya’yı kapsar ve yabancı kart kabul eder: ne adres anlatmak ne bozuk para aramak. Gece yarısına doğru, son trenden sonra çok değerli.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Grab’in Endonezyalı rakibi, çoğu zaman daha ucuz.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "İkisi Endonezya ve Singapur’da yarışır: fiyatları karşılaştırmak on saniye sürer.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "Yola çıkmadan hazırlanacak çevrimdışı bölgeler.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "Koca bir bölge indirilir ve şebekesiz kullanılır, GPS dahil. Bunu evde, Wi-Fi’de yap.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "Çin’de pek işe yaramaz; Güney Kore’de hâlâ ne yaya ne araç rotası veriyor (Aralık 2026): orada yerel bir harita kullan.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "Çevrimdışı dil ve menülere kamera.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "Dili yola çıkmadan indir: çeviri o zaman şebekesiz çalışır. Fotoğrafını çektiğin menü ya da tabela anında çevrilir.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "Moto taksi ve araba, fiyatı baştan belli.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "Zémidjan’ın fiyatı genelde sözle pazarlık edilir ve yabancı çoğu zaman fazla öder. Gozem fiyatı yolculuktan önce gösterir ve yolculuğu kaydeder.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "Kapsam şehirden şehre değişir: güvenmeden önce durağını kontrol et.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "Güneydoğu Asya’nın her işi gören uygulaması.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "Araba, moto taksi, yemek ve ödeme tek uygulamada. Motosiklet araba fiyatının küçük bir kısmına gelir ve Bangkok ya da Cakarta trafiğini aşar.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "Zor olan yerlerde bile vejetaryen yemek.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "Büyük uygulamaların atladığı küçük lokantalara kadar, dünyanın vejetaryen ve vegan adreslerini toplar.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "Otel ödemek yerine ev değiştirmek.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "Sende kalacak birinin evinde ücretsiz kalırsın; hemen ya da puanlarla sonra. Üyelik 2026’da yılda 175 € idi.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "Sunacak bir evin olmalı ve gözde yerler için birkaç ay önceden davranmalısın.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "Küçük bütçeli gruplar için hosteller.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "Çoğunda dört ya da altı kişilik özel oda var: yatakhane fiyatı, otel mahremiyeti.",
  // ifood
  "La livraison brésilienne.": "Brezilya usulü yemek teslimatı.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "Pazarın lideri: restoranlar da kampanyalar da orada.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "Fiyatı sen önerirsin, sürücü kabul eder ya da etmez.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "Pazarlık, ama uygulamada ve dil bilmeden. Latin Amerika, Orta Asya ve Afrika’da çoğu zaman en ucuzu.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "Amerika yollarında karavanla nerede uyunur.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "Yabanî kamp yerleri, kampingler, su noktaları ve duşlar; oradan yeni geçenlerin bildirdiği. Latin Amerika ve Afrika’nın park4night’ı.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "Çevrimdışı haritalar abonelik ister. En yeni değerlendirmeye güven: bazı kayıtlar yıllar öncesinden.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "Hint trenleri, önceden rezervasyonla.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "Büyük hatlar haftalar önce dolar. Kendin ayırtırsan kuyruktan ve komisyon alan aracılardan kurtulursun.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "Yurt dışından kayıt, SMS ve e-postayla gelen bir kod ve küçük bir ücret ister: yola çıkmadan hallet.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "Metro, tramvay, otobüs, füniküler ve vapur için tek kart.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "Kartsız her yolculuk belirgin biçimde daha pahalı. İstasyonlardaki makinelerden birkaç avroya alınır, uygulamadan doldurulur ve birkaç kişi birlikte kullanabilir.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "Daha havalimanında al. Boğaz vapurlarında da geçer: şehrin en güzel geçişi, metrodan pek pahalı değil.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "İtalya’nın hızlı trenlerinde özel rakip.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Trenitalia ile aynı büyük hatlarda, aynı saatte çoğu zaman daha ucuz: almadan önce ikisini karşılaştır.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "Ücretsiz sesli rehberler.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "Müzelerin ve turizm ofislerinin kaydettiği binlerce rota; indir, yürürken dinle.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "Kalite şehirden şehre çok değişir: güvenmeden önce kontrol et.",
  // kakao-t
  "Le taxi en Corée du Sud.": "Güney Kore’nin taksisi.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "Korelilerin ülkenin her yerinde kullandığı uygulama. Aynı şirketin ziyaretçiler için tasarladığı k.ride da var.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "Kartın reddedilirse ödemeyi doğrudan sürücüye yapmayı seç. Uber de Seul’de çalışır, çoğu zaman daha pahalı.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "Güney Kore’de gerçekten çalışan harita.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "Metro aktarmaları, numaralı çıkışlar ve otobüs saatleri, İngilizce arayüzle. 2026 sonunda yabancı haritalar orada hâlâ yaya rotası vermiyordu.",
  // klook
  "Les billets et les pass de transport en Asie.": "Asya’da biletler ve ulaşım kartları.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "Girişler, ama en çok ulaşım kartları, SIM kartlar ve havalimanı transferleri; çoğu zaman gişeden ucuz ve varışta kuyruksuz.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "GetYourGuide ile karşılaştır: seçenekler ve fiyatlar ülkeden ülkeye değişir.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "Jamaika şehirlerini bağlayan klimalı otobüs.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "Araba kiralamak pahalı, trafik de soldan. Knutsford, Kingston, Montego Bay, Ocho Rios ve Negril’i belli saatlerde, valizler bagajda bağlar.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "Sesli yönlendirmeli yürüyüş ve bisiklet rotaları.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "Patikalar, zemin, gerçek yükselti: Avrupa haritaları çok ayrıntılıdır ve sesli yönlendirme toprak yolu da asfalt kadar iyi izler.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "İlk bölge ücretsiz; sonrakiler ve çevrimdışı haritaları ücretli.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "Jersey otobüsleri, saatler ve biletler.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "Ada otobüsle çok rahat gezilir ve günlük bilet kiralık arabadan çok daha ucuza gelir.",
  // lyft
  "L’autre VTC nord-américain.": "Kuzey Amerika’nın diğer araç çağırma uygulaması.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Uber ve Lyft fiyatları saate ve semte göre değişir: karşılaştırmak on beş saniye sürer ve çoğu zaman birkaç dolar kazandırır.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "Türkiye’de scooter, motosiklet ve taksi.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "BiTaksi gibi taksimetreli resmî bir taksi çağırır: yoğun saatlerde ikisi birden şansını ikiye katlar.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "Tacikistan’dan Endonezya’ya uygun fiyatlı yolculuk.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "Duşanbe’de ve büyük uygulamaların unuttuğu birçok orta boy şehirde var. Dil bilmeden çağrılır.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "Lüksemburg’un ulaşımı, tüm ülkede ücretsiz.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "Otobüs, tramvay ve tren herkese ücretsiz, ziyaretçilere de. Uygulama yalnızca neye ne zaman bineceğini söyler.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "Birinci sınıf ve ülke dışına çıkan yolculuklar ücretsiz değil.",
  // moovit
  "Les transports en commun, même loin des capitales.": "Başkentlerden uzakta bile toplu taşıma.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "Büyük uygulamaların atladığı binlerce orta boy şehri kapsar; saatleri çoğu zaman yolcular günceller.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "Korelilerin haritası, İngilizce sürümüyle.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Google Maps’in eksik kaldığı yerde yaya, otobüs ve metro rotaları.",
  // navitime
  "Les trains japonais expliqués en anglais.": "Japon trenleri, İngilizce anlatımla.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "Peronu ve aktarmayı verir, trenin Japan Rail Pass kapsamında olup olmadığını söyler.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "Almanya’nın resmî uyarıları: fırtına, sel, olaylar.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "Federal sivil koruma dairesi yayımlar. Konumun yeterli: hesap açmadan, bulunduğun yerde uyarılırsın.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "Bazen Airalo’dan ucuz bir veri eSIM’i.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "Yola çıkmadan alınan, kod okutarak açılan bir paket. Ülkeye göre biri diğerinin iki katı olabilir: karşılaştır.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "Uyumlu ve kilitsiz bir telefon gerekir. eSIM veri sağlar, yerel numara vermez.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "Hollanda trenleri ve unutulmaması gereken ek ücret.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "Ağ sık, trenler sık. Schiphol ile Rotterdam arasında Intercity direct küçük bir ek ücret ister; cezadan çok daha ucuz.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "Türkiye’de şehirler arası otobüs ve iç hat uçuşları.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "Türkiye’nin otobüs ağı mükemmel ve ucuz, ama her firma ayrı satar. Obilet hepsini tek aramada toplar.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "Hong Kong’da her şeyi ödeyen kart.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "Metro, otobüs, tramvay ve feribot; ayrıca marketler ve otomatlar. Telefona eklenir.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "Avusturya trenleri ve gece trenleri.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "Avusturya, Avrupa’da gece trenlerini yeniden canlandırdı: bir otel gecesi ve bir uçuş eksilir; buradan ayırt.",
  // omio
  "Trains et bus européens, tous opérateurs.": "Avrupa’nın tren ve otobüsleri, tüm firmalar.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "Yoksa tek tek bakman gereken firmaları bir aramada karşılaştırır.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "Ülkenin tüm haritası telefonda; şebeke de hesap da yok.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "Yola çıkmadan indir, uçakta da vadinin dibinde de çalışsın. Ne reklam ne takip: veriler OpenStreetMap’ten gelir.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "Google Maps’e göre daha az yorum ve çalışma saati: keşfetmek için değil, yol bulmak için.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "Korece ve Japoncada rahat bir çevirmen.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "Nazik dili korur, menüleri anlar ve bir menü fotoğrafını bir saniyede çevirir. Sohbet modunda ekranın her yarısı okuyana döner.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "Karavanla nerede uyunur, gece nereye park edilir.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "Gezginlerin bildirdiği yüz binlerce yer; su, tuvalet, sessizlik ve neye izin olduğu bilgisiyle.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "Göz yumulan bir yer her yerde ya da yıl boyu öyle değildir: yeni yorumlar kayıttan daha değerlidir.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "Nepal ve Bangladeş’te moto taksi ve teslimat.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "Katmandu’yu geçmenin en hızlı yolu motosiklettir ve uygulama her yolculukta pazarlıktan kurtarır.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "Ufka tut, dağların adını gör.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "Kamerayı kaldır, her zirve adı ve yüksekliğiyle belirsin: bir geçitte tam da bilmek istediğin şey.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "Ücretsiz sürüm günde bir yerle sınırlı, çevrimdışı harita yok.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "İspanyolca konuşulan Latin Amerika’da yemek teslimatı.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "Buenos Aires’ten La Paz’a, restoranların gerçekten kullandığı bir uygulama. Market de getirir; dairede kalırken pratik.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "Sri Lanka tuk-tukları, fiyatı ekranda; arabalar da var.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "Kolombo’da turiste söylenen fiyat çoğu zaman yerel ücretin birkaç katıdır. PickMe, tuk-tuk dahil, fiyatı yola çıkmadan gösterir.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "Karakterleri okuyan Çince sözlük.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "Çin’de en zoru konuşmak değil, okumaktır. Karakteri parmağınla çiz: Pleco pinyini ve anlamı verir, tamamen çevrimdışı.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "Kamerayla okuma ücretli bir seçenektir; bir kez satın alınır.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "Reklamsız, ücretsiz bir VPN.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "Havalimanı ya da otel Wi-Fi’sinde ve hizmetlerini engelleyen bir ülkeden onlara ulaşmak için iyi. Ücretsiz sürümde veri sınırı da etkinlik kaydı da yok.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "Birçok ücretsiz VPN geçmişini satar; Proton ücretli aboneleriyle yaşar. Bazı ülkeler VPN’i kısıtlar: yola çıkmadan öğren.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "Avrupa’nın tüm tren saatleri, çevrimdışı.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Interrail biletleri için yapıldı ama onsuz da işe yarar: otuz kadar ülkenin saatlerine şebekesiz bir trende bakılır.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "Trafiği aşmak için Hint moto taksileri.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "Şehirde motosiklet arabadan çok daha hızlı ve çok daha ucuz. Rapido’da fiyatı belli rikşalar da var.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "Yolcu kaskı verilir ama trafik serttir: kısa yolculuklar için. Moto taksiye her yerde izin yok.",
  // rappi
  "Livraison et courses en Amérique latine.": "Latin Amerika’da teslimat ve alışveriş.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "Restoranlar, süpermarketler, eczaneler ve bazı ülkelerde nakit para bile; akşam bankamatik aramadan.",
  // redbus
  "Les bus, en Inde et au-delà.": "Hindistan’da ve ötesinde otobüs.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "Yüzlerce firmayı ve otobüslerin durumuna dair yorumları toplar; on iki saatlik yolda önemli olan budur.",
  // renfe
  "Les trains espagnols, AVE compris.": "İspanyol trenleri, AVE dahil.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "Dünyanın ikinci büyük yüksek hızlı ağı; erken ayırtırsan gerçekten ucuz. Aynı hatlarda Ouigo ve Iryo ile karşılaştır.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "Wise ile aynı mantık, her döviz için alt hesapla.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "Gezi bütçesini ayırmak ve ne kaldığını görmek için pratik.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "Ücretsiz pakette nakit çekme ayda 200 € ya da beş çekime kadar komisyonsuz.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "A’dan B’ye her yolla nasıl gidilir.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "Tren, otobüs, uçak, feribot ve araba bir arada; süre ve yaklaşık fiyatla, kimsenin aklına gelmeyen yollar için bile.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "Fiyatlar yaklaşıktır: rezervasyon firmada yapılır.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "Maldivler’in halk feribotları, birkaç avroya.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "Bir atole deniz uçağı birkaç yüz avro, halk feribotu çoğunlukla iki ila on avro. RTL saatleri ve biletleri verir.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "Her gün çalışmazlar, cuma sabahı ise hiç: tarihlerini belirlemeden önce kontrol et.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "Kampala’nın moto taksileri, kaskı ve sabit fiyatıyla.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "Kampala’yı vaktinde geçmenin çoğu zaman tek yolu motosiklettir. SafeBoda yolcuya kask verir, sürücülerini eğitir ve fiyatı baştan belirler.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "İzlanda’da yolların durumu ve uyarılar.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "Bir yol rüzgâr ya da kar yüzünden birkaç saatte kapanabilir; iç kesimdeki yollarda yazın bile. Kurtarma ekipleri için rotanı da bırakabilirsin.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "Japonya’nın deprem, tsunami ve tayfun uyarıları, İngilizce.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "Deprem uyarısı sarsıntıdan birkaç saniye önce gelir: bir pencereden uzaklaşmaya yeter. Resmî turizm uygulaması ne yapacağını da anlatır.",
  "Quinze langues, mais pas le français.": "On beş dil var ama Türkçe yok.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "Yola çıkmadan alınan, inince açılan bir eSIM.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "Paket dışında birçok operatör hâlâ megabayt başına ücret alır. Bir eSIM haftalık birkaç avro tutar; ne mağaza ne Wi-Fi aramak gerekir.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "Uyumlu ve kilitsiz bir telefon gerekir. Aramalar ve SMS kodları için kendi SIM kartını açık tut.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "İsviçre’nin trenleri, otobüsleri, tekneleri ve teleferikleri.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "Bütün ülke tek tarifede ve üç dakikalık aktarmalar tutar. İndirimli biletler de burada satılır: daha az ödemenin en kolay yolu.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "“Her yer” diye ara, kararı fiyat versin.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "Tarihlerin esnekse, grubun belli bir fikri yokken ucuz bir yer bulmanın en iyi yolu.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "Fransız trenleri ve ucuz biletler.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "Satış birkaç ay önceden açılır ve en düşük fiyatlar ilk önce gider. İndirim kartları çabuk kendini çıkarır, bazen iki gidiş dönüşte.",
  // suica
  "La carte de transport, directement dans le téléphone.": "Ulaşım kartı, doğrudan telefonda.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "Banka kartıyla doldurulur; küçük marketlerde ve içecek otomatlarında da geçer.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "iPhone’a doğrudan eklenir. Japonya dışında alınmış bir Android’de istasyondan fiziksel kart almak daha iyi.",
  // swiggy
  "La livraison en Inde.": "Hindistan’da yemek teslimatı.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Ülkeyi Zomato ile paylaşır: restoranlar farklı, karşılaştırmaya değer.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "Japonların restoran seçtiği rehber.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "Puanlama serttir: 5 üzerinden 3,5’in üstü mükemmel demektir. Kayıtlar öğle ve akşam fiyat aralığını gösterir.",
  // talabat
  "La livraison au Moyen-Orient.": "Orta Doğu’da teslimat.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "Yemek, market ve eczane; başka hiçbir yerde çıkmayan restoranlarla.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "Restoran rezervasyonu, çoğu zaman indirimli.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "Yurt dışından, telefon etmeden ayırt. Yüzde yirmi ile elli arasındaki indirimler sakin saatler içindir: en çok öğle yemeği.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "Müze biletleri, kuyruk beklemeden.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "Sagrada Família, Kolezyum, Rijksmuseum: saatli bilet buradan alınır ve telefonda açılır.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "En gözde yerler günler öncesinden dolar: erken ayırt.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "Günün satılmayanları, üçte bir fiyatına.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "Fırınlar, marketler ve restoranlar ertesi güne kalmayacakları ucuza satar: çoğu zaman dört beş avroya gerçek bir öğün.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "Paket sürprizdir ve belli bir saat aralığında alınır: akşam için sabahtan ayırt.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "Vilnius’un ve büyük Litvanya şehirlerinin ulaşımı.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "Vilnius, Kaunas ve Klaipėda’da otobüs ve troleybüs saatleri. Vilnius’ta bilet uygulamadan da alınır, büfe aramadan.",
  // trainline
  "Les trains britanniques et européens.": "İngiliz ve Avrupa trenleri.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "Birleşik Krallık’ta aynı yolculuk, ne zaman aldığına göre üç katına çıkabilir: uygulama günün en ucuz tarifesini gösterir.",
  // transit
  "Les transports en Amérique du Nord.": "Kuzey Amerika’da toplu taşıma.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "Otobüslerin gerçek konumuyla, çoğu zaman resmî uygulamalardan daha doğru.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "Diğer Türk teslimat uygulaması, çoğu zaman daha ucuz.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "Kampanyaları Yemeksepeti’ninkilerden farklı: ikisi birden olunca neredeyse her siparişte kazanırsın.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "İtalyan trenleri ve doğru tren türü.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Frecciarossa ile Regionale arasında aynı yol iki saat uzayabilir ve üçte bir fiyatına gelebilir. Uygulama bunu açıkça gösterir.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Regionale biletini binmeden önce makinede ya da uygulamada onayla: ceza anında kesilir.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "Çin trenleri ve Asya uçuşları, yurt dışından rezervasyonla.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "Resmî Çin sitesindeki biletlerin aynısını pasaportun ve yabancı bir kartla, küçük bir komisyon karşılığı satar.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "Çin tren biletleri kalkıştan on beş gün önce satışa çıkar ve bayramlarda çabuk biter.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "Ulan Batur taksileri, pazarlıksız.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "Yol kenarında araba durdurmak hâlâ yaygın ve fiyat pazarlığa açık. UBCab ücreti söyler ve yolculuğu kaydeder.",
  // uber
  "La valeur sûre, là où elle existe.": "Bulunduğu yerde güvenli seçim.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "Fiyat baştan belli, yolculuk kayıtlı: dili ve yolu bilmediğinde önemli olan budur.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "Birkaç ülkede yok ya da az: güvenmeden önce kontrol et ve yedekte yerel bir uygulama tut.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "Trafikten kaçıran araç navigasyonu.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "Sürücüler olayları anında bildirir ve sen sıkışmadan rota değişir. İtalya’da ve Latin Amerika’da çok işe yarar.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "Çin’in maymuncuğu: ödeme, taksi, rezervasyon.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "Birçok dükkân, müze ve kuyruk onun mini programlarıyla işler.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "Yabancı kart kimlik doğrulamasından sonra eklenir: bunu restoran kasasında değil, yola çıkmadan yap.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "Adresi olmayan bir yer için üç kelime.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "Dünya üç metrelik karelere bölünmüş, her birinin üç kelimelik adı var: sokağın adı yokken sürücüye ya da kurtarma ekibine yerini söylemeye yeter.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "Açık Wi-Fi noktaları ve şifreleri.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "Kafeler, garlar, havalimanları; diğer gezginlerin paylaştığı şifrelerle: SIM kart alana kadar idare eder.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "Çevrimdışı harita ücretli ve bazı şifreler eskimiş. Herkese açık Wi-Fi’de ödeme yapma.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "Oradan geçmiş olanların GPS izleri.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "Yolların işaretli olmadığı yerde haritadan daha değerlidir. İspanya, Portekiz ve Latin Amerika’da çok zengin.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "Paylaşılan bir iz, denetlenmiş bir rota değildir: yorumları oku, tarihe bak.",
  // wise
  "Payer et retirer au vrai taux de change.": "Gerçek kurdan ödeme ve nakit çekme.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "Komisyon açıkça yazılır; klasik bir banka ise söylemeden %2–3 ekler. İki haftada fark onlarca avroyu bulur.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "Bankamatiğin ya da cihazın önerdiği çevirmeyi hep reddet (“kendi para biriminle öde?”): kötü kur orada saklanır.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "Teslimat, İskandinavya’dan Kafkasya’ya.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "Helsinki, Belgrad ya da Tiflis’te çok yaygın; restoranlar, market ve eczanelerle.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "Günün kuru, şebeke olmasa da.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "Bilinen son kuru saklar: pazarda internetsiz bir fiyatı kontrol etmeye yeter.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "Orta Asya ve Kafkasya’nın araç çağırma uygulaması.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "Taşkent, Semerkant, Buhara, Almatı ya da Erivan’da fiyat binmeden görünür ve dil bilmeden çağrılır.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "Yanında nakit bulunsun: kart her yerde geçmez. Rus Yandex grubunun bir hizmeti.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "Kafkasya ve Orta Asya’nın en ayrıntılı haritası.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "Tiflis, Bakü, Taşkent ya da Almatı’da Batılı haritaların atladığı dükkânları, çalışma saatlerini ve minibüs hatlarını bilir.",
  "Un service du groupe russe Yandex.": "Rus Yandex grubunun bir hizmeti.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "Afrika başkentlerinde yaygın bir araç çağırma uygulaması.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "Sokak taksisinde her yolculuk pazarlıkken, o fiyatı baştan gösterir.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "Kapsam ülkeden ülkeye hızla değişir: şehrini kontrol et ve taksi için yanında nakit bulundur.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "Cezayir’de doğan yolculuk ve teslimat uygulaması.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "Cezayirlilerin başkentte dolaşmak için kullandığı uygulama; fiyat yolculuktan önce belli. Fas, Tunus ve Senegal’de de var.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "Kigali’nin arabaları, fiyatı baştan belli.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "Ücret yolculuktan önce görünür ve telefonla ödenir: pazarlık edecek bir şey kalmaz.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "Motosikletler orada az: sokakta, binmeden önce fiyatta anlaş.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "Türkiye’nin yemek siparişi klasiği.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "Diğer uygulamalarda olmayan restoranlar burada, orta boy şehirlerde bile.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "Orada yiyenlerin puanladığı Hint restoranları.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "Bol ve yeni yorum, teslimat ve Hindistan’da çok önemli olan vejetaryen ile “pure veg” ayrımı.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "Davet bağlantısı: hesap gerçekten açıldığında, geçerli kampanyaya göre hem sana hem Tripora’ya ödül. Doğrudan bağlantı hemen yanında.",
};
