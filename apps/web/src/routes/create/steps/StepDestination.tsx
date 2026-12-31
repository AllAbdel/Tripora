import { useEffect, useMemo, useRef, useState } from 'react';
import { Globe2, Loader2, Search, Sparkles, Target } from 'lucide-react';
import { findDestination, fold, paysAPreciser, rechercher, type Destination } from '@tripora/core';
import { OptionCard } from '@/components/ui/OptionCard';
import { Chip } from '@/components/ui/Chip';
import { TextInput } from '@/components/ui/Field';
import { chercherVilles, retenirVille } from '@/lib/geocode';
import { useTripDraft } from '@/stores/tripDraft';
import { AvisDeVoyage } from '@/components/AvisDeVoyage';
import { Drapeau } from '@/components/Drapeau';
import { ChoixDesContinents } from '@/components/ChoixDesContinents';
import { PistesDeLIA } from '@/components/PistesDeLIA';
import { VillesConnues } from '@/components/creation/VillesConnues';
import { Trouvailles } from '@/components/creation/Trouvailles';
import { traduireTexte } from '@/i18n/traductionAuRendu';
import { resoudre, useLangue } from '@/stores/langue';

/** Laisse finir de taper avant d'appeler : sinon c'est un appel par lettre. */
const ATTENTE_MS = 350;

