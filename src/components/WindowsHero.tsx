import * as React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Minus, Square, X, ChevronLeft, ChevronRight, Monitor } from "lucide-react";

const heroWelcome = "/lovable-uploads/booking-hero-slide.jpg";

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
    image: "/lovable-uploads/ibk-badge-hero.jpg",
    kicker: "iBK Digital Tech",
    heading: "Welcome",
    sub: "Innovation & Technology — engineered from Coast, Kenya, delivered worldwide.",
    cta: { label: "Explore services", to: "/", scrollId: "services" },
    accent: "bg-tech-blue",
    ctaClass: "bg-tech-blue text-white hover:bg-tech-blue/90",
  },
  {
    image: heroWelcome,
    kicker: "Book a Service",
    heading: "Your Idea. Our Desk.",
    sub: "Reserve a build slot and let iBK Digital Tech engineer it for you, end to end.",
    cta: { label: "Start a project", to: "/booking" },
    accent: "bg-tech-yellow",
    ctaClass: "bg-tech-yellow text-tech-navy hover:bg-white",
  },
  {
    image: "/lovable-uploads/booking-hero-slide.jpg",
    kicker: "Service Agreement",
    heading: "Clear Terms. Honest Work.",
    sub: "Scope, timelines, deliverables and ownership — all in plain language.",
    cta: { label: "View our terms", to: "/terms-of-service" },
    accent: "bg-tech-red",
    ctaClass: "bg-white text-tech-navy hover:bg-tech-yellow",
  },
  {
    image: "/lovable-uploads/ibk-badge-hero.jpg",
    kicker: "Our Portfolio",
    heading: "12+ Projects Shipped",
    sub: "Construction, e-commerce, streaming, fintech and healthcare — explore the work.",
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
    if (cta.scrollId) {
      if (location.pathname === "/") {
        document.getElementById(cta.scrollId)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(cta.to);
      }
    } else {
      navigate(cta.to);
    }
  };

  return (
    <section id="home" className="relative bg-[#eef2f7] dark:bg-background px-3 sm:px-6 lg:px-10 py-5 md:py-8">
      <div className="mx-auto max-w-6xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#0d1626] shadow-[0_20px_50px_-25px_rgba(0,0,0,0.6)]">
        {/* ===== Title bar ===== */}
        <div className="h-9 bg-[#f3f3f3] dark:bg-[#111c2e] border-b border-black/10 dark:border-white/10 flex items-center justify-between px-3">
          <div className="flex items-center gap-2 min-w-0">
            <Monitor className="h-3.5 w-3.5 text-tech-blue shrink-0" />
            <span className="text-[11px] font-poppins text-black/70 dark:text-white/70 truncate">
              iBK Digital Tech — {slide.kicker}
            </span>
          </div>
          <div className="flex items-center gap-3 text-black/50 dark:text-white/50">
            <Minus className="h-3 w-3" />
            <Square className="h-2.5 w-2.5" />
            <X className="h-3 w-3" />
          </div>
        </div>

        {/* ===== Viewport with reverse-looping background ===== */}
        <div className="relative h-[46vh] sm:h-[52vh] md:h-[62vh] overflow-hidden bg-tech-navy">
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
        </div>

        {/* ===== Taskbar ===== */}
        <div className="bg-[#f3f3f3] dark:bg-[#111c2e] border-t border-black/10 dark:border-white/10 px-3 py-2 flex items-center gap-3">
          <button
            onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="w-8 h-8 border border-black/20 dark:border-white/20 flex items-center justify-center text-black/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 flex items-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={s.kicker}
                className={`relative flex-1 h-8 px-2 border text-[10px] md:text-[11px] font-poppins truncate transition-colors ${
                  i === active
                    ? "border-tech-blue bg-tech-blue/10 text-tech-blue dark:text-white"
                    : "border-black/15 dark:border-white/15 text-black/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                <span className="hidden sm:inline">{s.kicker}</span>
                <span className="sm:hidden">{i + 1}</span>
                {i === active && (
                  <span
                    className="absolute left-0 bottom-0 h-[2px] bg-tech-blue"
                    style={{ width: `${progress * 100}%` }}
                  />
                )}
              </button>
            ))}
          </div>

          <button
            onClick={() => setActive((a) => (a + 1) % slides.length)}
            aria-label="Next slide"
            className="w-8 h-8 border border-black/20 dark:border-white/20 flex items-center justify-center text-black/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default WindowsHero;
