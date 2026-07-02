"use client";

import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export type MapPoint = {
  id: string;
  lat: number;
  lng: number;
  commune: string;
  isZone?: boolean; // zone de lancement (pas encore de borne inscrite)
};

const BRUSSELS_CENTER: [number, number] = [50.8466, 4.3528];

export default function LeafletMap({ points }: { points: MapPoint[] }) {
  return (
    <MapContainer
      center={BRUSSELS_CENTER}
      zoom={12}
      scrollWheelZoom={false}
      className="h-full w-full z-0"
      attributionControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.map((p) =>
        p.isZone ? (
          <CircleMarker
            key={p.id}
            center={[p.lat, p.lng]}
            radius={26}
            pathOptions={{
              color: "#4A7C44",
              weight: 1.5,
              dashArray: "6 6",
              fillColor: "#4A7C44",
              fillOpacity: 0.08,
            }}
          >
            <Tooltip direction="top" offset={[0, -8]}>
              <span className="font-semibold">{p.commune}</span> — zone de lancement
            </Tooltip>
          </CircleMarker>
        ) : (
          <CircleMarker
            key={p.id}
            center={[p.lat, p.lng]}
            radius={9}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: "#4A7C44",
              fillOpacity: 0.9,
            }}
          >
            <Tooltip direction="top" offset={[0, -8]}>
              <span className="font-semibold">Borne à {p.commune}</span>
              <br />
              Localisation approximative
            </Tooltip>
          </CircleMarker>
        )
      )}
    </MapContainer>
  );
}
