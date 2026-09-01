"use client";

import React from "react";

interface ClientBrand {
  name: string;
  renderLogo: () => React.ReactNode;
}

const brands: ClientBrand[] = [
  {
    name: "Chakra",
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full border border-blue-400/40 flex items-center justify-center bg-blue-50">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-600 fill-current">
            <circle cx="12" cy="12" r="9" fill="none" stroke="#2563eb" strokeWidth="2" />
            <path d="M12 3v18M3 12h18M6 6l12 12M6 18L18 6" stroke="#2563eb" strokeWidth="1.5" />
          </svg>
        </div>
        <div>
          <span className="font-extrabold text-lg tracking-tight text-[#1e3a8a] block leading-none">
            Chakra
          </span>
          <span className="text-[9px] font-semibold text-cyan-600 uppercase tracking-tight block">
            Empowering Smart Mobility
          </span>
        </div>
      </div>
    ),
  },
  {
    name: "Nostaljia",
    renderLogo: () => (
      <span className="text-xl sm:text-2xl font-serif font-bold italic tracking-wide text-[#b91c1c]">
        Nostaljia
      </span>
    ),
  },
  {
    name: "NESARA SFC",
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
            <circle cx="12" cy="12" r="7" stroke="#1e3a8a" strokeWidth="3" strokeDasharray="3 2" />
            <path d="M7 10L14 4L18 7" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="12" cy="12" r="3" fill="#ea580c" />
          </svg>
        </div>
        <div className="leading-tight">
          <span className="font-black text-sm tracking-wider text-[#1e293b] block">
            NESARA SFC
          </span>
        </div>
      </div>
    ),
  },
  {
    name: "Pradhan",
    renderLogo: () => (
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 bg-[#0284c7] rounded-sm flex items-center justify-center text-white font-black text-xs">
            P
          </div>
          <span className="font-black text-base tracking-tight text-[#0f172a]">
            Pradhan
          </span>
        </div>
      </div>
    ),
  },
  {
    name: "SNN",
    renderLogo: () => (
      <div className="flex flex-col items-center">
        <div className="px-3 py-1 bg-gradient-to-r from-red-600 to-red-500 rounded-md text-white font-black text-base tracking-wider shadow-sm flex items-center gap-0.5">
          <span>S</span>
          <span className="text-yellow-300">N</span>
          <span>N</span>
        </div>
        <span className="text-[8px] font-bold tracking-widest text-slate-500 uppercase mt-0.5">
          Pure For Sure
        </span>
      </div>
    ),
  },
  {
    name: "Kadhee Chawal",
    renderLogo: () => (
      <div className="w-11 h-11 rounded-full bg-[#1e1b4b] border-2 border-yellow-500/60 flex flex-col items-center justify-center p-1 text-center shadow-md">
        <span className="text-[10px] font-bold text-yellow-400 leading-none">कढ़ी</span>
        <span className="text-[8px] font-black tracking-tighter text-white uppercase leading-tight">
          CHAWAL
        </span>
      </div>
    ),
  },
];

export const TrustedBy: React.FC = () => {
  return (
    <section className="relative z-20 w-full bg-white border-b border-slate-100 py-10 sm:py-14 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          
          {/* Section Heading */}
          <div className="flex-shrink-0 relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B005E]">
              Trusted By
            </h2>
            <div className="w-20 h-1 bg-[#2B005E] rounded-full mt-1.5" />
          </div>

          {/* Partner Brands Grid / Carousel */}
          <div className="w-full flex-grow flex flex-wrap items-center justify-center lg:justify-between gap-8 sm:gap-10">
            {brands.map((brand, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center grayscale hover:grayscale-0 opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer"
                title={brand.name}
              >
                {brand.renderLogo()}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
