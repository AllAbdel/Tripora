import { describe, expect, it } from 'vitest';
import {
  activityLinks,
  affilierLiens,
  ajouterJours,
  itineraireGoogleMaps,
  sejourDe,
  stayLinks,
  travelLinks,
} from './booking.js';
import { findDestination } from './catalog/destinations.js';
import type { TripConstraints } from './types.js';

const PARIS = { name: 'Paris', lat: 48.8566, lng: 2.3522, iata: ['PAR', 'CDG'] };
const LISBONNE = findDestination('lisbonne')!;

function constraints(overrides: Partial<TripConstraints> = {}): TripConstraints {
  return {
    participants: 5,
    origin: PARIS,
    durationDays: 4,
    dateMode: 'month',
    month: 10,
    budgetMode: 'max_per_person',
    budgetPerPersonCents: 50_000,
    comfortLevel: 'budget',
    groupType: 'friends',
    ...overrides,
  };
}

/** Lecture des paramètres d'une URL, pour tester le sens et pas la chaîne. */
function params(url: string): URLSearchParams {
  return new URL(url).searchParams;
}

describe('séjour déduit du voyage', () => {
  it('reprend les dates exactes quand le groupe en a', () => {
    expect(sejourDe(constraints({ startDate: '2026-10-12', endDate: '2026-10-16' }))).toEqual({
      checkIn: '2026-10-12',
      checkOut: '2026-10-16',
      guests: 5,
    });
  });

  it('déduit le retour de la durée quand seul le départ est connu', () => {
    expect(sejourDe(constraints({ startDate: '2026-10-12', durationDays: 4 })).checkOut).toBe(
      '2026-10-16',
    );
  });

  it('n’invente pas de dates quand le groupe n’en a pas', () => {
    // « Une semaine en octobre » n'est pas une date. Un champ vide vaut mieux
    // qu'une date fausse déjà remplie.
    const sejour = sejourDe(constraints());
    expect(sejour.checkIn).toBeNull();
    expect(sejour.checkOut).toBeNull();
  });

  it('borne le nombre de voyageurs', () => {
    expect(sejourDe(constraints({ participants: 0 })).guests).toBe(1);
    expect(sejourDe(constraints({ participants: 900 })).guests).toBe(30);
  });

  it('franchit les fins de mois sans se tromper', () => {
    expect(ajouterJours('2026-10-30', 4)).toBe('2026-11-03');
    expect(ajouterJours('2026-12-30', 3)).toBe('2027-01-02');
    // Année bissextile.
    expect(ajouterJours('2028-02-27', 3)).toBe('2028-03-01');
    expect(ajouterJours('demain', 2)).toBeNull();
  });
});

describe('liens d’hébergement', () => {
  const sejour = { checkIn: '2026-10-12', checkOut: '2026-10-16', guests: 5 };

  it('préremplit ville, dates et nombre de personnes', () => {
    const booking = stayLinks(LISBONNE, sejour).find((lien) => lien.id === 'booking')!;
    const q = params(booking.url);
    expect(q.get('ss')).toBe('Lisbonne, Portugal');
    expect(q.get('checkin')).toBe('2026-10-12');
    expect(q.get('checkout')).toBe('2026-10-16');
    expect(q.get('group_adults')).toBe('5');
  });

  it('omet les dates plutôt que d’en inventer', () => {
    const liens = stayLinks(LISBONNE, { checkIn: null, checkOut: null, guests: 2 });
    for (const lien of liens) {
      const q = params(lien.url);
      expect(q.get('checkin') ?? q.get('date_from')).toBeNull();
      expect(lien.url).toContain('https://');
    }
  });

  it('propose trois logiques d’hébergement différentes', () => {
    expect(stayLinks(LISBONNE, sejour).map((lien) => lien.id)).toEqual([
      'booking',
      'airbnb',
      'hostelworld',
    ]);
  });

  it('échappe les noms de villes dans le chemin', () => {
    const airbnb = stayLinks(LISBONNE, sejour).find((lien) => lien.id === 'airbnb')!;
    // « Lisbonne, Portugal » ne doit pas casser l'URL.
    expect(() => new URL(airbnb.url)).not.toThrow();
    expect(airbnb.url).toContain('Lisbonne%2C%20Portugal');
  });
});

describe('liens de transport', () => {
  const sejour = { checkIn: '2026-10-12', checkOut: '2026-10-16', guests: 5 };

  it('pointe l’avion vers la source de nos propres prix', () => {
    const vol = travelLinks(PARIS, LISBONNE, sejour).find((lien) => lien.kind === 'flight')!;
    const q = params(vol.url);
    expect(q.get('origin_iata')).toBe('PAR');
    expect(q.get('destination_iata')).toBe('LIS');
    expect(q.get('depart_date')).toBe('2026-10-12');
  });

  it('n’affiche pas de lien d’avion sans code d’aéroport', () => {
    const sansAeroport = { name: 'Nulle part', lat: 0, lng: 0 };
    expect(
      travelLinks(sansAeroport, LISBONNE, sejour).some((lien) => lien.kind === 'flight'),
    ).toBe(false);
  });

  it('avertit que le train et le bus n’ont pas de prix vérifié', () => {
    const terrestre = travelLinks(PARIS, LISBONNE, sejour).find((lien) => lien.kind === 'train')!;
    expect(terrestre.note).toContain('estimations');
  });
});

