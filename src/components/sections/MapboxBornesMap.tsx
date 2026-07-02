"use client";

import { useMemo, useRef, useState } from "react";
import Map, { Marker, Popup, Source, Layer, type MapRef } from "react-map-gl/mapbox";
import { Navigation, MapPin } from "lucide-react";
import "mapbox-gl/dist/mapbox-gl.css";

export type MapPoint = {
  id: string;
  lat: number;
  lng: number;
  commune: string;
  isZone?: boolean; // zone de lancement (pas encore de borne inscrite)
};

export type MapOrigin = {
  lat: number;
  lng: number;
  label: string;
};

const BRUSSELS_CENTER = { latitude: 50.8466, longitude: 4.3528 };

/** Distance à vol d'oiseau (haversine), en kilomètres. */
function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function formatKm(km: number): string {
  return km < 1 ? `${Math.max(100, Math.round((km * 1000) / 100) * 100)} m` : `${km.toFixed(1).replace(".", ",")} km`;
}

export default function MapboxBornesMap({
  token,
  points,
  styleUrl = "mapbox://styles/mapbox/streets-v12",
  origin = null,
}: {
  token: string;
  points: MapPoint[];
  styleUrl?: string;
  /** Point de départ (position de l'utilisateur ou commune choisie dans le filtre). */
  origin?: MapOrigin | null;
}) {
  const mapRef = useRef<MapRef>(null);
  const [selected, setSelected] = useState<MapPoint | null>(null);

  const distanceKm = useMemo(
    () => (origin && selected ? haversineKm(origin, selected) : null),
    [origin, selected]
  );

  // Ligne pointillée entre le point de départ et la borne sélectionnée
  const routeLine = useMemo(() => {
    if (!origin || !selected) return null;
    return {
      type: "Feature" as const,
      properties: {},
      geometry: {
        type: "LineString" as const,
        coordinates: [
          [origin.lng, origin.lat],
          [selected.lng, selected.lat],
        ],
      },
    };
  }, [origin, selected]);

  const selectPoint = (p: MapPoint) => {
    setSelected(p);
    // Cadre la vue sur départ + borne quand un point de départ est défini
    if (origin && mapRef.current) {
      mapRef.current.fitBounds(
        [
          [Math.min(origin.lng, p.lng), Math.min(origin.lat, p.lat)],
          [Math.max(origin.lng, p.lng), Math.max(origin.lat, p.lat)],
        ],
        { padding: 90, maxZoom: 13.5, duration: 700 }
      );
    }
  };

  const itineraryUrl = selected
    ? origin
      ? `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${selected.lat},${selected.lng}&travelmode=driving`
      : `https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lng}&travelmode=driving`
    : "#";

  return (
    <Map
      ref={mapRef}
      mapboxAccessToken={token}
      initialViewState={{ ...BRUSSELS_CENTER, zoom: 11.5 }}
      mapStyle={styleUrl}
      style={{ width: "100%", height: "100%" }}
      cooperativeGestures
      attributionControl={true}
    >
      {/* Ligne départ → borne */}
      {routeLine && (
        <Source id="route-line" type="geojson" data={routeLine}>
          <Layer
            id="route-line-layer"
            type="line"
            paint={{
              "line-color": "#4A7C44",
              "line-width": 2.5,
              "line-dasharray": [1.4, 1.6],
              "line-opacity": 0.85,
            }}
          />
        </Source>
      )}

      {/* Point de départ (position utilisateur / commune filtrée) */}
      {origin && (
        <Marker longitude={origin.lng} latitude={origin.lat} anchor="center">
          <div className="flex flex-col items-center" title={origin.label}>
            <div className="w-4 h-4 rounded-full bg-zinc-900 border-2 border-white shadow-md" />
            <span className="mt-1 bg-zinc-900 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap shadow">
              {origin.label}
            </span>
          </div>
        </Marker>
      )}

      {points.map((p) =>
        p.isZone ? (
          <Marker key={p.id} longitude={p.lng} latitude={p.lat} anchor="center">
            {/* Cercle en pointillés : zone de lancement */}
            <div
              title={`${p.commune} — zone de lancement`}
              className="w-16 h-16 rounded-full border-2 border-dashed border-[#4A7C44] bg-[#4A7C44]/10"
            />
          </Marker>
        ) : (
          <Marker key={p.id} longitude={p.lng} latitude={p.lat} anchor="center">
            {/* Bulle cliquable : borne inscrite (position approximative) */}
            <button
              type="button"
              aria-label={`Borne à ${p.commune} — voir les détails`}
              onClick={(e) => {
                e.stopPropagation();
                selectPoint(p);
              }}
              className={`w-5 h-5 rounded-full bg-[#4A7C44] border-2 border-white shadow-md cursor-pointer transition-transform hover:scale-125 focus-visible:scale-125 outline-none ${
                selected?.id === p.id ? "scale-125 ring-2 ring-[#4A7C44]/40" : ""
              }`}
            />
          </Marker>
        )
      )}

      {/* Popup au clic sur une borne */}
      {selected && (
        <Popup
          longitude={selected.lng}
          latitude={selected.lat}
          anchor="bottom"
          offset={16}
          maxWidth="270px"
          closeOnClick={false}
          onClose={() => setSelected(null)}
        >
          <div className="font-sans">
            <p className="flex items-center gap-1.5 font-bold text-[13px] text-zinc-900">
              <MapPin size={13} className="text-[#4A7C44] shrink-0" />
              Borne à {selected.commune}
            </p>
            <p className="mt-0.5 text-[11px] text-zinc-500">Localisation approximative</p>

            {distanceKm !== null && origin ? (
              <p className="mt-2 inline-flex items-center gap-1.5 bg-[#4A7C44]/10 text-[#2d5a33] text-[11px] font-bold px-2.5 py-1 rounded-full">
                ≈ {formatKm(distanceKm)} depuis {origin.label}
              </p>
            ) : (
              <p className="mt-2 text-[11px] text-zinc-400 leading-snug">
                Choisissez « Ma position » ou un quartier au-dessus de la carte pour calculer la distance.
              </p>
            )}

            <a
              href={itineraryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full flex items-center justify-center gap-1.5 bg-[#4A7C44] hover:bg-zinc-900 text-white text-[12px] font-bold py-2.5 px-3 rounded-xl transition-colors"
            >
              <Navigation size={13} /> Voir l&apos;itinéraire
            </a>
          </div>
        </Popup>
      )}
    </Map>
  );
}
