import { describe, expect, it } from 'vitest';
import { enTeteDe } from './adresseCanonique';

const O = 'https://tripora.exemple';

describe('l’adresse de référence', () => {
  it('l’accueil annonce ses versions par langue', () => {
    expect(enTeteDe(O, '/', '')).toEqual({
      canonique: `${O}/`,
      versions: { fr: `${O}/`, en: `${O}/?langue=en`, 'x-default': `${O}/` },
    });
    expect(enTeteDe(O, '/', '?langue=en')?.canonique).toBe(`${O}/?langue=en`);
  });

  it('une page publique est sa propre référence, sans ses paramètres', () => {
    expect(enTeteDe(O, '/voyages/nouveau', '?destination=bergen&langue=en')).toEqual({
      canonique: `${O}/voyages/nouveau?langue=en`,
      versions: {},
    });
    expect(enTeteDe(O, '/conditions/', '?utm_source=x')?.canonique).toBe(`${O}/conditions`);
    // Une langue non annoncée ne crée pas une adresse de plus.
    expect(enTeteDe(O, '/', '?langue=xx')?.canonique).toBe(`${O}/`);
  });

  it('un écran privé n’a pas d’adresse de référence', () => {
    expect(enTeteDe(O, '/voyages/abc', '')).toBeNull();
    expect(enTeteDe(O, '/profil', '')).toBeNull();
    expect(enTeteDe(O, '/rejoindre/ABCD2345', '')).toBeNull();
  });
});
