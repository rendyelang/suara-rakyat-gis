import React from "react";

const StatsFooter = () => {
  return (
    <footer className="relative z-20 w-full border-t border-white/10 bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {/* Stat 1 */}
          <div className="flex items-center justify-center md:justify-start gap-4 px-4 pt-4 md:pt-0">
            <div className="p-2 rounded bg-white/5 text-primary">
              <span className="material-symbols-outlined">radar</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white/60 text-xs font-medium uppercase tracking-wider">Zona Aktif</span>
              <span className="text-white text-xl font-bold">3 Wilayah</span>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center justify-center gap-4 px-4 pt-4 md:pt-0">
            <div className="p-2 rounded bg-white/5 text-primary">
              <span className="material-symbols-outlined">mark_chat_unread</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white/60 text-xs font-medium uppercase tracking-wider">Laporan Masuk</span>
              <span className="text-white text-xl font-bold">2,000+</span>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center justify-center md:justify-end gap-4 px-4 pt-4 md:pt-0">
            <div className="p-2 rounded bg-white/5 text-primary">
              <span className="material-symbols-outlined">schedule</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-white/60 text-xs font-medium uppercase tracking-wider">Terakhir Diperbarui</span>
              <span className="text-white text-xl font-bold font-mono">10:05 WIB</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default StatsFooter;
