/*
 * Les notifications de Tripora, dans le service worker.
 *
 * Importé par le service worker que génère Workbox (`importScripts` dans
 * vite.config.ts). Deux sortes de notifications arrivent ici :
 *
 * - sans contenu : une alerte de prix. Le serveur ne fait que réveiller le
 *   navigateur — ni destination ni prix ne passent par le service de
 *   notification — et on affiche un message fixe ; le détail se lit dans
 *   Tripora ;
 * - avec un contenu chiffré pour cet appareil (le navigateur l'a déjà
 *   déchiffré quand il nous parvient) : ce qui se passe dans un voyage — un
 *   message, une dépense, une arrivée, une décision. On le met en mots ici,
 *   dans la langue de l'interface, et le toucher ouvre le bon écran.
 *
 * Chrome exige qu'une notification soit affichée à chaque réveil
 * (`userVisibleOnly`) : on ne filtre que le message qu'on est déjà en train
 * de lire, page au premier plan.
 */
/* global self, caches -- le contexte d'un service worker. */

const NBSP = ' ';
const guillemets = (texte) => `«${NBSP}${texte}${NBSP}»`;

/*
 * Les textes, dans chaque langue traduite. Une langue sans entrée retombe sur
 * le français. Pour en ajouter une : un bloc ici, sur le modèle de l'anglais
 * (voir docs/TRADUCTIONS.md).
 */
