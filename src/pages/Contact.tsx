import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import SubpageFooter from "@/components/SubpageFooter";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="py-16">
        <CategoryTabs />
      </div>
      <main id="contact">
        {/* Contact content */}
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Contact;
