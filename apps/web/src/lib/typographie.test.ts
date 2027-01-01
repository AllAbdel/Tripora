import { describe, expect, it } from 'vitest';
import { insecables, lierLesNombres } from './typographie';

describe('les espaces insécables', () => {
  it('attachent les guillemets et la ponctuation haute à leur mot', () => {
    expect(insecables('de « Non merci » à « Essentiel ».')).toBe(
      'de « Non merci » à « Essentiel ».',
    );
    expect(insecables('Du « on part où ? » au départ')).toBe('Du « on part où ? » au départ');
    expect(insecables('À droite : j’y vais ; à gauche !')).toBe('À droite : j’y vais ; à gauche !');
  });

  it('gardent un nombre entier, et avec son unité', () => {
    // Sur un téléphone, « un lac à 2 » finissait la ligne et « 352 m » ouvrait la suivante.
    expect(insecables('un lac à 2 352 m')).toBe('un lac à 2\u202f352\u00a0m');
    expect(insecables('une halle de 16 000 m², 240 000 noms')).toBe('une halle de 16\u202f000\u00a0m², 240\u202f000 noms');
    expect(lierLesNombres('2 h 30, 120 km, 4,50 €')).toBe('2\u00a0h\u00a030, 120\u00a0km, 4,50\u00a0€');
    // Ni une année, ni un mot qui commence par une unité.
    expect(lierLesNombres('le 3 mars, du 10 2027 au 5 hectares')).toBe('le 3 mars, du 10 2027 au 5 hectares');
  });

  it('laisse un texte sans ponctuation tel quel', () => {
    expect(insecables('Le coffre, la valise')).toBe('Le coffre, la valise');
  });
});
