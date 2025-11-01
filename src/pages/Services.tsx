import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import ServicesSection from "@/components/ServicesSection";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Services = () => {
  useEffect(() => {
    AOS.init({
      duration: 800, // animation speed
      offset: 100,   // distance before animation starts
      once: true,    // animate once only
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Opening animation (no scroll effect needed) */}
      <OpeningAnimation />

      {/* Navigation fades down on load */}
      <div data-aos="fade-down">
        <Navigation />
      </div>

      {/* Tabs slide up slightly when scrolling into view */}
      <div className="py-16" data-aos="fade-up">
        <CategoryTabs />
      </div>

      {/* Services content zooms in smoothly like WordPress sections */}
      <main id="services" data-aos="zoom-in">
        <ServicesSection />
      </main>

      {/* Footer fades up gracefully */}
      <div data-aos="fade-up">
        <SubpageFooter />
      </div>
    </div>
  );
};

export default Services;