"use client";

import React from "react";
import Link from "next/link";
import { TrendingUp, Users, Palette, Clapperboard, ArrowRight } from "lucide-react";

export const Services: React.FC = () => {
  return (
    <section id="services" className="relative w-full py-12 lg:py-16 bg-[#F8F7FA] text-slate-900 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-8 lg:mb-10">
          <h2 className="text-2xl sm:text-4xl font-black text-[#2B005E] tracking-tight relative inline-block pb-2">
            Our Services
            <span className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-[#2B005E] rounded-full" />
          </h2>
        </div>

        {/* Services & Description Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* 4 Service Cards Grid (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4.5">
            
            {/* 1. Digital Marketing */}
            <div className="group bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer">
              <div className="w-full h-28 sm:h-32 rounded-xl bg-gradient-to-tr from-purple-50 to-pink-50/50 flex flex-col items-center justify-center p-3 relative overflow-hidden mb-3 group-hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center text-[#2B005E] mb-2 shadow-inner">
                  <TrendingUp className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="flex flex-wrap justify-center gap-1.5 text-[9px] font-bold text-purple-700">
                  <span className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-purple-100">SEO &amp; Ads</span>
                  <span className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-purple-100">Funnels</span>
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#2B005E] group-hover:text-purple-700 transition-colors">
                Digital Marketing
              </h3>
            </div>

            {/* 2. Consulting */}
            <div className="group bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer">
              <div className="w-full h-28 sm:h-32 rounded-xl bg-gradient-to-tr from-cyan-50 to-blue-50/50 flex flex-col items-center justify-center p-3 relative overflow-hidden mb-3 group-hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-cyan-600/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 mb-2 shadow-inner">
                  <Users className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="flex flex-wrap justify-center gap-1.5 text-[9px] font-bold text-cyan-800">
                  <span className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-cyan-100">1-on-1 Sessions</span>
                  <span className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-cyan-100">Roadmaps</span>
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#2B005E] group-hover:text-cyan-700 transition-colors">
                Consulting
              </h3>
            </div>

            {/* 3. Designing */}
            <div className="group bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer">
              <div className="w-full h-28 sm:h-32 rounded-xl bg-gradient-to-tr from-amber-50 to-orange-50/50 flex flex-col items-center justify-center p-3 relative overflow-hidden mb-3 group-hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-600 mb-2 shadow-inner">
                  <Palette className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="flex flex-wrap justify-center gap-1.5 text-[9px] font-bold text-amber-800">
                  <span className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-amber-100">Brand Identity</span>
                  <span className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-amber-100">UI / UX</span>
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#2B005E] group-hover:text-amber-700 transition-colors">
                Designing
              </h3>
            </div>

            {/* 4. Visual Content Production */}
            <div className="group bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer">
              <div className="w-full h-28 sm:h-32 rounded-xl bg-gradient-to-tr from-rose-50 to-purple-50/50 flex flex-col items-center justify-center p-3 relative overflow-hidden mb-3 group-hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-rose-600/10 border border-rose-500/20 flex items-center justify-center text-rose-600 mb-2 shadow-inner">
                  <Clapperboard className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="flex flex-wrap justify-center gap-1.5 text-[9px] font-bold text-rose-800">
                  <span className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-rose-100">Reels</span>
                  <span className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-rose-100">Motion Graphics</span>
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#2B005E] group-hover:text-rose-700 transition-colors">
                Visual Content Production
              </h3>
            </div>

          </div>

          {/* Right Column: Narrative & CTA (5 cols) */}
          <div className="lg:col-span-5 space-y-4 lg:pl-2">
            <h3 className="text-2xl sm:text-3xl lg:text-3xl font-black text-[#2B005E] leading-tight tracking-tight">
              Creating Infinite Possibilities To Grow Online
            </h3>

            <div className="space-y-3 text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
              <p>
                We provide complete digital growth solutions, bridging strategy, design, and digital marketing to scale your business online.
              </p>
              <p>
                We blend creative design, data-driven marketing, and expert consulting with tailored guidance to drive measurable, long-term success.
              </p>
            </div>

            <div className="pt-2">
              <Link 
                href="#contact" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#2B005E] text-[#2B005E] font-extrabold text-xs tracking-wider uppercase hover:bg-[#2B005E] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 group"
              >
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                <span>KNOW MORE</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
