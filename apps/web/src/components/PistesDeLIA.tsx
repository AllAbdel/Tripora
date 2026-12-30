import { useState } from 'react';
import { Check, ExternalLink, Loader2, MapPin, RefreshCw, Sparkles } from 'lucide-react';
import { formatDistance, type Destination, type Place } from '@tripora/core';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { TextInput } from '@/components/ui/Field';
import { demanderDesPistes, type EtatDesPistes, type PisteDeLIA } from '@/lib/ai';
import { useAuth } from '@/lib/auth-context';
import { useAvisEnDirect } from '@/lib/avis';
import { chercherVilles } from '@/lib/geocode';
import { destinationDuCatalogue, pisteDeconseillee, villeAuBonEndroit } from '@/lib/pistes';
import { useLangueActive } from '@/stores/langue';

/**
 * « Pas encore d'idée ? » : des pistes de destinations proposées par l'IA.
 *
 * Le groupe dit en quelques mots ce qui lui ferait envie ; l'IA propose, le
 * serveur ne garde que ce que Wikipédia confirme, l'écran que ce que les
 * autorités ne déconseillent pas. Une piste choisie devient la destination du
 * catalogue qui se trouve là, avec ses notes, ou à défaut une ville trouvée sur
 * la carte du monde — sans note inventée.
 */
export function PistesDeLIA({
  origine,
  groupe,
  participants,
  choisies,
  onChoisir,
  onIntrouvable,
}: {
  origine: Place | null;
  groupe: string;
  participants: number;
  /** Les identifiants déjà choisis dans le brouillon. */
  choisies: readonly string[];
  onChoisir: (destination: Destination) => void;
  /** La carte du monde ne connaît pas la piste : l'écran la fait chercher à la main. */
  onIntrouvable: (nom: string) => void;
}) {
  const { identity } = useAuth();
  const langue = useLangueActive();
  const [envie, setEnvie] = useState('');
  // Les noms déjà montrés : « D'autres pistes » ne les repropose pas.
  const [vues, setVues] = useState<string[]>([]);
  const [etat, setEtat] = useState<EtatDesPistes | null>(null);
  const [enCours, setEnCours] = useState(false);

  // Chaque demande est différente (l'envie, les pistes déjà vues) : rien à
  // mettre en cache côté écran, le serveur garde déjà les réponses une semaine.
  async function demander() {
    setEnCours(true);
    const reponse = await demanderDesPistes({
      langue,
      // Le départ peut venir de la géolocalisation : arrondi au dixième de
      // degré (une dizaine de kilomètres), il dit la ville, pas l'adresse.
      depart: origine
        ? { nom: origine.name, lat: Math.round(origine.lat * 10) / 10, lng: Math.round(origine.lng * 10) / 10 }
        : null,
      envie: envie.trim(),
      groupe,
      participants,
      deja: [...vues, ...choisies],
    });
    if (reponse.statut === 'ok') setVues((avant) => [...avant, ...reponse.pistes.map((piste) => piste.nom)]);
    setEtat(reponse);
    setEnCours(false);
  }

  // Sans compte, pas d'IA : elle passe par le serveur, et le quota par personne.
  if (!identity || identity.mode === 'local') {
    return (
      <section aria-labelledby="pistes-ia" className="filet space-y-1.5 border-t pt-4">
        <Titre />
        <p className="text-muted text-sm">Connectez-vous pour demander des pistes à l’IA.</p>
      </section>
    );
  }

  return (
    <section aria-labelledby="pistes-ia" className="filet space-y-3 border-t pt-4">
      <div className="space-y-1">
        <Titre />
        <p className="text-muted text-sm leading-relaxed">
          Dites ce qui vous ferait envie : l’IA propose des destinations, Tripora vérifie chacune sur
          Wikipédia avant de vous la montrer.
        </p>
      </div>
      <TextInput
        value={envie}
        onChange={(event) => setEnvie(event.target.value.slice(0, 200))}
        placeholder="Ex. : plage et randonnée, pas trop loin"
        aria-label="Ce qui vous ferait envie"
        maxLength={200}
        autoComplete="off"
      />
      {!etat || enCours ? (
        <Button
          variant="secondary"
          block
          icon={<Sparkles className="size-4" aria-hidden />}
          loading={enCours}
          onClick={() => void demander()}
        >
          {enCours ? 'L’IA cherche, Tripora vérifie…' : 'Demander des pistes à l’IA'}
        </Button>
      ) : (
        <Resultat
          etat={etat}
          langue={langue}
          choisies={choisies}
          onChoisir={onChoisir}
          onIntrouvable={onIntrouvable}
          onEncore={() => void demander()}
        />
      )}
    </section>
  );
}

function Titre() {
  return (
    <h3 id="pistes-ia" className="flex items-center gap-2 font-semibold">
      <Sparkles className="text-brand-500 size-4" aria-hidden />
      Pas encore d’idée ?
    </h3>
  );
}

