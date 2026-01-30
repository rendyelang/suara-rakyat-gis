import React from "react";
import { MapContainer, TileLayer, Circle, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { demoPoints, mapCenter, alternativeRoutes } from "../data/sukabumiData";

const MapLayer = ({ showRoutes }) => {
  return (
    <div className="absolute inset-0 z-0 bg-[#080505] overflow-hidden">
      <MapContainer
        center={mapCenter}
        zoom={14}
        scrollWheelZoom={true}
        className="h-full w-full"
        zoomControl={false} // Kita pake tombol zoom custom nanti
      >
        {/* Tile Layer Standar (OpenStreetMap) */}
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* Render Titik Demo */}
        {demoPoints.map((point) => (
          <Circle
            key={point.id}
            center={[point.lat, point.lng]}
            pathOptions={{
              color: point.status === "CRITICAL" ? "#d41111" : "#ffaa00",
              fillColor: point.status === "CRITICAL" ? "#d41111" : "#ffaa00",
              fillOpacity: 0.4,
            }}
            radius={point.radius}
          >
            <Popup className="custom-popup">
              <div className="p-2 bg-surface-dark text-white">
                <h3 className="font-bold">{point.name}</h3>
                <p className="text-xs text-gray-300">{point.desc}</p>
              </div>
            </Popup>
          </Circle>
        ))}
        {/* Render Jalur Tikus (JIKA AKTIF) */}
        {showRoutes &&
          alternativeRoutes.map((route, index) => (
            <Polyline
              key={index}
              positions={route}
              pathOptions={{
                color: "#00f0ff", // Cyan/Neon Blue
                weight: 4,
                opacity: 0.8,
                dashArray: "10, 10", // Garis putus-putus biar kerasa "hidden path"
                lineCap: "round",
              }}
            />
          ))}
      </MapContainer>

      {/* Grid Overlay Effect */}
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none z-[400]"></div>
    </div>
  );
};

export default MapLayer;
