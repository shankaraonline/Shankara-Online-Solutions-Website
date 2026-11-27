import React from "react";
import type { Metadata } from "next";
import { AboutPageContent, AboutServicesSection } from "@/components/about/AboutPageContent";
import { TrustedBy, CtaSection } from "@/components/home";

export const metadata: Metadata = {
  title: "About Us | Shankara Online Solutions",
  description:
    "Learn about Shankara Online Solutions — our story, values, key highlights, and digital marketing capabilities in Bengaluru.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutPageContent />
      <TrustedBy />
      <AboutServicesSection />
      <CtaSection />
    </main>
  );
}
