"use client";

import React, { useEffect, useState, useRef } from "react";

interface StatItem {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

const stats: StatItem[] = [
  { target: 132, suffix: "+", label: "Clients Served" },
  { target: 1.4, suffix: "k+", decimals: 1, label: "People Trained" },
  { target: 65, suffix: "+", label: "Websites" },
  { target: 16, suffix: "", label: "Countries" },
];

function CountUp({ target, suffix = "", prefix = "", decimals = 0, duration = 2000 }: {
  target: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Smooth easeOutExpo curve
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = easeProgress * target;

      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [target, duration]);

  const formatted = decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toString();

  return (
    <span ref={countRef}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export const StatsGrid: React.FC = () => {
  return (
    <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-5">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="p-6 sm:p-8 rounded-2xl bg-[#34046d]/85 backdrop-blur-md border border-purple-400/30 shadow-2xl flex flex-col justify-center items-center text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-400/50 hover:bg-[#3d0580]/90 hover:shadow-purple-900/40"
        >
          <span className="text-3xl sm:text-5xl font-black text-white tracking-tight tabular-nums">
            <CountUp
              target={stat.target}
              suffix={stat.suffix}
              prefix={stat.prefix}
              decimals={stat.decimals}
              duration={2200}
            />
          </span>
          <span className="text-[11px] sm:text-xs uppercase font-bold text-purple-200 tracking-wider mt-2.5">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
};
