"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  SearchCheck,
  Sparkles,
  ArrowRight,
  Cpu,
  Radar,
  FileSearch,
  ClipboardList,
  Eye,
  BarChart3,
} from "lucide-react";

interface AuditPillar {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const auditPillars: AuditPillar[] = [
  {
    title: "Technical Website Audit",
    description:
      "Comprehensive crawlability, indexing, Core Web Vitals, site speed, and mobile responsiveness diagnostics to eliminate technical bottlenecks.",
    icon: <Cpu className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Competitor Analysis",
    description:
      "Benchmark your domain authority, keyword rankings, content strategies, and backlink profile against your top search competitors.",
    icon: <Radar className="w-5 h-5 text-purple-600" />,
  },
  {
    title: "On-page SEO Audit",
    description:
      "Detailed evaluation of title tags, meta descriptions, heading structure, internal linking, URL architecture, and schema markup.",
    icon: <FileSearch className="w-5 h-5 text-indigo-600" />,
  },
  {
    title: "Report & Action Plan",
    description:
      "A clear, prioritized roadmap of high-impact fixes and optimizations ready for immediate implementation by your team.",
    icon: <ClipboardList className="w-5 h-5 text-cyan-600" />,
  },
  {
    title: "Identify Visibility on Search",
    description:
      "Uncover missed high-intent keyword opportunities, ranking gaps, and quick wins to capture qualified organic traffic.",
    icon: <Eye className="w-5 h-5 text-amber-600" />,
  },
  {
    title: "Insights for Strategic Decisions",
    description:
      "Actionable data intelligence to guide your content roadmap, UX improvements, and long-term digital growth investments.",
    icon: <BarChart3 className="w-5 h-5 text-rose-600" />,
  },
];

export const SeoAuditPageContent: React.FC = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative w-full py-24 lg:py-32 text-white overflow-hidden bg-[#1B003B]">
        <Image
          src="/images/services-hero-bg.jpg"
          alt="SEO Audit Services"
          fill
          priority
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B003B]/80 via-[#2B005E]/75 to-[#15002E]/95" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-purple-200 text-xs font-black uppercase tracking-widest mb-5 backdrop-blur-sm border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            Get your website audited today!
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            SEO Audit
          </h1>
          <p className="text-purple-100/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            Uncover the world of opportunities that your website can create for
            you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#2B005E] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all"
          >
            Get Your Website Audited Today
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 6 SEO Audit Pillars */}
      <section className="relative w-full py-[60px] bg-white text-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {auditPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-7 rounded-3xl bg-[#F8F7FA] border border-purple-100 hover:border-purple-300 hover:bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {pillar.icon}
                  </div>
                  <h2 className="text-lg font-black text-[#2B005E] mb-2.5 leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2B005E] hover:text-purple-700 transition-colors"
                >
                  <SearchCheck className="w-4 h-4" />
                  Request Audit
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
