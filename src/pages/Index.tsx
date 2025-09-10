
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import HeroSectionButtons from "@/components/HeroSectionButtons";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import BookingForm from "@/components/BookingForm";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import OpeningAnimation from "@/components/OpeningAnimation";

import CategoryTabs from "@/components/CategoryTabs";
import SocialFooter from "@/components/SocialFooter";

import { useScrollReveal } from "@/hooks/useScrollReveal";


const Index = () => {
  // Initialize scroll reveal animations
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
        {/* Opening Animation */}
        <OpeningAnimation showWelcome={!sessionStorage.getItem('hasSeenOpeningAnimation')} />
        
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
          
          <div className="animate-fade-in-up">
            <HeroSectionButtons />
          </div>
          
          {/* Technology stack image below hero */}
          <div className="container mx-auto px-4 mt-4">
          <figure className="mx-auto rounded-2xl overflow-hidden bg-white/20 dark:bg-black/20 backdrop-blur-sm border border-white/30 dark:border-white/10 transition-all duration-500 transform hover:scale-[1.05] hover:-translate-y-4 hover:rotate-x-[5deg] perspective-1000 transform-gpu">
            <img
              src="/lovable-uploads/485a7538-300a-4f81-a2f3-1ec00acb52bb.png"
              alt="iBK Digital Tech developer with laptop showcasing technology stack including HTML5, Figma, Visual Studio Code, MySQL, C++, GitHub, Kotlin, Adobe Illustrator, Adobe After Effects, PHP, Photoshop, Python, Node.js, JavaScript, Bootstrap, React and more programming languages"
              className="w-full h-auto object-contain"
              loading="lazy"
              width={1280}
              height={720}
            />
          </figure>
          </div>
          
          <div id="tools" className="scroll-reveal stagger-1">
            <ToolsSection />
          </div>
          <div id="services" className="scroll-reveal stagger-2">
            <ServicesSection />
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
  );
};

export default Index;
