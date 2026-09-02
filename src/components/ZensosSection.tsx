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
import storefrontImg from "@/assets/images/Storefront.png";

interface FeatureItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  iconBg: string;
  borderColor: string;
}

export const ZensosSection: React.FC = () => {
  const features: FeatureItem[] = [
    {
      id: "zero-commission",
      title: "Zero Commission On Sales",
      icon: (
        <div className="relative flex items-center justify-center">
          <ShoppingCart className="w-5 h-5 text-orange-600" />
          <span className="absolute -top-1.5 -right-2 bg-orange-600 text-white rounded-full p-0.5 text-[8px] font-black">
            <Percent className="w-2.5 h-2.5 stroke-[3]" />
          </span>
        </div>
      ),
      iconBg: "bg-orange-50",
      borderColor: "border-orange-100",
    },
    {
      id: "direct-payments",
      title: "Direct Payments",
      icon: <Wallet className="w-5 h-5 text-emerald-600" />,
      iconBg: "bg-emerald-50",
      borderColor: "border-emerald-100",
    },
    {
      id: "exclusive-storefront",
      title: "Exclusive Storefront",
      icon: <Store className="w-5 h-5 text-indigo-600" />,
      iconBg: "bg-indigo-50",
      borderColor: "border-indigo-100",
    },
    {
      id: "mobile-first",
      title: "Mobile First",
      icon: <Smartphone className="w-5 h-5 text-sky-600" />,
      iconBg: "bg-sky-50",
      borderColor: "border-sky-100",
    },
    {
      id: "realtime-insights",
      title: "Real-Time Insights",
      icon: <TrendingUp className="w-5 h-5 text-amber-600" />,
      iconBg: "bg-amber-50",
      borderColor: "border-amber-100",
    },
    {
      id: "secure-payments",
      title: "Secure Payments",
      icon: <ShieldCheck className="w-5 h-5 text-purple-600" />,
      iconBg: "bg-purple-50",
      borderColor: "border-purple-100",
    },
  ];

  return (
    <section
      id="zensos"
      className="relative w-full py-16 lg:py-24 bg-[#F8F7FA] text-slate-900 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10 xl:gap-12">
          
          {/* Left Column: Brand, Description, 6 Key Points, CTA (~46% on desktop) */}
          <div className="w-full lg:w-[47%] xl:w-[45%] shrink-0 flex flex-col space-y-5 lg:space-y-6">
            
            {/* ZENSOS Logo */}
            <div className="flex items-center">
              <Image
                src="/images/zensos-logo.png"
                alt="Zensos"
                width={320}
                height={96}
                className="h-14 sm:h-16 lg:h-20 w-auto object-contain object-left"
                priority
              />
            </div>

            {/* Platform Description */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              ZENSOS is a plug-and-play e-commerce platform by Shankara Online, where you can start your online store in less than 10 minutes. You get a storefront, order management dashboard, real-time sales analytics, and integrated payment gateway, all in one place!
            </p>

            {/* 6 Feature Badges (2 columns grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {features.map((feature) => (
                <div
                  key={feature.id}
                  className="group bg-white/95 backdrop-blur-md rounded-2xl p-3 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2.5 sm:gap-3 cursor-default min-w-0"
                >
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${feature.iconBg} border ${feature.borderColor} flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <span className="text-xs sm:text-[13px] xl:text-sm font-bold text-[#1E1B4B] group-hover:text-[#2B005E] transition-colors leading-tight whitespace-nowrap truncate">
                    {feature.title}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#2B005E] text-[#2B005E] font-black text-xs sm:text-sm tracking-wider uppercase hover:bg-[#2B005E] hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg active:scale-95 group"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span>START FOR FREE!</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Storefront Showcase Mockup (~55% on desktop) */}
          <div className="w-full lg:w-[53%] xl:w-[55%] flex items-center justify-center lg:justify-end">
            <div className="w-full flex justify-center lg:justify-end">
              <Image
                src={storefrontImg}
                alt="ZENSOS Storefront E-Commerce Platform Showcase"
                className="w-full h-auto max-h-[500px] sm:max-h-[580px] lg:max-h-[660px] xl:max-h-[740px] object-contain drop-shadow-2xl hover:scale-[1.02] transition-transform duration-300"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
