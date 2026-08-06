import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import WindowsHero from "@/components/WindowsHero";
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

const Index = () => {
  useScrollReveal();
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem(SPLASH_KEY);
  });

  useEffect(() => {
    if (showSplash) sessionStorage.setItem(SPLASH_KEY, "1");
  }, [showSplash]);

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
      <SplashScreen isVisible={showSplash} onComplete={() => setShowSplash(false)} />
      
      
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>
      <StartProjectPopup />
      
      <main className="pt-[9.75rem] md:pt-[7.25rem]">
        <WindowsHero />

        {/* Services — soft warm canvas */}
        <section
          id="services"
          className="relative bg-[#f5f1ea] dark:bg-[#0d1017] border-y border-black/10 dark:border-white/10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 0% 0%, hsl(var(--tech-yellow) / 0.08), transparent 40%), radial-gradient(circle at 100% 100%, hsl(var(--tech-blue) / 0.08), transparent 40%)',
          }}
        >
          <ServicesSection />
        </section>

        {/* Tools — diagonal navy band */}
        <section
          id="tools"
          className="relative bg-gradient-to-br from-[#eef2f7] via-white to-[#e6ecf3] dark:from-[#0a1220] dark:via-[#0d1626] dark:to-[#0a1220] border-b border-black/10 dark:border-white/10"
        >
          <ToolsSection />
        </section>

        {/* Project Store */}
        <section id="store" className="border-b border-black/10 dark:border-white/10">
          <HomeStoreSection />
        </section>
        <section className="relative bg-tech-navy/[0.03] dark:bg-white/[0.02] border-y border-border/40">
          <TestimonialsSection />
        </section>

        {/* FAQ — clean paper */}
        <section
          id="faq"
          className="relative bg-[#fafaf7] dark:bg-[#0b0d12] border-b border-black/10 dark:border-white/10"
          style={{
            backgroundImage:
              'linear-gradient(180deg, transparent, hsl(var(--tech-red) / 0.04))',
          }}
        >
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
