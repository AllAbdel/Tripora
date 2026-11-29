import { describe, expect, it } from 'vitest';
import { retourAuPlusTard, validiteDuPasseport } from './validiteDuPasseport.js';

const NOVEMBRE = new Date('2026-11-29T10:00:00Z');

describe('le retour au plus tard', () => {
  it('prend la date de retour quand elle est fixée', () => {
    expect(retourAuPlusTard({ dateMode: 'exact', startDate: '2027-03-01', endDate: '2027-03-10', durationDays: 10 })).toBe('2027-03-10');
    // Le départ seul : le séjour en donne la fin.
    expect(retourAuPlusTard({ dateMode: 'exact', startDate: '2027-03-01', durationDays: 10 })).toBe('2027-03-10');
  });

  it('prend la fin de la fenêtre', () => {
    expect(retourAuPlusTard({ dateMode: 'window', windowEnd: '2027-08-31', durationDays: 7 })).toBe('2027-08-31');
  });

  it('prend la fin du prochain mois visé, séjour compris', () => {
    // Juillet, vu de novembre : juillet de l'année suivante.
    expect(retourAuPlusTard({ dateMode: 'month', month: 7, durationDays: 10 }, NOVEMBRE)).toBe('2027-08-09');
    // Décembre, vu de novembre : cette année.
    expect(retourAuPlusTard({ dateMode: 'month', month: 12, durationDays: 1 }, NOVEMBRE)).toBe('2026-12-31');
  });

  it('se tait quand rien ne situe le voyage', () => {
    expect(retourAuPlusTard({ dateMode: 'weekend', durationDays: 2 })).toBeNull();
  });
});

describe('la validité du passeport', () => {
  it('six mois après le retour, au jour près', () => {
    expect(validiteDuPasseport('2027-02-01', '2027-03-10')).toBe('expire-avant-le-retour');
    expect(validiteDuPasseport('2027-09-09', '2027-03-10')).toBe('moins-de-six-mois');
    expect(validiteDuPasseport('2027-09-10', '2027-03-10')).toBe('valable');
  });

  it('ramène le jour à la fin d’un mois plus court', () => {
    // Six mois après le 31 août : le 28 février.
    expect(validiteDuPasseport('2027-02-27', '2026-08-31')).toBe('moins-de-six-mois');
    expect(validiteDuPasseport('2027-02-28', '2026-08-31')).toBe('valable');
  });
});
