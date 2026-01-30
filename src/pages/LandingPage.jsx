import React from "react";
import Navbar from "../components/LandingPage/Navbar";
import StatsFooter from "../components/LandingPage/StatsFooter";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="bg-background-dark text-white font-display overflow-x-hidden antialiased selection:bg-primary selection:text-white">
      <div className="relative min-h-screen w-full flex flex-col group/design-root">
        {/* --- BACKGROUND LAYER --- */}
        <div className="fixed inset-0 z-0">
          {/* Main Image - Pastikan file gambar ada di public/images folder */}
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105" style={{ backgroundImage: "url('images/demodpr.jpg')" }}></div>

          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-transparent h-32"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#171212] via-[#171212]/80 to-black/40"></div>
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60"></div>
          {/* Scanlines Effect */}
          <div className="absolute inset-0 scanlines opacity-20"></div>
        </div>

        {/* --- NAVBAR --- */}
        <Navbar />

        {/* --- MAIN HERO CONTENT --- */}
        <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 w-full max-w-7xl mx-auto text-center mt-[-40px]">
          {/* Live Chip */}
          <div className="mb-8 animate-fade-in-up">
            <div className="inline-flex h-9 items-center justify-center gap-x-2.5 rounded-full bg-black/40 border border-white/10 pl-3 pr-5 backdrop-blur-md shadow-lg ring-1 ring-white/5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              <p className="text-white text-xs font-bold tracking-widest uppercase font-body">Live: Pantauan Real-Time Kota Sukabumi</p>
            </div>
          </div>

          {/* Headlines */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-[-0.04em] text-white mb-6 drop-shadow-2xl max-w-5xl mx-auto">
            SUARA RAKYAT, <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">NAVIGASI AMAN.</span>
          </h1>

          <p className="text-white/70 text-base md:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl mx-auto mb-10 font-body">
            Platform GIS terintegrasi untuk memantau zona demonstrasi dan aktivitas demokrasi secara aman dan real-time.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col items-center gap-4">
            <Link
              to="/map"
              className="group relative flex items-center justify-center min-w-[200px] h-14 px-8 rounded-lg bg-primary text-white text-base font-bold tracking-wide overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(211,49,49,0.6)] shadow-[0_0_20px_rgba(211,49,49,0.3)] border border-primary/50"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <span className="mr-2">BUKA PETA SITUASI</span>
              <span className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
            <span className="text-white/40 text-xs font-body tracking-wider uppercase">Akses Data Publik Gratis</span>
          </div>
        </main>

        {/* --- FOOTER --- */}
        <StatsFooter />
      </div>
    </div>
  );
};

export default LandingPage;
