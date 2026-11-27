import React from "react";
import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Shankara Online Solutions",
  description:
    "Connect with Shankara Online Solutions for digital marketing, brand design, web development, and growth consulting.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactSection />
    </main>
  );
}
