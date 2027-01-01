/**
 * À quelle vitesse on avance, pays par pays.
 */

/**
 * Sur la route, en km/h : la vitesse moyenne entre la plus grande ville du pays
 * et ses autres grandes villes, mesurée sur Google Maps par le Fonds monétaire
 * international (Moszoro et Soto, « Road Quality and Mean Speed Score »,
 * WP/22/95, 162 pays). Entrées de ville comprises, pauses non comprises.
 *
 * Une exception : la Norvège, mesurée à 73 km/h vers Trondheim, mais où la
 * route de Bergen, de Stavanger ou des Lofoten contourne chaque fjord.
 */
export const KMH_SUR_ROUTE: Readonly<Record<string, number>> = {
  AE: 80, AL: 65, AM: 57, AR: 91, AT: 96, AU: 96, AZ: 80, BA: 57, BD: 41, BE: 92, BG: 88, BJ: 63, BN: 88, BO: 50, BR: 72,
  BT: 38, BW: 91, BZ: 67, CA: 106, CH: 87, CI: 78, CL: 92, CM: 56, CN: 90, CO: 57, CR: 55, CU: 78, CY: 76, CZ: 98, DE: 97,
  DJ: 69, DK: 78, DO: 74, DZ: 88, EC: 60, EE: 81, EG: 83, ES: 103, ET: 61, FI: 83, FR: 105, GA: 60, GB: 87, GE: 64, GH: 56,
  GM: 53, GR: 93, GT: 53, GY: 59, HN: 56, HR: 98, HU: 96, ID: 55, IE: 88, IN: 58, IS: 77, IT: 95, JM: 61, JO: 77, JP: 81,
  KE: 57, KG: 61, KH: 55, KR: 93, KW: 85, KZ: 72, LA: 60, LK: 50, LS: 60, LT: 89, LV: 77, MA: 95, MD: 67, ME: 59, MG: 51,
  MK: 74, MN: 56, MW: 75, MX: 90, MY: 92, MZ: 78, NA: 99, NI: 46, NL: 87, NO: 55, NP: 40, NZ: 83, OM: 102, PA: 72, PE: 62,
  PG: 59, PH: 52, PL: 92, PR: 78, PT: 106, PY: 67, QA: 82, RO: 73, RS: 94, RW: 47, SA: 106, SE: 94, SI: 90, SK: 93, SN: 71,
  SR: 65, SV: 56, SZ: 69, TG: 63, TH: 77, TJ: 52, TL: 40, TM: 79, TN: 78, TR: 93, TT: 51, TW: 91, TZ: 57, UG: 64, US: 107,
  UY: 82, UZ: 71, VN: 51, XK: 65, ZA: 100, ZM: 73, ZW: 83,
  // Trop petits pour la mesure : la vitesse du voisin dont ils prolongent les routes.
  GI: 103, HK: 90, LI: 87, LU: 92, MC: 105, MO: 90, SG: 92, SM: 95,
};

/** Les petites îles et les pays sans mesure. */
export const KMH_SUR_ROUTE_AILLEURS = 60;

/** Des îles de montagne, où l'on roule bien moins vite que sur le continent : Ajaccio–Bastia, 2 h 35. */
export const KMH_SUR_L_ILE: Readonly<Record<string, number>> = { corse: 52, crete: 60, sardaigne: 75, sicile: 80 };

/**
 * En train, hors des grandes lignes (`trains.ts`) : les kilomètres gagnés en une
 * heure vers l'arrivée, détours, arrêts et attentes compris. Réglé sur les
 * horaires ouverts pour la France, l'Allemagne, l'Espagne et le Portugal
 * (`apps/web/scripts/chemins.md`) ; ailleurs, un ordre de grandeur tiré d'une
 * ou deux lignes connues.
 */
export const KMH_EN_TRAIN: Readonly<Record<string, number>> = {
  FR: 45, DE: 50, ES: 35, PT: 35, IT: 45, BE: 50, NL: 60, CH: 50, AT: 50, GB: 50, IE: 45, DK: 55, SE: 60, NO: 40, FI: 55,
  PL: 45, CZ: 45, SK: 45, HU: 50, SI: 40, HR: 32, BA: 30, RO: 35, BG: 35, TR: 30, EE: 55, LV: 45, LT: 50, MA: 50, TN: 38,
  EG: 42, KE: 60, ET: 45, JP: 60, KR: 65, CN: 75, HK: 75, TW: 60, TH: 40, VN: 35, LA: 60, IN: 42, LK: 28, UZ: 50, AM: 38,
  GE: 42,
};

/** Les autres réseaux, et les pays qu'on ne connaît pas. */
export const KMH_EN_TRAIN_AILLEURS = 45;
