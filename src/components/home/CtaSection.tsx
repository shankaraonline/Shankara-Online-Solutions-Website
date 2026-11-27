"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

export const CtaSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative w-full py-[60px] bg-[#F8F7FA] text-slate-900 overflow-hidden border-t border-slate-200/60"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#2B005E] via-[#3B0764] to-[#15002E] text-white p-10 sm:p-14 lg:p-20 text-center shadow-2xl overflow-hidden">
          {/* Ambient background glows */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-500/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-purple-200 text-xs font-black uppercase tracking-widest mb-6 backdrop-blur-sm border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              Ready To Scale?
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-5">
              Ready to Build Infinite Possibilities?
            </h2>

            <p className="text-purple-100/80 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-10">
              Tell us about your project, your timeline, or your biggest growth
              roadblock. Let&apos;s schedule a strategic consultation and craft your
              next digital breakthrough.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#2B005E] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all"
              >
                Connect With Us
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://wa.me/919986703161?text=Hi%20Shankara%20Online%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Chat On WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
