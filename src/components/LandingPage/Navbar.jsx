import React from "react";

const Navbar = () => {
  return (
    <header className="relative z-50 flex items-center justify-between w-full px-6 py-6 md:px-12 lg:px-20 border-b border-white/5 backdrop-blur-[2px]">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center size-8 rounded bg-primary/20 border border-primary/50 text-primary backdrop-blur-sm">
          <span className="material-symbols-outlined text-[20px]">public</span>
        </div>
        <h2 className="text-white text-xl font-bold tracking-tight">SUARARAKYAT.ID</h2>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        {/* Gunakan Link dari react-router-dom jika sudah setup routing */}
        <a className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200" href="#">
          Tentang
        </a>
        <a className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200" href="#">
          Metodologi
        </a>
        <a className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200" href="#">
          Kontak
        </a>
      </nav>

      <div className="md:hidden">
        <button className="text-white p-2">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
