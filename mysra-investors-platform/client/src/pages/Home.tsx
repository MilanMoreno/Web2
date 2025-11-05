import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import RiskDisclaimer from "@/components/RiskDisclaimer";
import Footer from "@/components/Footer";
import VapiCallButton from "@/components/VapiCallButton";
import VapiMilanMorenoButton from "@/components/VapiMilanMorenoButton";
import VapiPhone from "@/components/VapiPhone";
import NewsButton from "@/components/NewsButton";
import N8NNewsButton from "@/components/N8NNewsButton";
import DIDAvatarButton from "@/components/DIDAvatarButton";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <Services />
        <Pricing />
        <FAQ />
        <RiskDisclaimer />
      </main>
      <Footer />
      
      {/* Floating components */}
      <VapiCallButton />
      <VapiMilanMorenoButton />
      <NewsButton />
      <N8NNewsButton />
      <DIDAvatarButton />
      <VapiPhone />
    </div>
  );
}
