
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import BookingForm from "@/components/BookingForm";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import SignupForm from "@/components/SignupForm";

import CategoryTabs from "@/components/CategoryTabs";
import SocialFooter from "@/components/SocialFooter";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";


const Index = () => {
  // Initialize scroll reveal animations
  useScrollReveal();
  
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simple lazy loading - show signup form immediately for new users
    const hasSeenSignup = sessionStorage.getItem('hasSeenSignupForm');
    
    // Set loading to false after minimal delay for smooth UX
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      
      // Show signup form immediately for new users
      if (!hasSeenSignup) {
        setShowSignupForm(true);
      }
    }, 300);
    
    return () => clearTimeout(loadingTimer);
  }, []);

  const handleCloseSignup = () => {
    setShowSignupForm(false);
    sessionStorage.setItem('hasSeenSignupForm', 'true');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
        {/* Simple loading overlay */}
        {isLoading && (
          <div className="fixed inset-0 z-[200] bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
          </div>
        )}
        
        {/* Blurred overlay when signup form is visible */}
        {showSignupForm && (
          <div className="fixed inset-0 z-[149] bg-background/60 backdrop-blur-md pointer-events-none"></div>
        )}
        
        {/* Main scrollable content */}
        <div className={showSignupForm ? "blur-sm" : ""}>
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
            <div className="container mx-auto px-4 mt-4">
            <figure className="mx-auto rounded-2xl overflow-hidden bg-white/20 dark:bg-black/20 backdrop-blur-sm border border-white/30 dark:border-white/10 transition-all duration-500 transform hover:scale-[1.05] hover:-translate-y-4 hover:rotate-x-[5deg] perspective-1000 transform-gpu">
              <img
                src="/lovable-uploads/tech-stack-new.png"
                alt="iBK Digital Tech developer working on laptop with technology stack including HTML5, MySQL, GitHub, Node.js, React, PHP, Python, Bootstrap and more programming languages - delivering projects with dedication"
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
        
        {/* Signup Form - Fixed and Centered */}
        <SignupForm isVisible={showSignupForm} onClose={handleCloseSignup} />
      </div>
  );
};

export default Index;
