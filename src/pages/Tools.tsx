import Navigation from "@/components/Navigation";
import ToolsSection from "@/components/ToolsSection";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Tools = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-[8.75rem] md:pt-[6.25rem]" />
      <main id="tools" className="scroll-reveal-up">
        <ToolsSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Tools;
