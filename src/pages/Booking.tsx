import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import BookingForm from "@/components/BookingForm";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Booking = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      <div className="py-16 scroll-reveal stagger-1">
        <CategoryTabs />
      </div>
      <main id="booking" className="scroll-reveal stagger-2">
        <BookingForm />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Booking;
