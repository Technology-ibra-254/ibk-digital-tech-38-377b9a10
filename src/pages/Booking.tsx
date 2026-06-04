import Navigation from "@/components/Navigation";
import BookingForm from "@/components/BookingForm";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import founderImg from "@/assets/booking-founder.jpg.asset.json";

const Booking = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>

      <main className="pt-[10rem] md:pt-[7.5rem]">
        {/* ===== Hero: split layout with founder photo top-aligned ===== */}
        <section className="bg-tech-navy text-white border-b-4 border-tech-yellow relative overflow-hidden">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-5 gap-0 items-stretch">
              {/* Founder photo — fully visible from top */}
              <div className="md:col-span-2 relative bg-tech-navy order-1 md:order-2">
                <div className="relative w-full h-[340px] sm:h-[400px] md:h-full md:min-h-[460px] overflow-hidden">
                  <img
                    src={founderImg.url}
                    alt="K. Ibrahim — Founder, iBK Digital Tech"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center top' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-tech-navy/80 md:from-tech-navy via-transparent to-transparent pointer-events-none" />
                  {/* Founder name plate */}
                  <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:bottom-6">
                    <div className="bg-tech-yellow text-tech-navy px-4 py-2 inline-block font-syne font-black text-sm md:text-base tracking-tight">
                      K. IBRAHIM · FOUNDER
                    </div>
                  </div>
                </div>
              </div>

              {/* Text content */}
              <div className="md:col-span-3 py-10 md:py-16 md:pr-10 order-2 md:order-1 relative">
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-block w-6 h-6 bg-tech-yellow" aria-hidden />
                  <span className="font-poppins text-xs md:text-sm uppercase tracking-[0.25em] text-tech-yellow font-bold">
                    Book a Service
                  </span>
                </div>
                <h1 className="font-syne text-4xl md:text-5xl lg:text-6xl font-black leading-[1.02] mb-5 tracking-tight">
                  Let's build something <span className="text-tech-yellow">remarkable</span> together
                </h1>
                <p className="font-nunito text-base md:text-lg text-white/85 max-w-xl mb-7 leading-relaxed">
                  Tell me about your project and I'll personally respond in under 10 minutes during working hours — 24/7 from Coast, Kenya, delivered worldwide.
                </p>

                <a
                  href="#booking"
                  className="inline-flex items-center gap-2 bg-tech-yellow text-tech-navy font-poppins font-black text-base px-6 py-3 hover:bg-white transition-colors mb-8"
                >
                  Start a Project
                  <ArrowRight className="w-5 h-5" />
                </a>

                <div className="grid sm:grid-cols-3 gap-3 max-w-2xl">
                  <div className="bg-white/[0.06] border border-white/15 px-4 py-3 flex items-center gap-3">
                    <Clock className="w-5 h-5 text-tech-yellow flex-shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-white/60 font-mono">Response</div>
                      <div className="font-bold text-sm">&lt; 10 minutes</div>
                    </div>
                  </div>
                  <div className="bg-white/[0.06] border border-white/15 px-4 py-3 flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-tech-yellow flex-shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-white/60 font-mono">Availability</div>
                      <div className="font-bold text-sm">24 / 7 Support</div>
                    </div>
                  </div>
                  <div className="bg-white/[0.06] border border-white/15 px-4 py-3 flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-tech-yellow flex-shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-white/60 font-mono">Location</div>
                      <div className="font-bold text-sm">Coast, Kenya</div>
                    </div>
                  </div>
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
