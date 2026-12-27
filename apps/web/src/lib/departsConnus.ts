import { ORIGINS, type Place } from '@tripora/core';
import type { Langue } from '@/i18n/langues';

/**
 * Les villes de départ montrées avant qu'on ait tapé quoi que ce soit.
 *
 * C'était le début de l'alphabet : Aarhus, Abha, Abidjan… pour quelqu'un qui
 * part de Lyon. Huit grandes villes de sa langue, à la place — la recherche
 * est juste au-dessus pour toutes les autres. Les noms sont ceux du catalogue
 * (un test vérifie que chacune y est).
 */
export const DEPARTS_CONNUS: Readonly<Record<Langue, readonly string[]>> = {
  fr: ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Bordeaux', 'Nantes', 'Lille', 'Bruxelles'],
  en: ['Londres', 'Manchester', 'Dublin', 'New York', 'Los Angeles', 'Chicago', 'Toronto', 'Sydney'],
  es: ['Madrid', 'Barcelone', 'Valence', 'Séville', 'Bilbao', 'Mexico', 'Buenos Aires', 'Bogotá'],
  de: ['Berlin', 'Munich', 'Francfort', 'Hambourg', 'Cologne', 'Stuttgart', 'Vienne', 'Zurich'],
  it: ['Rome', 'Milan', 'Naples', 'Venise', 'Turin', 'Bologne', 'Florence', 'Palerme'],
  pt: ['Lisbonne', 'Porto', 'Faro et l’Algarve', 'Madère', 'Açores', 'São Paulo', 'Rio de Janeiro', 'Salvador de Bahia'],
  nl: ['Amsterdam', 'Rotterdam', 'Utrecht', 'Anvers', 'Bruxelles'],
  pl: ['Varsovie', 'Cracovie', 'Gdańsk', 'Wrocław', 'Poznań'],
  tr: ['Istanbul', 'Izmir', 'Antalya', 'Bodrum'],
  ru: ['Almaty', 'Tbilissi', 'Erevan', 'Belgrade', 'Istanbul'],
  ar: ['Casablanca', 'Marrakech', 'Alger', 'Dubaï', 'Riyad', 'Djeddah', 'Doha', 'Amman'],
  zh: ['Pékin', 'Shanghai', 'Hong Kong', 'Chengdu', 'Taipei'],
  ja: ['Tokyo', 'Osaka', 'Nagoya', 'Fukuoka', 'Kyoto', 'Okinawa'],
  ko: ['Séoul', 'Busan', 'Jeju'],
};

export function departsConnus(langue: Langue): Place[] {
  return DEPARTS_CONNUS[langue]
    .map((nom) => ORIGINS.find((ville) => ville.name === nom))
    .filter((ville): ville is Place => ville !== undefined);
}
