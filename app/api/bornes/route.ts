import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { POSTAL_CENTROIDS, jitterFromId } from "@/lib/postalCentroids";

export const dynamic = "force-dynamic";

export type BornePoint = {
  id: string;
  lat: number;
  lng: number;
  commune: string;
};

/**
 * Localisations APPROXIMATIVES des bornes des propriétaires inscrits :
 * centroïde de la commune (code postal) + léger décalage déterministe.
 * L'adresse exacte n'est jamais renvoyée au navigateur.
 */
export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ bornes: [] });

  const { data, error } = await supabase
    .from("inscriptions")
    .select("id, code_postal")
    .eq("type_utilisateur", "Propriétaire (Hôte)")
    .limit(500);

  if (error) {
    console.error("[bornes] Erreur lecture Supabase:", error.message);
    return NextResponse.json({ bornes: [] });
  }

  const bornes: BornePoint[] = [];
  for (const row of data ?? []) {
    const cp = (row.code_postal ?? "").trim();
    const centroid = POSTAL_CENTROIDS[cp];
    if (!centroid) continue; // code postal hors Bruxelles ou invalide
    const { dLat, dLng } = jitterFromId(row.id);
    bornes.push({
      id: row.id,
      lat: centroid.lat + dLat,
      lng: centroid.lng + dLng,
      commune: centroid.commune,
    });
  }

  return NextResponse.json({ bornes });
}
