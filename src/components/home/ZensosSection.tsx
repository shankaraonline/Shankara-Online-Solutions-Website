"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingCart,
  Percent,
  Wallet,
  Store,
  Smartphone,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: (
      <div className="relative flex items-center justify-center">
        <ShoppingCart className="w-4 h-4 text-orange-600" />
        <span className="absolute -top-1.5 -right-2 bg-orange-600 text-white rounded-full p-0.5 text-[7px] font-black">
          <Percent className="w-2 h-2 stroke-[3]" />
        </span>
      </div>
    ),
    title: "Zero Commission On Sales",
    bg: "bg-orange-50",
  },
  {
    icon: <Wallet className="w-4 h-4 text-emerald-600" />,
    title: "Direct Payments",
    bg: "bg-emerald-50",
  },
  {
    icon: <Store className="w-4 h-4 text-indigo-600" />,
    title: "Exclusive Storefront",
    bg: "bg-indigo-50",
  },
  {
    icon: <Smartphone className="w-4 h-4 text-sky-600" />,
    title: "Mobile First",
    bg: "bg-sky-50",
  },
  {
    icon: <TrendingUp className="w-4 h-4 text-amber-600" />,
    title: "Real-Time Insights",
    bg: "bg-amber-50",
  },
  {
    icon: <ShieldCheck className="w-4 h-4 text-purple-600" />,
    title: "Secure Payments",
    bg: "bg-purple-50",
  },
];

export const ZensosSection: React.FC = () => {
  return (
    <section
      id="zensos"
      className="relative w-full py-[60px] bg-[#F8F7FA] text-slate-900 overflow-hidden border-t border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Logo, Description, Feature Pills & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <Image
                src="/images/zensos-logo.png"
                alt="Zensos E-Commerce Engine"
                width={200}
                height={55}
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              ZENSOS is a plug-and-play e-commerce platform by Shankara Online,
              where you can start your online store in less than 10 minutes. You
              get a storefront, order management dashboard, real-time sales
              analytics, and integrated payment gateway, all in one place!
            </p>

            {/* 2x3 Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {features.map((feat) => (
                <div
                  key={feat.title}
                  className="bg-white rounded-xl border border-slate-100 px-4 py-3.5 shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-3 group"
                >
                  <div
                    className={`w-9 h-9 rounded-lg ${feat.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                  >
                    {feat.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#2B005E]">
                    {feat.title}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full border border-[#2B005E] text-[#2B005E] font-bold text-xs uppercase tracking-wider hover:bg-[#2B005E] hover:text-white transition-all duration-200 active:scale-95"
              >
                <ArrowRight className="w-4 h-4" />
                START FOR FREE!
              </Link>
            </div>
          </div>

          {/* Right Column: Laptop + Mobile Storefront Mockup */}
          <div className="lg:col-span-6 flex justify-center">
            <Image
              src="/images/Storefront.png"
              alt="Zensos Storefront on Laptop and Mobile"
              width={720}
              height={540}
              className="w-full h-auto object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
