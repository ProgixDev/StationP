"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Loader2 } from "lucide-react";
import type { MapPoint } from "./LeafletMap";

// Leaflet manipule `window` : rendu côté client uniquement.
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-[#f4f9f4]">
      <Loader2 className="animate-spin text-[#4A7C44]" size={28} />
    </div>
  ),
});

/** Zones affichées tant qu'aucun propriétaire n'est encore enregistré. */
const LAUNCH_ZONES: MapPoint[] = [
  { id: "zone-1000", lat: 50.8466, lng: 4.3528, commune: "Bruxelles-Ville", isZone: true },
  { id: "zone-1050", lat: 50.8222, lng: 4.3667, commune: "Ixelles", isZone: true },
  { id: "zone-1030", lat: 50.8676, lng: 4.3737, commune: "Schaerbeek", isZone: true },
  { id: "zone-1180", lat: 50.8, lng: 4.3374, commune: "Uccle", isZone: true },
  { id: "zone-1080", lat: 50.8547, lng: 4.3386, commune: "Molenbeek-Saint-Jean", isZone: true },
];

export default function MapSection() {
  const [points, setPoints] = useState<MapPoint[]>([]);
  const [hasBornes, setHasBornes] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/bornes")
      .then((r) => (r.ok ? r.json() : { bornes: [] }))
      .then(({ bornes }: { bornes: MapPoint[] }) => {
        if (cancelled) return;
        if (bornes && bornes.length > 0) {
          setPoints(bornes);
          setHasBornes(true);
        } else {
          setPoints(LAUNCH_ZONES);
        }
      })
      .catch(() => {
        if (!cancelled) setPoints(LAUNCH_ZONES);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="carte" className="py-8 lg:py-12 px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[#4A7C44] font-bold tracking-widest uppercase text-[10px] mb-3">
              <MapPin size={12} /> La carte du réseau
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 leading-tight">
              {hasBornes ? "Des bornes déjà près de chez vous." : "Le réseau arrive près de chez vous."}
            </h2>
          </div>
          <p className="text-zinc-400 text-xs sm:text-right max-w-xs leading-relaxed">
            Localisations approximatives — l&apos;adresse exacte d&apos;un propriétaire n&apos;est
            jamais affichée publiquement.
          </p>
        </div>

        <div className="relative h-72 sm:h-96 lg:h-[440px] rounded-3xl overflow-hidden border border-zinc-200 shadow-sm">
          <LeafletMap points={points} />
        </div>
      </div>
    </section>
  );
}
