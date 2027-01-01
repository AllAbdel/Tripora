import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from '@tripora/core';
import { destinationsDuMois } from '@/lib/vitrine';
import { PHOTOS } from './photos.donnees';
import { pageDuFichier, photoDe } from './photos';

const DOSSIER = resolve(import.meta.dirname, '../../photos');
const fichiersDe = (dossier: string) =>
  readdirSync(resolve(DOSSIER, dossier))
    .map((nom) => nom.replace(/\.webp$/u, ''))
    .sort();

describe('les photos des destinations', () => {
  const ids = Object.keys(PHOTOS).sort();

  it('ont chacune leurs deux tailles, et aucun fichier ne traîne sans crédit', () => {
    expect(fichiersDe('480')).toEqual(ids);
    expect(fichiersDe('1200')).toEqual(ids);
  });

  it('appartiennent à une destination du carnet', () => {
    const connues = new Set(DESTINATIONS.map((destination) => destination.id));
    expect(ids.filter((id) => !connues.has(id))).toEqual([]);
  });

  it('ne manquent à aucune destination : une carte sans photo est un rectangle bleu', () => {
    expect(DESTINATIONS.filter((destination) => !photoDe(destination.id)).map((destination) => destination.id)).toEqual([]);
  });

  it('portent une licence, et un auteur sauf quand Commons n’en donne pas', () => {
    for (const [id, [fichier, , licence]] of Object.entries(PHOTOS)) {
      expect(fichier, id).toMatch(/\.(?:jpe?g|png|webp|tiff?)$/iu);
      expect(licence, id).not.toBe('');
    }
    const sansAuteur = Object.values(PHOTOS).filter(([, auteur]) => auteur === '');
    expect(sansAuteur.length).toBeLessThan(3);
  });

  it('ne manquent à aucune ville de l’accueil, quel que soit le mois', () => {
    for (let mois = 1; mois <= 12; mois += 1) {
      for (const destination of destinationsDuMois(mois, 8)) {
        expect(photoDe(destination.id), destination.id).not.toBeNull();
      }
    }
  });

  it('mènent à leur page sur Commons', () => {
    expect(pageDuFichier('Le Mont Blanc.jpg')).toBe('https://commons.wikimedia.org/wiki/File:Le_Mont_Blanc.jpg');
  });
});
