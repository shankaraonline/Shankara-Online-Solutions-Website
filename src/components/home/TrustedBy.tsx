"use client";

import React, { useEffect, useState } from "react";

interface PartnerLogo {
  name: string;
  src: string;
}

const partners: PartnerLogo[] = [
  { name: "TKAP", src: "/Partners/1tkap.jpg" },
  { name: "Zuari", src: "/Partners/2zuari.jpg" },
  { name: "3RISA", src: "/Partners/3RISA.jpg" },
  { name: "Partner 4", src: "/Partners/4.png" },
  { name: "QETCI", src: "/Partners/4qetci.jpg" },
  { name: "UVCE Foundation", src: "/Partners/5uvce-fundation.jpg" },
  { name: "SSACH", src: "/Partners/6ssach.jpg" },
  { name: "BPRL", src: "/Partners/7BPRL.jpg" },
  { name: "Partner 8", src: "/Partners/8.png" },
  { name: "Partner 9", src: "/Partners/9.png" },
  { name: "Bada Business", src: "/Partners/9BadaBusiness.jpg" },
  { name: "Partner 10", src: "/Partners/10.png" },
  { name: "SNN Foods", src: "/Partners/10snn-Foods.jpg" },
  { name: "Venlakh", src: "/Partners/11venlakh.jpg" },
  { name: "Nada Audiotech", src: "/Partners/12nada-audiotech.jpg" },
  { name: "KKGI", src: "/Partners/13kkgi.jpg" },
  { name: "Chakra", src: "/Partners/14chakra.jpg" },
  { name: "Partner 18", src: "/Partners/18.png" },
  { name: "Partner 19", src: "/Partners/19.png" },
  { name: "Partner 22", src: "/Partners/22.png" },
  { name: "Partner 23", src: "/Partners/23.png" },
  { name: "Partner 24", src: "/Partners/24.png" },
  { name: "Partner 28", src: "/Partners/28.png" },
  { name: "Partner 31", src: "/Partners/31.png" },
  { name: "Partner 35", src: "/Partners/35.png" },
  { name: "Anju", src: "/Partners/Anju.jpg" },
  { name: "Puravankara", src: "/Partners/puravankara.jpg" },
  { name: "Rohan Builders", src: "/Partners/Rohan-Builders.jpg" },
  { name: "SM Silks", src: "/Partners/SM-Silks.jpg" },
  { name: "SNN Estate", src: "/Partners/snn-estate.jpg" },
  { name: "SSRVM", src: "/Partners/ssrvm.jpg" },
];

const ITEMS_PER_SLIDE = 5;

// Build slides of exactly 5 items (wrapping from start if the last slide has fewer than 5)
const slides: PartnerLogo[][] = [];
for (let i = 0; i < partners.length; i += ITEMS_PER_SLIDE) {
  const chunk = partners.slice(i, i + ITEMS_PER_SLIDE);
  if (chunk.length < ITEMS_PER_SLIDE) {
    chunk.push(...partners.slice(0, ITEMS_PER_SLIDE - chunk.length));
  }
  slides.push(chunk);
}

export const TrustedBy: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="relative z-20 w-full bg-white border-b border-slate-100 py-10 sm:py-12 shadow-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Section Heading */}
          <div className="flex-shrink-0 relative text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B005E]">
              Trusted By
            </h2>
            <div className="w-20 h-1 bg-[#2B005E] rounded-full mt-1.5 mx-auto lg:mx-0" />
          </div>

          {/* 5-at-a-time Partner Logo Slider */}
          <div
            className="w-full flex-1 min-w-0 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, slideIdx) => (
                <div
                  key={slideIdx}
                  className="w-full flex-shrink-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 items-center py-2"
                >
                  {slide.map((partner, idx) => (
                    <div
                      key={`${slideIdx}-${partner.src}-${idx}`}
                      className="h-24 sm:h-28 px-2 flex items-center justify-center rounded-xl bg-white hover:scale-105 transition-transform duration-300"
                      title={partner.name}
                    >
                      <img
                        src={partner.src}
                        alt={partner.name}
                        className="max-h-20 sm:max-h-24 max-w-[180px] w-full object-contain mix-blend-multiply"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
