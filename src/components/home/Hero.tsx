import React from "react";
import dynamic from "next/dynamic";
import { StatsGrid } from "./StatsGrid";

const WaveBackground = dynamic(
  () => import("./WaveBackground").then((mod) => mod.WaveBackground),
  { ssr: false }
);

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative flex-grow flex items-center overflow-hidden py-16 lg:py-24 min-h-[calc(100vh-84px)] bg-gradient-to-b from-[#2e0161] via-[#24004d] to-[#15002e]">
      {/* Interactive Three.js animated wave & particles */}
      <WaveBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Text & CTA */}
          <div className="lg:col-span-7 space-y-7">
            <h1 className="text-4xl sm:text-6xl md:text-[68px] font-extrabold tracking-tight leading-[1.08] text-white">
              We Create <span className="text-[#b794f6]">Infinite</span>
              <br />
              <span className="text-[#b794f6]">Possibilities</span> To Grow!
            </h1>

            <p className="text-base sm:text-lg text-slate-200/90 font-normal max-w-xl leading-relaxed">
              Complete Digital Marketing Solutions to help you achieve your business
              goals online.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#verticals"
                className="px-9 py-3.5 rounded-full bg-white text-[#2B005E] font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-xl hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all inline-block"
              >
                Businesses
              </a>
              <a
                href="#services"
                className="px-9 py-3.5 rounded-full bg-white text-[#2B005E] font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-xl hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all inline-block"
              >
                Services
              </a>
            </div>
          </div>

          {/* Stats Grid Column */}
          <StatsGrid />
        </div>
      </div>
    </section>
  );
};
