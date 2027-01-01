import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from './catalog/destinations.js';
import { ORIGINS } from './catalog/origins.js';
import { LIGNES_DE_TRAIN } from './catalog/trains.js';
import { haversineKm } from './geo.js';
import { arretsDeLaLigne, parLesGrandesLignes } from './trains.js';

const gare = (nom: string) => {
  const lieu = DESTINATIONS.find(({ id }) => id === nom) ?? ORIGINS.find(({ name }) => name === nom);
  if (!lieu) throw new Error(`« ${nom} » n'est ni une destination ni une ville de départ`);
  return lieu;
};

describe('les grandes lignes de train', () => {
  it('nomment des arrêts connus, et les prennent dans l’ordre', () => {
    for (const ligne of LIGNES_DE_TRAIN) {
      const arrets = arretsDeLaLigne(ligne);
      expect(arrets.length, ligne).toBeGreaterThan(1);
      expect(arrets[0]!.minutes, ligne).toBe(0);
      arrets.slice(1).forEach((arret, index) => {
        const precedent = arrets[index]!;
        const minutes = arret.minutes - precedent.minutes;
        // À vol d'oiseau : aucun train ne dépasse 270 km/h d'une ville à l'autre,
        // et le plus lent, entre Colombo et Ella, en fait quinze. Hors de là,
        // c'est une faute de frappe.
        const kmh = (haversineKm(gare(precedent.nom), gare(arret.nom)) / minutes) * 60;
        expect(kmh, `${ligne} : ${precedent.nom} → ${arret.nom}`).toBeGreaterThan(12);
        expect(kmh, `${ligne} : ${precedent.nom} → ${arret.nom}`).toBeLessThan(270);
      });
    }
  });

  it('s’écrivent une seule fois', () => {
    expect(new Set(LIGNES_DE_TRAIN).size).toBe(LIGNES_DE_TRAIN.length);
  });
});

describe('le plus court chemin en train', () => {
  const aller = (depart: string, arrivee: string) => parLesGrandesLignes(gare(depart), gare(arrivee), 45, 45);

  it('prend le train direct quand il existe, dans les deux sens', () => {
    expect(aller('paris', 'marseille').direct).toBe(195);
    expect(aller('marseille', 'paris').direct).toBe(195);
  });

  it('change de train quand il le faut, et compte l’attente', () => {
    // Rennes–Strasbourg change de gare à Paris ; Nantes–Saint-Malo change à Rennes.
    const { minutes, direct } = aller('rennes', 'strasbourg');
    expect(direct).toBeNull();
    expect(minutes).toBe(95 + 65 + 105);
    expect(aller('nantes', 'saint-malo').minutes).toBe(80 + 40 + 60);
  });

  it('rejoint la gare la plus proche au pas d’un train ordinaire', () => {
    // Aix-en-Provence n'a pas de grande ligne : d'abord Marseille, à 26 km.
    const { minutes } = aller('paris', 'aix-en-provence');
    expect(minutes).toBeGreaterThan(195 + 40);
    expect(minutes).toBeLessThan(195 + 40 + 60);
  });

  it('ne trouve rien loin de toute ligne', () => {
    expect(aller('paris', 'reykjavik')).toEqual({ minutes: Infinity, direct: null });
  });
});
