import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { BusinessVerticals } from "@/components/BusinessVerticals";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedBy />
      <BusinessVerticals />
      <WhatsAppButton phoneNumber="919986703161" />
    </>
  );
}

