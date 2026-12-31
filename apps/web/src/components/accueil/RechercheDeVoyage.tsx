import { useId, useMemo, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { Search } from 'lucide-react';
import { MONTHS_FR, paysAPreciser, searchOrigins, type Place } from '@tripora/core';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { trouverLeDepart } from '@/lib/villeDeDepart';
import { useTripDraft } from '@/stores/tripDraft';

const DUREES: readonly [jours: number, texte: string][] = [
  [3, 'Un week-end'],
  [4, 'Quatre jours'],
  [7, 'Une semaine'],
  [10, 'Dix jours'],
  [14, 'Deux semaines'],
];

/**
 * La recherche de l'accueil : quatre réponses, et la création du voyage
 * s'ouvre là où il en manque.
 *
 * Ce n'est pas un second formulaire : elle remplit le brouillon de
 * l'assistant (`tripDraft`), qui reprend à la première question sans réponse.
 * Rien n'est exigé — une recherche vide ouvre l'assistant au départ.
 */
export function RechercheDeVoyage({ className }: { className?: string }) {
  const navigate = useNavigate();
  const patch = useTripDraft((etat) => etat.patch);
  const liste = useId();
  const [saisie, setSaisie] = useState('');
  const [depart, setDepart] = useState<Place | null>(null);
  const [ouverte, setOuverte] = useState(false);
  const [active, setActive] = useState(-1);
  const [mois, setMois] = useState('');
  const [jours, setJours] = useState('4');
  const [personnes, setPersonnes] = useState('4');
  const [enCours, setEnCours] = useState(false);

  const villes = useMemo(() => (saisie.trim() ? searchOrigins(saisie, 5) : []), [saisie]);
  const visible = ouverte && villes.length > 0 && depart === null;

  function choisir(ville: Place) {
    setDepart(ville);
    setSaisie(ville.name);
    setOuverte(false);
    setActive(-1);
  }

  function auClavier(evenement: KeyboardEvent) {
    if (evenement.key === 'Escape') setOuverte(false);
    if (!visible) return;
    if (evenement.key === 'ArrowDown' || evenement.key === 'ArrowUp') {
      evenement.preventDefault();
      const pas = evenement.key === 'ArrowDown' ? 1 : -1;
      setActive((rang) => (rang + pas + villes.length) % villes.length);
    }
    if (evenement.key === 'Enter' && villes[active]) {
      evenement.preventDefault();
      choisir(villes[active]);
    }
  }

  async function chercher(evenement: FormEvent) {
    evenement.preventDefault();
    if (enCours) return;
    setEnCours(true);
    const origin = depart ?? (await trouverLeDepart(saisie));
    const participants = Number(personnes);
    patch({
      ...(origin ? { origin } : {}),
      ...(mois ? { dateMode: 'month' as const, month: Number(mois) } : {}),
      durationDays: Number(jours),
      participants,
      groupType: participants === 1 ? 'solo' : participants === 2 ? 'couple' : 'friends',
      destinationMode: 'suggest',
      destinationIds: [],
    });
    void navigate('/voyages/nouveau', { state: { reprendre: true } });
  }

  return (
    <form
      onSubmit={(evenement) => void chercher(evenement)}
      role="search"
      aria-label="Trouver où partir"
      className={cn(
        `grid gap-1 rounded-[1.5rem] bg-[color:var(--fond-du-site)] p-2.5 text-start text-[color:var(--text-strong)]
         shadow-[0_24px_60px_-24px_rgb(8_14_24/0.55)] sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto] lg:items-center`,
        className,
      )}
    >
      <div className="relative sm:col-span-2 lg:col-span-1">
        <Champ titre="D’où partez-vous ?">
          <input
            value={saisie}
            onChange={(evenement) => {
              setSaisie(evenement.target.value);
              setDepart(null);
              setOuverte(true);
              setActive(-1);
            }}
            onFocus={() => setOuverte(true)}
            onBlur={() => setOuverte(false)}
            onKeyDown={auClavier}
            placeholder="Paris, Lyon, Bruxelles…"
            autoComplete="off"
            role="combobox"
            aria-expanded={visible}
            aria-controls={liste}
            aria-autocomplete="list"
            aria-activedescendant={visible && active >= 0 ? `${liste}-${active}` : undefined}
            className={SAISIE}
          />
        </Champ>
        <ul
          id={liste}
          role="listbox"
          aria-label="Villes de départ"
          hidden={!visible}
          className="absolute inset-x-0 top-[calc(100%+0.75rem)] z-20 rounded-[1.125rem] border border-[color:var(--border-subtle)]
                     bg-[color:var(--fond-du-site)] p-1.5 shadow-[var(--shadow-lift)]"
        >
          {villes.map((ville, rang) => (
            <li
              key={`${ville.name}-${ville.lat}`}
              id={`${liste}-${rang}`}
              role="option"
              aria-selected={rang === active}
              // L'appui avant la perte de focus, qui referme la liste.
              onPointerDown={(evenement) => {
                evenement.preventDefault();
                choisir(ville);
              }}
              className={cn(
                'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-3 hover:bg-[color:var(--fond-du-site-doux)]',
                rang === active && 'bg-[color:var(--fond-du-site-doux)]',
              )}
            >
              <span className="font-semibold">{ville.name}</span>
              <span className="text-muted text-sm">{paysAPreciser(ville)}</span>
            </li>
          ))}
        </ul>
      </div>

      <Champ titre="Quand ?">
        <select value={mois} onChange={(evenement) => setMois(evenement.target.value)} className={SAISIE}>
          <option value="">Peu importe</option>
          {MONTHS_FR.map((nom, index) => (
            <option key={nom} value={index + 1}>
              {nom}
            </option>
          ))}
        </select>
      </Champ>
      <Champ titre="Combien de temps ?">
        <select value={jours} onChange={(evenement) => setJours(evenement.target.value)} className={SAISIE}>
          {DUREES.map(([nombre, texte]) => (
            <option key={nombre} value={nombre}>
              {texte}
            </option>
          ))}
        </select>
      </Champ>
      <Champ titre="Combien êtes-vous ?">
        <select value={personnes} onChange={(evenement) => setPersonnes(evenement.target.value)} className={SAISIE}>
          {Array.from({ length: 30 }, (_, index) => (
            <option key={index} value={index + 1}>
              {index + 1}
            </option>
          ))}
        </select>
      </Champ>

      <Button
        type="submit"
        size="lg"
        loading={enCours}
        icon={<Search className="size-5" aria-hidden />}
        className="mt-1 rounded-[1.125rem] sm:col-span-2 lg:col-span-1 lg:mt-0"
      >
        Trouver où partir
      </Button>
    </form>
  );
}

const SAISIE =
  'h-7 w-full appearance-none truncate bg-transparent text-[1.05rem] font-semibold outline-none placeholder:font-normal placeholder:text-[color:var(--text-muted)]';

function Champ({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <label
      className="block cursor-pointer rounded-[1.125rem] px-4 py-2.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-brand-500 focus-within:bg-[color:var(--fond-du-site-doux)]
                 hover:bg-[color:var(--fond-du-site-doux)]"
    >
      <span className="text-muted block text-[0.82rem] font-medium">{titre}</span>
      {children}
    </label>
  );
}
