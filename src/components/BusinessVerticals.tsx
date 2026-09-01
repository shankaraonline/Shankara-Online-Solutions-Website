"use client";

import React from "react";
import { VerticalsCanvas } from "./VerticalsCanvas";

interface VerticalItem {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  renderVisual: () => React.ReactNode;
}

const verticals: VerticalItem[] = [
  {
    id: "services",
    title: "Services",
    description:
      "Full-stack digital marketing, designing and consulting services curated to help you grown your business online.",
    buttonText: "KNOW MORE",
    buttonLink: "#services",
    renderVisual: () => (
      <div className="h-16 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-20 h-20 text-[#00bcd4]"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
        >
          {/* Megaphone body */}
          <path
            d="M25 42 L55 28 L55 68 L25 54 Z"
            fill="#e0f7fa"
            stroke="#00bcd4"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M55 35 Q68 35 68 48 Q68 61 55 61"
            stroke="#00bcd4"
            strokeWidth="3.5"
          />
          <path
            d="M25 42 L16 42 C14 42 12 44 12 46 L12 50 C12 52 14 54 16 54 L25 54"
            fill="#b2ebf2"
            stroke="#00bcd4"
            strokeWidth="3"
          />
          <path
            d="M28 54 L22 72 L32 72 L34 54"
            fill="#b2ebf2"
            stroke="#00bcd4"
            strokeWidth="3"
          />
          {/* Sound / Marketing Tags */}
          <circle cx="78" cy="30" r="5" stroke="#00bcd4" strokeWidth="2.5" fill="#e0f7fa" />
          <path d="M72 48 L84 48 M78 42 L78 54" stroke="#00bcd4" strokeWidth="2.5" />
          <rect x="74" cy="62" width="10" height="10" rx="2" stroke="#00bcd4" strokeWidth="2.5" />
        </svg>
      </div>
    ),
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    description:
      "Plug-and-play e-commerce platform that helps you get up and running with your online store in less than 10 minutes.",
    buttonText: "TRY IT FOR FREE!",
    buttonLink: "#ecommerce",
    renderVisual: () => (
      <div className="h-16 flex items-center justify-center">
        <div className="flex items-center text-3xl font-black tracking-tight">
          <span className="text-[#f97316] text-4xl leading-none mr-0.5 font-sans font-black">
            z
          </span>
          <span className="text-[#334155] font-extrabold tracking-tight">
            ensos
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "talkshow",
    title: "Digital Talk Show",
    description:
      "A media and personal branding vertical helping individuals and organizations build visibility, authority, and trust.",
    buttonText: "WATCH ON YOUTUBE",
    buttonLink: "https://youtube.com",
    renderVisual: () => (
      <div className="h-16 flex flex-col items-center justify-center">
        <span className="text-xl font-black tracking-tight text-[#4a0e78] uppercase leading-none">
          CONNECT
        </span>
        <div className="border-2 border-[#4a0e78] px-2 py-0.5 mt-1 flex items-center gap-1">
          <span className="text-[11px] font-extrabold tracking-wider text-[#4a0e78]">
            INSIDE
          </span>
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#4a0e78] fill-current">
            <path d="M12 20L6 14H10V4H14V14H18L12 20Z" />
          </svg>
          <span className="text-[11px] font-extrabold tracking-wider text-[#4a0e78]">
            OUT
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "event",
    title: "Event Management",
    description:
      "A collaborated initiative for brand activation, advertising, and sports events marketing solutions.",
    buttonText: "KNOW MORE",
    buttonLink: "#events",
    renderVisual: () => (
      <div className="h-16 flex items-center justify-center gap-2">
        {/* Interlocking S mark */}
        <div className="w-9 h-9 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-9 h-9 fill-none">
            <path
              d="M30 25 C15 25 15 50 50 50 C85 50 85 75 70 75 C55 75 50 65 50 65"
              stroke="#22c55e"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M70 25 C85 25 85 50 50 50 C15 50 15 75 30 75"
              stroke="#15803d"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="flex flex-col items-start leading-tight">
          <span className="text-base font-black text-[#1e293b] tracking-tight">
            Sportnode
          </span>
          <span className="text-[9px] font-black tracking-widest text-[#1e293b] uppercase">
            = EVENTS =
          </span>
        </div>
      </div>
    ),
  },
];

export const BusinessVerticals: React.FC = () => {
  return (
    <section className="relative w-full py-20 lg:py-28 bg-[#eef1f6] overflow-hidden">
      {/* Dynamic 3D ambient particle canvas */}
      <VerticalsCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#2B005E] tracking-tight">
            Our Business Verticals
          </h2>
          <div className="w-24 h-1.5 bg-[#2B005E] rounded-full mx-auto mt-3" />
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {verticals.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[28px] p-8 sm:p-9 shadow-lg hover:shadow-2xl hover:-translate-y-2.5 transition-all duration-300 flex flex-col justify-between items-center text-center border border-slate-100/80 group"
            >
              <div className="w-full flex flex-col items-center">
                {/* Brand / Visual Header */}
                <div className="w-full mb-5 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  {item.renderVisual()}
                </div>

                {/* Card Title */}
                <h3 className="text-xl sm:text-[22px] font-black text-[#2B005E] mb-3.5">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="text-slate-600 text-sm sm:text-[14px] leading-relaxed font-normal mb-8">
                  {item.description}
                </p>
              </div>

              {/* Action Button */}
              <a
                href={item.buttonLink}
                className="inline-block px-7 py-2.5 rounded-full border-2 border-[#2B005E] text-[#2B005E] text-xs font-black uppercase tracking-wider transition-all duration-300 hover:bg-[#2B005E] hover:text-white hover:shadow-md active:scale-95"
              >
                {item.buttonText}
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
