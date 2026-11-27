"use client";

import React from "react";
import Image from "next/image";
import { PlayCircle, ArrowRight, Mic2, Users, Lightbulb, Trophy, Sparkles, ExternalLink } from "lucide-react";

const pillars = [
  {
    icon: <Mic2 className="w-6 h-6 text-purple-600" />,
    title: "Curated Conversations",
    description: "Deep, uncut dialogues with startup founders, cultural leaders, and change-makers.",
    bg: "bg-purple-50",
    border: "border-purple-200/60",
  },
  {
    icon: <Users className="w-6 h-6 text-pink-600" />,
    title: "Personal Branding",
    description: "Unlocking organic authority and personal brand resonance in the digital economy.",
    bg: "bg-pink-50",
    border: "border-pink-200/60",
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-amber-600" />,
    title: "Authentic Storytelling",
    description: "Venturing beyond PR resumes into raw vulnerabilities, pivotal lessons, and truths.",
    bg: "bg-amber-50",
    border: "border-amber-200/60",
  },
  {
    icon: <Trophy className="w-6 h-6 text-emerald-600" />,
    title: "Conscious Leadership",
    description: "Practical philosophies on leading teams with clarity, mindfulness, and resilience.",
    bg: "bg-emerald-50",
    border: "border-emerald-200/60",
  },
];

export const ConnectInsideOutSection: React.FC = () => {
  return (
    <section id="connect" className="relative w-full py-[60px] bg-[#1B003B] text-white overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Main Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-purple-200 text-xs font-black uppercase tracking-widest backdrop-blur-sm border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              Media Vertical
            </div>

            <div className="py-1">
              <Image
                src="/images/connect-logo.png"
                alt="Connect Inside Out"
                width={320}
                height={80}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              A Digital Talk Show Exploring The <span className="text-[#b794f6]">Human Journey</span> &amp; Professional Impact
            </h2>

            <p className="text-purple-200/80 text-sm sm:text-base leading-relaxed max-w-xl">
              Connect Inside Out brings you inside the minds of visionary leaders, creators, and innovators. We uncover the introspective journeys behind outward breakthroughs to inspire purposeful modern leadership.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://www.youtube.com/@ConnectInsideOut"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                <PlayCircle className="w-5 h-5" />
                WATCH ON YOUTUBE
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-white/20 text-white font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-white/10 active:scale-95 transition-all"
              >
                BE A GUEST
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 4 Core Points on Right Side */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {pillar.title}
                </h3>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
