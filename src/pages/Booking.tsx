import Navigation from "@/components/Navigation";
import BookingForm from "@/components/BookingForm";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Calendar, Clock, MapPin } from "lucide-react";

const Booking = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>

      <main className="pt-[8.5rem] md:pt-24">
        {/* ===== Compact intro band (replaces old hero) ===== */}
        <section className="bg-tech-navy text-white border-b-4 border-tech-yellow">
          <div className="container mx-auto px-4 py-10 md:py-14 max-w-5xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-block w-6 h-6 bg-tech-yellow" aria-hidden />
              <span className="font-poppins text-xs md:text-sm uppercase tracking-[0.25em] text-tech-yellow">
                Book a Service
              </span>
            </div>
            <h1 className="font-syne text-3xl md:text-5xl font-black leading-[1.05] mb-3">
              Start your project with iBK Digital Tech
            </h1>
            <p className="font-nunito text-sm md:text-base text-white/80 max-w-2xl">
              Fill in a short brief — we respond in under 10 minutes during working hours, 24/7 across the Coast, Kenya and worldwide.
            </p>

            <div className="grid sm:grid-cols-3 gap-3 mt-6 max-w-3xl">
              <div className="bg-white/5 border border-white/10 px-4 py-3 flex items-center gap-3">
                <Clock className="w-5 h-5 text-tech-yellow" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/60 font-mono">Response</div>
                  <div className="font-bold text-sm">&lt; 10 minutes</div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 px-4 py-3 flex items-center gap-3">
                <Calendar className="w-5 h-5 text-tech-yellow" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/60 font-mono">Availability</div>
                  <div className="font-bold text-sm">24 / 7 Support</div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 px-4 py-3 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-tech-yellow" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/60 font-mono">Location</div>
                  <div className="font-bold text-sm">Coast, Kenya</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Form ===== */}
        <section id="booking" className="scroll-reveal-up">
          <BookingForm />
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
};

export default Booking;
