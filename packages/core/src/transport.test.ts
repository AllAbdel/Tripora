import { describe, expect, it } from 'vitest';
import { empreinteDuTrajet } from './carbone.js';
import { DESTINATIONS, findDestination } from './catalog/destinations.js';
import { ORIGINS } from './catalog/origins.js';
import {
  bestValueTransport,
  cheapestTransport,
  detaillerTrajet,
  estimateTransportOptions,
  kilometresDeRoute,
  minutesPorteAPorte,
} from './transport.js';
import type { Place, TransportMode } from './types.js';

const ville = (nom: string): Place => {
  const trouvee = ORIGINS.find((place) => place.name === nom);
  if (!trouvee) throw new Error(`« ${nom} » n'est pas une ville de départ`);
  return trouvee;
};
const lieu = (id: string) => findDestination(id)!;
const options = (depart: string, arrivee: string, participants = 2) =>
  estimateTransportOptions(ville(depart), lieu(arrivee), participants);
const modes = (depart: string, arrivee: string) =>
  options(depart, arrivee)
    .map((option) => option.mode)
    .sort();

describe('estimateTransportOptions — rien qui roule sur la mer', () => {
  it('ne propose ni train, ni car, ni voiture vers une île sans pont', () => {
    expect(modes('Nice', 'ajaccio')).toEqual(['ferry', 'plane']);
    expect(modes('Barcelone', 'majorque')).toEqual(['ferry', 'plane']);
    expect(modes('Paris', 'dublin')).toEqual(['ferry', 'plane']);
    expect(modes('Paris', 'hammamet')).toEqual(['plane']);
    expect(modes('Paris', 'reykjavik')).toEqual(['plane']);
  });

  it('garde tout ce qui roule quand la route existe, tunnel compris', () => {
    expect(modes('Paris', 'londres')).toEqual(['bus', 'car', 'plane', 'train']);
    expect(modes('Paris', 'berlin')).toEqual(['bus', 'car', 'plane', 'train']);
    expect(modes('Lyon', 'barcelone')).toEqual(['bus', 'car', 'plane', 'train']);
  });

  it('ne propose le train que là où des trains circulent', () => {
    // Pas de gare à Dubrovnik ; pas de trains en Islande ; aucun train entre Budapest et Belgrade.
    for (const [depart, arrivee] of [
      ['Zagreb', 'dubrovnik'], ['Dubrovnik', 'split'], ['Reykjavik', 'akureyri'], ['Budapest', 'belgrade'], ['Marrakech', 'agadir'], ['Madrid', 'tanger'],
    ] as const) {
      expect(modes(depart, arrivee), `${depart} → ${arrivee}`).not.toContain('train');
      expect(modes(depart, arrivee), `${depart} → ${arrivee}`).toContain('bus');
    }
    expect(modes('Marrakech', 'fes')).toContain('train');
  });

  it('compte le tunnel sous la Manche dans le prix et la durée de la voiture', () => {
    const [sans, avec] = (['lille', 'londres'] as const).map((id) => {
      const voiture = options('Paris', id).find((option) => option.mode === 'car')!;
      const kilometres = kilometresDeRoute(ville('Paris'), lieu(id))!;
      return { auKm: voiture.price.cents! / kilometres, minutesAuKm: voiture.durationMin / kilometres, voiture };
    });
    expect(avec!.auKm).toBeGreaterThan(sans!.auKm * 1.8);
    expect(avec!.minutesAuKm).toBeGreaterThan(sans!.minutesAuKm * 1.15);
    expect(avec!.voiture.passages).toHaveLength(1);
    expect(sans!.voiture.passages).toEqual([]);
  });

  it('ne fait pas le tour d’une mer quand personne ne le ferait', () => {
    // Par la route, Stockholm – Helsinki passe par le cercle polaire.
    expect(modes('Stockholm', 'helsinki')).toEqual(['ferry', 'plane']);
    expect(kilometresDeRoute(ville('Stockholm'), lieu('helsinki'))).toBeNull();
  });

  it('a toujours quelque chose à proposer', () => {
    for (const depart of ['Paris', 'Lyon', 'Bruxelles', 'Genève', 'Athènes', 'Bangkok', 'Montréal']) {
      for (const destination of DESTINATIONS) {
        const proposes = estimateTransportOptions(ville(depart), destination, 2);
        expect(proposes.length, `${depart} → ${destination.name}`).toBeGreaterThan(0);
        expect(cheapestTransport(ville(depart), destination, 2)).toEqual(proposes[0]);
      }
    }
    expect(bestValueTransport(ville('Nice'), lieu('ajaccio'))?.mode).toBe('plane');
  });
});

