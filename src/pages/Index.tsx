import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import HomeStoreSection from "@/components/HomeStoreSection";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Index = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white dark:bg-background overflow-hidden">
      
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>
      
      <main className="pt-[7.5rem] md:pt-20">
        <HeroSection />

        {/* Services — soft warm canvas */}
        <section
          id="services"
          className="relative bg-[#f5f1ea] dark:bg-[#0d1017]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 0% 0%, hsl(var(--tech-yellow) / 0.08), transparent 40%), radial-gradient(circle at 100% 100%, hsl(var(--tech-blue) / 0.08), transparent 40%)',
          }}
        >
          <div className="animate-fade-in [animation-duration:700ms] [animation-delay:100ms] [animation-fill-mode:both]">
            <ServicesSection />
          </div>
        </section>

        {/* Tools — diagonal navy band */}
        <section
          id="tools"
          className="relative bg-gradient-to-br from-[#eef2f7] via-white to-[#e6ecf3] dark:from-[#0a1220] dark:via-[#0d1626] dark:to-[#0a1220]"
        >
          <div className="animate-fade-in [animation-duration:700ms] [animation-delay:250ms] [animation-fill-mode:both]">
            <ToolsSection />
          </div>
        </section>

        {/* Project Store */}
        <section id="store">
          <HomeStoreSection />
        </section>
        <section className="relative bg-tech-navy/[0.03] dark:bg-white/[0.02] border-y border-border/40">
          <div className="animate-fade-in [animation-duration:700ms] [animation-delay:400ms] [animation-fill-mode:both]">
            <TestimonialsSection />
          </div>
        </section>

        {/* FAQ — clean paper */}
        <section
          id="faq"
          className="relative bg-[#fafaf7] dark:bg-[#0b0d12]"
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
