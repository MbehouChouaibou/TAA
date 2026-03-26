import { HomeNavbar } from "@/components/home/HomeNavbar";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { EngagementsSection } from "@/components/home/EngagementsSection";
import { FleetSection } from "@/components/home/FleetSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { Footer } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      <HomeNavbar />
      <div id="accueil">
        <HeroSection />
      </div>
      <div id="services">
        <ServicesSection />
      </div>
      <div id="engagements">
        <EngagementsSection />
      </div>
      <div id="flotte">
        <FleetSection />
      </div>
      <div id="process">
        <ProcessSection />
      </div>
      <div id="temoignages">
        <TestimonialsSection />
      </div>
      <div id="cta">
        <Footer />
      </div>
    </main>
  );
}