describe('le ferry', () => {
  const ferry = (depart: string, arrivee: string) =>
    options(depart, arrivee).find((option) => option.mode === 'ferry')!;

  it('reste dans les ordres de grandeur relevés', () => {
    // Aller-retour à pied : Nice–Corse de 62 à 160 €, Le Pirée–Mykonos de 76 à 106 €.
    expect(ferry('Nice', 'ajaccio').price.cents).toBeGreaterThan(9000);
    expect(ferry('Nice', 'ajaccio').price.cents).toBeLessThan(15000);
    expect(ferry('Athènes', 'mykonos').price.cents).toBeGreaterThan(7500);
    expect(ferry('Athènes', 'mykonos').price.cents).toBeLessThan(11000);
    expect(ferry('Nice', 'ajaccio').price.source).toBe('estimated');
  });

  it('se raconte étape par étape, port par port', () => {
    const trajet = detaillerTrajet(ville('Rennes'), lieu('jersey'), ferry('Rennes', 'jersey'));
    expect(trajet.etapes.map(({ nature, depuis, vers }) => `${nature} ${depuis} → ${vers}`)).toEqual([
      'route Rennes → Saint-Malo',
      'traversee Saint-Malo → Jersey',
    ]);
    const total = trajet.etapes.reduce((minutes, etape) => minutes + etape.dureeMin, 0);
    expect(total).toBe(Math.round(ferry('Rennes', 'jersey').durationMin / 2));
    expect(trajet.precision).toContain('belle saison');
  });

  it('n’a pas d’empreinte inventée', () => {
    expect(empreinteDuTrajet('ferry', ville('Nice'), lieu('ajaccio'))).toBeNull();
  });
});

describe('les durées', () => {
  const heures = (depart: string, arrivee: string, mode: TransportMode) => {
    const option = options(depart, arrivee).find((proposee) => proposee.mode === mode);
    return option ? option.durationMin / 120 : null;
  };

  it('suivent les vrais horaires des trains, à l’aller', () => {
    // [départ, arrivée, heures relevées début 2027]
    for (const [depart, arrivee, releve] of [
      ['Paris', 'lyon', 2], ['Paris', 'marseille', 3.3], ['Paris', 'nice', 5.9], ['Paris', 'londres', 2.3],
      ['Lyon', 'nantes', 4.8], ['Madrid', 'barcelone', 3.4], ['Milan', 'rome', 3.2], ['Londres', 'edimbourg', 4.3],
      ['Bucarest', 'sibiu', 5.6], ['Bangkok', 'chiang-mai', 11.5], ['Tokyo', 'kyoto', 2.2], ['Ajaccio', 'bastia', 3.7],
    ] as const) {
      const modele = heures(depart, arrivee, 'train')!;
      expect(modele, `${depart} → ${arrivee}`).toBeGreaterThan(releve * 0.85);
      expect(modele, `${depart} → ${arrivee}`).toBeLessThan(releve * 1.15);
    }
  });

  it('comptent l’avion de porte à porte, et l’aller comme le retour', () => {
    // Paris–Nice : une heure et demie de vol, cinq heures de chez soi à l'hôtel.
    expect(heures('Paris', 'nice', 'plane')).toBe(5);
    expect(heures('Paris', 'bangkok', 'plane')).toBe(16.5);
  });

  it('roulent à la vitesse de chaque pays', () => {
    expect(heures('Paris', 'lyon', 'car')).toBeCloseTo(4.8, 0);
    // À distance égale, la route de Bergen prend bien plus de temps que celle de Lyon.
    expect(heures('Oslo', 'bergen', 'car')).toBeGreaterThan(6);
    for (const arrivee of ['lyon', 'berlin', 'barcelone']) {
      expect(heures('Paris', arrivee, 'bus')).toBeGreaterThan(heures('Paris', arrivee, 'car')! * 1.25);
    }
  });

  it('s’arrondissent, et la somme des étapes tombe juste', () => {
    for (const [depart, arrivee] of [['Rennes', 'jersey'], ['Paris', 'ajaccio'], ['Paris', 'lisbonne'], ['Lyon', 'berlin']] as const) {
      for (const option of options(depart, arrivee)) {
        expect((option.durationMin / 2) % 5, `${depart} → ${arrivee}, ${option.mode}`).toBe(0);
        const { etapes } = detaillerTrajet(ville(depart), lieu(arrivee), option);
        expect(etapes.reduce((minutes, etape) => minutes + etape.dureeMin, 0)).toBe(option.durationMin / 2);
        expect(Math.min(...etapes.map(({ dureeMin }) => dureeMin))).toBeGreaterThan(0);
      }
    }
  });

  it('rapprochent les villes reliées par un train rapide', () => {
    const porteAPorte = (arrivee: string) => minutesPorteAPorte(options('Paris', arrivee)) / 60;
    expect(porteAPorte('lyon')).toBeLessThan(3);
    expect(porteAPorte('rome')).toBeGreaterThan(5);
  });

  it('se passent du pays quand la position est seule connue', () => {
    const ici = { lat: 48.85, lng: 2.35 };
    const enTrain = estimateTransportOptions(ici, lieu('lyon'), 1).find(({ mode }) => mode === 'train')!;
    expect(enTrain.durationMin).toBe(options('Paris', 'lyon').find(({ mode }) => mode === 'train')!.durationMin);
  });
});

describe('les kilomètres de l’empreinte suivent la route', () => {
  it('contourne l’Adriatique pour aller de Bari à Dubrovnik', () => {
    const depart = ville('Bari et les Pouilles');
    const car = empreinteDuTrajet('bus', depart, lieu('split'))!;
    const droit = empreinteDuTrajet('plane', depart, lieu('split'))!;
    expect(kilometresDeRoute(depart, lieu('split'))).toBeNull();
    expect(car.kg).toBeGreaterThan(0);
    expect(droit.kg).toBeGreaterThan(car.kg);
    expect(kilometresDeRoute(ville('Venise'), lieu('split'))!).toBeGreaterThan(500);
  });
});
