import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import FAQSection from "@/components/FAQSection";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FAQ = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      <div className="py-16 scroll-reveal stagger-1">
        <CategoryTabs />
      </div>
      <main id="faq" className="scroll-reveal stagger-2">
        <FAQSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default FAQ;
