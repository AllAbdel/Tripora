/**
 * Les applications utiles en japonais : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-ja.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "Google 翻訳",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "アジアのバス・鉄道・フェリーを事前予約。",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "東南アジアでは、座席は窓口で現金販売されることがよくあります。先に取っておけば、満席のバスターミナルに着いて困ることがありません。",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "中央アジアとコーカサスの定番地図。",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "完全オフラインで使え、世界的な地図には載っていない店やフロア、建物の入口までわかります。",
  // 99
  "Le VTC brésilien.": "ブラジルの配車アプリ。",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "ブラジルでは Uber より安いことが多く、現金も使えます。",
  // agoda
  "Souvent le plus fourni en Asie.": "アジアでは品ぞろえが最大のことが多い予約サイト。",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "掲載内容は国によって違います。ほかでは見つからない宿がここにあり、ときには安くなります。",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "一つだけに頼らず、二つのサービスを入れて比べましょう。",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "地域プランもあるデータ用 eSIM。",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "何か国も回る旅に便利です。「ヨーロッパ」や「アジア」のプランなら、国境ごとに買い直す必要がありません。料金差が大きいので、Saily や Nomad と比べましょう。",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "自炊もくつろぎもできる一棟貸し・一部屋貸し。",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "グループで一週間なら、キッチンがあることで、ホテルとの差額以上に節約できることがよくあります。",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "清掃料とサービス料を含む総額を見ましょう。宿の順位ががらりと変わります。",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "スイスの公式警報。山の情報も。",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "連邦国民保護庁が提供しています。スイスで旅行者に大切な警報は、多くの場合、天気か雪崩です。",
  // alipay
  "Payer en Chine sans compte chinois.": "中国の口座がなくても、中国で支払い。",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "現金はほとんど使われず、外国のカードも通りにくい国です。Alipay なら、タクシーから茶館まで、旅行者の国際カードで払えます。",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "出発前にパスポートを用意して設定しましょう。確認に一日かかることもあります。",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "歩いてきたばかりの人が教える山道。",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "ルート、標高差、道の状態がわかります。地図をダウンロードしておけば、山で電波に頼らずにすみます。",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "オフライン地図は有料版の機能です。無料版なら、出かける前に下調べをしておきましょう。",
  // amap
  "La carte qui fonctionne en Chine.": "中国で使える地図。",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "中国では Google マップは使えません。Amap には英語表示があり、公共交通のルートも調べられます。",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "アメリカの鉄道。絶景路線も。",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "ボストン〜ワシントン間では、列車が車にも飛行機にも勝ります。西部の長距離路線はそれ自体が旅になります。予約は数か月前に。",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "フランス外務省に旅行を無料で届け出。",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "現地で危機が起きたとき、省はあなたがそこにいることを知っていて、連絡できます。出発前の五分で、あとは何もいりません。",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "フランス国籍の人だけが対象です。日本には外務省の「たびレジ」があります。",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "交渉いらずのイスタンブールのタクシー。",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "メーターを使い、走行記録が残る正規タクシーを呼べます。観光客向けの言い値とはお別れです。",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "長距離の相乗り。安さでは敵なしのことも。",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "列車が不便だったり高かったりする区間でも、車の座席ならガソリン代の割り勘ですみます。フランス、スペイン、ポーランド、ブラジル、トルコで特に充実しています。",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "待ち合わせ場所は運転手が決めます。とくに夜は、公共交通で行けるか確かめましょう。",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "Uber より安いことが多い配車アプリ。",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "約五十か国で使え、乗る前に料金がわかります。多くの街でキックボードや自転車も借りられます。",
  // booking
  "Le catalogue le plus large en Europe.": "ヨーロッパで最大級の品ぞろえ。",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "無料キャンセルの宿が多く、グループが決めるまで部屋を押さえておけます。",
  // boursobank
  "Payer et retirer en devise sans frais, depuis un compte français.": "フランスの口座から、外貨の支払いも引き出しも手数料なし。",
  "Selon la formule, les paiements et les retraits à l’étranger ne coûtent rien — ni commission, ni frais fixes. Sur deux semaines de voyage, c’est l’écart entre une banque classique et elle qui paie les repas.": "プランによっては、海外での支払いと引き出しに費用がかかりません。手数料も固定費もなしです。二週間の旅なら、一般の銀行との差額で食事代がまかなえます。",
  "Réservé aux personnes majeures qui n’ont jamais été clientes de BoursoBank. Le montant de la prime et les conditions exactes figurent sur la page officielle de l’offre, et changent régulièrement : ce sont elles qui font foi.": "BoursoBank を一度も利用したことがない成人だけが対象です。特典の金額と正確な条件は公式のキャンペーンページに載っていて、定期的に変わります。そちらが正式な内容です。",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "南北アメリカの長距離バスを海外から予約。",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "中南米のバス会社の多くは、自社サイトで外国のカードを受け付けません。Busbud ならまとめて探せてカードも使え、前日にターミナルへ行く必要がありません。",
  // bykea
  "La moto-taxi au Pakistan.": "パキスタンのバイクタクシー。",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "車よりずっと安く、渋滞で何も動かないときもすり抜けます。荷物の配達も頼めます。",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "スペインと中南米での Uber のライバル。",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "料金は予約時に決まり、車は快適なことが多いです。Uber が少ない街でも使えます。",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "ヨーロッパのキャンピングカー用駐車場と設備。",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "排水、電気、料金、高さ制限がわかります。着いてから低いゲートに気づくことがありません。",
  // careem
  "Le VTC de référence au Moyen-Orient.": "中東の定番配車アプリ。",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "Uber に買収されましたが独立したアプリのままで、現地のカバー範囲が広く、現金も使えます。",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "地元の人のように乗りこなせる公共交通案内。",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "使うべき地下鉄の出口、乗る車両、運賃まで、約百の大都市でわかります。",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "対応は大都市圏だけです。それ以外は Moovit の出番です。",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "車なしでブルネイを回るいちばん簡単な方法。",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "公共交通も国際的な配車アプリもほとんどない国です。Dart ならタクシーや地元の運転手を、予約時に決まる料金で呼べます。",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "ほぼ全ヨーロッパの時刻表を一つのアプリで。",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "ドイツのデータベースは、地域の乗り換えも含めて近隣の多くの国の列車を収録しています。そのルートがあるかどうかを調べる道具です。",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "正確さが大事な文章の翻訳に。",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "まとまった文が得意です。宿の人への連絡、メールの理解、薬局での説明に役立ちます。",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "言語の数は Google 翻訳より少なく、写真の翻訳はギリシャ文字とキリル文字を読めません。",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "イギリスから湾岸まで使える料理宅配。",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "イギリス、アイルランド、ベルギー、アラブ首長国連邦、クウェートで広く使われています。もう外に出たくない到着日の夜に便利です。",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "中国で最大、中南米でも人気の配車アプリ。",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "中国では英語版があり、運転手とのやりとりも助けてくれます。",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "中国には専用の「DiDi Greater China」があります。ブラジルでは同じグループの 99 を使いましょう。",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "空港を使わずにロンドン、ブリュッセル、アムステルダムへ。",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "都心から都心まで、空港への移動を含めれば飛行機より速い列車です。発売は十〜十一か月前からで、安い切符はすぐ売り切れます。",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "ロンドン行きは一時間〜一時間十五分前に着きましょう。改札は出発の三十分前に閉まります。",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "地中海のフェリーをまとめて比較。",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "ギリシャ、イタリア、トルコの船会社は、それぞれ別々に販売しています。Ferryhopper ならまとめて探せて、島どうしの乗り継ぎもわかります。",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "繁忙期の人気航路は数週間前に埋まります。とくに車を載せるときは早めに。",
  // flixbus
  "Le bus longue distance à petit prix.": "格安の長距離バス。",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "同じ区間の列車よりずっと安いことが多く、その代わり数時間長くかかります。",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "南アジアと東南アジアの大手宅配アプリ。",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "クアラルンプール、マニラ、台北、ダッカでは、観光エリアのずっと先まで届けてくれ、外国のカードも使えます。",
  // free-now
  "Taxis officiels et VTC dans une même application.": "正規タクシーと配車を一つのアプリで。",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "流しのタクシーがいまも主役の街で便利です。手を挙げなくても、正規のメーター料金で乗れます。",
  // getir
  "Les courses livrées en quelques minutes.": "食料品が数分で届くアプリ。",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "水、朝食、夜の足りないもの。店が早く閉まる場所の貸部屋で重宝します。",
  // getyourguide
  "Billets et visites, souvent annulables.": "キャンセルできることが多いチケットとツアー。",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "混雑する名所で列を避けられ、多くの予約は 24 時間前まで無料でキャンセルできます。",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "公式の窓口とも比べましょう。入場券だけなら、便利さが割高になることもあります。",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "南ヨーロッパからアフリカまで、料理と買い物を配達。",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "薬局やスーパーにも対応していて、日曜日に助かります。",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "日本語なしで呼べる日本のタクシー。",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "日本のほぼ全域で使え、外国のカードにも対応しています。住所の説明も小銭も不要です。終電後の深夜に心強いアプリです。",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "Grab より安いことが多い、インドネシア発のライバル。",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "インドネシアとシンガポールで競い合っています。料金の比較は十秒ですみます。",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "出発前に準備したいオフライン地図。",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "エリアを丸ごとダウンロードすれば、電波がなくても GPS 付きで使えます。自宅の Wi-Fi ですませましょう。",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "中国ではあまり役に立たず、韓国ではまだ徒歩も車も経路が出ません（2026 年 12 月時点）。現地の地図を使いましょう。",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "オフラインの言語と、メニューにかざすカメラ。",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "出発前に言語をダウンロードしておけば、電波がなくても翻訳できます。メニューや看板は撮ればすぐ訳されます。",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "料金が先にわかるバイクタクシーと車。",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "ゼミジャンの料金はふつう口頭の交渉で、外から来た人は高く払いがちです。Gozem は乗る前に料金を表示し、走行記録も残します。",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "対応範囲は街によって違います。頼る前に、訪れる街を確かめましょう。",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "東南アジアの何でもアプリ。",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "車、バイクタクシー、料理宅配、支払いが一つに。バイクは車よりずっと安く、バンコクやジャカルタの渋滞もすり抜けます。",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "難しい土地でもベジタリアンの食事を。",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "世界中のベジタリアンとヴィーガンの店を、大手アプリが見落とす小さな食堂まで載せています。",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "ホテル代を払う代わりに、家を交換。",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "あなたの家に泊まる人の家に、無料で泊まれます。同時でも、ポイントを使ってあとからでもかまいません。会費は 2026 年に年 175 € でした。",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "提供できる住まいが必要です。人気の行き先なら数か月前から動きましょう。",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "少ない予算のグループにはホステルを。",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "四人や六人用の個室がある宿も多く、相部屋の値段でホテルのように過ごせます。",
  // ifood
  "La livraison brésilienne.": "ブラジル流の料理宅配。",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "市場の主役です。レストランも割引もここに集まっています。",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "料金はあなたが提案し、運転手が応じるか決めます。",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "値段交渉をアプリの中で、現地の言葉なしに。中南米、中央アジア、アフリカで最安のことがよくあります。",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "南北アメリカの道で車中泊する場所。",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "野営地、キャンプ場、水場、シャワーを、通ったばかりの人が知らせています。中南米とアフリカ版の park4night です。",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "オフライン地図には定期購入が必要です。いちばん新しい評価を信じましょう。何年も前の情報もあります。",
  // irctc
  "Les trains indiens, réservés à l’avance.": "インドの鉄道を事前予約。",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "主要路線は数週間前に埋まります。自分で予約すれば、列に並ばず、手数料を取る仲介業者もいりません。",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "海外からの登録には SMS とメールで届くコードと少額の手数料が必要です。出発前にすませましょう。",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "地下鉄、トラム、バス、ケーブルカー、船に使える一枚。",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "カードがないと、毎回の運賃がはっきり高くなります。駅の券売機で数ユーロで買え、アプリでチャージでき、何人かで一枚を使えます。",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "空港に着いたらすぐ買いましょう。ボスポラス海峡の船にも使えます。街でいちばん美しい船旅が、地下鉄とほとんど変わらない値段です。",
  // italo
  "Le concurrent privé des trains rapides italiens.": "イタリアの高速列車の民間ライバル。",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "Trenitalia と同じ主要路線を走り、同じ時間帯でも安いことが多いです。買う前に両方を比べましょう。",
  // izi-travel
  "Des visites guidées audio, gratuites.": "無料の音声ガイド。",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "博物館や観光局が収録した何千ものコースを、ダウンロードして歩きながら聞けます。",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "質は街によって大きく違います。頼る前に確かめましょう。",
  // kakao-t
  "Le taxi en Corée du Sud.": "韓国のタクシー。",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "韓国の人が全国で使うアプリです。同じ会社が、旅行者向けの k.ride も出しています。",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "カードが使えないときは、運転手に直接払う方法を選びましょう。Uber もソウルで使えますが、高いことが多いです。",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "韓国で本当に使える地図。",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "地下鉄の乗り換え、番号付きの出口、バスの時刻を英語表示で。2026 年末の時点で、外国の地図ではまだ徒歩の経路が出ませんでした。",
  // klook
  "Les billets et les pass de transport en Asie.": "アジアのチケットと交通パス。",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "入場券のほか、交通カード、SIM カード、空港送迎がそろいます。窓口より安いことが多く、到着時に並ばずにすみます。",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "GetYourGuide と比べましょう。品ぞろえも値段も国によって違います。",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "ジャマイカの街を結ぶ冷房付きバス。",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "レンタカーは高く、車は左側通行です。Knutsford はキングストン、モンテゴ・ベイ、オーチョ・リオス、ネグリルを定時で結び、荷物は下のトランクに入ります。",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "音声で案内する登山・自転車ルート。",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "道、路面、実際の標高差まで、ヨーロッパの地図はとても詳しく、音声案内は舗装路でも土の道でも頼りになります。",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "最初の一地域は無料です。次からは、オフライン地図も含めて有料になります。",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "ジャージー島のバスの時刻と切符。",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "島はバスでとても回りやすく、一日券はレンタカーよりずっと安くすみます。",
  // lyft
  "L’autre VTC nord-américain.": "北米のもう一つの配車アプリ。",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "Uber と Lyft の料金は時間と場所で変わります。十五秒の比較で、数ドル得することがよくあります。",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "トルコのキックボード、スクーター、タクシー。",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "BiTaksi と同じく、メーター付きの正規タクシーを呼べます。両方入れておけば、混む時間帯につかまる確率が倍になります。",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "タジキスタンからインドネシアまでの格安配車。",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "ドゥシャンベや、大手アプリが見落とす中規模の街の多くで使えます。現地の言葉がわからなくても頼めます。",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "全国無料のルクセンブルクの交通。",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "バス、トラム、列車は、旅行者を含めて誰でも無料です。アプリは、何にいつ乗るかを調べるためだけに使います。",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "一等車と国外へ出る区間は有料です。",
  // moovit
  "Les transports en commun, même loin des capitales.": "首都から離れても使える公共交通案内。",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "大手アプリが扱わない何千もの中規模都市に対応し、時刻は利用者が更新していることもよくあります。",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "韓国の人が使う地図。英語版もあります。",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "Google マップではまだ足りない、徒歩・バス・地下鉄の経路がわかります。",
  // navitime
  "Les trains japonais expliqués en anglais.": "日本の鉄道を英語で案内。",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "乗り場と乗り換えを示し、ジャパン・レール・パスで乗れる列車かどうかも教えてくれます。",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "ドイツの公式警報。荒天、洪水、事故など。",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "連邦国民保護庁が提供しています。位置情報だけで、アカウントを作らなくても、いまいる場所の警報が届きます。",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "Airalo より安いこともあるデータ用 eSIM。",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "出発前に買い、コードを読み取って使い始めます。国によっては一方がもう一方の倍の値段になるので、比べましょう。",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "対応していて SIM ロックのないスマホが必要です。eSIM はデータ専用で、現地の番号は付きません。",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "オランダの鉄道と、忘れてはいけない追加料金。",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "路線も本数も多い鉄道です。スキポールとロッテルダムの間で Intercity direct に乗るには少額の追加料金が必要ですが、罰金よりずっと安くすみます。",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "トルコの都市間バスと国内線。",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "トルコのバス網はすばらしく安いのですが、会社ごとに別々に売られています。Obilet なら一度に検索できます。",
  // octopus
  "La carte qui paie tout à Hong Kong.": "香港で何でも払えるカード。",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "地下鉄、バス、トラム、フェリーに加え、コンビニや自動販売機でも使えます。スマホにも追加できます。",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "オーストリアの鉄道と夜行列車。",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "オーストリアはヨーロッパの夜行列車を復活させました。ホテル代が一泊分、飛行機が一便分減ります。予約はここで。",
  // omio
  "Trains et bus européens, tous opérateurs.": "ヨーロッパの鉄道とバスを全社まとめて。",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "一社ずつ調べるはずの会社を、一度の検索で比べられます。",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "国全体の地図をスマホに。電波も登録もいりません。",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "出発前にダウンロードすれば、飛行機の中でも谷の底でも使えます。広告も追跡もなし。データは OpenStreetMap のものです。",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "口コミや営業時間は Google マップより少なめです。お店探しより、道を確かめるための道具です。",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "韓国語と日本語に強い翻訳アプリ。",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "丁寧な言い方を保ち、メニューを理解し、写真も一秒で訳します。会話モードでは、画面の半分ずつがそれぞれの読み手に向きます。",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "車中泊の場所と、夜の駐車場所。",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "旅行者が知らせた何十万もの場所を、水、トイレ、静かさ、許可されていることと一緒に載せています。",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "黙認されている場所も、どこでも、一年中そうとは限りません。説明より最近のコメントを信じましょう。",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "ネパールとバングラデシュのバイクタクシーと配達。",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "カトマンズを横切るにはバイクがいちばん速く、アプリなら毎回の値段交渉がいりません。",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "地平線に向けると、山の名前がわかる。",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "カメラを上げると、山頂ごとに名前と標高が表示されます。峠で知りたくなるのは、まさにそれです。",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "無料版は一日一か所までで、オフライン地図はありません。",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "スペイン語圏の中南米の料理宅配。",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "ブエノスアイレスからラパスまで、レストランが実際に使っているアプリです。食料品も届き、アパート滞在に便利です。",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "料金が先にわかるスリランカのトゥクトゥクと車。",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "コロンボでは、観光客への言い値が地元料金の数倍になることがよくあります。PickMe はトゥクトゥクでも、出発前に料金を表示します。",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "漢字を読み取る中国語辞書。",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "中国でいちばん難しいのは、話すことより読むことです。指で漢字を書けば、Pleco がピンインと意味を完全オフラインで教えてくれます。",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "カメラでの読み取りは有料の追加機能で、買うのは一度だけです。",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "広告なしの無料 VPN。",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "空港やホテルの Wi-Fi で、またサービスがブロックされる国から接続するときに便利です。無料版にもデータ量の制限はなく、利用記録も残しません。",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "無料 VPN の多くは閲覧履歴を売っていますが、Proton は有料会員の料金で成り立っています。VPN を制限する国もあるので、出発前に調べましょう。",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "ヨーロッパの鉄道時刻表をすべてオフラインで。",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "Interrail パスのためのアプリですが、パスがなくても便利です。約三十か国の時刻を、電波のない車内で調べられます。",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "渋滞を抜けるインドのバイクタクシー。",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "街なかではバイクのほうが車よりずっと速く、ずっと安上がりです。Rapido なら、表示された料金でリキシャにも乗れます。",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "乗客用のヘルメットはありますが、道路は荒っぽいので短い距離に向いています。バイクタクシーが認められていない場所もあります。",
  // rappi
  "Livraison et courses en Amérique latine.": "中南米の配達と買い物。",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "レストラン、スーパー、薬局、国によっては現金まで届き、夜に ATM を探さずにすみます。",
  // redbus
  "Les bus, en Inde et au-delà.": "インドとその先のバス。",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "何百ものバス会社と、車両の状態についての口コミが集まっています。十二時間の移動では大事なことです。",
  // renfe
  "Les trains espagnols, AVE compris.": "AVE を含むスペインの鉄道。",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "世界第二の高速鉄道網で、早く予約すれば本当に安くなります。同じ路線の Ouigo や Iryo と比べましょう。",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "Wise と同じ仕組みで、通貨ごとの口座付き。",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "旅の予算を分けておき、残りを確かめるのに便利です。",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "無料プランの引き出しは、月 200 € または五回まで手数料がかかりません。",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "A から B へ、あらゆる行き方。",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "列車、バス、飛行機、フェリー、車を一度に表示し、誰も思いつかない区間でも所要時間とおおよその料金がわかります。",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "料金は目安です。予約は運行会社で行います。",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "数ユーロで乗れるモルディブの公共フェリー。",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "環礁への水上飛行機は数百ユーロ、公共フェリーはたいてい二〜十ユーロです。RTL で時刻と切符がわかります。",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "毎日は運航せず、金曜の朝は必ず運休です。日程を決める前に確かめましょう。",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "ヘルメット付き、定額のカンパラのバイクタクシー。",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "カンパラを時間どおりに横切るには、バイクしかないこともよくあります。SafeBoda は乗客にヘルメットを渡し、運転手を研修し、料金を先に決めます。",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "アイスランドの道路状況と警報。",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "風や雪のため、数時間で道路が閉鎖されることがあります。内陸の未舗装路では夏でも起こります。救助隊のために旅程を登録しておくこともできます。",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "日本の地震・津波・台風の警報を日本語で。",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "地震の警報は揺れの数秒前に届きます。窓から離れるには十分です。観光庁監修の公式アプリで、どう行動すればよいかも説明してくれます。",
  "Quinze langues, mais pas le français.": "日本語を含む十五言語に対応しています。",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "出発前に買い、着陸したら使える eSIM。",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "プラン外では、いまもメガバイト単位で請求する通信会社が多くあります。eSIM なら一週間数ユーロで、店も Wi-Fi も探さずにすみます。",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "対応していて SIM ロックのないスマホが必要です。通話と SMS のコードのため、自分の SIM カードも有効にしておきましょう。",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "スイスの列車、バス、船、ロープウェイ。",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "全国が一つの時刻表に収まり、三分の乗り換えもきちんとつながります。割引切符もここで買えます。安くすませるいちばん簡単な方法です。",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "「すべての場所」で検索し、値段に決めてもらう。",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "日程に余裕があれば、行き先が決まっていないグループが安い旅先を見つけるのにいちばんの方法です。",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "フランスの鉄道と、安い切符。",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "数か月前に発売され、安い切符から売れていきます。割引カードはすぐ元が取れ、二往復で足りることもあります。",
  // suica
  "La carte de transport, directement dans le téléphone.": "スマホに直接入れる交通カード。",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "クレジットカードでチャージでき、コンビニや飲み物の自動販売機でも使えます。",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "iPhone ならそのまま追加できます。日本国外で買った Android の場合は、駅で実物のカードを買いましょう。",
  // swiggy
  "La livraison en Inde.": "インドの料理宅配。",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "Zomato とインドの市場を分け合っています。店が違うので、比べる価値があります。",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "日本の人がレストランを選ぶガイド。",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "評価は厳しめで、5 点満点で 3.5 を超えればとても良い店です。昼と夜の予算の目安も載っています。",
  // talabat
  "La livraison au Moyen-Orient.": "中東の宅配。",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "料理、買い物、薬局に対応し、ほかでは見つからないレストランもあります。",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "割引も多いレストラン予約。",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "海外からでも電話なしで予約できます。二十〜五十パーセントの割引は空いている時間帯が対象で、主にランチです。",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "列に並ばない美術館・博物館チケット。",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "サグラダ・ファミリア、コロッセオ、アムステルダム国立美術館。時間指定のチケットをここで買い、スマホで開けます。",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "人気の場所は数日前に売り切れます。早めに予約しましょう。",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "その日の売れ残りを三分の一の値段で。",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "パン屋、食料品店、レストランが、翌日まで置けないものを安く売ります。四〜五ユーロでちゃんとした一食になることも多いです。",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "中身はお楽しみで、決まった時間帯に受け取ります。夜の分は朝のうちに予約しましょう。",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "ヴィリニュスとリトアニアの主要都市の交通。",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "ヴィリニュス、カウナス、クライペダのバスとトロリーバスの時刻がわかります。ヴィリニュスでは切符もアプリで買え、売店を探さずにすみます。",
  // trainline
  "Les trains britanniques et européens.": "イギリスとヨーロッパの鉄道。",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "イギリスでは、買う時期によって同じ区間の値段が三倍も違います。アプリはその日の最安運賃を示してくれます。",
  // transit
  "Les transports en Amérique du Nord.": "北米の公共交通。",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "バスの実際の位置がわかり、各社の公式アプリより正確なことがよくあります。",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "安いことが多い、もう一つのトルコの宅配。",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "割引の内容は Yemeksepeti と違います。両方あれば、ほとんどの注文で得をします。",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "イタリアの鉄道と、列車の正しい選び方。",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "Frecciarossa と Regionale では、同じ区間でも二時間長くかかる代わりに値段が三分の一になることがあります。アプリでははっきり比べられます。",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "Regionale の切符は、乗る前に刻印機かアプリで有効化しましょう。忘れるとその場で罰金です。",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "中国の列車とアジアの航空券を海外から予約。",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "中国の公式サイトと同じ切符を、パスポートと外国のカードで、わずかな手数料で買えます。",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "中国の列車の切符は出発の十五日前に発売され、連休にはすぐ売り切れます。",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "値段交渉のいらないウランバートルのタクシー。",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "いまも道端で車を止め、値段を話し合うのがふつうです。UBCab は料金を先に示し、走行記録を残します。",
  // uber
  "La valeur sûre, là où elle existe.": "使える場所なら安心の定番。",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "料金が先にわかり、走行記録も残ります。言葉も道もわからないときに大切なことです。",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "使えない国や台数の少ない国もあります。頼る前に確かめ、現地のアプリも予備に入れておきましょう。",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "渋滞を避けて走るカーナビ。",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "運転手がトラブルをリアルタイムで知らせ、渋滞にはまる前に経路が変わります。イタリアと中南米でとても役立ちます。",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "中国の万能アプリ。支払い、タクシー、予約まで。",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "多くの店、博物館、順番待ちが、このアプリのミニプログラムで動いています。",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "外国のカードは本人確認のあとに追加できます。レストランのレジではなく、出発前にすませましょう。",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "住所のない場所を三つの言葉で。",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "世界を三メートル四方に区切り、それぞれに三つの言葉を付けています。通りに名前がなくても、運転手や救助隊に居場所を伝えられます。",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "開放されている Wi-Fi と、そのパスワード。",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "カフェ、駅、空港の情報を、ほかの旅行者が共有したパスワードと一緒に。SIM カードを手に入れるまでしのげます。",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "オフライン地図は有料で、古いパスワードもあります。公共の Wi-Fi での支払いは避けましょう。",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "すでに歩いた人の GPS 記録。",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "標識のない道では、地図より頼りになります。スペイン、ポルトガル、中南米でとても充実しています。",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "共有された記録は、確認済みのルートではありません。コメントと日付を見ましょう。",
  // wise
  "Payer et retirer au vrai taux de change.": "本当の為替レートで支払いと引き出し。",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "手数料がはっきり表示されます。一般の銀行は何も言わずに 2〜3 ％を上乗せします。二週間で差は数十ユーロになります。",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "ATM や決済端末が勧める換算（「自国の通貨で支払いますか？」）は必ず断りましょう。悪いレートはそこに隠れています。",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "北欧からコーカサスまでの宅配。",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "ヘルシンキ、ベオグラード、トビリシでよく使われていて、レストラン、買い物、薬局に対応しています。",
  // xe-currency
  "Le taux du jour, même sans réseau.": "電波がなくても、その日の為替レート。",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "最後に取得したレートを覚えているので、市場でも接続なしで値段を確かめられます。",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "中央アジアとコーカサスの配車アプリ。",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "タシケント、サマルカンド、ブハラ、アルマトイ、エレバンで、乗る前に料金がわかり、現地の言葉がわからなくても頼めます。",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "現金を用意しましょう。カードはどこでも使えるわけではありません。ロシアの Yandex グループのサービスです。",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "コーカサスと中央アジアでいちばん詳しい地図。",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "トビリシ、バクー、タシケント、アルマトイで、欧米の地図にない店、営業時間、ミニバスの路線までわかります。",
  "Un service du groupe russe Yandex.": "ロシアの Yandex グループのサービスです。",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "アフリカの首都に根づいた配車アプリ。",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "流しのタクシーは毎回交渉ですが、こちらは乗る前に料金がわかります。",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "対応範囲は国ごとにすぐ変わります。訪れる街を確かめ、タクシー用の現金も持っておきましょう。",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "アルジェリア生まれの配車と宅配。",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "アルジェの人が移動に使うアプリで、乗る前に料金がわかります。モロッコ、チュニジア、セネガルでも使えます。",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "料金が先にわかるキガリの車。",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "乗る前に料金が表示され、スマホで支払います。もう交渉は必要ありません。",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "バイクは少なめです。路上でつかまえるなら、乗る前に値段を決めましょう。",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "トルコの料理宅配の老舗。",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "ほかのアプリにない店が、中規模の街でも見つかります。",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "食べた人が評価するインドのレストラン。",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "新しい口コミが多く、宅配もあります。インドでとても大切な、ベジタリアンと「pure veg」の区別もわかります。",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "紹介リンク：実際に口座が開設されると、そのときのキャンペーンに応じてあなたと Tripora に特典があります。直接リンクはすぐ横にあります。",
};