const TEXTES = {
  fr: {
    prix: { titre: 'Un prix que vous suivez a baissé', corps: 'Ouvrez Tripora pour voir de combien.' },
    inconnu: { titre: 'Tripora', corps: 'Du nouveau dans votre voyage.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} nouveaux messages · ${d.voyage}`, corps: `${d.qui}${NBSP}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Nouvelle dépense · ${d.voyage}`,
      corps: `${d.qui} a ajouté ${guillemets(d.libelle)}${montant ? `${NBSP}: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} a rejoint le voyage.` }),
    sondage: (d) => ({
      titre: `Nouveau sondage · ${d.voyage}`,
      corps: `${d.qui} demande${NBSP}: ${guillemets(d.question)}${d.secret ? ' Vote secret.' : ''}`,
    }),
    destination: (d) => ({ titre: `C’est décidé${NBSP}!`, corps: `${d.voyage}${NBSP}: direction ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} vous confie ${guillemets(d.titre)}.` }),
    tous_ont_vote: (d) => ({
      titre: d.voyage,
      corps: `Tout le monde a voté sur la destination${NBSP}: à vous de trancher.`,
    }),
    envies: (d) => ({ titre: d.voyage, corps: 'Le groupe attend vos envies pour proposer des destinations.' }),
  },
  en: {
    prix: { titre: 'A price you’re watching just dropped', corps: 'Open Tripora to see by how much.' },
    inconnu: { titre: 'Tripora', corps: 'Something new in your trip.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} new messages · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `New expense · ${d.voyage}`,
      corps: `${d.qui} added “${d.libelle}”${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} joined the trip.` }),
    sondage: (d) => ({
      titre: `New poll · ${d.voyage}`,
      corps: `${d.qui} asks: “${d.question}”${d.secret ? ' Secret vote.' : ''}`,
    }),
    destination: (d) => ({ titre: 'It’s decided!', corps: `${d.voyage}: heading to ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} asked you to handle “${d.titre}”.` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Everyone has voted on the destination: your call.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'The group is waiting for your wishes to suggest destinations.' }),
  },
  es: {
    prix: { titre: 'Ha bajado un precio que sigues', corps: 'Abre Tripora para ver cuánto.' },
    inconnu: { titre: 'Tripora', corps: 'Hay novedades en tu viaje.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} mensajes nuevos · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Nuevo gasto · ${d.voyage}`,
      corps: `${d.qui} ha añadido «${d.libelle}»${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} se ha unido al viaje.` }),
    sondage: (d) => ({
      titre: `Nueva encuesta · ${d.voyage}`,
      corps: `${d.qui} pregunta: «${d.question}»${d.secret ? ' Voto secreto.' : ''}`,
    }),
    destination: (d) => ({ titre: '¡Decidido!', corps: `${d.voyage}: rumbo a ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} te encarga «${d.titre}».` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Todo el mundo ha votado el destino: te toca decidir.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'El grupo espera tus deseos para proponer destinos.' }),
  },
  de: {
    prix: { titre: 'Ein beobachteter Preis ist gesunken', corps: 'Öffne Tripora, um zu sehen, um wie viel.' },
    inconnu: { titre: 'Tripora', corps: 'Neues in deiner Reise.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} neue Nachrichten · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Neue Ausgabe · ${d.voyage}`,
      corps: `${d.qui} hat „${d.libelle}“ hinzugefügt${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} ist der Reise beigetreten.` }),
    sondage: (d) => ({
      titre: `Neue Umfrage · ${d.voyage}`,
      corps: `${d.qui} fragt: „${d.question}“${d.secret ? ' Geheime Abstimmung.' : ''}`,
    }),
    destination: (d) => ({ titre: 'Entschieden!', corps: `${d.voyage}: Es geht nach ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} überträgt dir „${d.titre}“.` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Alle haben über das Ziel abgestimmt: Jetzt entscheidest du.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'Die Gruppe wartet auf deine Wünsche, um Ziele vorzuschlagen.' }),
  },
  it: {
    prix: { titre: 'È sceso un prezzo che segui', corps: 'Apri Tripora per vedere di quanto.' },
    inconnu: { titre: 'Tripora', corps: 'Novità nel tuo viaggio.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} nuovi messaggi · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Nuova spesa · ${d.voyage}`,
      corps: `${d.qui} ha aggiunto «${d.libelle}»${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} si è unito al viaggio.` }),
    sondage: (d) => ({
      titre: `Nuovo sondaggio · ${d.voyage}`,
      corps: `${d.qui} chiede: «${d.question}»${d.secret ? ' Voto segreto.' : ''}`,
    }),
    destination: (d) => ({ titre: 'Deciso!', corps: `${d.voyage}: si va a ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} ti affida «${d.titre}».` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Tutti hanno votato la destinazione: tocca a te decidere.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'Il gruppo aspetta i tuoi desideri per proporre delle destinazioni.' }),
  },
  pt: {
    prix: { titre: 'Desceu um preço que segues', corps: 'Abre a Tripora para veres quanto.' },
    inconnu: { titre: 'Tripora', corps: 'Há novidades na tua viagem.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} mensagens novas · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Nova despesa · ${d.voyage}`,
      corps: `${d.qui} adicionou «${d.libelle}»${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} juntou-se à viagem.` }),
    sondage: (d) => ({
      titre: `Nova sondagem · ${d.voyage}`,
      corps: `${d.qui} pergunta: «${d.question}»${d.secret ? ' Voto secreto.' : ''}`,
    }),
    destination: (d) => ({ titre: 'Está decidido!', corps: `${d.voyage}: rumo a ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} confiou-te «${d.titre}».` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Toda a gente votou no destino: cabe-te decidir.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'O grupo está à espera dos teus desejos para propor destinos.' }),
  },
  nl: {
    prix: { titre: 'Een prijs die je volgt is gedaald', corps: 'Open Tripora om te zien hoeveel.' },
    inconnu: { titre: 'Tripora', corps: 'Er is nieuws in je reis.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} nieuwe berichten · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Nieuwe uitgave · ${d.voyage}`,
      corps: `${d.qui} heeft „${d.libelle}” toegevoegd${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} doet mee met de reis.` }),
    sondage: (d) => ({
      titre: `Nieuwe peiling · ${d.voyage}`,
      corps: `${d.qui} vraagt: „${d.question}”${d.secret ? ' Geheime stemming.' : ''}`,
    }),
    destination: (d) => ({ titre: 'Het is beslist!', corps: `${d.voyage}: op naar ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} heeft je „${d.titre}” toevertrouwd.` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Iedereen heeft gestemd over de bestemming: aan jou om te beslissen.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'De groep wacht op je wensen om bestemmingen voor te stellen.' }),
  },
  pl: {
    prix: { titre: 'Śledzona cena spadła', corps: 'Otwórz Tripora, aby zobaczyć, o ile.' },
    inconnu: { titre: 'Tripora', corps: 'W twoim wyjeździe są nowości.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `Nowe wiadomości: ${d.nombre} · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Nowy wydatek · ${d.voyage}`,
      corps: `${d.qui} dodaje „${d.libelle}”${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} dołącza do wyjazdu.` }),
    sondage: (d) => ({
      titre: `Nowa ankieta · ${d.voyage}`,
      corps: `${d.qui} pyta: „${d.question}”${d.secret ? ' Głosowanie tajne.' : ''}`,
    }),
    destination: (d) => ({ titre: 'Postanowione!', corps: `${d.voyage}: cel — ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} powierza ci: „${d.titre}”.` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Wszyscy zagłosowali na cel: decyzja należy do ciebie.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'Grupa czeka na twoje życzenia, aby zaproponować cele.' }),
  },
  tr: {
    prix: { titre: 'Takip ettiğin bir fiyat düştü', corps: 'Ne kadar olduğunu görmek için Tripora’yı aç.' },
    inconnu: { titre: 'Tripora', corps: 'Gezinde yenilikler var.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} yeni mesaj · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Yeni harcama · ${d.voyage}`,
      corps: `${d.qui} “${d.libelle}” ekledi${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} geziye katıldı.` }),
    sondage: (d) => ({
      titre: `Yeni anket · ${d.voyage}`,
      corps: `${d.qui} soruyor: “${d.question}”${d.secret ? ' Gizli oylama.' : ''}`,
    }),
    destination: (d) => ({ titre: 'Karar verildi!', corps: `${d.voyage}: rota ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} sana “${d.titre}” görevini verdi.` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Herkes rota için oy verdi: karar senin.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'Grup, rota önermek için isteklerini bekliyor.' }),
  },
  ru: {
    prix: { titre: 'Отслеживаемая цена снизилась', corps: 'Откройте Tripora, чтобы узнать насколько.' },
    inconnu: { titre: 'Tripora', corps: 'В вашей поездке есть новости.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `Новых сообщений: ${d.nombre} · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `Новый расход · ${d.voyage}`,
      corps: `${d.qui}: «${d.libelle}»${montant ? `, ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} теперь в поездке.` }),
    sondage: (d) => ({
      titre: `Новый опрос · ${d.voyage}`,
      corps: `${d.qui} спрашивает: «${d.question}»${d.secret ? ' Тайное голосование.' : ''}`,
    }),
    destination: (d) => ({ titre: 'Решено!', corps: `${d.voyage}: направление — ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} поручает вам: «${d.titre}».` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'Все проголосовали за направление: решать вам.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'Группа ждёт ваших пожеланий, чтобы предложить направления.' }),
  },
  ar: {
    prix: { titre: 'انخفض سعر تتابعه', corps: 'افتح Tripora لترى بكم.' },
    inconnu: { titre: 'Tripora', corps: 'هناك جديد في رحلتك.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `رسائل جديدة: ${d.nombre} · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `مصروف جديد · ${d.voyage}`,
      corps: `أضاف ${d.qui} «${d.libelle}»${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `انضمّ ${d.qui} إلى الرحلة.` }),
    sondage: (d) => ({
      titre: `استطلاع جديد · ${d.voyage}`,
      corps: `يسأل ${d.qui}: «${d.question}»${d.secret ? ' تصويت سري.' : ''}`,
    }),
    destination: (d) => ({ titre: 'تقرّر الأمر!', corps: `${d.voyage}: الوجهة ${d.destination}.` }),
    tache: (d) => ({ titre: d.voyage, corps: `أسند إليك ${d.qui} «${d.titre}».` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: 'صوّت الجميع على الوجهة: القرار لك.' }),
    envies: (d) => ({ titre: d.voyage, corps: 'المجموعة بانتظار رغباتك لاقتراح وجهات.' }),
  },
  zh: {
    prix: { titre: '你关注的价格降了', corps: '打开 Tripora 看看降了多少。' },
    inconnu: { titre: 'Tripora', corps: '你的行程有新动态。' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `${d.nombre} 条新消息 · ${d.voyage}`, corps: `${d.qui}：${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `新的花费 · ${d.voyage}`,
      corps: `${d.qui} 添加了“${d.libelle}”${montant ? `：${montant}` : ''}。`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} 加入了行程。` }),
    sondage: (d) => ({
      titre: `新投票 · ${d.voyage}`,
      corps: `${d.qui} 提问：“${d.question}”${d.secret ? ' 匿名投票。' : ''}`,
    }),
    destination: (d) => ({ titre: '定了！', corps: `${d.voyage}：目的地是${d.destination}。` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} 把“${d.titre}”交给了你。` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: '大家都为目的地投了票：由你来决定。' }),
    envies: (d) => ({ titre: d.voyage, corps: '小组在等你的愿望，好推荐目的地。' }),
  },
  ja: {
    prix: { titre: '追跡中の価格が下がりました', corps: 'いくら下がったか Tripora で確認しましょう。' },
    inconnu: { titre: 'Tripora', corps: 'トリップに新しい動きがあります。' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `新しいメッセージ ${d.nombre}件 · ${d.voyage}`, corps: `${d.qui}：${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `新しい支出 · ${d.voyage}`,
      corps: `${d.qui} が「${d.libelle}」を追加しました${montant ? `：${montant}` : ''}。`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} がトリップに参加しました。` }),
    sondage: (d) => ({
      titre: `新しい投票 · ${d.voyage}`,
      corps: `${d.qui} からの質問：「${d.question}」${d.secret ? ' 秘密投票です。' : ''}`,
    }),
    destination: (d) => ({ titre: '決まりました！', corps: `${d.voyage}：行き先は${d.destination}です。` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} から「${d.titre}」を任されました。` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: '全員が行き先に投票しました。決めるのはあなたです。' }),
    envies: (d) => ({ titre: d.voyage, corps: '行き先を提案するため、グループがあなたの希望を待っています。' }),
  },
  ko: {
    prix: { titre: '지켜보는 가격이 내려갔어요', corps: '얼마나 내려갔는지 Tripora에서 확인하세요.' },
    inconnu: { titre: 'Tripora', corps: '트립에 새 소식이 있어요.' },
    message: (d) =>
      d.nombre > 1
        ? { titre: `새 메시지 ${d.nombre}개 · ${d.voyage}`, corps: `${d.qui}: ${d.extrait}` }
        : { titre: `${d.qui} · ${d.voyage}`, corps: d.extrait },
    depense: (d, montant) => ({
      titre: `새 지출 · ${d.voyage}`,
      corps: `${d.qui} 님이 "${d.libelle}"을(를) 추가했어요${montant ? `: ${montant}` : ''}.`,
    }),
    membre: (d) => ({ titre: d.voyage, corps: `${d.qui} 님이 트립에 참여했어요.` }),
    sondage: (d) => ({
      titre: `새 투표 · ${d.voyage}`,
      corps: `${d.qui} 님의 질문: "${d.question}"${d.secret ? ' 비밀 투표예요.' : ''}`,
    }),
    destination: (d) => ({ titre: '정해졌어요!', corps: `${d.voyage}: 목적지는 ${d.destination}이에요.` }),
    tache: (d) => ({ titre: d.voyage, corps: `${d.qui} 님이 "${d.titre}"을(를) 맡겼어요.` }),
    tous_ont_vote: (d) => ({ titre: d.voyage, corps: '모두 목적지에 투표했어요. 이제 정할 차례예요.' }),
    envies: (d) => ({ titre: d.voyage, corps: '그룹이 목적지를 제안하려고 내 바람을 기다리고 있어요.' }),
  },
};

/* L'écran que le toucher ouvre, genre par genre. */
const ECRANS = {
  message: (id) => `/voyages/${id}/discussion`,
  depense: (id) => `/voyages/${id}/budget`,
  membre: (id) => `/voyages/${id}/participants`,
  sondage: (id) => `/voyages/${id}/sondages`,
  destination: (id) => `/voyages/${id}`,
  tache: (id) => `/voyages/${id}/qui-fait-quoi`,
  tous_ont_vote: (id) => `/voyages/${id}#trancher`,
  envies: (id) => `/voyages/${id}/mes-envies`,
};

