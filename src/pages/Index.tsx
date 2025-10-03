
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import BookingForm from "@/components/BookingForm";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

import CategoryTabs from "@/components/CategoryTabs";
import SocialFooter from "@/components/SocialFooter";
import SignupForm from "@/components/SignupForm";
import TestimonialsSection from "@/components/TestimonialsSection";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useEffect } from "react";


const Index = () => {
  // Initialize scroll reveal animations
  useScrollReveal();
  
  const [isLoading, setIsLoading] = useState(true);
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [hasCompletedSignup, setHasCompletedSignup] = useState(false);

  useEffect(() => {
    // Check if user has already completed signup
    const userPreferences = localStorage.getItem('userPreferences');
    if (userPreferences) {
      setHasCompletedSignup(true);
      setShowSignupForm(false);
      setIsLoading(false);
    } else {
      // Show signup form immediately if not completed
      setIsLoading(false);
      setShowSignupForm(true);
    }
  }, []);

  const handleSignupClose = () => {
    setShowSignupForm(false);
    setHasCompletedSignup(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
        {/* Simple loading overlay */}
        {isLoading && (
          <div className="fixed inset-0 z-[200] bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
          </div>
        )}
        
        {/* Signup Form - shown when needed */}
        {showSignupForm && <SignupForm isVisible={showSignupForm} onClose={handleSignupClose} />}
        
        {/* Main scrollable content */}
        {!showSignupForm && (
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
              <div className="animate-fade-in scroll-reveal">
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
        )}
      </div>
  );
};

export default Index;
