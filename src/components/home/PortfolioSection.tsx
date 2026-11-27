"use client";

import React from "react";
import Image from "next/image";

interface PortfolioCategory {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
}

const portfolioCategories: PortfolioCategory[] = [
  {
    title: "Graphic Design",
    description:
      "Brand identity, social media creatives, brochures, packaging & marketing assets.",
    ctaLabel: "OUR DESIGN PORTFOLIO",
    href: "#contact",
    image: "/images/portfolio-design.jpg",
  },
  {
    title: "Video Production",
    description:
      "Promotional videos, editing, motion graphics and social media content.",
    ctaLabel: "OUR VIDEO EDITS",
    href: "#contact",
    image: "/images/portfolio-video.jpg",
  },
  {
    title: "Website Development",
    description:
      "Responsive websites, WordPress and custom web development solutions.",
    ctaLabel: "OUR WEBSITE DESIGNS",
    href: "#contact",
    image: "/images/portfolio-web.jpg",
  },
];

export const PortfolioSection: React.FC = () => {
  return (
    <section
      id="portfolio"
      className="relative w-full py-[60px] bg-white text-slate-900 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2B005E] tracking-tight">
            Our Portfolio
          </h2>
          <div className="w-16 h-0.5 bg-[#2B005E] mx-auto my-4 rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Helping businesses grow through creative design, professional video
            production, and modern websites.
          </p>
        </div>

        {/* 3 Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioCategories.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_14px_40px_rgb(43,0,94,0.12)] transition-all duration-300 p-8 flex flex-col items-center text-center justify-between group hover:-translate-y-1"
            >
              <div className="w-full">
                <div className="w-full h-48 flex items-center justify-center mb-6 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={280}
                    height={200}
                    className="max-h-44 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-black text-[#2B005E] mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-7">
                  {item.description}
                </p>
              </div>

              <a
                href={item.href}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#2B005E]/50 text-[#2B005E] font-bold text-xs uppercase tracking-wider hover:bg-[#2B005E] hover:text-white hover:border-[#2B005E] transition-all duration-200 active:scale-95"
              >
                {item.ctaLabel}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
