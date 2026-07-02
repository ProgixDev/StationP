"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Loader2, LocateFixed } from "lucide-react";
import type { MapPoint, MapOrigin } from "./MapboxBornesMap";
import { POSTAL_CENTROIDS } from "@/lib/postalCentroids";

// Mapbox GL manipule `window` : rendu côté client uniquement.
const MapboxBornesMap = dynamic(() => import("./MapboxBornesMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-[#f4f9f4]">
      <Loader2 className="animate-spin text-[#4A7C44]" size={28} />
    </div>
  ),
});

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";

/** Zones affichées tant qu'aucun propriétaire n'est encore enregistré. */
const LAUNCH_ZONES: MapPoint[] = [
  { id: "zone-1000", lat: 50.8466, lng: 4.3528, commune: "Bruxelles-Ville", isZone: true },
  { id: "zone-1050", lat: 50.8222, lng: 4.3667, commune: "Ixelles", isZone: true },
  { id: "zone-1030", lat: 50.8676, lng: 4.3737, commune: "Schaerbeek", isZone: true },
  { id: "zone-1180", lat: 50.8, lng: 4.3374, commune: "Uccle", isZone: true },
  { id: "zone-1080", lat: 50.8547, lng: 4.3386, commune: "Molenbeek-Saint-Jean", isZone: true },
];

const COMMUNES = Object.entries(POSTAL_CENTROIDS)
  .map(([cp, c]) => ({ cp, ...c }))
  .sort((a, b) => a.commune.localeCompare(b.commune, "fr"));

export default function MapSection() {
  const [points, setPoints] = useState<MapPoint[]>([]);
  const [hasBornes, setHasBornes] = useState(false);

  // Point de départ pour le calcul de distance : géolocalisation ou commune
  const [originKey, setOriginKey] = useState<"" | "me" | string>("");
  const [geo, setGeo] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<"idle" | "loading" | "error">("idle");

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

  const onOriginChange = (value: string) => {
    setOriginKey(value);
    setGeoStatus("idle");
    if (value === "me") {
      if (!("geolocation" in navigator)) {
        setGeoStatus("error");
        return;
      }
      setGeoStatus("loading");
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setGeoStatus("idle");
        },
        () => setGeoStatus("error"),
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
      );
    }
  };

  const origin: MapOrigin | null = useMemo(() => {
    if (originKey === "me") {
      return geo ? { ...geo, label: "vous" } : null;
    }
    const c = POSTAL_CENTROIDS[originKey];
    return c ? { lat: c.lat, lng: c.lng, label: c.commune } : null;
  }, [originKey, geo]);

  return (
    <section id="carte" className="bg-white py-8 lg:py-12 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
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

        {/* Filtre point de départ : ma position ou une commune */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <label htmlFor="origin-select" className="flex items-center gap-1.5 text-xs font-bold text-zinc-600">
            <LocateFixed size={14} className="text-[#4A7C44]" /> Distance depuis :
          </label>
          <select
            id="origin-select"
            value={originKey}
            onChange={(e) => onOriginChange(e.target.value)}
            className="bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-zinc-800 outline-none focus:border-[#4A7C44] focus:ring-1 focus:ring-[#4A7C44] transition-all cursor-pointer"
          >
            <option value="">— Choisir un point de départ —</option>
            <option value="me">📍 Ma position actuelle</option>
            {COMMUNES.map((c) => (
              <option key={c.cp} value={c.cp}>
                {c.commune} ({c.cp})
              </option>
            ))}
          </select>

          {originKey === "me" && geoStatus === "loading" && (
            <span className="flex items-center gap-1.5 text-xs text-zinc-500 font-medium">
              <Loader2 size={13} className="animate-spin" /> Localisation en cours…
            </span>
          )}
          {originKey === "me" && geoStatus === "error" && (
            <span className="text-xs text-red-500 font-medium">
              Géolocalisation refusée — choisissez plutôt un quartier dans la liste.
            </span>
          )}
          {origin && originKey !== "me" && (
            <span className="text-xs text-zinc-500 font-medium">
              Cliquez sur une bulle verte pour voir la distance.
            </span>
          )}
        </div>

        {/* Carte en haut de page, sous le hero */}
        <div className="relative h-72 sm:h-96 lg:h-[440px] rounded-3xl overflow-hidden border border-zinc-200 shadow-sm">
          {MAPBOX_TOKEN ? (
            <MapboxBornesMap token={MAPBOX_TOKEN} points={points} origin={origin} />
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center gap-3 bg-[#f4f9f4] text-center px-6">
              <div className="w-12 h-12 rounded-2xl bg-[#4A7C44]/10 flex items-center justify-center">
                <MapPin className="text-[#4A7C44]" size={22} />
              </div>
              <p className="text-zinc-500 text-sm font-medium max-w-sm">
                La carte s&apos;affichera ici dès que le token Mapbox sera configuré
                (NEXT_PUBLIC_MAPBOX_TOKEN).
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
