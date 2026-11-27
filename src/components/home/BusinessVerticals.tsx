"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";

// Client-only dynamic imports for Three.js WebGL canvases to ensure fast and error-free SSR/prerendering
const VerticalsCanvas = dynamic(
  () => import("./VerticalsCanvas").then((mod) => mod.VerticalsCanvas),
  { ssr: false }
);

export const BusinessVerticals: React.FC = () => {
  return (
    <section id="verticals" className="relative w-full py-[60px] bg-[#F8F7FA] overflow-hidden">
      {/* 3D Ambient Constellation Canvas with Dynamic Nodes & Crystals */}
      <VerticalsCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/80 text-[#6B21A8] text-xs font-black uppercase tracking-widest mb-3 shadow-sm border border-purple-200/50">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            What We Do
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2B005E] tracking-tight">
            Our Business Verticals
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Explore our integrated ecosystems across specialized platforms, full-stack agency services, and media initiatives.
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Core Agency (Span 2) */}
          <div className="md:col-span-2 bg-[#2B005E] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border border-purple-900/40">
            {/* Ambient Purple Glow */}
            <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-purple-600/30 rounded-full blur-3xl pointer-events-none transition-transform duration-500 group-hover:scale-125" />
            <div className="absolute -left-10 -top-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 max-w-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-purple-200 mb-6 backdrop-blur-sm border border-white/10">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Core Agency
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-3 text-white tracking-tight">
                Full-Stack Digital Marketing &amp; Designing
              </h3>
              <p className="text-purple-100/90 text-sm sm:text-base leading-relaxed font-normal">
                Strategic digital marketing, brand design, visual production, and business growth consulting curated to scale revenue.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-purple-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-purple-200/80 font-medium">
                Strategy • SEO • Visual Content • Consulting
              </span>
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full bg-white text-[#2B005E] font-bold text-xs hover:bg-slate-100 transition-all duration-300 shadow-md active:scale-95 whitespace-nowrap self-start sm:self-auto"
              >
                KNOW MORE
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Zensos (Span 1) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="h-12 flex items-center justify-start mb-3">
                <Image
                  src="/images/zensos-logo.png"
                  alt="Zensos"
                  width={180}
                  height={50}
                  className="h-9 w-auto object-contain object-left transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-xs font-black uppercase text-slate-400 tracking-wider">
                E-Commerce Engine
              </span>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                Plug-and-play e-commerce platform. Start your online store in less than 10 minutes with zero commission.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="#zensos"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#FF6B00] text-white font-bold text-xs hover:opacity-90 transition-all shadow-md active:scale-95"
              >
                TRY IT FOR FREE!
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 3: Connect Inside Out (Span 1) */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <span className="text-xs font-black uppercase text-purple-600 tracking-wider">
                Talk Show &amp; Branding
              </span>
              <div className="h-14 flex items-center justify-start my-2">
                <Image
                  src="/images/connect-logo.png"
                  alt="Connect Inside Out"
                  width={200}
                  height={55}
                  className="h-10 w-auto object-contain object-left transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                A media vertical featuring curated conversations with founders and creators to build clarity and trust.
              </p>
            </div>
            <div className="mt-8 flex gap-2">
              <a
                href="#connect"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#2B005E] text-white font-bold text-xs hover:bg-purple-900 transition-all shadow-sm active:scale-95"
              >
                LEARN MORE
                <ArrowRight className="w-3 h-3" />
              </a>
              <a
                href="https://www.youtube.com/@ConnectInsideOut"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center p-3 rounded-full border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm active:scale-95"
                title="Watch on YouTube"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 4: Sportnode Events (Span 2) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 group">
            <div className="max-w-md">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-lime-100 text-lime-800 font-black text-xs tracking-wider uppercase border border-lime-200">
                  EVENT MARKETING
                </span>
              </div>
              <div className="h-14 flex items-center justify-start my-2">
                <Image
                  src="/images/Sport-Node-Logo-04-2048x632.png"
                  alt="Sportnode Events"
                  width={280}
                  height={86}
                  className="h-12 sm:h-14 w-auto object-contain object-left transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Collaborated initiatives for brand activation, event sponsorships, and experiential marketing.
              </p>
            </div>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full bg-[#2B005E] hover:bg-purple-900 text-white font-bold text-xs whitespace-nowrap transition-all duration-300 active:scale-95 shadow-md"
            >
              KNOW MORE →
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