describe('l’itinéraire porte à porte, dans Google Maps', () => {
  it('passe le départ et l’arrivée en coordonnées, et le mode demandé', () => {
    const lien = new URL(itineraireGoogleMaps(PARIS, LISBONNE, 'transit'));
    expect(lien.origin + lien.pathname).toBe('https://www.google.com/maps/dir/');
    expect(lien.searchParams.get('api')).toBe('1');
    expect(lien.searchParams.get('origin')).toBe(`${PARIS.lat},${PARIS.lng}`);
    expect(lien.searchParams.get('destination')).toBe(`${LISBONNE.lat},${LISBONNE.lng}`);
    expect(lien.searchParams.get('travelmode')).toBe('transit');
  });

  it('laisse Google Maps partir de la position de l’appareil quand il n’y a pas de départ', () => {
    const lien = new URL(itineraireGoogleMaps(null, LISBONNE, 'driving'));
    expect(lien.searchParams.has('origin')).toBe(false);
    expect(lien.searchParams.get('travelmode')).toBe('driving');
  });

  it('arrondit au mètre, sans bruit de virgule flottante', () => {
    const lien = new URL(itineraireGoogleMaps({ lat: 48.856613000001, lng: 2.352222 }, LISBONNE, 'transit'));
    expect(lien.searchParams.get('origin')).toBe('48.85661,2.35222');
  });
});

describe('que faire sur place', () => {
  it('cherche les activités sur le nom court de la ville', () => {
    const klook = (destination: string) =>
      activityLinks(findDestination(destination)!).find((lien) => lien.id === 'klook')!;
    const bergen = klook('bergen');
    expect(bergen.kind).toBe('activity');
    expect(new URL(bergen.url).searchParams.get('query')).toBe('Bergen');
    const canee = klook('crete-la-canee');
    expect(new URL(canee.url).searchParams.get('query')).toBe('La Canée');
    const lisbonne = klook('lisbonne');
    expect(new URL(lisbonne.url).searchParams.get('query')).toBe(LISBONNE.name);
  });
});

describe('affiliation', () => {
  const SEJOUR = { checkIn: '2026-07-04', checkOut: '2026-07-11', guests: 3 };
  const TRIPORA = { marker: '654321', projet: '570857' };

  function liensDeVoyage() {
    return travelLinks(PARIS, findDestination('istanbul')!, SEJOUR);
  }

  it('ne change ni la liste ni son ordre', () => {
    // Un écran qui réordonnerait ses liens selon ce qu'ils rapportent ne serait
    // plus un service. C'est la garantie la plus importante du module.
    const avant = liensDeVoyage();
    const apres = affilierLiens(avant, TRIPORA);
    expect(apres.map((lien) => lien.id)).toEqual(avant.map((lien) => lien.id));
    expect(apres).toHaveLength(avant.length);
  });

  it('ne touche à rien sans identité complète', () => {
    const avant = liensDeVoyage();
    for (const rien of [undefined, {}, { marker: '', projet: '   ' }, { marker: '654321' }, { projet: '570857' }]) {
      expect(affilierLiens(avant, rien)).toEqual(avant);
    }
  });

  it('refuse un identifiant qui n’en est pas un', () => {
    // Poser une faute de saisie dans une URL ne rapporte rien et abîme le lien.
    const avant = liensDeVoyage();
    for (const faux of ['mon-marker', '12', 'abc123', '1234567890123']) {
      expect(affilierLiens(avant, { marker: faux, projet: '570857' })).toEqual(avant);
      expect(affilierLiens(avant, { marker: '654321', projet: faux })).toEqual(avant);
    }
  });

  it('passe les vols par Travelpayouts, sous la forme du tableau de bord', () => {
    const avant = liensDeVoyage().find((lien) => lien.id === 'aviasales')!;
    const vol = affilierLiens(liensDeVoyage(), TRIPORA).find((lien) => lien.id === 'aviasales')!;
    const url = new URL(vol.url);
    expect(url.origin + url.pathname).toBe('https://tp.media/r');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      campaign_id: '100',
      marker: '654321',
      p: '4114',
      trs: '570857',
      // La recherche préremplie arrive intacte au bout du lien.
      u: avant.url,
    });
    expect(vol.affilie).toBe(true);
  });

  it('passe les activités par Travelpayouts', () => {
    const avant = activityLinks(findDestination('istanbul')!).find((lien) => lien.id === 'klook')!;
    const klook = affilierLiens([avant], TRIPORA)[0]!;
    const url = new URL(klook.url);
    expect(url.searchParams.get('p')).toBe('4110');
    expect(url.searchParams.get('campaign_id')).toBe('137');
    expect(url.searchParams.get('u')).toBe(avant.url);
    expect(klook.affilie).toBe(true);
  });

  it('ne décore que les programmes rejoints', () => {
    const train = affilierLiens(liensDeVoyage(), TRIPORA).find((lien) => lien.id === 'omio')!;
    expect(train.url).not.toContain('tp.media');
    expect(train.affilie).toBeUndefined();
    // Booking, Airbnb, Hostelworld : pas de programme rejoint, pas de numéros.
    const dormir = stayLinks(findDestination('istanbul')!, SEJOUR);
    expect(affilierLiens(dormir, TRIPORA)).toEqual(dormir);
  });
});
