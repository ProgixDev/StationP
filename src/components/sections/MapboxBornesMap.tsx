"use client";

import Map, { Marker } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";

export type MapPoint = {
  id: string;
  lat: number;
  lng: number;
  commune: string;
  isZone?: boolean; // zone de lancement (pas encore de borne inscrite)
};

const BRUSSELS_CENTER = { latitude: 50.8466, longitude: 4.3528 };

export default function MapboxBornesMap({
  token,
  points,
}: {
  token: string;
  points: MapPoint[];
}) {
  return (
    <Map
      mapboxAccessToken={token}
      initialViewState={{ ...BRUSSELS_CENTER, zoom: 11.5 }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      style={{ width: "100%", height: "100%" }}
      cooperativeGestures
      attributionControl={true}
    >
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
            {/* Point vert : borne inscrite (position approximative) */}
            <div
              title={`Borne à ${p.commune} — localisation approximative`}
              className="w-4 h-4 rounded-full bg-[#4A7C44] border-2 border-white shadow-md"
            />
          </Marker>
        )
      )}
    </Map>
  );
}
