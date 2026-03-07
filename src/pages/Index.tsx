import Navigation from "@/components/Navigation";
import MobileQuickLinks from "@/components/MobileQuickLinks";
import HeroSection from "@/components/HeroSection";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import HomeProjectsSection from "@/components/HomeProjectsSection";
import { useScrollReveal } from "@/hooks/useScrollReveal";


const Index = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
      
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
        <MobileQuickLinks />
      </div>
      
      <main className="pt-[7.5rem] md:pt-20">
        <HeroSection />
        
        <section id="services" className="scroll-reveal-up">
          <ServicesSection />
        </section>
        
        <section id="tools" className="scroll-reveal-up">
          <ToolsSection />
        </section>
        
        <section className="scroll-reveal-up">
          <HomeProjectsSection />
        </section>
        
        <section className="scroll-reveal-up">
          <TestimonialsSection />
        </section>
        
        <section id="faq" className="scroll-reveal-up">
          <FAQSection />
        </section>
        
        <section id="contact" className="scroll-reveal-up">
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default Index;
