"use client";

import React from "react";
import Link from "next/link";
import { TrendingUp, Users, Palette, Clapperboard, ArrowRight } from "lucide-react";

export const Services: React.FC = () => {
  return (
    <section id="services" className="relative w-full py-20 lg:py-28 bg-[#FAF9FC] text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="text-3xl sm:text-5xl font-black text-[#2B005E] tracking-tight relative inline-block pb-3">
            Our Services
            <span className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-[#2B005E] rounded-full" />
          </h2>
        </div>

        {/* Services & Description Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* 4 Service Cards Grid (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
            
            {/* 1. Digital Marketing */}
            <div className="group bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer">
              <div className="w-full h-48 sm:h-52 rounded-2xl bg-gradient-to-tr from-purple-50 to-pink-50/50 flex flex-col items-center justify-center p-4 relative overflow-hidden mb-6 group-hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 rounded-2xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center text-[#2B005E] mb-3 shadow-inner">
                  <TrendingUp className="w-10 h-10 stroke-[2.2]" />
                </div>
                <div className="flex flex-wrap justify-center gap-2 text-[10px] font-bold text-purple-700">
                  <span className="bg-white px-2.5 py-1 rounded-full shadow-sm border border-purple-100">SEO &amp; Ads</span>
                  <span className="bg-white px-2.5 py-1 rounded-full shadow-sm border border-purple-100">Funnels</span>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#2B005E] group-hover:text-purple-700 transition-colors">
                Digital Marketing
              </h3>
            </div>

            {/* 2. Consulting */}
            <div className="group bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer">
              <div className="w-full h-48 sm:h-52 rounded-2xl bg-gradient-to-tr from-cyan-50 to-blue-50/50 flex flex-col items-center justify-center p-4 relative overflow-hidden mb-6 group-hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 rounded-2xl bg-cyan-600/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 mb-3 shadow-inner">
                  <Users className="w-10 h-10 stroke-[2.2]" />
                </div>
                <div className="flex flex-wrap justify-center gap-2 text-[10px] font-bold text-cyan-800">
                  <span className="bg-white px-2.5 py-1 rounded-full shadow-sm border border-cyan-100">1-on-1 Sessions</span>
                  <span className="bg-white px-2.5 py-1 rounded-full shadow-sm border border-cyan-100">Growth Roadmaps</span>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#2B005E] group-hover:text-cyan-700 transition-colors">
                Consulting
              </h3>
            </div>

            {/* 3. Designing */}
            <div className="group bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer">
              <div className="w-full h-48 sm:h-52 rounded-2xl bg-gradient-to-tr from-amber-50 to-orange-50/50 flex flex-col items-center justify-center p-4 relative overflow-hidden mb-6 group-hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 rounded-2xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-600 mb-3 shadow-inner">
                  <Palette className="w-10 h-10 stroke-[2.2]" />
                </div>
                <div className="flex flex-wrap justify-center gap-2 text-[10px] font-bold text-amber-800">
                  <span className="bg-white px-2.5 py-1 rounded-full shadow-sm border border-amber-100">Brand Identity</span>
                  <span className="bg-white px-2.5 py-1 rounded-full shadow-sm border border-amber-100">UI / UX</span>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#2B005E] group-hover:text-amber-700 transition-colors">
                Designing
              </h3>
            </div>

            {/* 4. Visual Content Production */}
            <div className="group bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer">
              <div className="w-full h-48 sm:h-52 rounded-2xl bg-gradient-to-tr from-rose-50 to-purple-50/50 flex flex-col items-center justify-center p-4 relative overflow-hidden mb-6 group-hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 rounded-2xl bg-rose-600/10 border border-rose-500/20 flex items-center justify-center text-rose-600 mb-3 shadow-inner">
                  <Clapperboard className="w-10 h-10 stroke-[2.2]" />
                </div>
                <div className="flex flex-wrap justify-center gap-2 text-[10px] font-bold text-rose-800">
                  <span className="bg-white px-2.5 py-1 rounded-full shadow-sm border border-rose-100">Video Reels</span>
                  <span className="bg-white px-2.5 py-1 rounded-full shadow-sm border border-rose-100">Motion Graphics</span>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#2B005E] group-hover:text-rose-700 transition-colors">
                Visual Content Production
              </h3>
            </div>

          </div>

          {/* Right Column: Narrative & CTA (5 cols) */}
          <div className="lg:col-span-5 space-y-6 lg:pl-4">
            <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#2B005E] leading-[1.15] tracking-tight">
              Creating Infinite Possibilities To Grow Online
            </h3>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              <p>
                We provide complete digital growth solutions, bridging strategy, design, and digital marketing to scale your business online.
              </p>
              <p>
                We blend creative design, data-driven marketing, and expert consulting with tailored guidance to drive measurable, long-term success.
              </p>
            </div>

            <div className="pt-4">
              <Link 
                href="#contact" 
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border-2 border-[#2B005E] text-[#2B005E] font-extrabold text-xs sm:text-sm tracking-wider uppercase hover:bg-[#2B005E] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 group"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span>KNOW MORE</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
