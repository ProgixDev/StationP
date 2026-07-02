"use client";

import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";

export type MapPoint = {
  id: string;
  lat: number;
  lng: number;
  commune: string;
  isZone?: boolean; // zone de lancement (pas encore de borne inscrite)
};

const BRUSSELS_CENTER = { lat: 50.8466, lng: 4.3528 };

export default function GoogleBornesMap({
  apiKey,
  mapId,
  points,
}: {
  apiKey: string;
  mapId: string;
  points: MapPoint[];
}) {
  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={BRUSSELS_CENTER}
        defaultZoom={12}
        mapId={mapId}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={false}
        className="h-full w-full"
      >
        {points.map((p) =>
          p.isZone ? (
            <AdvancedMarker
              key={p.id}
              position={{ lat: p.lat, lng: p.lng }}
              title={`${p.commune} — zone de lancement`}
            >
              {/* Cercle en pointillés : zone de lancement */}
              <div
                className="w-16 h-16 rounded-full border-2 border-dashed border-[#4A7C44] bg-[#4A7C44]/10"
                style={{ transform: "translateY(50%)" }}
              />
            </AdvancedMarker>
          ) : (
            <AdvancedMarker
              key={p.id}
              position={{ lat: p.lat, lng: p.lng }}
              title={`Borne à ${p.commune} — localisation approximative`}
            >
              {/* Point vert : borne inscrite (position approximative) */}
              <div
                className="w-4 h-4 rounded-full bg-[#4A7C44] border-2 border-white shadow-md"
                style={{ transform: "translateY(50%)" }}
              />
            </AdvancedMarker>
          )
        )}
      </Map>
    </APIProvider>
  );
}
