import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { BusinessVerticals } from "@/components/BusinessVerticals";
import { Services } from "@/components/Services";
import { ZensosSection } from "@/components/ZensosSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedBy />
      <BusinessVerticals />
      <Services />
      <ZensosSection />
    </>
  );
}

