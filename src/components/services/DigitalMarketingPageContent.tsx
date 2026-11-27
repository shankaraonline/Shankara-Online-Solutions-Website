"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Share2,
  Search,
  MousePointerClick,
  FileText,
  MessageCircle,
  Camera,
} from "lucide-react";

interface DigitalMarketingService {
  title: string;
  icon: React.ReactNode;
  items: string[];
}

const digitalMarketingServices: DigitalMarketingService[] = [
  {
    title: "Social Media Marketing",
    icon: <Share2 className="w-5 h-5 text-purple-600" />,
    items: [
      "Content Strategy Development",
      "Content Creation & Curation",
      "Paid Ads on Facebook & Instagram",
      "Platform Management & Optimization",
      "Analytics & Reporting",
    ],
  },
  {
    title: "Search Engine Optimization (SEO)",
    icon: <Search className="w-5 h-5 text-indigo-600" />,
    items: [
      "Website Audit",
      "Keyword Research",
      "Competitor Analysis",
      "On-page & Technical SEO",
      "Content Optimization",
    ],
  },
  {
    title: "Search Engine Marketing (SEM)",
    icon: <MousePointerClick className="w-5 h-5 text-cyan-600" />,
    items: [
      "Keyword Research",
      "Competitor Analysis",
      "Google Ad Campaigns",
      "Ad Copywriting & Optimization",
      "Conversion Tracking & Analytics",
    ],
  },
  {
    title: "Content Marketing",
    icon: <FileText className="w-5 h-5 text-amber-600" />,
    items: [
      "Content Strategy Development",
      "Content Creation & Optimization",
      "Content Distribution & Repurposing",
      "Audience Engagement",
      "Analytics & Reporting",
    ],
  },
  {
    title: "Whatsapp Marketing",
    icon: <MessageCircle className="w-5 h-5 text-emerald-600" />,
    items: [
      "Whatsapp Business API",
      "Client On-boarding",
      "Whatsapp Marketing Strategy",
      "Bulk Messaging Campaigns",
      "Chat Automation (Chatbot)",
    ],
  },
  {
    title: "Content Creation",
    icon: <Camera className="w-5 h-5 text-rose-600" />,
    items: [
      "Social Media Flyers & Infographics",
      "Photography & Photo Editing",
      "Video Shoot & Video Editing",
      "Reels and Short Video Creation",
      "SEO Friendly Content Writing",
    ],
  },
];

export const DigitalMarketingPageContent: React.FC = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative w-full py-24 lg:py-32 text-white overflow-hidden bg-[#1B003B]">
        <Image
          src="/images/services-hero-bg.jpg"
          alt="Digital Marketing Services"
          fill
          priority
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B003B]/80 via-[#2B005E]/75 to-[#15002E]/95" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-purple-200 text-xs font-black uppercase tracking-widest mb-5 backdrop-blur-sm border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            Performance &amp; Growth
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Digital Marketing
          </h1>
          <p className="text-purple-100/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Data-backed digital marketing strategies engineered to maximize
            visibility, capture qualified leads, and scale your revenue online.
          </p>
        </div>
      </section>

      {/* 6 Digital Marketing Services Grid */}
      <section className="relative w-full py-[60px] bg-white text-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {digitalMarketingServices.map((service) => (
              <div
                key={service.title}
                className="p-7 rounded-3xl bg-[#F8F7FA] border border-purple-100 hover:border-purple-300 hover:bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <h2 className="text-lg font-black text-[#2B005E] leading-snug">
                      {service.title}
                    </h2>
                  </div>

                  <ul className="space-y-2.5 mb-7">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-700 font-medium leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#2B005E]/50 text-[#2B005E] font-bold text-xs uppercase tracking-wider hover:bg-[#2B005E] hover:text-white hover:border-[#2B005E] transition-all duration-200 active:scale-95"
                >
                  Get a quote
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
