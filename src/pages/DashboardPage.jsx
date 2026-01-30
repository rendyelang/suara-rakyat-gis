import React, { useState } from "react";
import MapLayer from "../components/MapLayer";
import DashboardUI from "../components/DashboardUI";

const DashboardPage = () => {
  const [showRoutes, setShowRoutes] = useState(false);

  return (
    <div className="relative h-screen w-full bg-background-dark overflow-hidden font-display">
      {/* Layer 1: Peta (Paling Bawah) */}
      <MapLayer showRoutes={showRoutes} />

      {/* Layer 2: UI Overlay (Paling Atas) */}
      <DashboardUI showRoutes={showRoutes} onToggleRoutes={() => setShowRoutes(!showRoutes)} />
    </div>
  );
};

export default DashboardPage;
