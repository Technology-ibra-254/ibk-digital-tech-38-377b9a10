import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import BookingForm from "@/components/BookingForm";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useScrollReveal } from "@/hooks/useScrollReveal";


const Index = () => {
  // Initialize scroll reveal animations
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
      <OpeningAnimation />
      
      {/* Fixed header */}
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>
      
      {/* Main content with top padding for fixed header */}
      <main className="pt-20">
        <HeroSection />
        
        <section id="services" className="scroll-reveal-up">
          <ServicesSection />
        </section>
        
        <section id="tools" className="scroll-reveal-left">
          <ToolsSection />
        </section>
        
        <section className="scroll-reveal-right">
          <TestimonialsSection />
        </section>
        
        <section id="faq" className="scroll-reveal-scale">
          <FAQSection />
        </section>
        
        <section id="contact" className="scroll-reveal-fade">
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default Index;