function Resultat({
  etat,
  langue,
  choisies,
  onChoisir,
  onIntrouvable,
  onEncore,
}: {
  etat: EtatDesPistes;
  langue: string;
  choisies: readonly string[];
  onChoisir: (destination: Destination) => void;
  onIntrouvable: (nom: string) => void;
  onEncore: () => void;
}) {
  const direct = useAvisEnDirect();
  if (etat.statut === 'injoignable') {
    return <Banner tone="warning">L’IA n’a pas pu être jointe. Réessayez dans un instant.</Banner>;
  }
  if (etat.statut === 'non-configure') {
    return <Banner tone="info">Les idées de l’IA ne sont pas disponibles sur cette version de Tripora.</Banner>;
  }
  if (etat.statut === 'quota') {
    return <Banner tone="info">Vous avez utilisé toutes vos demandes à l’IA pour aujourd’hui. Elles reviennent demain.</Banner>;
  }
  if (etat.statut === 'indisponible') {
    return <Banner tone="warning">L’IA n’a rien pu proposer cette fois. Réessayez plus tard.</Banner>;
  }
  const pistes = etat.pistes.filter((piste) => !pisteDeconseillee(piste, direct, langue));
  const deconseillees = etat.pistes.length - pistes.length;
  return (
    <div className="space-y-3">
      {etat.pistes.length === 0 && (
        <Banner tone="info">
          Aucune piste de l’IA n’a passé la vérification : mieux vaut rien qu’une destination inventée.
        </Banner>
      )}
      {pistes.length > 0 && (
        <ul className="animate-cascade space-y-3">
          {pistes.map((piste) => (
            <li key={piste.wikipedia}>
              <FicheDePiste piste={piste} choisies={choisies} onChoisir={onChoisir} onIntrouvable={onIntrouvable} />
            </li>
          ))}
        </ul>
      )}
      {etat.ecartees > 0 && (
        // Le nombre à part de la phrase : aucun accord à faire, dans aucune langue.
        <p className="text-muted text-xs leading-relaxed">
          <span className="chiffres">{`Écartées par la vérification : ${etat.ecartees}`}</span>{' '}
          <span>Introuvables sur Wikipédia, trop proches du départ ou déjà vues.</span>
        </p>
      )}
      {deconseillees > 0 && (
        <p className="text-muted text-xs leading-relaxed">
          <span className="chiffres">{`Écartées, voyage déconseillé par les autorités : ${deconseillees}`}</span>
        </p>
      )}
      <Button variant="ghost" size="sm" icon={<RefreshCw className="size-4" aria-hidden />} onClick={onEncore}>
        D’autres pistes
      </Button>
    </div>
  );
}

function FicheDePiste({
  piste,
  choisies,
  onChoisir,
  onIntrouvable,
}: {
  piste: PisteDeLIA;
  choisies: readonly string[];
  onChoisir: (destination: Destination) => void;
  onIntrouvable: (nom: string) => void;
}) {
  const auCatalogue = destinationDuCatalogue(piste);
  const [choisie, setChoisie] = useState<Destination | null>(null);
  const [cherche, setCherche] = useState(false);
  const [introuvable, setIntrouvable] = useState(false);
  const retenue = choisie ?? auCatalogue;
  const dejaChoisie = retenue !== null && choisies.includes(retenue.id);

  async function choisir() {
    if (auCatalogue) {
      setChoisie(auCatalogue);
      onChoisir(auCatalogue);
      return;
    }
    // Hors catalogue : la carte du monde dit si la ville est bien là, et lui
    // donne son pays et son identifiant, comme une ville tapée à la main.
    setCherche(true);
    const ville = villeAuBonEndroit(piste, await chercherVilles(piste.nom));
    setCherche(false);
    if (!ville) {
      setIntrouvable(true);
      onIntrouvable(piste.nom);
      return;
    }
    setChoisie(ville);
    onChoisir(ville);
  }

  return (
    <article className="surface-raised filet space-y-2.5 rounded-[var(--radius-card)] border p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="etiquette">{auCatalogue ? 'Au catalogue Tripora' : 'Hors catalogue'}</span>
        {piste.distanceKm !== null && (
          <span className="text-muted inline-flex items-center gap-1 text-xs">
            <MapPin className="size-3.5" aria-hidden />
            <span className="chiffres">{formatDistance(piste.distanceKm)}</span>
          </span>
        )}
      </div>
      <div>
        <h4 className="titre-lieu text-lg leading-tight">{piste.nom}</h4>
        {piste.pays && <p className="text-muted text-sm">{piste.pays}</p>}
      </div>
      <p className="text-sm leading-relaxed">{piste.pourquoi}</p>
      {piste.description && (
        // La description courte de Wikipédia, dans la langue de l'article.
        <p className="text-muted text-xs leading-relaxed" lang={piste.wikipedia.split(':')[0]} translate="no">
          {piste.description}
        </p>
      )}
      <p className="text-muted text-xs">Suggestion de l’IA, vérifiée sur Wikipédia</p>
      {!auCatalogue && (
        <p className="text-muted text-xs leading-relaxed">
          Hors catalogue : Tripora en tirera la carte, les lieux et le programme, sans la noter face aux
          autres.
        </p>
      )}
      <div className="filet flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 text-sm">
        <a
          href={piste.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-600 dark:text-brand-300 inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-2 hover:underline"
        >
          Voir sur Wikipédia
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
        <button
          type="button"
          onClick={() => void choisir()}
          disabled={cherche || dejaChoisie}
          className="text-brand-600 dark:text-brand-300 ms-auto inline-flex min-h-11 items-center gap-1.5 font-semibold disabled:opacity-70"
        >
          {cherche ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : dejaChoisie ? (
            <Check className="size-4" aria-hidden />
          ) : null}
          {cherche ? 'Recherche sur la carte…' : dejaChoisie ? 'Choisie' : 'Choisir cette destination'}
        </button>
      </div>
      {introuvable && (
        <p role="status" className="text-muted text-xs leading-relaxed">
          Introuvable sur la carte du monde : cherchez-la par son nom ci-dessus.
        </p>
      )}
    </article>
  );
}
