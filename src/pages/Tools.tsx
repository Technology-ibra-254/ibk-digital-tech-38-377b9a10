import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import ToolsSection from "@/components/ToolsSection";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";

const Tools = () => {
  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      <div className="py-16">
        <CategoryTabs />
      </div>
      <main id="tools">
        <ToolsSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Tools;
