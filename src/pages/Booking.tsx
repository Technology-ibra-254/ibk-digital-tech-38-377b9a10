import BookingForm from "@/components/BookingForm";
import SubpageFooter from "@/components/SubpageFooter";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Calendar, Clock, MapPin, ArrowRight, CheckCircle2, ChevronLeft } from "lucide-react";
import bookingHeroAsset from "@/assets/founder-booking-real.jpg.asset.json";
const bookingHero = bookingHeroAsset.url;

const Booking = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background">
      {/* Compact top strip — replaces main site nav for a fully own layout */}
      <div className="fixed top-0 left-0 right-0 z-[200] bg-[#000073] text-white border-b-2 border-tech-yellow">
        <div className="container mx-auto px-4 h-12 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-bold hover:text-tech-yellow transition-colors">
            <ChevronLeft className="h-4 w-4" /> Home
          </Link>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-tech-yellow">Book a Service</span>
          <span className="w-16" />
        </div>
      </div>

      <main className="pt-12">

        {/* ===== Windows UI–style Hero ===== */}
        <section
          className="relative overflow-hidden bg-gradient-to-br from-[#0078D4] via-[#005A9E] to-[#003C71] text-white border-b-4 border-tech-yellow"
          style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
        >
          {/* Subtle Win11 mica grid background */}
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
            aria-hidden
          />

          <div className="container mx-auto px-4 max-w-6xl py-10 md:py-14 relative">
            {/* Windows-style application window */}
            <div className="rounded-md overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.45)] border border-white/15 bg-white/[0.03] backdrop-blur-[2px]">
              {/* Title bar */}
              <div className="flex items-center justify-between h-9 px-3 bg-gradient-to-b from-[#0000A3] to-[#000073] border-b border-black/40">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="grid grid-cols-2 gap-[2px]" aria-hidden>
                    <span className="block w-2 h-2 bg-white/95" />
                    <span className="block w-2 h-2 bg-white/75" />
                    <span className="block w-2 h-2 bg-white/75" />
                    <span className="block w-2 h-2 bg-white/95" />
                  </div>
                  <span className="text-xs font-semibold tracking-wide text-white truncate">
                    iBK Digital Tech — Book a Service
                  </span>
                </div>
                <div className="flex items-center text-white/90">
                  <span className="w-9 h-9 flex items-center justify-center"><Minus className="h-3.5 w-3.5" /></span>
                  <span className="w-9 h-9 flex items-center justify-center"><Square className="h-3 w-3" /></span>
                  <span className="w-9 h-9 flex items-center justify-center"><X className="h-4 w-4" /></span>
                </div>
              </div>

              {/* Window body — split */}
              <div className="grid md:grid-cols-5 bg-gradient-to-br from-[#001a4d]/40 via-transparent to-[#000073]/40">
                {/* Text panel */}
                <div className="md:col-span-3 px-6 md:px-10 py-8 md:py-12">
                  <div className="inline-flex items-center gap-1.5 mb-5 text-[11px] font-bold uppercase tracking-[0.18em] bg-tech-yellow text-[#0000A3] px-2.5 py-1 rounded-sm">
                    <span className="w-1.5 h-1.5 bg-[#0000A3] rounded-full" />
                    Book a Service
                  </div>

                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.05] mb-5 tracking-tight">
                    Let&apos;s build something{" "}
                    <span className="text-tech-yellow">remarkable</span> together.
                  </h1>

                  <p className="text-[15px] md:text-base text-white/85 max-w-xl mb-7 leading-relaxed">
                    Tell us about your project and we&apos;ll personally respond in
                    under 10 minutes during working hours — 24/7 from Coast, Kenya,
                    delivered worldwide.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 mb-7">
                    <a
                      href="#booking"
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#0000A3] hover:bg-[#000073] text-white text-sm font-bold rounded-sm shadow-md border border-white/15 transition-colors"
                    >
                      Start a Project <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href="https://wa.me/254757033657"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-white text-[#0000A3] hover:bg-tech-yellow hover:text-[#0000A3] text-sm font-bold rounded-sm border border-white/30 transition-colors"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>

                  {/* Win-style feature list */}
                  <ul className="grid sm:grid-cols-2 gap-2 max-w-lg text-sm">
                    {[
                      "Response under 10 minutes",
                      "Pricing in KES & USD",
                      "Free quote & consultation",
                      "End-to-end build & deploy",
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-white/90">
                        <CheckCircle2 className="h-4 w-4 text-tech-yellow shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Image panel */}
                <div className="md:col-span-2 relative min-h-[260px] md:min-h-[460px] border-t md:border-t-0 md:border-l border-white/15">
                  <img
                    src={bookingHero}
                    alt="iBK Digital Tech — book a project"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: "top" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0000A3]/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Status bar */}
              <div className="h-8 bg-[#f3f3f3] text-black/70 border-t border-black/15 px-4 flex items-center justify-between text-[11px] font-semibold">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> &lt; 10 min</span>
                  <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> 24/7 Support</span>
                  <span className="hidden sm:flex items-center gap-1.5"><MapPin className="h-3 w-3" /> Coast, Kenya</span>
                </div>
                <span className="hidden md:inline">Ready</span>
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
