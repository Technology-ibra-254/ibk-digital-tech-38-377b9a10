import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import ToolsSection from "@/components/ToolsSection";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Tools = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-[6.5rem] md:pt-20 pb-10 scroll-zoom-in">
        <CategoryTabs />
      </div>
      <main id="tools" className="scroll-zoom-in">
        <ToolsSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Tools;
