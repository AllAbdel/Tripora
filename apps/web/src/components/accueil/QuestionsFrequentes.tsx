import { Link } from 'react-router';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { insecables } from '@/lib/typographie';

/**
 * Les questions qu'on se pose avant de confier un voyage à une application.
 *
 * Des réponses courtes, et vérifiables dans l'application elle-même : la
 * limite de trente personnes est celle des formulaires, le coffre hors ligne
 * et le PDF existent, la page « Comment Tripora est financé » dit tout du
 * modèle. Une question dont la réponse serait « bientôt » n'a rien à faire ici.
 *
 * `<details>` natifs, regroupés par `name` : un seul ouvert à la fois là où
 * le navigateur le sait, tous indépendants ailleurs — les deux se lisent.
 * Aucune réponse ne se coupe autour d'un lien, pour que chaque paragraphe se
 * traduise d'un bloc.
 */
const QUESTIONS: { question: string; reponse: string; lien?: { vers: string; texte: string } }[] = [
  {
    question: 'Tripora est-il vraiment gratuit ?',
    reponse:
      'Oui, entièrement : pas d’abonnement, pas de crédits à acheter, pas de version payante. Les cartes, la météo, les photos et les prix viennent de services gratuits, et Tripora se finance par des liens de réservation partenaires, signalés comme tels, qui ne changent rien à votre prix.',
    lien: { vers: '/soutenir', texte: 'Comment Tripora est financé' },
  },
  {
    question: 'Faut-il créer un compte ?',
    reponse:
      'Pas pour commencer. Vous créez le voyage sans mot de passe, et vos amis le rejoignent avec un lien ou un code. Un compte Google ou une adresse e-mail sert ensuite à retrouver vos voyages sur un autre appareil.',
  },
  {
    question: 'Combien peut-on être dans un voyage ?',
    reponse:
      'Jusqu’à trente personnes, et autant de voyages que vous voulez. Chacun donne ses envies et son budget : les propositions cherchent ce qui convient à tout le groupe, pas seulement à celui qui organise.',
  },
  {
    question: 'D’où viennent les prix des vols ?',
    reponse:
      'Ce sont des prix réellement relevés depuis votre ville de départ, avec leur date. Un prix de vol bouge vite : le lien mène au site de réservation pour le tarif du moment. Quand aucun prix n’est connu, Tripora le dit au lieu d’en inventer un.',
  },
  {
    question: 'Et une fois sur place, sans réseau ?',
    reponse:
      'Le coffre — codes, wifi, adresses, billets — reste lisible hors ligne, et le récapitulatif du voyage s’enregistre en PDF pour l’avoir toujours sur soi.',
  },
  {
    question: 'Ça marche sur téléphone ?',
    reponse:
      'Oui. Tripora s’ouvre dans le navigateur de n’importe quel téléphone et s’installe sur l’écran d’accueil comme une application. Sur un ordinateur, tout y est aussi.',
  },
  {
    question: 'Dans quelles langues ?',
    reponse:
      'En quatorze langues, dont l’arabe, le chinois et le japonais. Les montants, les dates, les températures et les distances suivent vos habitudes : euros ou dollars, °C ou °F, kilomètres ou miles.',
  },
];

export function QuestionsFrequentes() {
  return (
    <div className="filet border-t">
      {QUESTIONS.map(({ question, reponse, lien }) => (
        <details key={question} name="questions-frequentes" className="group filet border-b">
          <summary
            className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4
                       font-semibold [&::-webkit-details-marker]:hidden"
          >
            {insecables(question)}
            <ChevronDown
              className="text-muted size-5 shrink-0 transition-transform duration-[220ms] ease-[var(--ease-pose)]
                         group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="max-w-[62ch] space-y-3 pb-5">
            <p className="text-muted text-sm leading-relaxed">{insecables(reponse)}</p>
            {lien && (
              <Link
                to={lien.vers}
                className="text-brand-700 dark:text-brand-200 inline-flex min-h-11 items-center gap-1.5 text-sm
                           font-semibold underline-offset-4 hover:underline"
              >
                {lien.texte}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
