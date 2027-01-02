/**
 * Les applications utiles en arabe : l'accroche, le pourquoi et la réserve
 * de chaque fiche publiée (table `travel_apps`).
 *
 * La clé est le texte français de la base, tel que l'écrit le bloc `$fiches$`
 * de sa dernière migration ; `applications.test.ts` compare les deux. Se charge
 * avec le carnet d'activités, après l'interface (`CARNET`, dans
 * `phrases-ar.ts`). Une fiche proposée par un membre, et publiée sans
 * migration, s'affiche en français.
 */
export const TEXTES: Readonly<Record<string, string>> = {
  "Google Traduction": "ترجمة Google",
  // 12go
  "Bus, trains et ferries en Asie, réservés à l’avance.": "حافلات وقطارات وعبّارات في آسيا، محجوزة مسبقًا.",
  "En Asie du Sud-Est, les places se vendent souvent au guichet, en espèces. Les prendre avant évite d’arriver à une gare routière déjà pleine.": "في جنوب شرق آسيا تُباع المقاعد غالبًا عند الشباك ونقدًا. الحجز المسبق يجنّبك الوصول إلى محطة امتلأت بالفعل.",
  // 2gis
  "La carte de référence en Asie centrale et dans le Caucase.": "الخريطة المرجعية في آسيا الوسطى والقوقاز.",
  "Fonctionne entièrement hors ligne et connaît les commerces, les étages et les entrées d’immeuble que les cartes mondiales ignorent là-bas.": "تعمل بالكامل دون اتصال، وتعرف المتاجر والطوابق ومداخل المباني التي تجهلها الخرائط العالمية هناك.",
  // 99
  "Le VTC brésilien.": "تطبيق طلب السيارات البرازيلي.",
  "Souvent moins cher qu’Uber au Brésil, et accepte les espèces.": "غالبًا أرخص من Uber في البرازيل، ويقبل النقد.",
  // agoda
  "Souvent le plus fourni en Asie.": "غالبًا الأوسع اختيارًا في آسيا.",
  "Les catalogues diffèrent d’un pays à l’autre : un hôtel introuvable ailleurs y apparaît, parfois moins cher.": "تختلف القوائم من بلد إلى آخر: قد يظهر هنا فندق لا تجده في مكان آخر، وأحيانًا بسعر أقل.",
  "Installez deux plateformes et comparez, plutôt que de vous fier à une seule.": "ثبّت منصّتين وقارن، بدل الاعتماد على واحدة فقط.",
  // airalo
  "Une eSIM de données, avec des forfaits régionaux.": "شريحة eSIM للبيانات، بباقات إقليمية.",
  "Utile quand le voyage traverse plusieurs pays : un forfait « Europe » ou « Asie » évite d’en racheter un à chaque frontière. Comparez avec Saily et Nomad, les prix varient beaucoup.": "مفيدة حين تعبر الرحلة عدة بلدان: باقة «أوروبا» أو «آسيا» تغنيك عن شراء باقة جديدة عند كل حدود. قارن مع Saily وNomad، فالأسعار تختلف كثيرًا.",
  // airbnb
  "Un logement entier, pour cuisiner et se poser.": "مسكن كامل، للطبخ والراحة.",
  "Sur une semaine à plusieurs, une cuisine fait souvent plus d’économies que la différence de prix avec l’hôtel.": "خلال أسبوع مع مجموعة، يوفّر المطبخ غالبًا أكثر من فرق السعر مع الفندق.",
  "Regardez le total avec les frais de ménage et de service : il change tout le classement des annonces.": "انظر إلى المجموع مع رسوم التنظيف والخدمة: فهو يقلب ترتيب الإعلانات كله.",
  // alertswiss
  "Les alertes officielles suisses, montagne comprise.": "التنبيهات السويسرية الرسمية، بما فيها الجبال.",
  "Publiée par l’Office fédéral de la protection de la population. En Suisse, l’alerte qui compte pour un voyageur est souvent la météo ou l’avalanche.": "يصدره المكتب الاتحادي لحماية السكان. في سويسرا، التنبيه الأهم للمسافر غالبًا هو الطقس أو الانهيارات الثلجية.",
  // alipay
  "Payer en Chine sans compte chinois.": "الدفع في الصين دون حساب صيني.",
  "Les espèces ont presque disparu et les cartes étrangères passent mal. Alipay accepte les cartes internationales des visiteurs, du taxi au salon de thé.": "كاد النقد يختفي، والبطاقات الأجنبية قلّما تُقبل. يقبل Alipay بطاقات الزوّار الدولية، من سيارة الأجرة إلى بيت الشاي.",
  "À configurer avant le départ, avec le passeport : la vérification prend parfois un jour.": "أعدّه قبل السفر ومعك جواز السفر: قد يستغرق التحقق يومًا.",
  // alltrails
  "Les sentiers de randonnée, décrits par ceux qui en reviennent.": "مسارات المشي كما يصفها العائدون منها للتو.",
  "Le tracé, le dénivelé et l’état du chemin. La carte téléchargée évite de dépendre du réseau en montagne.": "المسار وفرق الارتفاع وحالة الطريق. ومع الخريطة المحمّلة لا تعتمد على الشبكة في الجبل.",
  "Les cartes hors ligne font partie de l’offre payante : avec la version gratuite, préparez la sortie avant de partir.": "الخرائط دون اتصال ضمن النسخة المدفوعة: مع المجانية، حضّر نزهتك قبل الانطلاق.",
  // amap
  "La carte qui fonctionne en Chine.": "الخريطة التي تعمل في الصين.",
  "Google Maps n’y est pas utilisable. Amap a une interface en anglais et donne les itinéraires en transport en commun.": "لا يمكن استخدام Google Maps هناك. لدى Amap واجهة بالإنجليزية، ويعطي مسارات النقل العام.",
  // amtrak
  "Les trains américains, lignes panoramiques comprises.": "القطارات الأمريكية، بما فيها الخطوط البانورامية.",
  "Entre Boston et Washington, le train bat la voiture et l’avion. Les grandes lignes de l’Ouest sont un voyage en soi, à réserver des mois à l’avance.": "بين بوسطن وواشنطن يتفوّق القطار على السيارة والطائرة. أما خطوط الغرب الكبرى فهي رحلة بحد ذاتها، تُحجز قبل أشهر.",
  // ariane
  "Signaler son voyage au Quai d’Orsay, gratuitement.": "إبلاغ الخارجية الفرنسية برحلتك، مجانًا.",
  "En cas de crise dans le pays, le ministère sait que vous y êtes et peut vous joindre. Cinq minutes avant de partir, et plus rien à faire.": "عند وقوع أزمة في البلد، تعرف الوزارة أنك هناك ويمكنها الاتصال بك. خمس دقائق قبل السفر، ولا شيء بعدها.",
  "Réservé aux ressortissants français. D’autres pays proposent un service équivalent.": "لحاملي الجنسية الفرنسية فقط. لدى بلدان أخرى خدمة مماثلة.",
  // bitaksi
  "Le taxi stambouliote, sans négociation.": "سيارة أجرة إسطنبول، دون مساومة.",
  "Appelle un taxi officiel, compteur allumé et trajet enregistré : de quoi éviter le prix à la tête du client.": "يطلب سيارة أجرة رسمية بعدّاد مشغّل ورحلة مسجّلة: لا أسعار مرتجلة للسياح بعد الآن.",
  // blablacar
  "Le covoiturage longue distance, souvent imbattable.": "مشاركة السيارة للمسافات الطويلة، وغالبًا لا منافس لها.",
  "Là où le train va mal ou coûte cher, une place en voiture revient au prix du carburant partagé. Le réseau est dense en France, en Espagne, en Pologne, au Brésil et en Turquie.": "حيث القطار سيئ أو غالٍ، لا يكلّف المقعد في السيارة سوى حصتك من الوقود. الشبكة كثيفة في فرنسا وإسبانيا وبولندا والبرازيل وتركيا.",
  "Le conducteur choisit le point de rendez-vous : vérifiez qu’on peut y aller en transport, surtout la nuit.": "السائق هو من يختار نقطة اللقاء: تحقّق من إمكانية الوصول إليها بالنقل العام، خاصةً ليلًا.",
  // bolt
  "Une course en voiture, souvent moins chère qu’avec Uber.": "رحلة بالسيارة، غالبًا أرخص من Uber.",
  "Présent dans une cinquantaine de pays, avec un prix annoncé avant de monter. Propose aussi trottinettes et vélos dans beaucoup de villes.": "متوفر في نحو خمسين بلدًا، مع سعر معلن قبل الركوب. ولديه أيضًا سكوترات ودراجات في مدن كثيرة.",
  // booking
  "Le catalogue le plus large en Europe.": "الأوسع اختيارًا في أوروبا.",
  "L’annulation gratuite y est fréquente : on bloque une chambre pendant que le groupe se décide.": "الإلغاء المجاني شائع فيه: تُحجز غرفة بينما تتّخذ المجموعة قرارها.",
  // boursobank
  "Payer en devise sans frais, depuis un compte français.": "الدفع بالعملات الأجنبية دون رسوم، من حساب فرنسي.",
  "Les paiements par carte en devise ne coûtent rien. Hors zone euro, les cartes gratuites donnent droit à un ou trois retraits sans frais par mois ; les suivants coûtent 1,69 % du montant.": "لا يكلّف الدفع بالبطاقة بالعملات الأجنبية شيئًا. وخارج منطقة اليورو، تتيح البطاقات المجانية عملية سحب واحدة أو ثلاث عمليات في الشهر دون رسوم، ثم تكلّف كل عملية 1,69% من المبلغ.",
  "La carte Ultim coûte 9 € pour chaque mois sans paiement. La prime est réservée aux personnes majeures qui n’ont jamais été clientes de BoursoBank ; montant et conditions exactes sont sur la page officielle, qui fait foi.": "تكلّف بطاقة Ultim مبلغ 9 € عن كل شهر بلا أي دفع. والمكافأة مخصّصة للبالغين الذين لم يكونوا يومًا من عملاء BoursoBank، ومبلغها وشروطها الدقيقة مذكورة في الصفحة الرسمية، وهي المرجع.",
  // busbud
  "Les bus longue distance des Amériques, réservables de l’étranger.": "حافلات المسافات الطويلة في الأمريكتين، بحجز من الخارج.",
  "Beaucoup de compagnies d’Amérique latine refusent les cartes étrangères sur leur site. Busbud les réunit et accepte le paiement européen, sans passer au terminal la veille.": "ترفض شركات كثيرة في أمريكا اللاتينية البطاقات الأجنبية على مواقعها. يجمعها Busbud ويقبل بطاقتك، دون الذهاب إلى المحطة في اليوم السابق.",
  // bykea
  "La moto-taxi au Pakistan.": "دراجة الأجرة في باكستان.",
  "Coûte une fraction du prix d’une voiture et se faufile quand plus rien n’avance. Sert aussi à faire livrer.": "تكلّف جزءًا يسيرًا من سعر السيارة وتمرّ حين يتوقف كل شيء. وتوصل الطرود أيضًا.",
  // cabify
  "Le concurrent d’Uber en Espagne et en Amérique latine.": "منافس Uber في إسبانيا وأمريكا اللاتينية.",
  "Prix fixé à la réservation et voitures souvent plus confortables, y compris dans des villes où Uber est rare.": "سعر محدّد عند الحجز وسيارات أريح غالبًا، حتى في مدن يندر فيها Uber.",
  // campercontact
  "Les aires de camping-car européennes, avec leurs services.": "مواقف المركبات السكنية في أوروبا، مع خدماتها.",
  "Vidange, électricité, tarif et hauteur maximale sont renseignés : pas de barrière à deux mètres dix découverte en arrivant.": "التفريغ والكهرباء والسعر وأقصى ارتفاع كلها مذكورة: لا حاجز منخفض يفاجئك عند الوصول.",
  // careem
  "Le VTC de référence au Moyen-Orient.": "تطبيق طلب السيارات الأول في الشرق الأوسط.",
  "Racheté par Uber mais resté distinct, avec une meilleure couverture locale et le paiement en espèces accepté.": "اشترته Uber لكنه بقي مستقلًا، بتغطية محلية أفضل وإمكانية الدفع نقدًا.",
  // citymapper
  "Les transports en commun expliqués comme à un habitué.": "النقل العام مشروحًا كما يعرفه أهل المدينة.",
  "La sortie de métro à prendre, la voiture où monter et le prix du trajet, dans une centaine de grandes villes.": "أي مخرج من المترو، وأي عربة تركب، وكم تكلّف الرحلة، في نحو مئة مدينة كبرى.",
  "Ne couvre que les grandes agglomérations : ailleurs, Moovit prend le relais.": "لا يغطي سوى المدن الكبرى: في غيرها يتولّى Moovit المهمة.",
  // dart-brunei
  "Le moyen le plus simple de circuler à Brunei sans voiture.": "أبسط طريقة للتنقل في بروناي دون سيارة.",
  "Le pays n’a presque pas de transports en commun ni de VTC international. Dart réunit taxis et chauffeurs locaux, avec un prix convenu à la réservation.": "لا يكاد البلد يملك نقلًا عامًا ولا تطبيقًا دوليًا لطلب السيارات. يجمع Dart سيارات الأجرة والسائقين المحليين، بسعر متفق عليه عند الحجز.",
  // db-navigator
  "Les horaires de presque toute l’Europe, dans une seule application.": "مواعيد أوروبا كلها تقريبًا في تطبيق واحد.",
  "La base allemande couvre les trains de nombreux pays voisins, correspondances régionales comprises : l’outil pour savoir si un trajet existe.": "تشمل قاعدة البيانات الألمانية قطارات بلدان مجاورة كثيرة، مع الوصلات الإقليمية: الأداة التي تخبرك إن كان المسار موجودًا.",
  // deepl
  "Pour les phrases, quand la traduction doit être juste.": "للجُمل، حين يجب أن تكون الترجمة دقيقة.",
  "Très à l’aise avec les phrases entières : écrire à un logeur, comprendre un courriel, expliquer un problème à une pharmacie.": "متمكّن من الجمل الكاملة: الكتابة إلى صاحب السكن، أو فهم رسالة، أو شرح مشكلة في الصيدلية.",
  "Moins de langues que Google Traduction ; la traduction par photo ne lit ni le grec ni le cyrillique.": "لغات أقل من ترجمة Google، وترجمة الصور لا تقرأ اليونانية ولا السيريلية.",
  // deliveroo
  "La livraison de repas, du Royaume-Uni au Golfe.": "توصيل الوجبات، من المملكة المتحدة إلى الخليج.",
  "Bien implantée au Royaume-Uni, en Irlande, en Belgique, aux Émirats et au Koweït. Utile le soir d’arrivée, quand ressortir n’est plus une option.": "منتشر في المملكة المتحدة وأيرلندا وبلجيكا والإمارات والكويت. مفيد ليلة الوصول، حين لا يرغب أحد في الخروج من جديد.",
  // didi
  "Le VTC dominant en Chine, très présent en Amérique latine.": "تطبيق طلب السيارات الأول في الصين، وحاضر بقوة في أمريكا اللاتينية.",
  "En Chine, l’application existe en anglais et aide à se comprendre avec le chauffeur.": "في الصين يتوفر بالإنجليزية ويساعدك على التفاهم مع السائق.",
  "La Chine a sa propre version, « DiDi Greater China ». Au Brésil, passez par 99, qui appartient au même groupe.": "للصين نسختها الخاصة، «DiDi Greater China». وفي البرازيل استخدم 99 من المجموعة نفسها.",
  // eurostar
  "Londres, Bruxelles et Amsterdam sans aéroport.": "لندن وبروكسل وأمستردام دون مطار.",
  "De centre à centre, le train bat l’avion dès qu’on compte l’accès aux aéroports. Les ventes ouvrent dix à onze mois à l’avance, et les petits prix partent vite.": "من وسط مدينة إلى وسط أخرى، يتفوّق القطار على الطائرة ما إن تحسب الطريق إلى المطارات. يبدأ البيع قبل عشرة إلى أحد عشر شهرًا، والأسعار المنخفضة تنفد بسرعة.",
  "Pour Londres, prévoyez une heure à une heure et quart d’avance : les portiques ferment trente minutes avant le départ.": "إلى لندن، احضر قبل ساعة إلى ساعة وربع: تُغلق البوابات قبل ثلاثين دقيقة من المغادرة.",
  // ferryhopper
  "Les ferries de Méditerranée, comparés au même endroit.": "عبّارات البحر المتوسط، مقارَنة في مكان واحد.",
  "Grecques, italiennes ou turques, les compagnies vendent chacune de leur côté. Ferryhopper les réunit et montre les correspondances entre îles.": "يونانية أو إيطالية أو تركية، كل شركة تبيع على حدة. يجمعها Ferryhopper ويُظهر الوصلات بين الجزر.",
  "En haute saison, les traversées populaires se remplissent des semaines à l’avance, surtout avec un véhicule.": "في الموسم المرتفع، تمتلئ الرحلات المطلوبة قبل أسابيع، خاصةً مع مركبة.",
  // flixbus
  "Le bus longue distance à petit prix.": "حافلة المسافات الطويلة بسعر منخفض.",
  "Souvent bien moins cher que le train entre les mêmes villes, au prix de quelques heures de plus.": "غالبًا أرخص بكثير من القطار بين المدن نفسها، مقابل بضع ساعات إضافية.",
  // foodpanda
  "Une grande application de livraison en Asie du Sud et du Sud-Est.": "تطبيق توصيل كبير في جنوب آسيا وجنوب شرقها.",
  "À Kuala Lumpur, Manille, Taipei ou Dacca, elle livre bien au-delà des quartiers touristiques et accepte les cartes étrangères.": "في كوالالمبور ومانيلا وتايبيه ودكا، يوصل إلى ما هو أبعد بكثير من الأحياء السياحية، ويقبل البطاقات الأجنبية.",
  // free-now
  "Taxis officiels et VTC dans une même application.": "سيارات الأجرة الرسمية والسيارات الخاصة في تطبيق واحد.",
  "Utile là où le taxi de rue reste roi : vous gardez le compteur officiel sans avoir à héler.": "مفيد حيث لا تزال سيارة الأجرة في الشارع هي السائدة: العدّاد الرسمي دون أن توقف سيارة بنفسك.",
  // getir
  "Les courses livrées en quelques minutes.": "البقالة تصلك خلال دقائق.",
  "Eau, petit-déjeuner, dépannage du soir : pratique en location, quand les épiceries ferment tôt.": "ماء وفطور وشيء للمساء: عملي في مسكن مستأجر، حين تغلق المتاجر باكرًا.",
  // getyourguide
  "Billets et visites, souvent annulables.": "تذاكر وجولات، قابلة للإلغاء غالبًا.",
  "Évite les files sur les sites très fréquentés, et beaucoup de réservations s’annulent gratuitement jusqu’à 24 heures avant.": "يجنّبك الطوابير في المواقع المزدحمة، ويمكن إلغاء حجوزات كثيرة مجانًا حتى 24 ساعة قبل الموعد.",
  "Comparez avec le guichet officiel : la commodité se paie parfois cher sur les entrées simples.": "قارن مع الشباك الرسمي: للتذاكر البسيطة، قد تكلّف الراحة كثيرًا.",
  // glovo
  "Repas et courses livrés, du sud de l’Europe à l’Afrique.": "توصيل الوجبات والبقالة، من جنوب أوروبا إلى أفريقيا.",
  "Couvre aussi les pharmacies et les supermarchés, ce qui dépanne un dimanche.": "يشمل الصيدليات والمتاجر الكبرى أيضًا، وهذا ينقذك يوم الأحد.",
  // go-japan
  "Le taxi japonais, commandé sans parler japonais.": "سيارة الأجرة اليابانية، دون التحدث باليابانية.",
  "Couvre presque tout le Japon et accepte les cartes étrangères : plus d’adresse à expliquer, plus de monnaie à trouver. Précieux après le dernier train, vers minuit.": "يغطي معظم اليابان ويقبل البطاقات الأجنبية: لا عنوان تشرحه ولا فكّة تبحث عنها. لا غنى عنه بعد آخر قطار، قرب منتصف الليل.",
  // gojek
  "Le rival indonésien de Grab, souvent moins cher.": "المنافس الإندونيسي لـ Grab، وغالبًا أرخص.",
  "Les deux se font concurrence en Indonésie et à Singapour : comparer les prix prend dix secondes.": "يتنافس الاثنان في إندونيسيا وسنغافورة: مقارنة الأسعار تستغرق عشر ثوانٍ.",
  // google-maps
  "Les zones hors ligne, à préparer avant de partir.": "مناطق دون اتصال، حضّرها قبل السفر.",
  "Une zone entière se télécharge et s’utilise sans réseau, GPS compris. À faire chez vous, en Wi-Fi.": "يمكن تحميل منطقة كاملة واستخدامها دون شبكة، مع GPS. افعل ذلك في البيت، عبر Wi-Fi.",
  "Peu utile en Chine, et toujours sans itinéraire à pied ni en voiture en Corée du Sud (décembre 2026) : prenez-y une carte locale.": "قليل الفائدة في الصين، وما زال دون مسارات للمشي أو للسيارة في كوريا الجنوبية (ديسمبر 2026): استخدم هناك خريطة محلية.",
  // google-translate
  "La langue hors ligne, et l’appareil photo sur les menus.": "اللغة دون اتصال، والكاميرا على قوائم الطعام.",
  "Téléchargez la langue avant de partir : la traduction marche alors sans réseau. Un menu ou un panneau photographié se traduit aussitôt.": "حمّل اللغة قبل السفر: تعمل الترجمة حينها دون شبكة. صوّر قائمة أو لافتة وتظهر ترجمتها فورًا.",
  // gozem
  "Motos-taxis et voitures, au prix affiché d’avance.": "دراجات أجرة وسيارات بسعر معروض مسبقًا.",
  "Le zémidjan se négocie d’habitude à l’oreille, et un étranger paie souvent plus. Gozem affiche le prix avant la course et garde une trace du trajet.": "سعر «الزيميجان» يُساوَم عليه عادةً شفهيًا، والغريب يدفع أكثر غالبًا. يعرض Gozem السعر قبل الرحلة ويحتفظ بسجلّها.",
  "La couverture change d’une ville à l’autre : vérifiez votre étape avant de compter dessus.": "تختلف التغطية من مدينة إلى أخرى: تحقّق من محطتك قبل الاعتماد عليه.",
  // grab
  "Le tout-en-un de l’Asie du Sud-Est.": "التطبيق الشامل في جنوب شرق آسيا.",
  "Voiture, moto-taxi, repas livrés et paiement dans une seule application. La moto coûte une fraction de la voiture et traverse les embouteillages de Bangkok ou de Jakarta.": "سيارة ودراجة أجرة ووجبات ودفع في تطبيق واحد. تكلّف الدراجة جزءًا يسيرًا من سعر السيارة وتخترق زحام بانكوك وجاكرتا.",
  // happycow
  "Manger végétarien, même là où c’est compliqué.": "أكل نباتي، حتى حيث يصعب العثور عليه.",
  "Recense les adresses végétariennes et véganes du monde entier, jusqu’aux petites cantines que les grandes applications ignorent.": "يجمع عناوين الطعام النباتي والنباتي الصرف في العالم كله، حتى المطاعم الصغيرة التي تغفلها التطبيقات الكبرى.",
  // homeexchange
  "Échanger sa maison plutôt que payer un hôtel.": "تبادل البيوت بدل دفع ثمن فندق.",
  "Vous logez gratuitement chez quelqu’un qui logera chez vous, tout de suite ou plus tard grâce à des points. L’abonnement coûtait 175 € par an en 2026.": "تقيم مجانًا عند شخص سيقيم عندك، فورًا أو لاحقًا بفضل النقاط. كان الاشتراك 175 € في السنة عام 2026.",
  "Il faut un logement à proposer, et s’y prendre plusieurs mois à l’avance pour les destinations recherchées.": "يجب أن يكون لديك مسكن تعرضه، وأن تبدأ قبل عدة أشهر للوجهات المطلوبة.",
  // hostelworld
  "Les auberges, quand on part à plusieurs avec un petit budget.": "بيوت الشباب، لمجموعة بميزانية صغيرة.",
  "Beaucoup ont des chambres privées pour quatre ou six : le prix d’un dortoir, l’intimité d’un hôtel.": "لدى كثير منها غرف خاصة لأربعة أو ستة: سعر غرفة مشتركة وخصوصية فندق.",
  // ifood
  "La livraison brésilienne.": "توصيل الطعام على الطريقة البرازيلية.",
  "Domine le marché : c’est là que sont les restaurants et les promotions.": "يهيمن على السوق: المطاعم والعروض كلها هناك.",
  // indrive
  "Vous proposez votre prix, le chauffeur accepte ou non.": "تقترح سعرك، والسائق يقبل أو يرفض.",
  "Le marchandage, mais dans l’application et sans parler la langue. Souvent le moins cher en Amérique latine, en Asie centrale et en Afrique.": "المساومة، لكن داخل التطبيق ودون التحدث باللغة. غالبًا الأرخص في أمريكا اللاتينية وآسيا الوسطى وأفريقيا.",
  // ioverlander
  "Où dormir en van sur les routes des Amériques.": "أين تنام في مركبتك على طرق الأمريكتين.",
  "Bivouacs, campings, points d’eau et douches, signalés par ceux qui viennent d’y passer. L’équivalent de park4night pour l’Amérique latine et l’Afrique.": "أماكن تخييم حرّة ومخيمات ونقاط ماء وحمّامات، يبلّغ عنها من مرّ بها للتو. نظير park4night في أمريكا اللاتينية وأفريقيا.",
  "Les cartes hors ligne demandent un abonnement. Fiez-vous à la note la plus récente : certaines fiches ont plusieurs années.": "الخرائط دون اتصال تتطلب اشتراكًا. اعتمد على أحدث تقييم: بعض الصفحات عمرها سنوات.",
  // irctc
  "Les trains indiens, réservés à l’avance.": "القطارات الهندية، محجوزة مسبقًا.",
  "Les grandes lignes se remplissent des semaines à l’avance. Réserver soi-même évite les files et les intermédiaires qui prennent une commission.": "تمتلئ الخطوط الكبرى قبل أسابيع. الحجز بنفسك يجنّبك الطوابير والوسطاء الذين يأخذون عمولة.",
  "L’inscription depuis l’étranger demande un code reçu par SMS et par e-mail, et de petits frais : faites-la avant de partir.": "يتطلب التسجيل من الخارج رمزًا عبر SMS وآخر بالبريد الإلكتروني ورسمًا صغيرًا: أنجزه قبل السفر.",
  // istanbulkart
  "La carte qui ouvre métro, tram, bus, funiculaire et ferry.": "بطاقة المترو والترام والحافلة والقطار المائل والعبّارة.",
  "Sans elle, chaque trajet coûte nettement plus cher. Elle s’achète aux bornes des stations pour quelques euros, se recharge dans l’application et peut servir à plusieurs personnes.": "من دونها تكلّف كل رحلة أكثر بوضوح. تُشترى من أجهزة المحطات ببضعة يوروهات، وتُشحن في التطبيق، ويمكن أن يستخدمها عدة أشخاص.",
  "Prenez-la dès l’aéroport. Elle vaut aussi sur les ferries du Bosphore : la plus belle traversée de la ville, à peine plus chère qu’un trajet en métro.": "خذها من المطار مباشرة. وهي صالحة أيضًا على عبّارات البوسفور: أجمل عبور في المدينة، بسعر يزيد قليلًا عن المترو.",
  // italo
  "Le concurrent privé des trains rapides italiens.": "المنافس الخاص للقطارات السريعة الإيطالية.",
  "Dessert les mêmes grandes lignes que Trenitalia, souvent moins cher au même horaire : comparez les deux avant d’acheter.": "يخدم الخطوط الكبرى نفسها التي تخدمها Trenitalia، وغالبًا أرخص في التوقيت نفسه: قارن بينهما قبل الشراء.",
  // izi-travel
  "Des visites guidées audio, gratuites.": "جولات صوتية مجانية.",
  "Des milliers de parcours enregistrés par des musées et des offices de tourisme, à télécharger puis à écouter en marchant.": "آلاف المسارات سجّلتها متاحف ومكاتب سياحة، تحمّلها ثم تستمع إليها وأنت تمشي.",
  "La qualité varie beaucoup d’une ville à l’autre : vérifiez avant de compter dessus.": "تختلف الجودة كثيرًا من مدينة إلى أخرى: تحقّق قبل الاعتماد عليه.",
  // kakao-t
  "Le taxi en Corée du Sud.": "سيارة الأجرة في كوريا الجنوبية.",
  "L’application qu’utilisent les Coréens, partout dans le pays. Le même éditeur propose k.ride, pensée pour les visiteurs.": "التطبيق الذي يستخدمه الكوريون في كل البلاد. وللشركة نفسها تطبيق k.ride المصمّم للزوّار.",
  "Si votre carte est refusée, choisissez de payer directement le chauffeur. Uber marche aussi à Séoul, souvent plus cher.": "إذا رُفضت بطاقتك، فاختر الدفع للسائق مباشرة. يعمل Uber أيضًا في سيول، وغالبًا بسعر أعلى.",
  // kakaomap
  "La carte qui marche vraiment en Corée du Sud.": "الخريطة التي تعمل فعلًا في كوريا الجنوبية.",
  "Correspondances de métro, sorties numérotées et horaires de bus, avec une interface en anglais. Fin 2026, les cartes étrangères n’y donnaient toujours pas d’itinéraire à pied.": "وصلات المترو والمخارج المرقّمة ومواعيد الحافلات، بواجهة إنجليزية. وفي نهاية 2026 كانت الخرائط الأجنبية لا تزال بلا مسارات للمشي هناك.",
  // klook
  "Les billets et les pass de transport en Asie.": "التذاكر وبطاقات النقل في آسيا.",
  "Des entrées, mais surtout des cartes de transport, des cartes SIM et des navettes d’aéroport, souvent moins chères qu’au guichet et sans file à l’arrivée.": "تذاكر دخول، والأهم بطاقات النقل وشرائح SIM والنقل من المطار، غالبًا أرخص من الشباك ودون طابور عند الوصول.",
  "Comparez avec GetYourGuide : catalogues et prix diffèrent d’un pays à l’autre.": "قارن مع GetYourGuide: تختلف القوائم والأسعار من بلد إلى آخر.",
  // knutsford-express
  "Le car climatisé qui relie les villes jamaïcaines.": "الحافلة المكيّفة التي تصل بين مدن جامايكا.",
  "Louer une voiture coûte cher, et l’on y roule à gauche. Knutsford relie Kingston, Montego Bay, Ocho Rios et Negril à heure fixe, bagages en soute.": "استئجار سيارة غالٍ، والقيادة هناك على اليسار. تربط Knutsford كينغستون ومونتيغو باي وأوتشو ريوس ونيغريل بمواعيد ثابتة، والأمتعة في الصندوق.",
  // komoot
  "Les itinéraires de randonnée et de vélo, guidés à la voix.": "مسارات مشي ودراجات بإرشاد صوتي.",
  "Sentiers, revêtement, dénivelé réel : la cartographie européenne est très fine, et la navigation vocale suit un chemin de terre aussi bien qu’une route.": "الدروب ونوع الأرضية وفرق الارتفاع الحقيقي: خرائط أوروبا دقيقة جدًا، والإرشاد الصوتي يتبع الطريق الترابي كما يتبع المعبّد.",
  "Une première région est offerte ; les suivantes, et leurs cartes hors ligne, sont payantes.": "المنطقة الأولى مجانية، وما بعدها مع خرائطه دون اتصال مدفوع.",
  // libertybus
  "Les bus de Jersey, horaires et billets.": "حافلات جيرسي: المواعيد والتذاكر.",
  "L’île se traverse très bien en bus, et le pass à la journée revient bien moins cher qu’une voiture de location.": "يسهل التجوّل في الجزيرة بالحافلة، وبطاقة اليوم أرخص بكثير من سيارة مستأجرة.",
  // lyft
  "L’autre VTC nord-américain.": "تطبيق طلب السيارات الآخر في أمريكا الشمالية.",
  "Les prix d’Uber et de Lyft divergent selon l’heure et le quartier : comparer prend quinze secondes et fait souvent gagner plusieurs dollars.": "تختلف أسعار Uber وLyft حسب الساعة والحي: المقارنة تستغرق خمس عشرة ثانية وتوفّر غالبًا عدة دولارات.",
  // marti
  "Trottinettes, scooters et taxis en Turquie.": "سكوترات ودراجات نارية وسيارات أجرة في تركيا.",
  "Appelle un taxi officiel avec le compteur, comme BiTaksi : avoir les deux double les chances aux heures de pointe.": "يطلب سيارة أجرة رسمية بالعدّاد مثل BiTaksi: وجود الاثنين يضاعف فرصك في ساعات الذروة.",
  // maxim-taxi
  "Un VTC à petit prix, du Tadjikistan à l’Indonésie.": "رحلات رخيصة، من طاجيكستان إلى إندونيسيا.",
  "Présent à Douchanbé et dans quantité de villes moyennes que les grandes applications oublient. La commande se fait sans parler la langue.": "حاضر في دوشنبه وفي مدن متوسطة كثيرة تنساها التطبيقات الكبرى. ويتم الطلب دون التحدث باللغة.",
  // mobiliteit
  "Les transports luxembourgeois, gratuits dans tout le pays.": "النقل في لوكسمبورغ، مجاني في البلد كله.",
  "Bus, trams et trains sont gratuits pour tout le monde, visiteurs compris. L’application sert seulement à savoir quoi prendre et quand.": "الحافلات والترام والقطارات مجانية للجميع، ومنهم الزوّار. التطبيق يخبرك فقط بما تركبه ومتى.",
  "La gratuité s’arrête à la première classe et aux trajets qui sortent du pays.": "لا تشمل المجانية الدرجة الأولى ولا الرحلات التي تغادر البلد.",
  // moovit
  "Les transports en commun, même loin des capitales.": "النقل العام، حتى بعيدًا عن العواصم.",
  "Couvre des milliers de villes moyennes que les grandes applications ignorent, avec des horaires souvent tenus à jour par les usagers.": "يغطي آلاف المدن المتوسطة التي تغفلها التطبيقات الكبرى، بمواعيد يحدّثها الركاب غالبًا.",
  // naver-map
  "La carte des Coréens, avec une version anglaise.": "خريطة الكوريين، بنسخة إنجليزية.",
  "Itinéraires à pied, en bus et en métro, là où Google Maps reste incomplet.": "مسارات مشيًا وبالحافلة والمترو، حيث لا يزال Google Maps ناقصًا.",
  // navitime
  "Les trains japonais expliqués en anglais.": "القطارات اليابانية مشروحة بالإنجليزية.",
  "Donne le quai et la correspondance, et dit si le train est couvert par le Japan Rail Pass.": "يعطيك الرصيف والوصلة، ويخبرك إن كان القطار مشمولًا في Japan Rail Pass.",
  // nina
  "Les alertes officielles allemandes : intempéries, crues, incidents.": "التنبيهات الألمانية الرسمية: عواصف وفيضانات وحوادث.",
  "Publiée par l’office fédéral de protection civile. La géolocalisation suffit pour être prévenu là où vous êtes, sans compte à créer.": "يصدره المكتب الاتحادي للحماية المدنية. يكفي موقعك لتصلك التنبيهات حيث أنت، دون إنشاء حساب.",
  // nomad-esim
  "Une eSIM de données, parfois moins chère qu’Airalo.": "شريحة eSIM للبيانات، أحيانًا أرخص من Airalo.",
  "Un forfait acheté avant le départ, activé en scannant un code. D’un pays à l’autre, l’écart de prix va parfois du simple au double : comparez.": "باقة تُشترى قبل السفر وتُفعَّل بمسح رمز. حسب البلد، قد تكلّف إحداهما ضعف الأخرى: قارن.",
  "Il faut un téléphone compatible et déverrouillé. Une eSIM fournit des données, pas de numéro local.": "يلزم هاتف متوافق وغير مقفل. توفّر eSIM البيانات، لا رقمًا محليًا.",
  // ns
  "Les trains néerlandais, et le supplément à ne pas oublier.": "القطارات الهولندية، والرسم الإضافي الذي لا يُنسى.",
  "Le réseau est dense et fréquent. Entre Schiphol et Rotterdam, l’Intercity direct demande un petit supplément, bien moins cher que l’amende.": "الشبكة كثيفة والقطارات متقاربة. بين سخيبول وروتردام، يتطلب Intercity direct رسمًا إضافيًا صغيرًا، أرخص بكثير من الغرامة.",
  // obilet
  "Bus entre les villes turques, et vols intérieurs.": "حافلات بين المدن التركية، ورحلات جوية داخلية.",
  "Le réseau de bus turc est excellent et bon marché, mais chaque compagnie vend de son côté. Obilet les rassemble en une recherche.": "شبكة الحافلات التركية ممتازة ورخيصة، لكن كل شركة تبيع على حدة. يجمعها Obilet في بحث واحد.",
  // octopus
  "La carte qui paie tout à Hong Kong.": "البطاقة التي تدفع كل شيء في هونغ كونغ.",
  "Métro, bus, tram et ferry, mais aussi supérettes et distributeurs. Elle s’ajoute au téléphone.": "المترو والحافلة والترام والعبّارة، وأيضًا المتاجر الصغيرة وآلات البيع. ويمكن إضافتها إلى الهاتف.",
  // oebb
  "Les trains autrichiens et les trains de nuit.": "القطارات النمساوية والقطارات الليلية.",
  "L’Autriche a relancé les trains de nuit à travers l’Europe : une nuit d’hôtel économisée et un vol en moins, à réserver ici.": "أعادت النمسا القطارات الليلية عبر أوروبا: ليلة فندق أقل ورحلة جوية أقل، تُحجز من هنا.",
  // omio
  "Trains et bus européens, tous opérateurs.": "قطارات أوروبا وحافلاتها، لكل الشركات.",
  "Compare en une recherche des compagnies qu’il faudrait sinon consulter une par une.": "يقارن في بحث واحد شركات كنت ستراجعها واحدة تلو الأخرى.",
  // organic-maps
  "Toute la carte du pays dans le téléphone, sans réseau ni compte.": "خريطة البلد كاملة في الهاتف، دون شبكة أو حساب.",
  "Se télécharge avant de partir et marche en avion comme au fond d’une vallée. Ni publicité ni pistage : les données viennent d’OpenStreetMap.": "حمّلها قبل السفر لتعمل في الطائرة وفي قاع الوادي. لا إعلانات ولا تتبّع: البيانات من OpenStreetMap.",
  "Moins d’avis et d’horaires que sur Google Maps : un outil pour s’orienter, pas pour découvrir.": "تقييمات ومواعيد أقل من Google Maps: أداة لمعرفة الطريق، لا للاستكشاف.",
  // papago
  "Le traducteur à l’aise en coréen et en japonais.": "المترجم المتمكّن من الكورية واليابانية.",
  "Tient le registre poli, comprend les menus et traduit une photo de carte en une seconde. En mode conversation, chaque moitié de l’écran se tourne vers son lecteur.": "يحافظ على الصيغة المهذّبة ويفهم قوائم الطعام ويترجم صورة القائمة في ثانية. في وضع المحادثة، يتّجه كل نصف من الشاشة نحو قارئه.",
  // park4night
  "Où dormir en van, et où se garer la nuit.": "أين تنام في مركبتك، وأين توقفها ليلًا.",
  "Des centaines de milliers d’emplacements signalés par des voyageurs, avec l’eau, les toilettes, le calme et ce qui est autorisé.": "مئات الآلاف من الأماكن يبلّغ عنها المسافرون، مع الماء والمراحيض والهدوء وما هو مسموح.",
  "Un emplacement toléré ne l’est pas partout ni toute l’année : les commentaires récents valent mieux que la fiche.": "المكان الذي يُتسامح فيه ليس كذلك في كل مكان ولا طوال السنة: التعليقات الحديثة أفضل من الوصف.",
  // pathao
  "Moto-taxi et livraison au Népal et au Bangladesh.": "دراجات أجرة وتوصيل في نيبال وبنغلاديش.",
  "À Katmandou, la moto est le moyen le plus rapide de traverser la ville, et l’application évite de négocier chaque course.": "في كاتماندو، الدراجة النارية أسرع وسيلة لعبور المدينة، والتطبيق يغنيك عن المساومة في كل رحلة.",
  // peakvisor
  "Le nom des montagnes, en visant l’horizon.": "أسماء الجبال، بتوجيه الهاتف نحو الأفق.",
  "Levez l’appareil photo et chaque sommet s’affiche avec son nom et son altitude : exactement ce qu’on cherche depuis un col.": "ارفع الكاميرا فتظهر كل قمة باسمها وارتفاعها: هذا بالضبط ما تريد معرفته عند ممر جبلي.",
  "La version gratuite se limite à un lieu par jour, sans carte hors ligne.": "النسخة المجانية محدودة بمكان واحد في اليوم، دون خريطة بلا اتصال.",
  // pedidosya
  "La livraison de repas en Amérique latine hispanophone.": "توصيل الوجبات في أمريكا اللاتينية الناطقة بالإسبانية.",
  "De Buenos Aires à La Paz, une application que les restaurants utilisent vraiment. Elle livre aussi les courses, pratique en appartement.": "من بوينس آيرس إلى لاباز، تطبيق تستخدمه المطاعم فعلًا. ويوصل البقالة أيضًا، وهو عملي في شقة.",
  // pickme
  "Les tuk-tuks sri-lankais au tarif affiché, et les voitures.": "التوك توك في سريلانكا بسعر معروض، والسيارات أيضًا.",
  "À Colombo, le prix annoncé à un touriste atteint souvent plusieurs fois le tarif local. PickMe affiche le sien avant le départ, tuk-tuk compris.": "في كولومبو، يبلغ السعر المعلن للسائح غالبًا عدة أضعاف السعر المحلي. يعرض PickMe سعره قبل الانطلاق، حتى للتوك توك.",
  // pleco
  "Le dictionnaire chinois qui lit les caractères.": "القاموس الصيني الذي يقرأ الرموز.",
  "En Chine, le plus dur n’est pas de parler, c’est de lire. Tracez un caractère au doigt : Pleco donne le pinyin et le sens, entièrement hors ligne.": "في الصين، الأصعب ليس الكلام بل القراءة. ارسم الرمز بإصبعك: يعطيك Pleco البينيين والمعنى، دون اتصال بالكامل.",
  "La lecture par l’appareil photo est une option payante, en un seul achat.": "القراءة بالكاميرا خيار مدفوع، يُشترى مرة واحدة.",
  // proton-vpn
  "Un VPN gratuit, sans publicité.": "شبكة VPN مجانية دون إعلانات.",
  "Utile sur le Wi-Fi d’un aéroport ou d’un hôtel, et pour joindre vos services depuis un pays qui les bloque. L’offre gratuite n’a ni limite de données ni journal d’activité.": "مفيدة على Wi-Fi المطار أو الفندق، وللوصول إلى خدماتك من بلد يحجبها. النسخة المجانية بلا حد للبيانات وبلا سجل للنشاط.",
  "Beaucoup de VPN gratuits revendent votre historique ; Proton vit de ses abonnés payants. Certains pays restreignent les VPN : renseignez-vous avant de partir.": "كثير من شبكات VPN المجانية يبيع سجل تصفّحك، أما Proton فيعيش من مشتركيه. تقيّد بعض البلدان VPN: استعلم قبل السفر.",
  // rail-planner
  "Tous les horaires ferroviaires européens, hors ligne.": "كل مواعيد القطارات الأوروبية، دون اتصال.",
  "Conçue pour les pass Interrail, mais utile sans en avoir un : les horaires d’une trentaine de pays se consultent dans un train sans réseau.": "صُمّم لبطاقات Interrail، لكنه مفيد من دونها: مواعيد نحو ثلاثين بلدًا في متناولك داخل قطار بلا شبكة.",
  // rapido
  "Les motos-taxis indiennes, pour traverser les embouteillages.": "دراجات الأجرة الهندية، لعبور الزحام.",
  "En ville, la moto met bien moins de temps que la voiture et coûte bien moins cher. Rapido propose aussi les rickshaws, au prix affiché.": "في المدينة، الدراجة النارية أسرع بكثير من السيارة وأرخص بكثير. ولدى Rapido أيضًا الريكشا بالسعر المعروض.",
  "Le casque passager est fourni, mais la circulation reste rude : pour les trajets courts. Les motos-taxis ne sont pas autorisées partout.": "تُوفَّر خوذة للراكب، لكن حركة السير قاسية: للرحلات القصيرة. ودراجات الأجرة غير مسموحة في كل مكان.",
  // rappi
  "Livraison et courses en Amérique latine.": "توصيل ومشتريات في أمريكا اللاتينية.",
  "Restaurants, supermarchés, pharmacies, et même de l’argent liquide dans certains pays, sans chercher un distributeur le soir.": "مطاعم ومتاجر كبرى وصيدليات، وحتى نقود في بعض البلدان، دون البحث عن صراف آلي مساءً.",
  // redbus
  "Les bus, en Inde et au-delà.": "الحافلات، في الهند وخارجها.",
  "Rassemble des centaines de compagnies et les avis sur l’état des bus, ce qui compte sur douze heures de trajet.": "يجمع مئات الشركات والآراء حول حالة الحافلات، وهذا مهم في رحلة من اثنتي عشرة ساعة.",
  // renfe
  "Les trains espagnols, AVE compris.": "القطارات الإسبانية، ومنها AVE.",
  "Le deuxième réseau à grande vitesse du monde, avec de vrais petits prix quand on réserve tôt. Comparez avec Ouigo et Iryo sur les mêmes lignes.": "ثاني أكبر شبكة قطارات فائقة السرعة في العالم، بأسعار منخفضة فعلًا عند الحجز المبكر. قارن مع Ouigo وIryo على الخطوط نفسها.",
  // revolut
  "Le même principe que Wise, avec des sous-comptes par devise.": "مبدأ Wise نفسه، مع حساب فرعي لكل عملة.",
  "Pratique pour mettre de côté le budget du voyage et voir ce qu’il en reste.": "عملي لتخصيص ميزانية الرحلة ومعرفة ما تبقّى منها.",
  "Avec la formule gratuite, les retraits sont sans frais jusqu’à 200 € ou cinq retraits par mois.": "في الباقة المجانية، السحب دون رسوم حتى 200 € أو خمس عمليات سحب في الشهر.",
  // rome2rio
  "Comment aller de A à B, par tous les moyens.": "كيف تصل من A إلى B بكل الوسائل.",
  "Train, bus, avion, ferry et voiture d’un coup, avec durées et ordres de prix, même pour des trajets auxquels personne ne pense.": "قطار وحافلة وطائرة وعبّارة وسيارة دفعة واحدة، مع المدد والأسعار التقريبية، حتى لمسارات لا تخطر على بال أحد.",
  "Les prix sont indicatifs : la réservation se fait chez l’opérateur.": "الأسعار تقريبية: الحجز يتم لدى الشركة الناقلة.",
  // rtl-maldives
  "Les ferries publics maldiviens, pour quelques euros.": "عبّارات المالديف العامة، ببضعة يوروهات.",
  "L’hydravion vers un atoll coûte quelques centaines d’euros, le ferry public de deux à dix euros le plus souvent. RTL en donne les horaires et les billets.": "تكلّف الطائرة المائية إلى جزيرة مرجانية مئات اليوروهات، والعبّارة العامة غالبًا بين يوروهين وعشرة. تجد المواعيد والتذاكر لدى RTL.",
  "Ils ne circulent pas tous les jours, et jamais le vendredi matin : vérifiez avant de caler vos dates.": "لا تعمل كل يوم، ولا تعمل أبدًا صباح الجمعة: تحقّق قبل تثبيت مواعيدك.",
  // safeboda
  "Les motos-taxis de Kampala, avec un casque et un prix fixé.": "دراجات الأجرة في كمبالا، بخوذة وسعر محدّد.",
  "La moto est souvent le seul moyen de traverser Kampala à l’heure. SafeBoda fournit un casque au passager, forme ses conducteurs et fixe le prix d’avance.": "الدراجة النارية غالبًا الوسيلة الوحيدة لعبور كمبالا في الوقت المناسب. توفّر SafeBoda خوذة للراكب، وتدرّب سائقيها، وتحدّد السعر مسبقًا.",
  // safetravel
  "L’état des routes et les alertes, en Islande.": "حالة الطرق والتنبيهات في آيسلندا.",
  "Une route peut fermer en quelques heures à cause du vent ou de la neige, même en été sur les pistes de l’intérieur. Vous pouvez aussi y déposer votre itinéraire pour les secours.": "قد يُغلق طريق خلال ساعات بسبب الرياح أو الثلج، حتى في الصيف على الطرق الداخلية. ويمكنك أيضًا ترك مسارك لفرق الإنقاذ.",
  // safety-tips
  "Les alertes séisme, tsunami et typhon du Japon, en anglais.": "تنبيهات الزلازل والتسونامي والأعاصير في اليابان، بالإنجليزية.",
  "L’alerte sismique arrive quelques secondes avant la secousse : assez pour s’écarter d’une fenêtre. L’application officielle du tourisme explique aussi quoi faire.": "يصل تنبيه الزلزال قبل الهزّة بثوانٍ: وهذا يكفي للابتعاد عن نافذة. ويشرح التطبيق السياحي الرسمي أيضًا ما يجب فعله.",
  "Quinze langues, mais pas le français.": "خمس عشرة لغة، لكن ليس بينها العربية.",
  // saily
  "Une eSIM achetée avant de partir, activée à l’atterrissage.": "شريحة eSIM تُشترى قبل السفر وتُفعَّل عند الهبوط.",
  "Hors forfait, beaucoup d’opérateurs facturent encore au mégaoctet. Une eSIM coûte quelques euros pour la semaine, sans boutique ni Wi-Fi à chercher.": "خارج الباقة، لا يزال مشغّلون كثيرون يحاسبون بالميغابايت. تكلّف eSIM بضعة يوروهات للأسبوع، دون البحث عن متجر أو Wi-Fi.",
  "Il faut un téléphone compatible et désimlocké. Gardez votre carte SIM active pour les appels et les codes reçus par SMS.": "يلزم هاتف متوافق وغير مقفل. أبقِ شريحة SIM الخاصة بك مفعّلة للمكالمات ورموز SMS.",
  // sbb
  "Les trains, bus, bateaux et téléphériques suisses.": "قطارات سويسرا وحافلاتها وقواربها وتلفريكاتها.",
  "Tout le pays dans un seul horaire, et les correspondances de trois minutes sont tenues. Les billets dégriffés s’y achètent aussi : la façon la plus simple de payer moins.": "البلد كله في جدول واحد، ووصلات الدقائق الثلاث تنجح فعلًا. وتُباع هناك التذاكر المخفّضة أيضًا: أبسط طريقة لتدفع أقل.",
  // skyscanner
  "Chercher « partout », et laisser le prix décider.": "ابحث عن «أي مكان» ودع السعر يقرّر.",
  "Avec des dates souples, la meilleure façon de trouver une destination bon marché quand le groupe n’a pas d’idée fixe.": "بتواريخ مرنة، هي أفضل طريقة لإيجاد وجهة رخيصة حين لا تملك المجموعة فكرة محدّدة.",
  // sncf-connect
  "Les trains français, et les billets à petit prix.": "القطارات الفرنسية، والتذاكر الرخيصة.",
  "Les ventes ouvrent plusieurs mois à l’avance et les tarifs les plus bas partent en premier. Les cartes de réduction sont vite rentables, parfois dès deux allers-retours.": "يبدأ البيع قبل عدة أشهر، وأدنى الأسعار تنفد أولًا. وبطاقات التخفيض تعوّض ثمنها بسرعة، أحيانًا بعد رحلتي ذهاب وإياب.",
  // suica
  "La carte de transport, directement dans le téléphone.": "بطاقة النقل، مباشرة في الهاتف.",
  "Se recharge par carte bancaire et paie aussi dans les supérettes et les distributeurs de boissons.": "تُشحن ببطاقة مصرفية، وتدفع بها أيضًا في المتاجر الصغيرة وآلات المشروبات.",
  "Sur iPhone, l’ajout est direct. Avec un Android acheté hors du Japon, prenez plutôt la carte physique, en gare.": "على iPhone تُضاف مباشرة. أما مع هاتف Android اشتُري خارج اليابان، فالأفضل البطاقة العادية من المحطة.",
  // swiggy
  "La livraison en Inde.": "توصيل الطعام في الهند.",
  "Se partage le pays avec Zomato : les restaurants diffèrent, comparer vaut le coup.": "يتقاسم البلد مع Zomato: المطاعم تختلف، والمقارنة تستحق.",
  // tabelog
  "Le guide où les Japonais choisissent leur restaurant.": "الدليل الذي يختار منه اليابانيون مطاعمهم.",
  "La notation est sévère : au-dessus de 3,5 sur 5, l’adresse est excellente. Les fiches indiquent la fourchette de prix du midi et du soir.": "التقييم صارم: فوق 3,5 من 5 يكون المكان ممتازًا. وتذكر الصفحات نطاق الأسعار للغداء والعشاء.",
  // talabat
  "La livraison au Moyen-Orient.": "التوصيل في الشرق الأوسط.",
  "Repas, courses et pharmacie, avec des restaurants qui n’apparaissent nulle part ailleurs.": "وجبات وبقالة وصيدلية، مع مطاعم لا تظهر في أي مكان آخر.",
  // thefork
  "Les réservations de restaurant, souvent avec une remise.": "حجز المطاعم، غالبًا مع تخفيض.",
  "Réservez depuis l’étranger sans téléphoner. Les remises, de vingt à cinquante pour cent, portent sur les créneaux creux : surtout le déjeuner.": "احجز من الخارج دون اتصال هاتفي. التخفيضات، من عشرين إلى خمسين بالمئة، تخص الأوقات الهادئة: الغداء خصوصًا.",
  // tiqets
  "Les billets de musées, sans la file d’attente.": "تذاكر المتاحف، دون طابور.",
  "Sagrada Família, Colisée, Rijksmuseum : le billet à heure fixe s’achète ici et s’ouvre sur le téléphone.": "ساغرادا فاميليا والكولوسيوم ومتحف ريكز: التذكرة المحدّدة بساعة تُشترى هنا وتُفتح على الهاتف.",
  "Les lieux les plus demandés affichent complet plusieurs jours à l’avance : réservez tôt.": "تنفد تذاكر الأماكن الأكثر طلبًا قبل عدة أيام: احجز مبكرًا.",
  // too-good-to-go
  "Les invendus du jour, au tiers du prix.": "ما لم يُبَع اليوم، بثلث السعر.",
  "Boulangeries, épiceries et restaurants bradent ce qui ne passera pas la nuit : souvent un vrai repas pour quatre ou cinq euros.": "تبيع المخابز والمتاجر والمطاعم بسعر رخيص ما لن يبقى إلى الغد: غالبًا وجبة حقيقية بأربعة أو خمسة يوروهات.",
  "Le panier est une surprise et se retire dans un créneau précis : réservez le matin pour le soir.": "محتوى الكيس مفاجأة، ويُستلم في وقت محدّد: احجز صباحًا للمساء.",
  // trafi
  "Les transports de Vilnius et des grandes villes lituaniennes.": "النقل في فيلنيوس ومدن ليتوانيا الكبرى.",
  "Les horaires de bus et de trolleybus à Vilnius, Kaunas et Klaipėda. À Vilnius, le billet s’achète aussi dans l’application, sans chercher un kiosque.": "مواعيد الحافلات والترولي في فيلنيوس وكاوناس وكلايبيدا. وفي فيلنيوس تُشترى التذكرة من التطبيق أيضًا، دون البحث عن كشك.",
  // trainline
  "Les trains britanniques et européens.": "القطارات البريطانية والأوروبية.",
  "Au Royaume-Uni, le prix d’un même trajet va du simple au triple selon le moment de l’achat : l’application montre le tarif le moins cher de la journée.": "في المملكة المتحدة، قد يصل سعر الرحلة نفسها إلى ثلاثة أضعاف حسب وقت الشراء: يعرض التطبيق أرخص سعر في اليوم.",
  // transit
  "Les transports en Amérique du Nord.": "النقل العام في أمريكا الشمالية.",
  "Souvent plus précis que les applications officielles des réseaux, avec la position réelle des bus.": "غالبًا أدقّ من التطبيقات الرسمية للشبكات، مع الموقع الفعلي للحافلات.",
  // trendyol-go
  "L’autre livraison turque, souvent moins chère.": "تطبيق التوصيل التركي الآخر، وغالبًا أرخص.",
  "Ses promotions diffèrent de celles de Yemeksepeti : avec les deux, vous gagnez sur presque chaque commande.": "عروضه تختلف عن عروض Yemeksepeti: مع الاثنين توفّر في كل طلب تقريبًا.",
  // trenitalia
  "Les trains italiens, et le bon type de train.": "القطارات الإيطالية، ونوع القطار المناسب.",
  "Entre un Frecciarossa et un Regionale, le même trajet peut prendre deux heures de plus et coûter trois fois moins. L’application le montre clairement.": "بين Frecciarossa وRegionale، قد تطول الرحلة نفسها ساعتين وتكلّف ثلث السعر. والتطبيق يُظهر ذلك بوضوح.",
  "Validez le billet Regionale avant de monter, à la borne ou dans l’application : l’amende est immédiate.": "فعّل تذكرة Regionale قبل الصعود، في الجهاز أو في التطبيق: الغرامة فورية.",
  // trip-com
  "Les trains chinois et les vols asiatiques, réservables de l’étranger.": "قطارات الصين ورحلات آسيا الجوية، بحجز من الخارج.",
  "Vend les mêmes billets que le site officiel chinois, avec votre passeport et une carte étrangère, contre une petite commission.": "يبيع التذاكر نفسها التي يبيعها الموقع الصيني الرسمي، بجواز سفرك وبطاقة أجنبية، مقابل عمولة صغيرة.",
  "Les billets de train chinois sortent quinze jours avant le départ et partent vite pendant les fêtes.": "تُطرح تذاكر القطارات الصينية قبل خمسة عشر يومًا من المغادرة وتنفد بسرعة في الأعياد.",
  // ubcab
  "Les taxis d’Oulan-Bator, sans marchander.": "سيارات الأجرة في أولان باتور، دون مساومة.",
  "Héler une voiture au bord de la route reste courant, et le prix se discute. UBCab annonce le tarif et enregistre le trajet.": "لا يزال إيقاف سيارة على جانب الطريق شائعًا، والسعر يُساوَم عليه. يعلن UBCab السعر ويسجّل الرحلة.",
  // uber
  "La valeur sûre, là où elle existe.": "الخيار الآمن حيث يوجد.",
  "Prix annoncé d’avance et trajet enregistré : ce qui compte quand on ne parle pas la langue et qu’on ne connaît pas le chemin.": "سعر معلن مسبقًا ورحلة مسجّلة: هذا ما يهم حين لا تعرف اللغة ولا الطريق.",
  "Absent ou rare dans plusieurs pays : vérifiez avant de compter dessus, et gardez une application locale en secours.": "غائب أو نادر في عدة بلدان: تحقّق قبل الاعتماد عليه، واحتفظ بتطبيق محلي احتياطيًا.",
  // waze
  "La navigation en voiture, qui contourne les bouchons.": "ملاحة بالسيارة تتفادى الزحام.",
  "Les conducteurs signalent les incidents en temps réel, et l’itinéraire change avant que vous soyez dans le bouchon. Très utile en Italie et en Amérique latine.": "يبلّغ السائقون عن الحوادث في الوقت الفعلي، ويتغيّر المسار قبل أن تعلق في الزحام. مفيد جدًا في إيطاليا وأمريكا اللاتينية.",
  // wechat
  "Le passe-partout chinois : payer, appeler un taxi, réserver.": "المفتاح الشامل في الصين: دفع وسيارة أجرة وحجز.",
  "Beaucoup de commerces, de musées et de files d’attente passent par ses mini-programmes.": "متاجر ومتاحف وطوابير انتظار كثيرة تعمل عبر برامجه المصغّرة.",
  "Une carte étrangère s’ajoute après une vérification d’identité : faites-le avant le départ, pas à la caisse d’un restaurant.": "تُضاف البطاقة الأجنبية بعد التحقق من الهوية: افعل ذلك قبل السفر، لا أمام صندوق مطعم.",
  // what3words
  "Trois mots pour désigner un endroit sans adresse.": "ثلاث كلمات لتحديد مكان بلا عنوان.",
  "Le monde est découpé en carrés de trois mètres, chacun nommé par trois mots : de quoi dire à un chauffeur ou aux secours où vous êtes, quand la rue n’a pas de nom.": "العالم مقسّم إلى مربعات من ثلاثة أمتار، لكل منها ثلاث كلمات: تكفي لتخبر السائق أو الإسعاف بمكانك حين لا يكون للشارع اسم.",
  // wifi-map
  "Les points Wi-Fi ouverts, et leurs mots de passe.": "نقاط Wi-Fi المفتوحة وكلمات مرورها.",
  "Cafés, gares, aéroports, avec les codes partagés par d’autres voyageurs : de quoi tenir jusqu’à la carte SIM.": "مقاهٍ ومحطات ومطارات، برموز شاركها مسافرون آخرون: تكفيك إلى أن تحصل على شريحة SIM.",
  "La carte hors ligne est payante, et certains mots de passe sont périmés. Sur un Wi-Fi public, évitez les paiements.": "الخريطة دون اتصال مدفوعة، وبعض كلمات المرور قديم. على شبكة Wi-Fi عامة، تجنّب الدفع.",
  // wikiloc
  "Les traces GPS de ceux qui sont déjà passés.": "مسارات GPS لمن سبق أن مرّوا.",
  "Là où les sentiers ne sont pas balisés, elles valent mieux qu’une carte. Très fourni en Espagne, au Portugal et en Amérique latine.": "حيث لا علامات على الدروب، هي أفضل من خريطة. غني جدًا في إسبانيا والبرتغال وأمريكا اللاتينية.",
  "Une trace partagée n’est pas un itinéraire vérifié : lisez les commentaires et la date.": "المسار المشارَك ليس طريقًا مُتحقَّقًا منه: اقرأ التعليقات وانظر إلى التاريخ.",
  // wise
  "Payer et retirer au vrai taux de change.": "الدفع والسحب بسعر الصرف الحقيقي.",
  "La commission est affichée, là où une banque classique ajoute 2 à 3 % sans le dire. Sur deux semaines, l’écart se compte en dizaines d’euros.": "العمولة معروضة، بينما يضيف البنك التقليدي 2 إلى 3% دون أن يقول ذلك. وخلال أسبوعين يبلغ الفرق عشرات اليوروهات.",
  "Refusez toujours la conversion proposée par le distributeur ou le terminal (« payer en euros ? ») : c’est là que se cache le mauvais taux.": "ارفض دائمًا التحويل الذي يعرضه الصراف الآلي أو جهاز الدفع («هل تدفع بعملتك؟»): هناك يختبئ السعر السيئ.",
  // wolt
  "La livraison, des pays nordiques au Caucase.": "التوصيل، من بلدان الشمال إلى القوقاز.",
  "Très présente à Helsinki, Belgrade ou Tbilissi, avec les restaurants, les courses et les pharmacies.": "منتشر جدًا في هلسنكي وبلغراد وتبليسي، مع المطاعم والبقالة والصيدليات.",
  // xe-currency
  "Le taux du jour, même sans réseau.": "سعر اليوم، حتى دون شبكة.",
  "Garde le dernier taux connu en mémoire : de quoi vérifier un prix au marché sans connexion.": "يحتفظ بآخر سعر معروف: يكفي للتحقق من ثمن في السوق دون اتصال.",
  // yandex-go
  "Le VTC d’Asie centrale et du Caucase.": "تطبيق طلب السيارات في آسيا الوسطى والقوقاز.",
  "À Tachkent, Samarcande, Boukhara, Almaty ou Erevan, le prix s’affiche avant de monter, et la commande se fait sans parler la langue.": "في طشقند وسمرقند وبخارى وألماتي ويريفان، يظهر السعر قبل الركوب، ويتم الطلب دون التحدث باللغة.",
  "Prévoyez des espèces : la carte n’est pas acceptée partout. Un service du groupe russe Yandex.": "احمل نقودًا: البطاقة لا تُقبل في كل مكان. خدمة من مجموعة Yandex الروسية.",
  // yandex-maps
  "La carte la plus détaillée du Caucase et de l’Asie centrale.": "أدقّ خريطة للقوقاز وآسيا الوسطى.",
  "À Tbilissi, Bakou, Tachkent ou Almaty, elle connaît des commerces, des horaires et des lignes de minibus que les cartes occidentales ignorent.": "في تبليسي وباكو وطشقند وألماتي، تعرف متاجر ومواعيد وخطوط حافلات صغيرة تجهلها الخرائط الغربية.",
  "Un service du groupe russe Yandex.": "خدمة من مجموعة Yandex الروسية.",
  // yango
  "Un VTC bien implanté dans les capitales africaines.": "تطبيق طلب سيارات راسخ في العواصم الأفريقية.",
  "Affiche le prix avant la course, là où le taxi de rue se négocie à chaque trajet.": "يعرض السعر قبل الرحلة، بينما يُساوَم على سيارة الأجرة في الشارع كل مرة.",
  "La couverture change vite d’un pays à l’autre : vérifiez votre ville, et gardez de quoi payer un taxi en espèces.": "تتغيّر التغطية بسرعة من بلد إلى آخر: تحقّق من مدينتك، واحتفظ بنقود لسيارة أجرة.",
  // yassir
  "Le VTC et la livraison nés en Algérie.": "طلب السيارات والتوصيل، وُلد في الجزائر.",
  "L’application qu’utilisent les Algérois pour se déplacer, avec un prix annoncé avant la course. Présente aussi au Maroc, en Tunisie et au Sénégal.": "التطبيق الذي يتنقّل به سكان الجزائر العاصمة، بسعر معلن قبل الرحلة. متوفر أيضًا في المغرب وتونس والسنغال.",
  // yego-rwanda
  "Les voitures de Kigali, au prix connu d’avance.": "سيارات كيغالي بسعر معروف مسبقًا.",
  "Le tarif s’affiche avant la course et se paie par téléphone : plus rien à négocier.": "يظهر السعر قبل الرحلة ويُدفع بالهاتف: لم يبقَ ما تساوم عليه.",
  "Les motos y sont rares : dans la rue, convenez du prix avant de monter.": "الدراجات النارية نادرة فيه: في الشارع، اتفق على السعر قبل الركوب.",
  // yemeksepeti
  "La livraison de repas historique en Turquie.": "التطبيق العريق لتوصيل الوجبات في تركيا.",
  "Couvre des restaurants que les autres applications n’ont pas, jusque dans les villes moyennes.": "فيه مطاعم لا توجد في التطبيقات الأخرى، حتى في المدن المتوسطة.",
  // zomato
  "Les restaurants indiens, notés par ceux qui y mangent.": "مطاعم الهند بتقييم من يأكلون فيها.",
  "Des avis nombreux et récents, la livraison, et la distinction entre végétarien et « pure veg », qui compte beaucoup en Inde.": "آراء كثيرة وحديثة، وتوصيل، وتمييز بين النباتي و«pure veg»، وهو مهم جدًا في الهند.",
  // La mention du parrainage de BoursoBank.
  "Lien de parrainage : une prime pour vous et pour Tripora à l’ouverture effective du compte, selon l’offre en cours. Le lien direct est juste à côté.": "رابط إحالة: مكافأة لك ولـ Tripora عند فتح الحساب فعليًا، حسب العرض الحالي. الرابط المباشر بجانبه تمامًا.",
};
