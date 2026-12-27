import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import MsHero from "@/components/MsHero";

import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import HomeStoreSection from "@/components/HomeStoreSection";
import StartProjectPopup from "@/components/StartProjectPopup";
import SplashScreen from "@/components/SplashScreen";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const SPLASH_KEY = "ibk_splash_shown";

const SECTIONS: [string, string][] = [
  ["services", "Services"],
  ["tools", "Tools"],
  ["store", "Projects"],
  ["testimonials", "Testimonials"],
  ["faq", "FAQ"],
  ["contact", "Contact"],
];

const Index = () => {
  useScrollReveal();
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem(SPLASH_KEY);
  });
  const [activeSection, setActiveSection] = useState<string>("services");

  // Windows Insider-style scroll spy: the sticky nav underlines the section
  // currently in view with a 3px accent rule.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 }
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (showSplash) sessionStorage.setItem(SPLASH_KEY, "1");
  }, [showSplash]);

  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <SplashScreen isVisible={showSplash} onComplete={() => setShowSplash(false)} />
      
      
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>
      <StartProjectPopup />
      
      <main className="pt-[8.75rem] md:pt-[6.25rem]">
        <MsHero />
        <nav className="hidden md:block sticky top-[6.25rem] z-40 bg-background/100 border-b border-border">
          <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 md:px-8 text-sm whitespace-nowrap">
          {SECTIONS.map(([id, l]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? "true" : undefined}
              className={`py-3 border-b-[3px] transition-colors ${
                activeSection === id
                  ? "border-primary text-primary"
                  : "border-transparent hover:border-primary hover:text-primary"
              }`}
            >
              {l}
            </a>
          ))}
          </div>
        </nav>
        {/* Services — soft warm canvas */}
        <section id="services" className="tone tone-orange" data-word="Services">
          <ServicesSection />
        </section>

        {/* Tools — diagonal navy band */}
        <section id="tools" className="tone tone-blue" data-word="Skills">
          <ToolsSection />
        </section>

        {/* Project Store */}
        <section id="store" className="tone tone-violet" data-word="Projects">
          <HomeStoreSection />
        </section>
        <section id="testimonials" className="bg-band/60 border-y border-border">
          <TestimonialsSection />
        </section>

        {/* FAQ — clean paper */}
        <section id="faq" className="tone tone-teal" data-word="Answers">
          <FAQSection />
        </section>

        <section id="contact">
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default Index;
