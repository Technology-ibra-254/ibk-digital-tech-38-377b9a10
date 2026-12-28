import PageHero from "@/components/PageHero";
import TechLogos from "@/components/TechLogos";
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
        <TechLogos className="pt-4 sm:grid-cols-4 xl:grid-cols-7" />
      </PageHero>
      <main id="tools" className="scroll-reveal-up">
        <ToolsSection showLogos={false} />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Tools;
