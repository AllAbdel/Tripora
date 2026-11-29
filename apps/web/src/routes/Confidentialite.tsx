import { Link } from 'react-router';
import { Bloc, Definition, LienDeContact, PageLegale } from '@/components/PageLegale';

/**
 * La politique de confidentialité.
 *
 * Écrite pour être lue, pas pour couvrir : chaque paragraphe dit ce que
 * l'application fait réellement, vérifiable dans le code. Une page qui promet
 * moins que ce qu'on fait n'a aucune valeur juridique, et une qui promet plus
 * est un mensonge — les deux se corrigent en décrivant exactement le
 * comportement.
 *
 * Les rubriques suivent l'ordre des questions qu'on se pose : qu'est-ce que
 * vous savez de moi, où est-ce que ça va, combien de temps, et comment je m'en
 * débarrasse. Les mentions légales ont leur propre page.
 */
export default function Confidentialite() {
  return (
    <PageLegale titre="Confidentialité" miseAJour="29 novembre 2026">
      <Bloc titre="En une phrase">
        <p>
          Tripora conserve le minimum nécessaire pour qu’un voyage fonctionne à plusieurs,
          l’héberge en France, ne le vend à personne, ne vous piste nulle part, et supprime tout
          si vous le demandez.
        </p>
      </Bloc>

      <Bloc titre="Ce que Tripora conserve">
        <Definition terme="Votre identité">
          Selon la façon dont vous vous connectez : un compte invité, qui ne contient qu’un
          identifiant aléatoire et un nom d’affichage ; un compte e-mail, dont Tripora connaît
          l’adresse et le prénom que vous avez donné ; ou un compte Google, dont Tripora reçoit
          l’adresse e-mail, le prénom et la photo de profil. Rien d’autre — ni contacts, ni
          agenda, ni fichiers. Facultatifs : votre genre et votre année de naissance, si vous les
          indiquez pour rejoindre un trip ouvert réservé (mixité, tranche d’âge). Ils ne sont
          montrés à personne et ne servent qu’à vérifier ces conditions.
        </Definition>
        <Definition terme="Vos voyages">
          Le titre, la ville de départ, les dates, le budget, les envies de chacun, les votes,
          l’itinéraire, les messages de la discussion, les endroits épinglés, les dépenses, les
          listes de bagage, les sondages, les tâches et les réservations notées. Vos envies sur
          les activités : les autres membres n’en voient que le total, jamais qui a dit quoi.
        </Definition>
        <Definition terme="Le coffre du voyage">
          Ce que le groupe y range : adresses, codes, wifi, contacts, et les documents déposés
          (billets, confirmations — PDF ou photos, 10 Mo au plus chacun). Visibles des membres
          du voyage seulement ; un document marqué « privé » n’est visible que de la personne
          qui l’a déposé.
        </Definition>
        <Definition terme="Le journal photo">
          Les photos que chacun y ajoute, visibles des seuls membres du voyage. Avant l’envoi, chaque
          photo est redessinée sur votre appareil : allégée, et débarrassée de ses métadonnées — dont
          la position GPS que le téléphone y inscrit. Sa date de prise de vue est gardée pour la
          ranger par jour. Elles partent avec le voyage, ou avec votre compte.
        </Definition>
        <Definition terme="Vos moyens de remboursement">
          Si vous les renseignez : votre identifiant PayPal.me, Revolut ou Wise, votre IBAN et le
          nom du titulaire. Seules les personnes avec qui vous partagez un voyage les voient,
          pour pouvoir vous rembourser.
        </Definition>
        <Definition terme="Les trips ouverts">
          Si vous publiez un voyage en trip ouvert, sa fiche (destination, dates, budget, places,
          mixité, tranche d’âge, rythme) est visible des personnes connectées qui cherchent un
          voyage — ni les membres, ni l’itinéraire, ni la discussion. Une candidature transmet
          votre présentation à l’organisateur.
        </Definition>
        <Definition terme="Les prix que vous suivez">
          Si vous suivez le prix d’un vol : l’aéroport de départ, la destination, le mois, et les
          prix relevés chaque matin. Visibles de vous seul, supprimés quand vous arrêtez le suivi,
          et d’eux-mêmes une fois le mois passé.
          Si vous activez les notifications, l’adresse d’abonnement que fournit votre navigateur
          est conservée pour pouvoir le réveiller ; la notification elle-même ne contient ni
          destination ni prix.
        </Definition>
        <Definition terme="Les notifications du groupe">
          Si vous les activez sur un appareil : l’adresse d’abonnement de son navigateur, et vos
          réglages par catégorie, visibles de vous seul. Ce qu’une notification dira — un nom, le
          début d’un message, un montant — attend quelques minutes au plus sur nos serveurs, puis
          est effacé dès l’envoi ; la trace qui évite de prévenir deux fois disparaît au bout de
          sept jours. Une notification ne dit jamais qui a voté quoi.
        </Definition>
        <Definition terme="Sur votre appareil seulement">
          Le thème, la couleur choisie et les retours sonores restent dans le navigateur. Les
          rappels de l’application Android sont programmés sur le téléphone lui-même, et les
          copies de documents gardées pour une consultation hors ligne restent dans l’appareil —
          effacées à la déconnexion. Un ticket de caisse scanné est lu par l’appareil lui-même :
          la photo n’est ni envoyée ni conservée, seuls le montant, la date et le nom du commerce
          lus remplissent le formulaire. Une carte téléchargée pour le hors-ligne reste dans
          l’appareil, et se supprime d’un geste. Les passeports indiqués dans le profil (le pays
          et, si vous la donnez, la date d’expiration) servent à dire s’il faut un visa : ils
          restent dans l’appareil, eux aussi. Rien de tout cela ne part sur le serveur.
        </Definition>
        <Definition terme="Les erreurs de l’application">
          Quand un écran plante, Tripora garde le message d’erreur technique, la page concernée
          (sans ses identifiants), la version de l’application, la langue et le nom du
          navigateur. Ni nom, ni adresse e-mail, ni contenu de voyage, ni compte, ni adresse IP :
          ces traces servent à corriger le problème, puis s’effacent au bout de trente jours.
        </Definition>
        <Definition terme="Ce que Tripora ne conserve pas">
          Aucune position GPS, aucun historique de navigation, aucun identifiant publicitaire,
          aucun mot de passe — il n’y en a pas : la connexion par e-mail se fait avec un code à
          usage unique, valable une heure au plus.
        </Definition>
      </Bloc>

      <Bloc titre="Où c’est hébergé">
        <p>
          La base de données et l’authentification sont chez <strong>Supabase</strong>, sur des
          serveurs situés à <strong>Paris (eu-west-3)</strong>. L’application elle-même est servie
          par <strong>Cloudflare Pages</strong> et <strong>Vercel</strong>, qui distribuent des
          fichiers et ne voient pas le contenu de vos voyages.
        </p>
      </Bloc>

      <Bloc titre="Qui d’autre reçoit quelque chose">
        <p className="text-muted">
          Tripora appelle des services extérieurs pour des faits — la météo, une carte, une photo,
          un prix. Voici exactement ce que chacun reçoit.
        </p>
        <Definition terme="OpenFreeMap, MET Norway, Open-Meteo, Wikipédia, Overpass, OpenVan">
          Le nom ou les coordonnées d’une ville, jamais les vôtres — y compris quand vous
          téléchargez la carte d’une destination : seules les tuiles de la ville sont demandées. Ces appels partent depuis nos
          serveurs quand c’est possible, et le résultat est mis en cache pour tout le groupe :
          cinq personnes qui ouvrent la même destination ne déclenchent qu’une requête.
        </Definition>
        <Definition terme="Les fournisseurs d’intelligence artificielle">
          Uniquement si vous utilisez l’assistant, ou si vous partagez un lien à Tripora pour en
          tirer des épingles : dans ce cas, c’est le texte public de la vidéo ou de la page — sa
          légende, son titre — qui part, pour y relever les noms de lieux ; les @mentions et les
          adresses e-mail en sont retirées, et le lien n’est lu que depuis nos serveurs. Pour
          l’assistant, ce qui part est <strong>pseudonymisé</strong> :
          les participants deviennent « Participant A, B, C », et ni les noms, ni les adresses
          e-mail, ni les identifiants ne sont transmis. Une fonction dédiée le vérifie avant
          chaque envoi. Attention tout de même : les offres gratuites de ces fournisseurs
          autorisent souvent la réutilisation des textes envoyés pour améliorer leurs modèles.
          C’est pour ça que tout le reste de Tripora fonctionne sans eux.
        </Definition>
        <Definition terme="Brevo (envoi des e-mails)">
          Uniquement si vous vous connectez par e-mail : votre adresse et le code de connexion,
          le temps de vous l’envoyer. Brevo est une société française ; c’est elle qui
          achemine ces messages pour Tripora. Aucun autre message ne vous est adressé — ni lettre
          d’information, ni relance.
        </Definition>
        <Definition terme="Travelpayouts (prix des vols)">
          Le code de l’aéroport de départ et le mois visé, depuis nos serveurs, pour relever les
          prix des vols. Rien sur vous ni sur votre groupe.
        </Definition>
        <Definition terme="Le service de notification de votre navigateur">
          Uniquement si vous activez les notifications : Google (Chrome, Android), Mozilla
          (Firefox) ou Apple (Safari) transporte jusqu’à votre appareil soit un signal vide (les
          alertes de prix, dont le message est toujours le même), soit une notification du groupe
          chiffrée pour cet appareil seul, qu’il ne peut pas lire.
        </Definition>
        <Definition terme="Les services que vous ouvrez vous-même">
          Cliquer sur un lien vers une application recommandée ou un site de réservation vous
          emmène chez eux, avec ce que votre navigateur transmet habituellement. Les liens marqués
          « lien partenaire » passent d’abord par Travelpayouts, qui compte le clic avant de vous
          emmener sur le site. Tripora ne leur envoie rien sur vous — ni nom, ni voyage — et ne
          sait pas qui a cliqué ; ces sites appliquent ensuite leur propre politique, cookies
          compris.
        </Definition>
      </Bloc>

      <Bloc titre="Cookies et traceurs">
        <p>
          Tripora ne dépose <strong>aucun cookie publicitaire</strong> et n’utilise aucun outil de
          mesure d’audience. Le navigateur stocke localement votre session et vos réglages
          d’affichage : c’est ce qui vous évite de vous reconnecter à chaque ouverture, et ça ne
          quitte pas votre appareil. Aucune bannière de consentement n’est donc nécessaire, parce
          qu’il n’y a rien à consentir.
        </p>
      </Bloc>

      <Bloc titre="Liens partenaires et parrainage" id="liens-partenaires">
        <p>
          Certains liens de réservation — vols, visites et billets, transferts depuis l’aéroport,
          location de voiture, eSIM, consigne à bagages, indemnisation d’un vol retardé — sont
          des liens partenaires, marqués comme tels : si vous réservez par eux, Tripora peut
          toucher une commission, sans rien changer à votre prix. Ils ne changent ni la liste
          ni son ordre, et c’est vérifié par un test automatique.
        </p>
        <p>
          Certaines applications recommandées portent aussi un lien de parrainage, signalé comme
          tel sur leur fiche, avec le lien direct affiché juste au-dessus. Le classement des
          recommandations ne dépend jamais de ces liens — là aussi, un test automatique le
          vérifie à chaque modification du code.{' '}
          <Link to="/soutenir" className="text-brand-600 dark:text-brand-300 underline">
            Le détail est ici.
          </Link>
        </p>
      </Bloc>

      <Bloc titre="Combien de temps">
        <p>
          Vos voyages restent tant que vous les gardez. Un voyage supprimé disparaît de
          l’application immédiatement, puis il est effacé pour de bon trente jours plus tard,
          documents du coffre compris — le temps de revenir sur une fausse manœuvre. Un compte
          supprimé emporte
          avec lui vos préférences, vos votes, vos messages et vos dépenses ; les voyages dont
          vous étiez l’organisateur sont supprimés entièrement.
        </p>
      </Bloc>

      <Bloc titre="Vos droits">
        <p>
          Le règlement européen vous donne le droit d’accéder à vos données, de les corriger, de
          les récupérer et de les faire effacer. En pratique :
        </p>
        <ul className="text-muted list-disc space-y-1 pl-5">
          <li>
            <strong className="text-[color:var(--text-strong)]">Les consulter</strong> — tout ce
            que Tripora sait d’un voyage est affiché dans l’application, et le récapitulatif
            imprimable en donne une copie complète.
          </li>
          <li>
            <strong id="supprimer-mon-compte" className="text-[color:var(--text-strong)]">
              Les effacer
            </strong>{' '}
            — dans l’application : Profil, puis « Supprimer mon compte ». L’effacement est
            immédiat, et les fichiers déposés quittent le stockage dans la nuit. Sans accès à
            l’application, écrivez à <LienDeContact /> : la suppression est faite sous trente
            jours.
          </li>
          <li>
            <strong className="text-[color:var(--text-strong)]">Réclamer</strong> — auprès de la
            CNIL, si la réponse ne vous convient pas.
          </li>
        </ul>
      </Bloc>

      <Bloc titre="Qui est responsable">
        <p className="text-muted">
          Tripora est édité par un particulier, joignable à <LienDeContact />. L’éditeur, les
          hébergeurs et les crédits sont sur la page des{' '}
          <Link to="/mentions-legales" className="text-brand-600 dark:text-brand-300 underline">
            mentions légales
          </Link>
          .
        </p>
      </Bloc>
    </PageLegale>
  );
}
