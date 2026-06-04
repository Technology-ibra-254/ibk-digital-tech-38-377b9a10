import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Contact = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-[10rem] md:pt-[7.5rem] pb-10 scroll-zoom-in">
        <CategoryTabs />
      </div>
      <main id="contact" className="scroll-zoom-in">
        {/* Contact content */}
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Contact;
