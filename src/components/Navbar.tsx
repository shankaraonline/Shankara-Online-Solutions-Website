"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-30 w-full bg-white text-slate-900 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-5 sm:py-6 flex items-center justify-between min-h-[84px]">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/images/logo.png"
            alt="Shankara Online Solutions"
            width={240}
            height={60}
            className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-105"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[16px] font-semibold text-slate-700">
          <div className="flex items-center gap-1.5 hover:text-[#2B005E] cursor-pointer transition-colors group">
            <span>Services</span>
            <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
          </div>
          <div className="flex items-center gap-1.5 hover:text-[#2B005E] cursor-pointer transition-colors group">
            <span>Portfolio</span>
            <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
          </div>
          <Link
            href="#blogs"
            className="hover:text-[#2B005E] transition-colors"
          >
            Blogs
          </Link>
          <Link
            href="#about"
            className="hover:text-[#2B005E] transition-colors"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="hover:text-[#2B005E] transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Action Button */}
        <div className="hidden lg:block">
          <button className="px-7 py-3 rounded-full bg-gradient-to-r from-[#2B005E] to-[#450C7D] text-white font-semibold text-[15px] shadow-md hover:opacity-95 hover:shadow-lg transition-all active:scale-95">
            Growth Consultation
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-700 hover:text-[#2B005E] focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between py-2 text-slate-700 hover:text-[#2B005E] font-medium border-b border-slate-50">
            <span>Services</span>
            <ChevronDown className="w-4 h-4 opacity-70" />
          </div>
          <div className="flex items-center justify-between py-2 text-slate-700 hover:text-[#2B005E] font-medium border-b border-slate-50">
            <span>Portfolio</span>
            <ChevronDown className="w-4 h-4 opacity-70" />
          </div>
          <Link
            href="#blogs"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-700 hover:text-[#2B005E] font-medium"
          >
            Blogs
          </Link>
          <Link
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-700 hover:text-[#2B005E] font-medium"
          >
            About
          </Link>
          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-700 hover:text-[#2B005E] font-medium"
          >
            Contact
          </Link>
          <div className="pt-2">
            <button className="w-full py-3 rounded-full bg-gradient-to-r from-[#2B005E] to-[#450C7D] text-white font-semibold text-sm shadow-md">
              Growth Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
