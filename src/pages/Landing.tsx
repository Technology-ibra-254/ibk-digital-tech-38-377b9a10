import * as React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, UsersRound, Timer, ShieldCheck } from "lucide-react";

type Slide = {
  image: string;
  kicker: string;
  headingTop: string;
  headingBottom: string;
  sub: string;
};

const slides: Slide[] = [
  {
    image: "/lovable-uploads/website-development-hero.jpg",
    kicker: "iBK Digital Tech",
    headingTop: "Innovation &",
    headingBottom: "Technology",
    sub: "Websites, mobile apps, branding and tech support — engineered from Coast, Kenya, delivered worldwide.",
  },
  {
    image: "/lovable-uploads/booking-hero-slide.jpg",
    kicker: "Book a Service",
    headingTop: "Your Idea.",
    headingBottom: "Our Desk",
    sub: "Reserve a build slot and let our engineers deliver it for you, end to end.",
  },
  {
    image: "/lovable-uploads/ecommerce-development-hero.jpg",
    kicker: "Our Portfolio",
    headingTop: "12+ Projects",
    headingBottom: "Shipped",
    sub: "Construction, e-commerce, streaming, fintech and healthcare — explore the work we've delivered.",
  },
  {
    image: "/lovable-uploads/technical-support-hero.jpg",
    kicker: "Service Agreement",
    headingTop: "Clear Terms.",
    headingBottom: "Honest Work",
    sub: "Scope, timelines, deliverables and ownership — all written in plain language before we start.",
  },
];

const trust = [
  { icon: UsersRound, title: "Expert Engineers" },
  { icon: Timer, title: "On-Time Delivery" },
  { icon: ShieldCheck, title: "Secure & Reliable" },
];

const SLIDE_DURATION = 6000;

const Landing = () => {
  const [active, setActive] = React.useState(0);
  const navigate = useNavigate();

  React.useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), SLIDE_DURATION);
    return () => clearTimeout(t);
  }, [active]);

  const slide = slides[active];

  return (
    <main className="fixed inset-0 overflow-hidden bg-[#050d1a] text-white">
      {/* Sliding backgrounds */}
      <div className="absolute inset-0" aria-hidden>
        {slides.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-[2000ms] ease-in-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#03080f] via-[#050d1a]/85 to-[#050d1a]/40" />
      </div>

      <div className="relative z-10 h-full flex flex-col">
        <header className="px-5 sm:px-10 lg:px-16 pt-6 flex items-center justify-between">
          <img src="/lovable-uploads/ibk-logo-white.png" alt="iBK Digital Tech" className="h-12 md:h-14 w-auto object-contain" />
          <button
            onClick={() => navigate("/home")}
            className="hidden sm:inline-flex items-center gap-2 border border-white/25 px-5 py-2.5 font-poppins text-xs font-bold uppercase tracking-[0.14em] hover:border-white transition-colors"
          >
            Skip intro
          </button>
        </header>

        <div className="flex-1 flex items-center px-5 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <div key={`k-${active}`} className="inline-flex items-center gap-3 mb-6">
              <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
                <span className="w-2.5 h-2.5 bg-tech-blue" />
                <span className="w-2.5 h-2.5 bg-tech-blue" />
                <span className="w-2.5 h-2.5 bg-tech-blue" />
                <span className="w-2.5 h-2.5 bg-tech-blue" />
              </span>
              <span className="border border-white/25 px-4 py-1.5 font-poppins text-[11px] font-semibold uppercase tracking-[0.18em]">
                {slide.kicker}
              </span>
            </div>

            <h1 key={`h-${active}`} className="font-syne text-4xl sm:text-6xl md:text-7xl font-black leading-[1.02] tracking-tight">
              {slide.headingTop}
              <br />
              {slide.headingBottom}
              <span className="text-tech-blue">.</span>
            </h1>

            <p key={`s-${active}`} className="font-nunito text-base md:text-lg mt-6 text-white/80 max-w-md leading-relaxed">
              {slide.sub}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate("/home")}
                className="inline-flex items-center gap-3 bg-tech-blue px-8 py-4 font-poppins text-sm md:text-base font-semibold text-white hover:bg-tech-blue/90 transition-colors"
              >
                Enter website
                <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
              </button>
              <button
                onClick={() => navigate("/booking")}
                className="inline-flex items-center gap-3 border border-white/25 px-8 py-4 font-poppins text-sm md:text-base font-semibold text-white hover:border-white transition-colors"
              >
                Start a project
              </button>
            </div>
          </div>
        </div>

        <footer className="px-5 sm:px-10 lg:px-16 pb-8 space-y-6">
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {trust.map((t) => (
              <div key={t.title} className="flex items-center gap-3">
                <t.icon className="w-6 h-6 text-tech-blue shrink-0" strokeWidth={2.5} />
                <span className="font-poppins text-sm font-semibold text-white">{t.title}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {slides.map((s, i) => (
              <button
                key={s.image}
                onClick={() => setActive(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1.5 transition-all ${i === active ? "w-10 bg-tech-blue" : "w-5 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
};

export default Landing;
