import type { Provider } from '../types/provider';

export function filterProviders(
  providers: Provider[],
  query: string,
  cityFilter: string,
  provinceFilter: string
): Provider[] {
  const q = query.toLowerCase().trim();

  return providers.filter((p) => {
    if (cityFilter && p.city !== cityFilter) return false;
    if (provinceFilter && p.province !== provinceFilter) return false;
    if (q) {
      const haystack =
        `${p.providerBusinessName} ${p.city} ${p.postalCode} ${p.addressLine1}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function getUniqueCities(providers: Provider[]): string[] {
  return [...new Set(providers.map((p) => p.city))].sort();
}

export function getUniqueProvinces(providers: Provider[]): string[] {
  return [...new Set(providers.map((p) => p.province))].sort();
}

export function countByCity(providers: Provider[]): { city: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of providers) {
    map.set(p.city, (map.get(p.city) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count);
}

export function hasCoordinates(p: Provider): boolean {
  return p.lat !== null && p.lng !== null;
}

/** McMaster campus approximate coordinates */
export const MCMASTER_COORDS: [number, number] = [43.2609, -79.9193];

export function distanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
