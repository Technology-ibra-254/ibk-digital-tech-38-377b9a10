import * as React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroWelcomeIbk from "@/assets/hero-welcome-ibk.jpg";
import heroAgreement from "@/assets/hero-agreement.png";

const heroFounder = "/lovable-uploads/booking-hero-slide.jpg";
const heroBadge = "/lovable-uploads/ibk-badge-hero.jpg";

type Slide = {
  image: string;
  kicker: string;
  heading: string;
  sub: string;
  cta: { label: string; to: string; scrollId?: string };
  accent: string;
  ctaClass: string;
};

const slides: Slide[] = [
  {
    image: heroWelcomeIbk,
    kicker: "iBK Digital Tech",
    heading: "Welcome",
    sub: "Innovation & Technology — engineered by our team from Coast, Kenya, delivered worldwide.",
    cta: { label: "Explore services", to: "/", scrollId: "services" },
    accent: "bg-tech-blue",
    ctaClass: "bg-tech-blue text-white hover:bg-tech-blue/90",
  },
  {
    image: heroFounder,
    kicker: "Book a Service",
    heading: "Your Idea. Our Desk.",
    sub: "Reserve a build slot and let our engineers deliver it for you, end to end.",
    cta: { label: "Start a project", to: "/booking" },
    accent: "bg-tech-yellow",
    ctaClass: "bg-tech-yellow text-tech-navy hover:bg-white",
  },
  {
    image: heroAgreement,
    kicker: "Service Agreement",
    heading: "Clear Terms. Honest Work.",
    sub: "Scope, timelines, deliverables and ownership — all written in plain language before we start.",
    cta: { label: "View our terms", to: "/terms-of-service" },
    accent: "bg-tech-red",
    ctaClass: "bg-white text-tech-navy hover:bg-tech-yellow",
  },
  {
    image: heroBadge,
    kicker: "Our Portfolio",
    heading: "12+ Projects Shipped",
    sub: "Construction, e-commerce, streaming, fintech and healthcare — explore the work we've delivered.",
    cta: { label: "View all projects", to: "/store" },
    accent: "bg-tech-blue",
    ctaClass: "bg-tech-blue text-white hover:bg-tech-blue/90",
  },
];

const SLIDE_DURATION = 9000;

const WindowsHero = () => {
  const [active, setActive] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    setProgress(0);
    const start = Date.now();
    const tick = setInterval(() => {
      const p = Math.min((Date.now() - start) / SLIDE_DURATION, 1);
      setProgress(p);
      if (p >= 1) setActive((a) => (a + 1) % slides.length);
    }, 50);
    return () => clearInterval(tick);
  }, [active]);

  const slide = slides[active];

  const handleCta = (e: React.MouseEvent) => {
    e.preventDefault();
    const cta = slide.cta;
    if (cta.scrollId && location.pathname === "/") {
      document.getElementById(cta.scrollId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(cta.to);
    }
  };

  return (
    <section id="home" className="relative bg-[#eef2f7] dark:bg-background px-3 sm:px-6 lg:px-10 py-5 md:py-8">
      <div className="mx-auto max-w-6xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1626] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] overflow-hidden">
        {/* ===== Viewport with reverse-looping background ===== */}
        <div className="relative h-[52vh] sm:h-[56vh] md:h-[64vh] overflow-hidden bg-tech-navy">
          {slides.map((s, i) => (
            <div
              key={i}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                i === active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* doubled track sliding right-to-left, looping forever */}
              <div className={`absolute inset-y-0 left-0 flex w-[200%] ${i === active ? "hero-slide-rtl" : ""}`}>
                <img src={s.image} alt={s.heading} loading="lazy" className="w-1/2 h-full object-cover object-top" />
                <img src={s.image} alt="" aria-hidden className="w-1/2 h-full object-cover object-top" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
            </div>
          ))}

          <div className="absolute inset-0 z-20 flex items-center">
            <div className="px-6 md:px-12 max-w-2xl text-white">
              <div key={`k-${active}`} className="hero-rain-in inline-flex items-center gap-2 mb-4">
                <span className={`w-5 h-5 ${slide.accent}`} aria-hidden />
                <span className="font-poppins text-[11px] md:text-xs uppercase tracking-[0.3em] text-tech-yellow">
                  {slide.kicker}
                </span>
              </div>
              <h1
                key={`h-${active}`}
                className="hero-rain-in hero-rain-in-delay-1 font-syne text-3xl sm:text-4xl md:text-6xl font-black leading-[1.05] drop-shadow-lg"
              >
                {slide.heading}
              </h1>
              <p
                key={`s-${active}`}
                className="hero-rain-in hero-rain-in-delay-2 font-nunito text-sm md:text-lg mt-4 text-white/90 max-w-lg"
              >
                {slide.sub}
              </p>
              <a
                key={`c-${active}`}
                href={slide.cta.to}
                onClick={handleCta}
                className={`hero-rain-in hero-rain-in-delay-3 mt-7 inline-flex items-center justify-center px-8 py-3.5 text-sm md:text-base font-bold font-poppins transition-colors ${slide.ctaClass}`}
              >
                {slide.cta.label}
              </a>
            </div>
          </div>

          {/* Minimal controls */}
          <div className="absolute bottom-5 right-5 z-30 flex items-center gap-2">
            <button
              onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="w-9 h-9 border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-tech-navy transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActive((a) => (a + 1) % slides.length)}
              aria-label="Next slide"
              className="w-9 h-9 border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-tech-navy transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-7 left-6 md:left-12 z-30 flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={s.kicker}
                className={`h-1.5 transition-all ${i === active ? "w-10 bg-tech-yellow" : "w-4 bg-white/45 hover:bg-white/70"}`}
              />
            ))}
          </div>
        </div>

        {/* progress line */}
        <div className="h-[3px] bg-black/10 dark:bg-white/10">
          <div className="h-full bg-tech-blue transition-[width] duration-100" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </section>
  );
};

export default WindowsHero;