export function StepDestination() {
  const { destinationMode, destinationIds, regions, origin, groupType, participants, patch, toggleDestination } =
    useTripDraft();
  const [query, setQuery] = useState('');
  // Le résultat porte le terme qui l'a produit : c'est ce qui permet de savoir
  // qu'une recherche est en cours sans avoir à l'annoncer depuis l'effet.
  const [resultat, setResultat] = useState<{ terme: string; villes: Destination[] }>({
    terme: '',
    villes: [],
  });

  const terme = query.trim();
  const actif = terme.length >= 3;
  const langue = useLangue((etat) => resoudre(etat.preference));
  // On cherche aussi dans la langue de l'écran : « Schottland », « 京都 ».
  const options = useMemo(() => ({ langue, traduire: (nom: string) => traduireTexte(langue, nom) }), [langue]);
  const trouvailles = useMemo(() => rechercher(query, options), [query, options]);
  const catalogue = useMemo(
    () => [...new Set([...trouvailles.villes, ...(trouvailles.nommee?.villes ?? [])])],
    [trouvailles],
  );

  useEffect(() => {
    if (!actif) return;
    let vivant = true;
    const minuteur = setTimeout(() => {
      void chercherVilles(terme).then((trouvees) => {
        if (vivant) setResultat({ terme, villes: trouvees });
      });
    }, ATTENTE_MS);

    return () => {
      vivant = false;
      clearTimeout(minuteur);
    };
  }, [terme, actif]);

  const cherche = actif && resultat.terme !== terme;

  // Le catalogue a déjà répondu pour ces villes-là : les répéter plus bas
  // ferait douter que ce soit la même.
  const villes = useMemo(() => {
    if (!actif || resultat.terme !== terme) return [];
    const connues = new Set(catalogue.map((entree) => entree.id));
    return resultat.villes.filter(
      (ville) =>
        !connues.has(ville.id) &&
        !catalogue.some(
          (entree) =>
            entree.name.localeCompare(ville.name, 'fr', { sensitivity: 'base' }) === 0,
        ),
    );
  }, [actif, resultat, terme, catalogue]);

  function choisir(destination: Destination) {
    const ajout = !destinationIds.includes(destination.id);
    toggleDestination(destination.id);
    // On ne retient que ce qui est vraiment choisi : parcourir des résultats
    // n'a pas à remplir le catalogue de tout le monde.
    if (ajout && destination.discovered) void retenirVille(destination);
  }

  /** Une piste de l'IA s'ajoute, sans jamais retirer ce qui est déjà choisi. */
  function ajouter(destination: Destination) {
    if (!destinationIds.includes(destination.id)) choisir(destination);
  }

  /**
   * Un nom tapé en entier vaut un choix.
   *
   * Taper « Bogota » ne suffisait pas : il fallait encore toucher la pastille
   * « Bogotá » en dessous. Sans ce geste, « Continuer » restait grisé, et le
   * réflexe était de repasser sur « Surprends-nous » pour avancer — le voyage
   * partait alors sur des propositions proches du départ (Lyon, Marseille…),
   * sans rapport avec la ville voulue. Quand le texte désigne exactement une
   * ville (accents et majuscules mis à part) et que rien n'est encore choisi,
   * on la choisit. Une fois par saisie : la retirer reste possible.
   */
  const choixAutomatique = useRef('');
  useEffect(() => {
    if (destinationMode !== 'fixed' || destinationIds.length > 0 || !actif) return;
    if (choixAutomatique.current === terme) return;
    const cle = fold(terme);
    const exacte = [...catalogue, ...villes].find((ville) => fold(ville.name) === cle);
    if (!exacte) return;
    choixAutomatique.current = terme;
    choisir(exacte);
    // `choisir` lit l'état du rendu courant ; seuls ces changements comptent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destinationMode, destinationIds.length, actif, terme, catalogue, villes]);

  const choisies = destinationIds
    .map((id) => findDestination(id))
    .filter((entree): entree is Destination => entree !== undefined);

  return (
    <div className="space-y-4">
      <div data-guide="destination" className="grid grid-cols-1 gap-2.5 lg:grid-cols-2" role="radiogroup" aria-label="Destination">
        <OptionCard
          selected={destinationMode === 'suggest'}
          onSelect={() => patch({ destinationMode: 'suggest' })}
          icon={<Sparkles className="size-5" aria-hidden />}
          title="Surprends-nous"
          description="Tripora compare les destinations selon vos budgets et vos envies, puis vous votez."
        />
        <OptionCard
          selected={destinationMode === 'fixed'}
          onSelect={() => patch({ destinationMode: 'fixed' })}
          icon={<Target className="size-5" aria-hidden />}
          title="On sait déjà où aller"
          description="Cherchez une ville, une région ou un pays. Un voyage peut enchaîner plusieurs villes."
        />
      </div>

      {destinationMode === 'suggest' && (
        <div className="animate-rise space-y-2.5">
          <p className="etiquette">Où chercher</p>
          {/* Un brouillon d'avant les continents n'en a pas : partout. */}
          <ChoixDesContinents
            valeur={regions ?? []}
            onChange={(continents) => patch({ regions: continents })}
          />
          <p className="text-muted text-xs leading-relaxed">
            {(regions ?? []).length === 0
              ? 'Partout, Tripora reste à une distance raisonnable pour la durée du séjour. Choisissez un ou plusieurs continents pour aller plus loin.'
              : 'Tripora ne cherche que là, même loin : c’est vous qui l’avez choisi. L’Amérique du Nord comprend l’Amérique centrale et les Caraïbes.'}
          </p>
        </div>
      )}

      {destinationMode === 'fixed' && (
        <div className="animate-rise space-y-3">
          <div data-guide="ville-destination" className="relative">
            <Search
              className="text-muted pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2"
              aria-hidden
            />
            <TextInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Une ville, une région, un pays"
              aria-label="Chercher une destination"
              autoComplete="off"
              className="ps-11"
            />
            {cherche && (
              <Loader2
                className="text-muted absolute end-4 top-1/2 size-4 -translate-y-1/2 animate-spin"
                aria-hidden
              />
            )}
          </div>

          {choisies.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-muted text-sm">
                {choisies.length === 1
                  ? '1 destination choisie'
                  : `${choisies.length} destinations choisies`}
              </p>
              <div className="flex flex-wrap gap-2">
                {choisies.map((destination) => (
                  <Chip
                    key={destination.id}
                    selected
                    onClick={() => toggleDestination(destination.id)}
                  >
                    {destination.name}
                  </Chip>
                ))}
              </div>
            </div>
          )}

          <AvisDeVoyage destinations={choisies} />

          {/* Rien de tapé : des villes que tout le monde situe, en photo. C'était
              le début de l'alphabet — Aarhus, Abha, Abidjan. */}
          {!terme && <VillesConnues choisies={destinationIds} onChoisir={choisir} />}

          {terme && (
            <Trouvailles
              saisie={terme}
              trouvailles={trouvailles}
              choisies={destinationIds}
              onChoisir={choisir}
              onPreciser={setQuery}
            />
          )}

          {villes.some((ville) => !destinationIds.includes(ville.id)) && (
            <div className="space-y-2 pt-1">
              <p className="text-muted flex items-center gap-1.5 text-xs">
                <Globe2 className="size-3.5" aria-hidden />
                Trouvées sur la carte du monde
              </p>
              <div className="flex flex-wrap gap-2">
                {villes.filter((ville) => !destinationIds.includes(ville.id)).map((ville) => (
                  <Chip
                    key={ville.id}
                    selected={destinationIds.includes(ville.id)}
                    onClick={() => choisir(ville)}
                  >
                    <Drapeau code={ville.countryCode} className="me-1.5" />
                    {ville.name}
                    {paysAPreciser(ville) && (
                      <span className="text-muted ms-1.5 text-xs">{paysAPreciser(ville)}</span>
                    )}
                  </Chip>
                ))}
              </div>
              <p className="text-muted text-xs leading-relaxed">
                Tripora en tirera les lieux réels et le programme. Il ne la classera pas
                face aux autres : ces villes-là n’ont pas de notes, et en inventer
                fausserait votre vote.
              </p>
            </div>
          )}

          {!cherche && actif && catalogue.length === 0 && trouvailles.zones.length === 0 && villes.length === 0 && (
            <p className="text-muted py-6 text-center text-sm">
              Aucune ville à ce nom. Vérifiez l’orthographe, ou laissez Tripora proposer.
            </p>
          )}

          <PistesDeLIA
            origine={origin}
            groupe={groupType}
            participants={participants}
            choisies={destinationIds}
            onChoisir={ajouter}
            onIntrouvable={setQuery}
          />
        </div>
      )}
    </div>
  );
}
