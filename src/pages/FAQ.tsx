import PageHero from "@/components/PageHero";
import Navigation from "@/components/Navigation";
import FAQSection from "@/components/FAQSection";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FAQ = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHero className="pt-[7.5rem]" image="/lovable-uploads/workspace-background.jpg" title="Frequently asked questions">
        <p>Answers about our services, pricing and how we work.</p>
      </PageHero>
      <main id="faq" className="scroll-reveal-up">
        <FAQSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default FAQ;
