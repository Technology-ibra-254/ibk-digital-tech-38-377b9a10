import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import OpeningAnimation from "@/components/OpeningAnimation";

const Contact = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      <div className="py-16 scroll-reveal stagger-1">
        <CategoryTabs />
      </div>
      <main id="contact" className="scroll-reveal-fade stagger-2">
        {/* Contact content */}
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Contact;
