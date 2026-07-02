/**
 * Centroïdes approximatifs des communes de Bruxelles-Capitale par code postal.
 * Utilisés pour afficher une localisation APPROXIMATIVE des bornes sur la
 * carte — l'adresse exacte d'un propriétaire n'est jamais exposée.
 */
export const POSTAL_CENTROIDS: Record<string, { lat: number; lng: number; commune: string }> = {
  "1000": { lat: 50.8466, lng: 4.3528, commune: "Bruxelles-Ville" },
  "1020": { lat: 50.8833, lng: 4.3487, commune: "Laeken" },
  "1030": { lat: 50.8676, lng: 4.3737, commune: "Schaerbeek" },
  "1040": { lat: 50.8361, lng: 4.3894, commune: "Etterbeek" },
  "1050": { lat: 50.8222, lng: 4.3667, commune: "Ixelles" },
  "1060": { lat: 50.8266, lng: 4.3454, commune: "Saint-Gilles" },
  "1070": { lat: 50.8383, lng: 4.3123, commune: "Anderlecht" },
  "1080": { lat: 50.8547, lng: 4.3386, commune: "Molenbeek-Saint-Jean" },
  "1081": { lat: 50.8623, lng: 4.3294, commune: "Koekelberg" },
  "1082": { lat: 50.8636, lng: 4.2926, commune: "Berchem-Sainte-Agathe" },
  "1083": { lat: 50.8713, lng: 4.3175, commune: "Ganshoren" },
  "1090": { lat: 50.8779, lng: 4.326, commune: "Jette" },
  "1120": { lat: 50.8961, lng: 4.3839, commune: "Neder-Over-Heembeek" },
  "1130": { lat: 50.8909, lng: 4.4165, commune: "Haren" },
  "1140": { lat: 50.8709, lng: 4.4029, commune: "Evere" },
  "1150": { lat: 50.8318, lng: 4.4364, commune: "Woluwe-Saint-Pierre" },
  "1160": { lat: 50.8154, lng: 4.427, commune: "Auderghem" },
  "1170": { lat: 50.7996, lng: 4.4137, commune: "Watermael-Boitsfort" },
  "1180": { lat: 50.8, lng: 4.3374, commune: "Uccle" },
  "1190": { lat: 50.809, lng: 4.3216, commune: "Forest" },
  "1200": { lat: 50.8467, lng: 4.4249, commune: "Woluwe-Saint-Lambert" },
  "1210": { lat: 50.8541, lng: 4.3714, commune: "Saint-Josse-ten-Noode" },
};

/** Jitter déterministe (~±400 m) dérivé de l'id, pour ne pas empiler les
 *  points d'une même commune tout en restant stable entre deux rendus. */
export function jitterFromId(id: string): { dLat: number; dLng: number } {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  const dLat = ((h % 1000) / 1000 - 0.5) * 0.008;
  const dLng = (((h >> 10) % 1000) / 1000 - 0.5) * 0.008;
  return { dLat, dLng };
}
