import React from "react";
import { Sparkles } from "lucide-react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  highlight,
  description,
  align = "center",
}) => {
  return (
    <div
      className={`max-w-2xl ${
        align === "center" ? "mx-auto text-center" : ""
      } mb-12 sm:mb-16`}
    >
      {badge && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/80 text-[#6B21A8] text-xs font-black uppercase tracking-widest mb-3 shadow-sm border border-purple-200/50`}
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          {badge}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2B005E] tracking-tight">
        {title}{" "}
        {highlight && <span className="text-[#b794f6]">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
