import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import FAQSection from "@/components/FAQSection";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FAQ = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="py-16 scroll-zoom-in">
        <CategoryTabs />
      </div>
      <main id="faq" className="scroll-zoom-in">
        <FAQSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default FAQ;
