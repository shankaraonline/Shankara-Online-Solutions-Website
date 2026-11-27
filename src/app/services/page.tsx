import React from "react";
import type { Metadata } from "next";
import { ServicesPageContent } from "@/components/services/ServicesPageContent";
import { CtaSection } from "@/components/home";

export const metadata: Metadata = {
  title: "Services | Shankara Online Solutions",
  description:
    "Explore our digital marketing, growth consulting, brand designing, and visual content production services.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesPageContent />
      <CtaSection />
    </main>
  );
}
