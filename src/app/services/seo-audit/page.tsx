import React from "react";
import type { Metadata } from "next";
import { SeoAuditPageContent } from "@/components/services/SeoAuditPageContent";
import { CtaSection } from "@/components/home";

export const metadata: Metadata = {
  title: "SEO Audit | Shankara Online Solutions",
  description:
    "Uncover the world of opportunities that your website can create for you. Get your website audited today!",
};

export default function SeoAuditPage() {
  return (
    <main>
      <SeoAuditPageContent />
      <CtaSection />
    </main>
  );
}
