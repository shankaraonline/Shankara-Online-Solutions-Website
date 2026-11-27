import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "white";
  external?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export const CTAButton: React.FC<CTAButtonProps> = ({
  href,
  children,
  variant = "primary",
  external = false,
  icon,
  className = "",
}) => {
  const baseStyles =
    "inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-sm active:scale-95 group";

  const variants = {
    primary:
      "bg-[#2B005E] text-white hover:bg-purple-900 hover:shadow-lg",
    outline:
      "border-2 border-[#2B005E] text-[#2B005E] hover:bg-[#2B005E] hover:text-white hover:shadow-lg",
    white:
      "bg-white text-[#2B005E] hover:bg-slate-100 hover:scale-105 shadow-xl",
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClassName}
      >
        {children}
        {icon || (
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        )}
      </a>
    );
  }

  return (
    <Link href={href} className={combinedClassName}>
      {children}
      {icon || (
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      )}
    </Link>
  );
};
