"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  Users,
  Palette,
  Clapperboard,
  SearchCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface ServiceDetail {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  badgeColor: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

const servicesList: ServiceDetail[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Performance-Driven Omnichannel Marketing",
    description:
      "Data-backed digital marketing campaigns built on high-converting ad architectures, precision SEO, and customer retention systems to reliably scale your revenue.",
    icon: <TrendingUp className="w-5 h-5 text-purple-600" />,
    badgeColor: "bg-purple-100 text-[#6B21A8] border-purple-200/60",
    image: "/images/service-digital-marketing.jpg",
    ctaLabel: "Explore Digital Marketing",
    ctaHref: "/services/digital-marketing",
    features: [
      "Social Media Marketing",
      "Search Engine Optimization",
      "Google Ads, Youtube Ads, PPC",
      "Content Marketing",
      "WhatsApp Marketing",
      "Content Creation",
    ],
  },
  {
    id: "consulting",
    title: "Consulting",
    tagline: "Strategic Clarity For Exponential Growth",
    description:
      "Tailored advisory sessions and tactical roadmaps for founders and leadership teams seeking to eliminate bottlenecks, reposition in saturated markets, and scale sustainably.",
    icon: <Users className="w-5 h-5 text-cyan-600" />,
    badgeColor: "bg-cyan-100 text-cyan-800 border-cyan-200/60",
    image: "/images/service-consulting.jpg",
    ctaLabel: "Request Consultation",
    ctaHref: "/contact",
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
    title: "Designing",
    tagline: "Pixel-Perfect Visual Identities & Interfaces",
    description:
      "Award-caliber visual design that commands instant trust and captivates audiences across every single digital and physical consumer touchpoint.",
    icon: <Palette className="w-5 h-5 text-amber-600" />,
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200/60",
    image: "/images/service-designing.jpg",
    ctaLabel: "Request Consultation",
    ctaHref: "/contact",
    features: [
      "Website & UI/UX Design",
      "Business Pitch Deck",
      "Visual Content Production",
      "Social Media Graphics",
      "Outdoor Marketing Materials",
      "Branding Designs",
    ],
  },
  {
    id: "visual-content",
    title: "Visual Content Production",
    tagline: "Scroll-Stopping Video & Cinematic Media",
    description:
      "Studio-grade video production, 3D motion graphics, and short-form storytelling engineered to dominate social feeds, ignite organic virality, and build enduring brand affinity.",
    icon: <Clapperboard className="w-5 h-5 text-rose-600" />,
    badgeColor: "bg-rose-100 text-rose-800 border-rose-200/60",
    image: "/images/service-visual-content.jpg",
    ctaLabel: "Request Consultation",
    ctaHref: "/contact",
    features: [
      "Viral Reels, TikToks & YouTube Shorts",
      "Dynamic 2D & 3D Motion Graphics",
      "High-End Product Photography & Shoots",
      "Cinematic Post-Production & Sound Design",
      "Executive Interviews & Corporate Brand Films",
      "Full-Funnel Video Ad Creatives for Paid Media",
    ],
  },
  {
    id: "seo-audit",
    title: "SEO Audit",
    tagline: "Get your website audited today!",
    description:
      "Uncover the world of opportunities that your website can create for you.",
    icon: <SearchCheck className="w-5 h-5 text-emerald-600" />,
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200/60",
    image: "/images/service-seo-audit.jpg",
    ctaLabel: "Explore SEO Audit",
    ctaHref: "/services/seo-audit",
    features: [
      "Technical Website Audit",
      "Competitor Analysis",
      "On-page SEO Audit",
      "Report & Action Plan",
      "Identify Visibility on Search",
      "Insights for Strategic Decisions",
    ],
  },
];

export const ServicesPageContent: React.FC = () => {
  return (
    <div>
      {/* 1st Section: Hero Banner with Background Image */}
      <section className="relative w-full py-24 lg:py-32 text-white overflow-hidden bg-[#1B003B]">
        <Image
          src="/images/services-hero-bg.jpg"
          alt="Shankara Online Services"
          fill
          priority
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B003B]/80 via-[#2B005E]/75 to-[#15002E]/95" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-purple-200 text-xs font-black uppercase tracking-widest mb-5 backdrop-blur-sm border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            Our Capabilities
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Services
          </h1>
          <p className="text-purple-100/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Creating Infinite Possibilities to Grow Online through strategy,
            design, performance marketing, and visual storytelling.
          </p>
        </div>
      </section>

      {/* Alternating Service Sections */}
      {servicesList.map((service, index) => {
        const isImageLeft = index % 2 === 1;
        const bgClass = index % 2 === 0 ? "bg-white" : "bg-[#F8F7FA]";

        return (
          <section
            key={service.id}
            id={service.id}
            className={`relative w-full py-[60px] ${bgClass} text-slate-900 overflow-hidden border-t border-slate-100`}
          >
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                {/* Info Column */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isImageLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border ${service.badgeColor}`}
                  >
                    {service.icon}
                    <span>{service.tagline}</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-black text-[#2B005E] tracking-tight">
                    {service.title}
                  </h2>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#2B005E] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-700 font-medium leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3">
                    <Link
                      href={service.ctaHref}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2B005E] text-white font-bold text-xs uppercase tracking-wider hover:bg-purple-900 transition-all shadow-md active:scale-95"
                    >
                      {service.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isImageLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-xl p-4 sm:p-6">
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white flex items-center justify-center">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};
