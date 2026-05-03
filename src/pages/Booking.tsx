import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import BookingForm from "@/components/BookingForm";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Booking = () => {
  useScrollReveal();
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-[6.5rem] md:pt-20 pb-10 scroll-zoom-in">
        <CategoryTabs />
      </div>
      <main id="booking" className="scroll-zoom-in">
        <BookingForm />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Booking;
