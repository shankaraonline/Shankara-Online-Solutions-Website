import React from "react";
import type { Metadata } from "next";
import { DigitalMarketingPageContent } from "@/components/services/DigitalMarketingPageContent";
import { CtaSection } from "@/components/home";

export const metadata: Metadata = {
  title: "Digital Marketing | Shankara Online Solutions",
  description:
    "Social Media Marketing, SEO, SEM, Content Marketing, WhatsApp Marketing, and Content Creation services by Shankara Online Solutions.",
};

export default function DigitalMarketingPage() {
  return (
    <main>
      <DigitalMarketingPageContent />
      <CtaSection />
    </main>
  );
}
