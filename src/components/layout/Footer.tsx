"use client";

import React from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Instagram, Linkedin, Youtube, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Blogs", href: "/blogs" },
  { label: "About Us", href: "/#about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Growth Consultation", href: "/contact" },
];

const serviceLinks = [
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Consulting", href: "/services#consulting" },
  { label: "Designing", href: "/services#designing" },
  { label: "Visual Content Production", href: "/services#visual-content" },
  { label: "SEO Audit", href: "/services/seo-audit" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/shankaraonline",
    icon: <Instagram className="w-4.5 h-4.5" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/shankaraonline",
    icon: <Linkedin className="w-4.5 h-4.5" />,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@ConnectInsideOut",
    icon: <Youtube className="w-4.5 h-4.5" />,
  },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#1A0038] text-white overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-black/30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top Section */}
        <div className="py-14 lg:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="/" className="inline-block">
              <Image
                src="/images/New_Logo.png"
                alt="Shankara Online Solutions"
                width={220}
                height={55}
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-purple-200/70 leading-relaxed max-w-sm">
              Complete Digital Marketing Solutions to help you achieve your
              business goals online. We create infinite possibilities to grow.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-200/80 hover:bg-purple-600/30 hover:text-white hover:border-purple-400/40 transition-all duration-300 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-purple-300/80 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-purple-100/60 hover:text-white transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-purple-300/80 mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-purple-100/60 hover:text-white transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-purple-300/80 mb-5">
              Get In Touch
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:info@shankaraonline.com"
                className="flex items-start gap-3 text-sm text-purple-100/60 hover:text-white transition-colors group"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-purple-400/60 group-hover:text-purple-300" />
                <span>info@shankaraonline.com</span>
              </a>
              <a
                href="tel:+919986703161"
                className="flex items-start gap-3 text-sm text-purple-100/60 hover:text-white transition-colors group"
              >
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-purple-400/60 group-hover:text-purple-300" />
                <span>+91 99867 03161</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-purple-100/60">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-purple-400/60" />
                <span>Bangalore, Karnataka, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-purple-200/40 text-center sm:text-left">
            © {currentYear} Shankara Online Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#contact" className="text-xs text-purple-200/40 hover:text-purple-200/70 transition-colors">
              Privacy Policy
            </a>
            <a href="#contact" className="text-xs text-purple-200/40 hover:text-purple-200/70 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
