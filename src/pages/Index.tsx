import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import BookingForm from "@/components/BookingForm";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import SocialFooter from "@/components/SocialFooter";
import TestimonialsSection from "@/components/TestimonialsSection";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useScrollReveal } from "@/hooks/useScrollReveal";


const Index = () => {
  // Initialize scroll reveal animations
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
        {/* Opening Animation */}
        <OpeningAnimation />
        
        {/* Main scrollable content */}
        <div>
          {/* Fixed header */}
          <div className="fixed top-0 left-0 right-0 z-[100]">
            <Navigation />
          </div>
          
          {/* Main content with top padding for fixed header */}
          <div className="pt-16">
            <div className="animate-fade-in-up">
              <HeroSection />
            </div>
            
            <div id="tools" className="scroll-reveal stagger-1">
              <ToolsSection />
            </div>
            <div id="services" className="scroll-reveal stagger-2">
              <ServicesSection />
            </div>
            <div className="scroll-reveal stagger-25">
              <TestimonialsSection />
            </div>
            <div id="booking" className="scroll-reveal stagger-3">
              <BookingForm />
            </div>
            <div id="faq" className="scroll-reveal stagger-4">
              <FAQSection />
            </div>
            <div id="contact" className="scroll-reveal stagger-5">
              <div className="py-0 bg-background/80 backdrop-blur-sm border-t border-border/20">
                <div className="container mx-auto text-center"></div>
              </div>
              
              {/* Social Footer */}
              <SocialFooter />
            </div>
          </div>
        </div>
      </div>
  );
};

export default Index;
