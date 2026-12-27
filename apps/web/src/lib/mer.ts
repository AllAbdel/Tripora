import { useQuery } from '@tanstack/react-query';

/**
 * La mer d'un mois, en °C, ou `null` loin de la mer.
 *
 * La table (deux cent soixante destinations) ne se charge que là où l'on s'en
 * sert, comme le carnet d'activités.
 */
export function useMer(destinationId: string, mois: number | undefined): number | null {
  const mer = useQuery({
    queryKey: ['mer', destinationId],
    queryFn: async () => (await import('@tripora/core/mer')).temperaturesDeLaMer(destinationId),
    staleTime: Infinity,
  });
  return mois === undefined ? null : (mer.data?.[mois - 1] ?? null);
}
