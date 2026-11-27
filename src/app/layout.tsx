import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Shankara Online Solutions — Digital Marketing & Growth",
  description:
    "Complete Digital Marketing Solutions to help you achieve your business goals online. We create infinite possibilities to grow.",
  keywords: [
    "Digital Marketing",
    "Shankara Online Solutions",
    "SEO",
    "Web Development",
    "Business Growth",
  ],
  authors: [{ name: "Shankara Online Solutions" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable} suppressHydrationWarning>
      <body className="bg-[#26014e] text-white selection:bg-purple-500 selection:text-white antialiased overflow-x-hidden min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