/* Ce qui se remplace au lieu de s'empiler : la conversation, le rappel. */
const REMPLACABLES = new Set(['message', 'envies', 'tous_ont_vote', 'destination']);

function montantLisible(centimes, devise, langue) {
  if (typeof centimes !== 'number' || typeof devise !== 'string') return '';
  try {
    return new Intl.NumberFormat(langue, { style: 'currency', currency: devise }).format(centimes / 100);
  } catch {
    return '';
  }
}

/**
 * Le titre, le texte, l'étiquette et l'adresse d'une notification, à partir
 * de son contenu (ou de rien : une alerte de prix). Pure, et testée
 * (`src/lib/swAlertes.test.ts`).
 */
function composerLaNotification(contenu, langue) {
  const textes = TEXTES[langue] ?? TEXTES.fr;
  if (!contenu || typeof contenu !== 'object' || typeof contenu.genre !== 'string') {
    return { ...textes.prix, tag: 'alertes-de-prix', url: '/alertes' };
  }
  const { genre, voyageId } = contenu;
  const rediger = textes[genre];
  const adresse = ECRANS[genre] && typeof voyageId === 'string' ? ECRANS[genre](voyageId) : '/voyages';
  if (typeof rediger !== 'function') return { ...textes.inconnu, tag: undefined, url: adresse };
  const { titre, corps } = rediger(contenu, montantLisible(contenu.montant, contenu.devise, langue));
  return {
    titre,
    corps,
    tag: REMPLACABLES.has(genre) ? `${genre}-${voyageId}` : undefined,
    url: adresse,
  };
}

