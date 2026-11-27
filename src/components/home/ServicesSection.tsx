"use client";

import React from "react";
import Link from "next/link";
import {
  TrendingUp,
  Users,
  Palette,
  Clapperboard,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface ServiceData {
  id: string;
  anchor: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  accentColor: string;
  features: string[];
}

const servicesData: ServiceData[] = [
  {
    id: "digital-marketing",
    anchor: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Performance-Driven Omnichannel Marketing",
    description:
      "Data-backed digital marketing campaigns built on high-converting ad architectures, precision SEO, and customer retention systems to reliably scale your MRR and revenue.",
    icon: <TrendingUp className="w-7 h-7 text-white" />,
    gradient: "from-purple-600 to-indigo-600",
    accentColor: "border-purple-200 bg-purple-50/50",
    features: [
      "Search Engine Optimization (SEO & Local SEO)",
      "Google, Meta & LinkedIn Performance Ads",
      "Social Media Marketing & Brand Presence",
      "High-Converting Sales Funnels & Automation",
      "Lifecycle Email & WhatsApp Marketing",
      "Granular Analytics, Attribution & ROI Tracking",
    ],
  },
  {
    id: "consulting",
    anchor: "consulting",
    title: "Consulting",
    tagline: "Strategic Clarity For Exponential Growth",
    description:
      "Tailored advisory sessions and tactical roadmaps for founders and leadership teams seeking to eliminate bottlenecks, reposition in saturated markets, and scale sustainably.",
    icon: <Users className="w-7 h-7 text-white" />,
    gradient: "from-blue-600 to-cyan-600",
    accentColor: "border-cyan-200 bg-cyan-50/50",
    features: [
      "1-on-1 Growth Strategy Advisory Sessions",
      "End-to-End Digital Transformation Roadmaps",
      "Brand Positioning & Unique Value Differentiation",
      "In-Depth Market & Competitor Benchmarking",
      "D2C & B2B Go-to-Market Strategy (GTM)",
      "Unit Economics & Monetization Consulting",
    ],
  },
  {
    id: "designing",
    anchor: "designing",
    title: "Designing",
    tagline: "Pixel-Perfect Visual Identities & Interfaces",
    description:
      "Award-caliber visual design that commands instant trust and captivates audiences across every single digital and physical consumer touchpoint.",
    icon: <Palette className="w-7 h-7 text-white" />,
    gradient: "from-amber-500 to-orange-500",
    accentColor: "border-amber-200 bg-amber-50/50",
    features: [
      "Comprehensive Brand Identity & Style Guides",
      "Custom Logo Systems & Visual Assets",
      "Modern UI/UX Design for Web & Mobile Apps",
      "Viral Social Media Creatives & Ad Banners",
      "High-Impact Investor Pitch Decks",
      "Print, Packaging & Merchandising Collaterals",
    ],
  },
  {
    id: "visual-content",
    anchor: "visual-content",
    title: "Visual Content Production",
    tagline: "Scroll-Stopping Video & Cinematic Media",
    description:
      "Studio-grade video production, 3D motion graphics, and short-form storytelling engineered to dominate social feeds, ignite organic virality, and build enduring brand affinity.",
    icon: <Clapperboard className="w-7 h-7 text-white" />,
    gradient: "from-rose-500 to-pink-600",
    accentColor: "border-rose-200 bg-rose-50/50",
    features: [
      "Viral Reels, TikToks & YouTube Shorts",
      "Dynamic 2D & 3D Motion Graphics",
      "High-End Product Photography & Shoots",
      "Cinematic Post-Production & Sound Design",
      "Executive Interviews & Corporate Brand Films",
      "Full-Funnel Video Ad Creatives for Paid Media",
    ],
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative w-full py-[60px] bg-white text-slate-900 overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#6B21A8] text-xs font-black uppercase tracking-widest mb-4 shadow-sm border border-purple-200/60">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            Our Core Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2B005E] tracking-tight">
            Creating Infinite Possibilities to Grow Online
          </h2>
        </div>

        {/* 4 Services Grid in One Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service) => (
            <div
              key={service.id}
              id={service.anchor}
              className={`rounded-3xl border ${service.accentColor} bg-white shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1`}
            >
              <div>
                {/* Header Banner */}
                <div className={`p-6 bg-gradient-to-r ${service.gradient} text-white`}>
                  <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-inner mb-4 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-black tracking-tight leading-snug">
                    {service.title}
                  </h3>
                </div>

                {/* Body Content: Description Only */}
                <div className="p-6">
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="px-6 pb-6 pt-1">
                <Link
                  href={`/services#${service.anchor}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#2B005E] text-white font-bold text-xs uppercase tracking-wider hover:bg-purple-900 transition-all shadow-sm active:scale-95"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#2B005E] via-[#3B0764] to-[#15002E] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              Need a Custom Cross-Functional Package?
            </h3>
            <p className="text-purple-200/80 text-xs sm:text-sm max-w-xl">
              We frequently build bespoke hybrid packages combining marketing, design, and content production to match your exact quarterly goals.
            </p>
          </div>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-full bg-white text-[#2B005E] font-black text-xs uppercase tracking-wider hover:bg-slate-100 transition-all shadow-md active:scale-95 whitespace-nowrap shrink-0"
          >
            Schedule Strategy Call
          </a>
        </div>

      </div>
    </section>
  );
};
