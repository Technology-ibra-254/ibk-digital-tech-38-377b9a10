import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import BookingForm from "@/components/BookingForm";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";

const Booking = () => {
  return (
    <div className="min-h-screen bg-background">
      <OpeningAnimation />
      <Navigation />
      <div className="py-16">
        <CategoryTabs />
      </div>
      <main id="booking">
        <BookingForm />
      </main>
      <SubpageFooter />
    </div>
  );
};

export default Booking;