self.composerLaNotification = composerLaNotification;
// Pour sw-langues.js, qui garde les textes de cette langue.
self.langueDeLInterface = langueDeLInterface;

/*
 * La langue de l'interface : l'application la dépose dans le cache
 * `tripora-reglages` (stores/langue.ts), seul endroit que le service worker
 * peut lire. À défaut, celle du navigateur.
 */
async function langueDeLInterface() {
  try {
    const cache = await caches.open('tripora-reglages');
    const reponse = await cache.match('/langue');
    const langue = reponse ? (await reponse.text()).trim() : (self.navigator.language || 'fr').slice(0, 2);
    return TEXTES[langue] ? langue : 'fr';
  } catch {
    return 'fr';
  }
}

function lireLeContenu(event) {
  try {
    return event.data ? event.data.json() : null;
  } catch {
    return null;
  }
}

/* La discussion de ce voyage est déjà sous les yeux : inutile d'en rajouter. */
async function dejaSousLesYeux(adresse) {
  const fenetres = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  return fenetres.some((fenetre) => fenetre.focused && new URL(fenetre.url).pathname === adresse);
}

self.addEventListener('push', (event) => {
  const contenu = lireLeContenu(event);
  event.waitUntil(
    langueDeLInterface().then(async (langue) => {
      const notification = composerLaNotification(contenu, langue);
      if (contenu?.genre === 'message' && (await dejaSousLesYeux(notification.url))) return;
      await self.registration.showNotification(notification.titre, {
        body: notification.corps,
        icon: '/icons/icon-192.png',
        badge: '/icons/icon-192.png',
        lang: langue,
        ...(notification.tag ? { tag: notification.tag, renotify: true } : {}),
        data: { url: notification.url },
      });
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const adresse = new URL(event.notification.data?.url ?? '/alertes', self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((fenetres) => {
      // Tripora déjà ouvert : on y va, plutôt que d'ouvrir un second onglet.
      for (const fenetre of fenetres) {
        if (new URL(fenetre.url).origin === self.location.origin && 'focus' in fenetre) {
          // `navigate` échoue sur une fenêtre que ce service worker ne
          // contrôle pas encore : elle reste alors au premier plan, telle quelle.
          return fenetre.focus().then((ouverte) => ouverte.navigate(adresse).catch(() => ouverte));
        }
      }
      return self.clients.openWindow(adresse);
    }),
  );
});
