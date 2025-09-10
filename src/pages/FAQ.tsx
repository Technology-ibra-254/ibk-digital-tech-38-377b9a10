import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import FAQSection from "@/components/FAQSection";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      <div className="py-16">
        <CategoryTabs />
      </div>
      <main id="faq">
        <FAQSection />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default FAQ;
