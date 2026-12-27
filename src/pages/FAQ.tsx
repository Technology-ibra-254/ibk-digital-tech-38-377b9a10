import Navigation from "@/components/Navigation";
import FAQSection from "@/components/FAQSection";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FAQ = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-[7.5rem]" />
      <main id="faq" className="scroll-reveal-up">
        <FAQSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default FAQ;
