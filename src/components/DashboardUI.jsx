import React, { useState } from "react";
import { Link } from "react-router-dom";

const DashboardUI = ({ showRoutes, onToggleRoutes }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col h-screen">
      {/* --- TOP HEADER --- */}
      <header className="pointer-events-auto flex-none z-50 border-b border-[#392828] bg-surface-dark/90 backdrop-blur-md px-4 py-3 md:px-6">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4 md:gap-8">
            {/* Mobile Menu Button */}
            <button className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <span className="material-symbols-outlined">menu</span>
            </button>

            {/* Logo */}
            <div className="flex items-center gap-3 text-primary">
              <span className="material-symbols-outlined text-2xl md:text-3xl">radar</span>
              <div>
                <h2 className="text-white text-base md:text-lg font-bold leading-none tracking-widest uppercase">Tech-Noir GIS</h2>
                <span className="text-[#b99d9d] text-[10px] md:text-xs font-medium tracking-[0.2em] hidden sm:block">SUKABUMI SECTOR</span>
              </div>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-1 text-xs font-bold text-accent-cyan tracking-widest animate-pulse">
              <span className="w-2 h-2 rounded-full bg-accent-cyan mr-2 shadow-[0_0_8px_#00f0ff]"></span>
              LIVE FEED
            </div>
            {/* <div className="flex gap-3">
              <Link to="/" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-900/30 text-red-500 border border-red-900 hover:bg-red-900/50 transition-all text-xs font-bold">
                LOGOUT
              </Link>
            </div> */}
          </div>
        </div>
      </header>

      {/* --- SIDEBAR & CONTENT WRAPPER --- */}
      <div className="flex flex-1 relative overflow-hidden">
        {/* Mobile Backdrop */}
        {isSidebarOpen && <div className="pointer-events-auto absolute inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />}

        {/* SIDEBAR */}
        <aside
          className={`
            pointer-events-auto absolute lg:static top-0 left-0 z-40 h-full w-[280px] flex flex-col gap-4 p-4 md:p-6
            bg-surface-dark/95 lg:bg-transparent border-r lg:border-r-0 border-[#392828] lg:border-none shadow-2xl lg:shadow-none
            transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          `}
        >
          {/* Operator Card */}
          <div className="bg-surface-dark/80 backdrop-blur-md border border-[#392828] p-4 rounded-xl shadow-lg flex items-center gap-4">
            <div className="bg-gray-700 rounded-lg size-12 border border-[#392828] flex items-center justify-center">
              <span className="material-symbols-outlined text-gray-400">person</span>
            </div>
            <div>
              <h1 className="text-white text-sm font-bold tracking-wider">UNIT 994-CMI</h1>
              <p className="text-[#b99d9d] text-xs">
                Status: <span className="text-green-500">Active</span>
              </p>
            </div>
          </div>

          {/* Menu */}
          <nav className="flex-1 bg-surface-dark/80 backdrop-blur-md border border-[#392828] rounded-xl shadow-lg p-2 flex flex-col gap-1 overflow-y-auto">
            <button className="flex items-center gap-4 px-4 py-3 rounded-lg bg-primary text-white shadow-glow-red group">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="text-sm font-bold tracking-wide">Monitoring</span>
            </button>
            <button
              onClick={() => {
                onToggleRoutes();
                setIsSidebarOpen(false); // Close sidebar on mobile when action taken
              }}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                showRoutes ? "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50 shadow-glow-cyan" : "text-[#b99d9d] hover:bg-[#392828] hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined">alt_route</span>
              <span className="text-sm font-medium">Jalur Tikus</span>
            </button>
          </nav>
        </aside>

        {/* --- HUD ELEMENTS (Right Side) --- */}
        {/* --- HUD ELEMENTS (Right Side) --- */}
        <div className="absolute right-0 top-0 bottom-0 pointer-events-none flex flex-col justify-end lg:justify-start lg:w-[300px] lg:right-6 lg:top-6 lg:bottom-6 gap-4 p-4 lg:p-0 w-full md:w-auto items-end">
          {/* Stats Panel */}
          <div className="pointer-events-auto bg-surface-dark/80 backdrop-blur-md border border-[#392828] rounded-xl p-4 lg:p-5 shadow-lg w-full md:w-[280px] lg:w-full order-2 lg:order-1">
            <h3 className="text-[#b99d9d] text-xs font-bold uppercase tracking-widest mb-3 lg:mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">bar_chart</span> Live Metrics
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[#b99d9d] text-[10px] uppercase">Massa</span>
                <span className="text-white text-xl lg:text-2xl font-bold tracking-tight">PADAT</span>
              </div>
              <div className="flex flex-col gap-1 border-l border-[#392828] pl-4">
                <span className="text-[#b99d9d] text-[10px] uppercase">Laporan</span>
                <span className="text-white text-xl lg:text-2xl font-bold tracking-tight font-mono">152</span>
              </div>
            </div>
          </div>

          {/* Route/Info Panel (Bawah) */}
          <div className="pointer-events-auto bg-[#0f1516]/90 backdrop-blur-md border border-accent-cyan/30 rounded-xl p-4 lg:p-5 shadow-lg relative overflow-hidden w-full md:w-[280px] lg:w-full order-1 lg:order-2">
            <div className="absolute top-0 left-0 w-full h-0.5 bg-accent-cyan shadow-[0_0_10px_#00f0ff]"></div>
            <h3 className="text-accent-cyan text-sm font-bold uppercase tracking-widest mb-2">Rekomendasi Jalur</h3>
            <p className="text-white/70 text-xs mb-3 lg:mb-4">Hindari Jl. Ahmad Yani. Gunakan jalur lingkar selatan menuju Baros.</p>
            <button className="w-full h-10 flex items-center justify-center gap-2 bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/50 text-accent-cyan text-sm font-bold rounded uppercase tracking-wider transition-all">
              <span>Mulai Navigasi</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardUI;
