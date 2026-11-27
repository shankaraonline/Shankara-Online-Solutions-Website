"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Target, Eye, Heart, Sparkles, CheckCircle2 } from "lucide-react";

// Client-only dynamic import for Three.js WebGL canvas
const VerticalsCanvas = dynamic(
  () => import("./VerticalsCanvas").then((mod) => mod.VerticalsCanvas),
  { ssr: false }
);

interface Pillar {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  gradient: string;
  border: string;
  accent: string;
}

const pillars: Pillar[] = [
  {
    icon: <Target className="w-6 h-6 text-purple-600" />,
    title: "Growth-First Approach",
    subtitle: "Compounding ROI",
    description:
      "Every decision and strategy is built with one clear goal — measurable, compounding revenue and audience growth for your business.",
    highlights: ["Revenue-driven funnels", "Measurable KPIs", "Iterative optimization"],
    gradient: "from-purple-500/10 to-indigo-500/10",
    border: "border-purple-200/70 hover:border-purple-400",
    accent: "text-purple-600",
  },
  {
    icon: <Eye className="w-6 h-6 text-cyan-600" />,
    title: "Uncompromising Transparency",
    subtitle: "Real-Time Ownership",
    description:
      "Clear metrics, honest timelines, and live dashboard reporting at every phase so you are always in full control of your outcomes.",
    highlights: ["Zero vanity metrics", "Live shared boards", "Honest timeline commitments"],
    gradient: "from-cyan-500/10 to-blue-500/10",
    border: "border-cyan-200/70 hover:border-cyan-400",
    accent: "text-cyan-600",
  },
  {
    icon: <Heart className="w-6 h-6 text-rose-600" />,
    title: "Passion for Craft",
    subtitle: "Obsessive Quality",
    description:
      "We pour obsessively detailed creativity into every brand identity, campaign visual, technical architecture, and line of code.",
    highlights: ["Pixel-perfect design", "Brand storytelling", "High-conversion UI/UX"],
    gradient: "from-rose-500/10 to-pink-500/10",
    border: "border-rose-200/70 hover:border-rose-400",
    accent: "text-rose-600",
  },
  {
    icon: <Sparkles className="w-6 h-6 text-amber-600" />,
    title: "Constant Innovation",
    subtitle: "Next-Gen Frameworks",
    description:
      "We leverage emerging platforms, AI-assisted workflows, and modern marketing frameworks to keep your brand consistently ahead.",
    highlights: ["AI-enhanced workflows", "Cutting-edge tech stack", "Fast market adaptation"],
    gradient: "from-amber-500/10 to-orange-500/10",
    border: "border-amber-200/70 hover:border-amber-400",
    accent: "text-amber-600",
  },
];

export const CorePillarsSection: React.FC = () => {
  return (
    <section id="pillars" className="relative w-full py-[60px] bg-[#F8F7FA] text-slate-900 overflow-hidden border-t border-slate-200/60">
      {/* 3D Ambient Constellation Canvas with Dynamic Nodes & Crystals */}
      <VerticalsCanvas />

      {/* Anchor for backward compatibility with #about links */}
      <div id="about" className="absolute -top-24 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#6B21A8] text-xs font-black uppercase tracking-widest mb-4 shadow-sm border border-purple-200/60">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            Our Core Pillars
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2B005E] tracking-tight">
            The Principles Guiding Everything We Build
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
            The foundational values and strategic standards that drive every client engagement, brand evolution, and digital innovation.
          </p>
        </div>

        {/* 4 Pillars Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((val) => (
            <div
              key={val.title}
              className={`p-7 rounded-3xl bg-white border ${val.border} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${val.gradient} rounded-bl-full pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity`} />
              
              <div>
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {val.icon}
                </div>
                <span className={`text-[11px] font-black uppercase tracking-wider ${val.accent} block mb-1.5`}>
                  {val.subtitle}
                </span>
                <h3 className="text-lg font-black text-[#2B005E] mb-3 leading-snug">
                  {val.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {val.description}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2">
                {val.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${val.accent} shrink-0`} />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
