import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Contact = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background animate-slide-in-right">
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
