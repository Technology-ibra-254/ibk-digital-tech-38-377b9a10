import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import ServicesSection from "@/components/ServicesSection";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Services = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      <main id="services" className="pt-16 scroll-reveal stagger-1">
        <ServicesSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Services;
