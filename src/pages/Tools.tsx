import PageHero from "@/components/PageHero";
import Navigation from "@/components/Navigation";
import ToolsSection from "@/components/ToolsSection";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Tools = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHero className="pt-[7.5rem]" image="/lovable-uploads/tech-stack-hero-new.png" title="Our tech stack">
        <p>The languages, frameworks and tools we build with.</p>
      </PageHero>
      <main id="tools" className="scroll-reveal-up">
        <ToolsSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Tools;
