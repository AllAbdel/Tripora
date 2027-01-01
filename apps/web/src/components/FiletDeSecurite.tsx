import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Loader2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Mascotte } from '@/components/mascotte/Mascotte';
import { remonterUneErreur } from '@/lib/remonterLesErreurs';
import { DEPART_MS, estUnMorceauPerdu, laPageSEnVa, rechargerPourLaNouvelleVersion } from '@/lib/nouvelleVersion';

interface Etat {
  ecran: 'normal' | 'attente' | 'probleme';
}

/**
 * Le filet sous toute l'application : un écran qui plante n'emporte plus la
 * page entière dans un blanc sans explication.
 *
 * L'erreur est remontée (sans donnée personnelle, voir `remonterLesErreurs`),
 * et la personne a deux portes de sortie : recharger, ou revenir à ses
 * voyages. Ses données ne sont pas touchées — elles vivent dans le cache et
 * sur le serveur, pas dans l'écran qui vient de tomber.
 *
 * Une page qui se recharge pour prendre la nouvelle version, ou qu'un lien fait
 * quitter, perd des morceaux de code en route : ce n'est pas un plantage, et
 * l'écran attend au lieu de s'excuser.
 */
export class FiletDeSecurite extends Component<{ children: ReactNode }, Etat> {
  override state: Etat = { ecran: 'normal' };
  private relais: number | undefined;

  static getDerivedStateFromError(erreur: unknown): Etat {
    return { ecran: laPageSEnVa() || estUnMorceauPerdu(erreur) ? 'attente' : 'probleme' };
  }

  override componentDidCatch(erreur: Error, info: ErrorInfo): void {
    if (laPageSEnVa() || (estUnMorceauPerdu(erreur) && rechargerPourLaNouvelleVersion())) {
      // Toujours là après ce délai (un téléchargement, un départ annulé) : on rend la main.
      this.relais = window.setTimeout(() => this.tomber(erreur, info), DEPART_MS);
      return;
    }
    this.tomber(erreur, info);
  }

  override componentWillUnmount(): void {
    window.clearTimeout(this.relais);
  }

  private tomber(erreur: Error, info: ErrorInfo): void {
    // La pile des composants dit lequel est tombé : plus utile que la pile JavaScript seule.
    if (info.componentStack) erreur.stack = `${erreur.stack ?? ''}\n${info.componentStack}`;
    remonterUneErreur(erreur);
    this.setState({ ecran: 'probleme' });
  }

  override render(): ReactNode {
    const { ecran } = this.state;
    if (ecran === 'normal') return this.props.children;
    if (ecran === 'attente') {
      return (
        <div className="grid min-h-dvh place-items-center">
          <Loader2 className="text-brand-500 size-7 animate-spin" aria-label="Chargement" />
        </div>
      );
    }
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-4 px-6 py-10">
        <Mascotte pose="oups" taille={120} joue />
        <h1 className="titre text-2xl">Cet écran a rencontré un problème</h1>
        <p className="text-muted text-sm leading-relaxed">
          Vos voyages ne sont pas touchés. Le problème nous a été signalé, sans rien qui vous désigne ; recharger
          l’application suffit le plus souvent.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button icon={<RotateCcw className="size-4" aria-hidden />} onClick={() => window.location.reload()}>
            Recharger
          </Button>
          <Button variant="secondary" onClick={() => window.location.assign('/voyages')}>
            Revenir à mes voyages
          </Button>
        </div>
      </main>
    );
  }
}
