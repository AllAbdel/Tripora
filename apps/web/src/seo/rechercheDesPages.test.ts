import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { rechercher } from '@tripora/core';
import { afterEach, describe, expect, it } from 'vitest';
import { destinationsPubliees, sommaire } from './pagesPubliques';

/**
 * La page Destinations cherche avec `public/pages.js`, l'application avec
 * `@tripora/core`. Deux codes, une seule recherche : les mêmes saisies doivent
 * donner les mêmes réponses.
 */
const SCRIPT = readFileSync(join(process.cwd(), 'public/pages.js'), 'utf8');
const PAGE = sommaire(destinationsPubliees(), { origine: 'https://tripora.exemple', aujourdhui: '2026-12-27' });

function ouvrirLaPage() {
  document.documentElement.innerHTML = PAGE.slice(PAGE.indexOf('<head>'), PAGE.lastIndexOf('</html>'));
  // Le script de la page, tel que le navigateur le lit.
  new Function(SCRIPT)();
  document.dispatchEvent(new Event('DOMContentLoaded'));
}

function chercher(saisie: string) {
  const champ = document.querySelector<HTMLInputElement>('.filtres input[name="q"]')!;
  champ.value = saisie;
  champ.dispatchEvent(new Event('input', { bubbles: true }));
  // La grille montre vingt-quatre villes à la fois : on les veut toutes.
  const plus = document.getElementById('plus')!;
  while (!plus.hidden) plus.click();
  const visibles = [...document.querySelectorAll<HTMLElement>('#grille .carte')].filter((carte) => !carte.hidden);
  const encart = document.getElementById('zones')!;
  return {
    villes: visibles.map((carte) => carte.dataset.id!),
    zones: encart.hidden
      ? []
      : [...encart.querySelectorAll('li')].map((ligne) => ({
          nature: ligne.querySelector('small')!.textContent,
          nom: ligne.querySelector('strong')!.textContent,
          lien: ligne.querySelector('a')?.getAttribute('href') ?? null,
        })),
    voisins: document.querySelector<HTMLElement>('.voisins')!.hidden
      ? null
      : document.querySelector('.voisins')!.textContent,
    compte: document.querySelector('.compte')!.textContent,
  };
}

afterEach(() => {
  history.replaceState(null, '', '/');
  document.documentElement.innerHTML = '';
});

// La page entière dans jsdom : quelques secondes sur une machine chargée.
describe('la recherche de la page Destinations', { timeout: 30_000 }, () => {
  it('répond comme celle de l’application', () => {
    ouvrirLaPage();
    for (const saisie of ['porto', 'portugal', 'grèce', 'corse', 'London', 'lisbonn', 'ro', 'san', 'Barcelonne', 'toscane', 'Mexico', 'New York', 'Japon', 'Luxembourg', 'zzzz']) {
      const attendu = rechercher(saisie);
      const obtenu = chercher(saisie);
      expect(obtenu.zones.map((zone) => zone.nom), saisie).toEqual(attendu.zones.slice(0, 4).map((zone) => zone.nom));
      const desZones = attendu.nommee ? [attendu.nommee] : attendu.villes.length > 0 ? [] : attendu.zones.slice(0, 4);
      const villes = [...attendu.villes, ...(attendu.approchant ? [] : desZones.flatMap((zone) => zone.villes))];
      expect(new Set(obtenu.villes), saisie).toEqual(new Set(villes.map((ville) => ville.id)));
      expect(obtenu.voisins !== null, saisie).toBe(attendu.approchant);
    }
  });

  it('distingue un pays d’une ville, et mène à la page du pays', () => {
    ouvrirLaPage();
    const portugal = chercher('Portugal');
    expect(portugal.zones[0]).toEqual({ nature: 'Pays', nom: 'Portugal', lien: '/destinations/pays/portugal' });
    expect(portugal.villes).toContain('lisbonne');

    const porto = chercher('Porto');
    expect(porto.villes[0]).toBe('porto');
    expect(porto.villes).not.toContain('vieques');
    // « Porto Rico » s'annonce, sans mêler ses villes à la réponse.
    expect(porto.zones.map((zone) => zone.nom)).toEqual(['Porto Rico']);

    // L'ordre de la page, sans mettre en tête « Takayama et les Alpes japonaises ».
    expect(chercher('Japon').villes[0]).toBe('tokyo');

    const corse = chercher('corse');
    expect(corse.zones[0]).toEqual({ nature: 'Région', nom: 'Corse', lien: null });
  });

  it('propose les noms voisins d’une faute de frappe', () => {
    ouvrirLaPage();
    const reponse = chercher('Barcelonne');
    expect(reponse.villes).toContain('barcelone');
    expect(reponse.voisins).toContain('« Barcelonne »');
  });

  it('filtre les villes où l’on se baigne, au mois choisi', () => {
    ouvrirLaPage();
    const choisir = (nom: string, valeur: string) => {
      const champ = document.querySelector<HTMLSelectElement>(`.filtres select[name="${nom}"]`)!;
      champ.value = valeur;
      champ.dispatchEvent(new Event('input', { bubbles: true }));
    };
    choisir('envie', 'baignade');
    expect(chercher('nice').villes).toEqual(['nice']);
    expect(chercher('prague').villes).toEqual([]);
    expect(chercher('phuket').compte).toMatch(/^1 destination · mer à 20\u00a0°C ou plus$/u);
    // En février, la Méditerranée est froide et la Thaïlande ne l'est pas.
    choisir('mois', '2');
    expect(chercher('nice').villes).toEqual([]);
    expect(chercher('phuket').villes).toEqual(['phuket']);
  });
});
