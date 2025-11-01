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
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // ✅ WordPress-style scroll library

const Index = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,  // Smooth animation duration
      offset: 120,    // How early to start animation
      easing: "ease-in-out", // WordPress-like easing
      once: true,     // Animate once only
    });
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
      {/* Opening Animation */}
      <OpeningAnimation />

      {/* Main scrollable content */}
      <div>
        {/* Fixed header */}
        <div className="fixed top-0 left-0 right-0 z-[100]" data-aos="fade-down">
          <Navigation />
        </div>

        {/* Fixed category tabs */}
        <div className="fixed top-16 left-0 right-0 z-[99] pt-4" data-aos="fade-down" data-aos-delay="200">
          <CategoryTabs />
        </div>

        {/* Main content with top padding for fixed elements */}
        <div className="pt-32">
          {/* Hero Section */}
          <div data-aos="fade-up">
            <HeroSection />
          </div>

          {/* Technology Stack Image */}
          <div className="container mx-auto px-4 py-16 relative z-10" data-aos="zoom-in" data-aos-delay="200">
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

          {/* Sections with smooth WordPress-style entrance */}
          <div id="tools" data-aos="fade-up">
            <ToolsSection />
          </div>

          <div id="services" data-aos="fade-up" data-aos-delay="100">
            <ServicesSection />
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <TestimonialsSection />
          </div>

          <div id="booking" data-aos="fade-up" data-aos-delay="300">
            <BookingForm />
          </div>

          <div id="faq" data-aos="fade-up" data-aos-delay="400">
            <FAQSection />
          </div>

          {/* Contact & Social Footer */}
          <div id="contact" data-aos="fade-up" data-aos-delay="500">
            <div className="py-0 bg-background/80 backdrop-blur-sm border-t border-border/20">
              <div className="container mx-auto text-center"></div>
            </div>
            <SocialFooter />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;