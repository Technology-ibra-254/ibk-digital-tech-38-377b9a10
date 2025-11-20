import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import ServicesSection from "@/components/ServicesSection";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Services = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="py-16 scroll-reveal stagger-1">
        <CategoryTabs />
      </div>
      <main id="services" className="scroll-reveal stagger-2">
        <ServicesSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Services;
