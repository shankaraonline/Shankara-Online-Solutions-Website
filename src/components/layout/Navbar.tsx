"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, ExternalLink } from "lucide-react";

const serviceDropdown = [
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Consulting", href: "/services#consulting" },
  { label: "Designing", href: "/services#designing" },
  { label: "Visual Content Production", href: "/services#visual-content" },
  { label: "SEO Audit", href: "/services/seo-audit" },
];

const portfolioDropdown = [
  { label: "Design Work", href: "https://www.behance.net/shankaraonline" },
  { label: "Video Work", href: "https://workframe-shankaraonline.vercel.app/#videos" },
  { label: "Websites", href: "https://workframe-shankaraonline.vercel.app/#websites" },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Sticky shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white text-slate-900 transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-md"
      }`}
    >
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
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-semibold text-slate-700">
          {/* Services Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setActiveDropdown("services")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/services"
              className="flex items-center gap-1.5 hover:text-[#2B005E] transition-colors"
            >
              <span>Services</span>
              <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
            </Link>
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 ${
                activeDropdown === "services"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 py-2 min-w-[240px]">
                {serviceDropdown.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveDropdown(null)}
                    className="block px-5 py-2.5 text-sm text-slate-600 hover:text-[#2B005E] hover:bg-purple-50/60 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Portfolio Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setActiveDropdown("portfolio")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <a
              href="/#portfolio"
              className="flex items-center gap-1.5 hover:text-[#2B005E] transition-colors"
            >
              <span>Portfolio</span>
              <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
            </a>
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 ${
                activeDropdown === "portfolio"
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 py-2 min-w-[210px]">
                {portfolioDropdown.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-5 py-2.5 text-sm text-slate-600 hover:text-[#2B005E] hover:bg-purple-50/60 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-50" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/blogs"
            className="hover:text-[#2B005E] transition-colors"
          >
            Blogs
          </Link>

          <Link
            href="/about"
            className="hover:text-[#2B005E] transition-colors"
          >
            About Us
          </Link>

          <Link
            href="/contact"
            className="hover:text-[#2B005E] transition-colors"
          >
            Contact Us
          </Link>
        </nav>

        {/* Action Button */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="px-7 py-3 rounded-full bg-gradient-to-r from-[#2B005E] to-[#450C7D] text-white font-semibold text-[14px] shadow-md hover:opacity-95 hover:shadow-lg transition-all active:scale-95 inline-block"
          >
            Growth Consultation
          </Link>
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
        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-1 shadow-lg max-h-[75vh] overflow-y-auto">
          {/* Services Accordion */}
          <div>
            <button
              onClick={() => toggleDropdown("mobile-services")}
              className="flex items-center justify-between w-full py-3 text-slate-700 hover:text-[#2B005E] font-medium border-b border-slate-50"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 opacity-70 transition-transform duration-200 ${
                  activeDropdown === "mobile-services" ? "rotate-180" : ""
                }`}
              />
            </button>
            {activeDropdown === "mobile-services" && (
              <div className="pl-4 py-2 space-y-1">
                {serviceDropdown.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block py-2 text-sm text-slate-500 hover:text-[#2B005E]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Portfolio Accordion */}
          <div>
            <button
              onClick={() => toggleDropdown("mobile-portfolio")}
              className="flex items-center justify-between w-full py-3 text-slate-700 hover:text-[#2B005E] font-medium border-b border-slate-50"
            >
              <span>Portfolio</span>
              <ChevronDown
                className={`w-4 h-4 opacity-70 transition-transform duration-200 ${
                  activeDropdown === "mobile-portfolio" ? "rotate-180" : ""
                }`}
              />
            </button>
            {activeDropdown === "mobile-portfolio" && (
              <div className="pl-4 py-2 space-y-1">
                {portfolioDropdown.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                    className="flex items-center justify-between py-2 pr-2 text-sm text-slate-500 hover:text-[#2B005E]"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-50" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/blogs"
            onClick={handleLinkClick}
            className="block py-3 text-slate-700 hover:text-[#2B005E] font-medium border-b border-slate-50"
          >
            Blogs
          </Link>

          <Link
            href="/about"
            onClick={handleLinkClick}
            className="block py-3 text-slate-700 hover:text-[#2B005E] font-medium border-b border-slate-50"
          >
            About Us
          </Link>

          <Link
            href="/contact"
            onClick={handleLinkClick}
            className="block py-3 text-slate-700 hover:text-[#2B005E] font-medium border-b border-slate-50"
          >
            Contact Us
          </Link>

          <div className="pt-3">
            <Link
              href="/contact"
              onClick={handleLinkClick}
              className="block w-full py-3 text-center rounded-full bg-gradient-to-r from-[#2B005E] to-[#450C7D] text-white font-semibold text-sm shadow-md"
            >
              Growth Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
