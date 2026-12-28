import PageHero, { heroButton, heroButtonOutline } from "@/components/PageHero";
import BookingForm from "@/components/BookingForm";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import bookingHero from "@/assets/booking-portrait.jpg";

const Booking = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navigation />
    <main className="pt-[7.5rem]">
      <PageHero image={bookingHero} alt="iBK Digital Tech developer holding a laptop" position="50% 8%" title={<>Let&apos;s build something remarkable together.</>}>
        <p>Tell us about your project and we&apos;ll personally respond in under 10 minutes during working hours — 24/7 from Coast, Kenya, delivered worldwide.</p>
        <ul className="grid gap-2 text-sm sm:grid-cols-2">
          {["Response under 10 minutes", "Pricing in KES & USD", "Free quote & consultation", "End-to-end build & deploy"].map((item) => (
            <li key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#005a9e]" />{item}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 pt-4">
          <a href="#booking" className={heroButton}>Start a Project <ArrowRight className="h-4 w-4" /></a>
          <a href="https://wa.me/254757033657" target="_blank" rel="noopener noreferrer" className={heroButtonOutline}>Chat on WhatsApp</a>
        </div>
      </PageHero>
      <BookingForm />
    </main>
    <SubpageFooter />
  </div>
);

export default Booking;
