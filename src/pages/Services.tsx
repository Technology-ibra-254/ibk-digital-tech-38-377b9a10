import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import ServicesSection from "@/components/ServicesSection";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      <div className="py-16">
        <CategoryTabs />
      </div>
      <main id="services">
        <ServicesSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Services;
