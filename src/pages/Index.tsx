import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import BookingForm from "@/components/BookingForm";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import CategoryTabs from "@/components/CategoryTabs";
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
          
          {/* Fixed category tabs */}
          <div className="fixed top-16 left-0 right-0 z-[99] pt-4">
            <CategoryTabs />
          </div>
          
          {/* Main content with top padding for fixed elements */}
          <div className="pt-32">
            <div className="animate-fade-in-up">
              <HeroSection />
            </div>
            
            {/* Technology stack image below hero */}
            <div className="container mx-auto px-4 py-16 relative z-10">
              <div className="animate-fade-in">
                <figure className="mx-auto max-w-5xl rounded-3xl overflow-hidden bg-gradient-card backdrop-blur-xl border-2 border-primary/20 shadow-tech transition-all duration-500 transform hover:scale-[1.02] hover:shadow-glow hover:border-primary/40">
                  <img
                    src="/lovable-uploads/tech-stack-new.png"
                    alt="iBK Digital Tech developer working on laptop with technology stack including HTML5, MySQL, GitHub, Node.js, React, PHP, Python, Bootstrap and more programming languages - delivering projects with dedication"
                    className="w-full h-auto object-contain"
                    loading="eager"
                    width={1280}
                    height={720}
                  />
                </figure>
              </div>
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
