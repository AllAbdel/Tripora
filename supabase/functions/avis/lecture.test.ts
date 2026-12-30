/**
 * La lecture des fiches de GOV.UK, sur des extraits relevés le 30 décembre 2026.
 *
 *   deno test supabase/functions/avis/lecture.test.ts
 *
 * Aucune dépendance : tourne hors ligne.
 */
import { lireLaFiche, lireLeSommaire } from './lecture.ts';

function egal(obtenu: unknown, attendu: unknown, quoi: string): void {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${quoi} : attendu ${JSON.stringify(attendu)}, obtenu ${JSON.stringify(obtenu)}`);
  }
}

/** Une fiche à la forme de l'API. */
function fiche(pays: string, statuts: string[], corps: string, jour = '2026-12-22') {
  return {
    public_updated_at: `${jour}T10:15:00Z`,
    details: {
      alert_status: statuts,
      country: { name: pays, slug: pays.toLowerCase() },
      parts: [
        { slug: 'warnings-and-insurance', title: 'Warnings and insurance', body: corps },
        { slug: 'safety-and-security', title: 'Safety and security', body: '<h2 id="crime">Crime</h2><p>FCDO advises against all travel to x</p>' },
      ],
    },
  };
}

const ASSURANCE =
  '<div class="application-notice"><p>Your travel insurance could be invalidated if you travel against advice from FCDO.</p></div>';
const LA_SUITE =
  '<h2 id="before-you-travel">Before you travel</h2><p>No travel can be guaranteed safe.</p>' +
  '<h3 id="travel-insurance">Travel insurance</h3><p>If you choose to travel, get appropriate insurance.</p>';

Deno.test('une zone par titre, sans le chapeau ni les rubriques générales', () => {
  const corps =
    `${ASSURANCE}<h2 id="areas-where-fcdo-advises-against-travel">Areas where FCDO advises against travel</h2>` +
    '<h3 id="turkey-syria-border">Turkey-Syria border</h3>' +
    '<p>FCDO advises against all travel to within 10km of the border with Syria.</p>' +
    '<p>Find out more about <a href="/x">why FCDO advises against travel</a>.</p>' +
    '<h2 id="regional-tensions">Regional tensions</h2><p>Monitor local media.</p>' +
    LA_SUITE;
  egal(
    lireLaFiche(fiche('Turkey', ['avoid_all_travel_to_parts'], corps)),
    { niveau: 'zones', zones: ['turkey-syria-border'], jour: '2026-12-22' },
    'Turquie',
  );
});

Deno.test('des zones titrées en h2, et une zone sans titre à elle', () => {
  const thailande =
    '<h2 id="areas-where-fcdo-advises-against-travel">Areas where FCDO advises against travel</h2>' +
    '<h2 id="thailand-malaysia-border">Thailand-Malaysia border</h2>' +
    '<p>FCDO advises against all but essential travel to parts of the south:</p><ul><li>Pattani Province</li></ul>' +
    '<h2 id="thailand-cambodia-border">Thailand-Cambodia border</h2>' +
    '<p>FCDO advises against <strong>all but essential travel</strong> to areas within 20km of the land border.</p>' +
    LA_SUITE;
  egal(
    lireLaFiche(fiche('Thailand', ['avoid_all_but_essential_travel_to_parts'], thailande))?.zones,
    ['thailand-malaysia-border', 'thailand-cambodia-border'],
    'Thaïlande',
  );
  const cambodge =
    '<h2 id="areas-where-fcdo-advises-against-travel">Areas where FCDO advises against travel</h2>' +
    '<p>FCDO advises against all but essential travel to within 20km from the land border with Thailand.</p>' +
    LA_SUITE;
  egal(
    lireLaFiche(fiche('Cambodia', ['avoid_all_but_essential_travel_to_parts'], cambodge))?.zones,
    ['areas-where-fcdo-advises-against-travel:1'],
    'Cambodge',
  );
  // Une seconde zone sous le même titre : la liste n'est plus la même.
  const allongee = cambodge.replace('</p>', '</p><ul><li>the border with Thailand</li><li>Phnom Penh</li></ul>');
  egal(
    lireLaFiche(fiche('Cambodia', ['avoid_all_but_essential_travel_to_parts'], allongee))?.zones,
    ['areas-where-fcdo-advises-against-travel:3'],
    'Cambodge, liste allongée',
  );
  // Le nom du pays pour seul titre, et une phrase par zone.
  const tanzanie =
    '<h3 id="tanzania">Tanzania</h3>' +
    '<p>FCDO advises against all but essential travel to any area within 20km of the border with Mozambique.</p>' +
    '<p>FCDO advises against all travel to Mafia Island.</p>' +
    LA_SUITE;
  egal(
    lireLaFiche(fiche('Tanzania', ['avoid_all_but_essential_travel_to_parts'], tanzanie))?.zones,
    ['tanzania:2'],
    'Tanzanie',
  );
});

Deno.test('« to the rest of Saudi Arabia » : tout le pays, malgré des statuts partiels', () => {
  const corps =
    '<h2 id="areas-where-fcdo-advises-against-travel">Areas where FCDO advises against travel</h2>' +
    '<p>FCDO advises against:</p><ul><li>all travel to within 10km of the border with Yemen</li>' +
    '<li>all but essential travel to the rest of Saudi Arabia</li></ul>' +
    LA_SUITE;
  egal(
    lireLaFiche(fiche('Saudi Arabia', ['avoid_all_travel_to_parts', 'avoid_all_but_essential_travel_to_parts'], corps)),
    { niveau: 'imperatif', zones: ['areas-where-fcdo-advises-against-travel:3'], jour: '2026-12-22' },
    'Arabie saoudite',
  );
  // « The rest of Afar » n'est qu'une région.
  const ethiopie =
    '<h3 id="afar-region">Afar region</h3><p>FCDO advises against all but essential travel to the rest of Afar.</p>';
  egal(
    lireLaFiche(fiche('Ethiopia', ['avoid_all_travel_to_parts'], ethiopie))?.niveau,
    'zones',
    'Éthiopie',
  );
});

Deno.test('un pays entier dit en toutes lettres, avec ou sans exception', () => {
  const niveau = (pays: string, phrase: string) =>
    lireLaFiche(fiche(pays, ['avoid_all_travel_to_parts'], `<h2 id="zones">Zones</h2><p>FCDO advises against ${phrase}</p>`))?.niveau;
  egal(niveau('Libya', 'all travel to Libya except for the cities of:</p><ul><li>Tripoli</li></ul><p>'), 'imperatif', 'Libye');
  egal(niveau('Somalia', 'all travel to Somalia, including Somaliland, except for the region of Awdal.'), 'imperatif', 'Somalie');
  egal(niveau('Ukraine', 'all travel to all other regions of Ukraine (with the exception of some regions).'), 'imperatif', 'Ukraine');
  egal(niveau('Venezuela', 'all but essential travel to the remaining areas of Venezuela including Zulia state.'), 'imperatif', 'Venezuela');
  egal(niveau('Sudan', 'all travel to Sudan because of the ongoing conflict.'), 'tout', 'Soudan');
  // Le nom du pays ne suffit pas : ici, il ne situe qu'une frontière ou une province.
  for (const phrase of ['Jordan’s border with Syria.', 'Jordan-Syria border areas.', 'the rest of Jordan Valley.', 'the border with Jordan.']) {
    egal(niveau('Jordan', `all travel to ${phrase}`), 'zones', phrase);
  }
});

Deno.test('un pays entier, par son statut', () => {
  egal(
    lireLaFiche(fiche('Cuba', ['avoid_all_travel_to_whole_country'], '<h2 id="a">Cuba</h2><p>FCDO advises against all travel to Cuba.</p>', '2026-12-30')),
    { niveau: 'tout', zones: ['a'], jour: '2026-12-30' },
    'Cuba',
  );
  egal(
    lireLaFiche(fiche('X', ['avoid_all_but_essential_travel_to_whole_country'], ''))?.niveau,
    'imperatif',
    'non essentiel',
  );
});

Deno.test('rien à dire : null ; une forme inattendue : undefined, qui n’efface rien', () => {
  egal(lireLaFiche(fiche('Italy', [], LA_SUITE)), null, 'Italie');
  const inattendues = [null, undefined, {}, 'texte', { details: null, public_updated_at: '2026-12-22' }];
  for (const brut of [...inattendues, { details: { parts: [] }, public_updated_at: '2026-12-22' }]) {
    egal(lireLaFiche(brut), undefined, JSON.stringify(brut) ?? 'undefined');
  }
});

Deno.test('le sommaire : une adresse et une version par fiche, le reste est écarté', () => {
  egal(
    lireLeSommaire({
      links: {
        children: [
          { base_path: '/foreign-travel-advice/cuba', public_updated_at: '2026-12-30T15:25:59Z' },
          { base_path: '/autre-chose', public_updated_at: '2026-12-30T15:25:59Z' },
          { base_path: '/foreign-travel-advice/italy' },
        ],
      },
    }),
    [{ adresse: 'cuba', version: '2026-12-30T15:25:59Z' }],
    'sommaire',
  );
  egal(lireLeSommaire(null), [], 'rien');
});
