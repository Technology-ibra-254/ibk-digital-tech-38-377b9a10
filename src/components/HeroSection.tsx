import * as React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg1 from "@/assets/ibk-hero-shot-1.png";
import heroImg2 from "@/assets/ibk-hero-shot-2.png";
import heroImg3 from "@/assets/ibk-hero-shot-3.jpg";
import heroFounder from "@/assets/hero-founder.jpg";
import HeroProjectsCollage from "./HeroProjectsCollage";

type ImageOverlay = {
  kicker: string;
  heading: string;
  sub: string;
  fontClass?: string;
};

type Slide = {
  image?: string;
  custom?: React.ReactNode;
  imageOverlay?: ImageOverlay;
  eyebrow: string;
  title: string;
  description: string;
  cta: { label: string; to: string };
  panelClass: string; // bottom panel background
  textClass: string; // text color on panel
  ctaClass: string;
};

const slides: Slide[] = [
  {
    image: heroFounder,
    imageOverlay: {
      kicker: "Meet the Founder · K. Ibrahim",
      heading: "Heads down. Code up.",
      sub: "Full-stack engineer & HCI specialist building software that performs — from Coast, Kenya.",
      fontClass: "font-syne",
    },
    eyebrow: "The Founder",
    title: "K. Ibrahim — Full-stack Engineer",
    description:
      "Founder of iBK Digital Tech. Crafting brands, websites and apps with a relentless focus on performance and human-centered design.",
    cta: { label: "View profile", to: "/profile" },
    panelClass: "bg-[#0a1628] text-white",
    textClass: "text-white",
    ctaClass: "bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90",
  },
  {
    image: heroImg3,
    imageOverlay: {
      kicker: "Always On · Coast, Kenya",
      heading: "Engineering you can call at 3 AM.",
      sub: "Real engineers, real response times — under 10 minutes, day or night.",
      fontClass: "font-syne",
    },
    eyebrow: "24/7 Tech Support",
    title: "Real engineers. Under 10 minute response.",
    description:
      "From debugging to deployment, our team is on standby around the clock. Get expert hands on your stack whenever you need them.",
    cta: { label: "Get support", to: "/contact" },
    panelClass: "bg-[#0a1628] text-white",
    textClass: "text-white",
    ctaClass: "bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90",
  },
  {
    image: heroImg2,
    eyebrow: "Start a project",
    title: "Up to 30% off your first website build",
    description:
      "Launch a fast, modern, SEO-ready website with our starter package. Includes hosting setup, custom design, and 1 month of free support.",
    cta: { label: "Start a project", to: "/booking" },
    panelClass: "bg-tech-navy text-white",
    textClass: "text-white",
    ctaClass: "bg-tech-blue text-white hover:bg-tech-blue/90",
  },
  {
    image: heroImg1,
    imageOverlay: {
      kicker: "Karibu · Welcome",
      heading: "Hello, we're iBK Digital Tech.",
      sub: "Brands, websites and apps engineered to perform — from Coast, Kenya to the world.",
      fontClass: "font-syne",
    },
    eyebrow: "iBK Digital Tech",
    title: "Build a brand that performs from day one",
    description:
      "Custom websites, mobile apps, and brand identity engineered to grow your business — designed in Coast, Kenya, delivered worldwide.",
    cta: { label: "Explore services", to: "/services" },
    panelClass: "bg-[#dbe6f3] text-tech-navy",
    textClass: "text-tech-navy",
    ctaClass: "bg-tech-blue text-white hover:bg-tech-blue/90",
  },
  {
    custom: <HeroProjectsCollage />,
    eyebrow: "Our Portfolio",
    title: "12+ projects shipped across industries",
    description:
      "From construction and e-commerce to streaming, fintech and healthcare — explore the full collection of work we've delivered.",
    cta: { label: "View all projects", to: "/store" },
    panelClass: "bg-tech-red text-white",
    textClass: "text-white",
    ctaClass: "bg-white text-tech-red hover:bg-tech-yellow hover:text-tech-navy",
  },
  {
    custom: (
      <div className="relative w-full h-full bg-gradient-to-br from-tech-navy via-[#0a1628] to-tech-blue overflow-hidden">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, hsl(var(--tech-yellow)), transparent 45%), radial-gradient(circle at 80% 70%, hsl(var(--tech-red)), transparent 45%)' }}
        />
        <div className="relative h-full flex items-center justify-center px-6">
          <div className="text-center max-w-2xl">
            <img src="/lovable-uploads/051699b6-abfd-4bab-9db9-29644e06a8af.png" alt="K. Ibrahim, Founder"
              className="w-28 h-28 md:w-36 md:h-36 mx-auto rounded-2xl object-cover ring-4 ring-tech-yellow shadow-2xl mb-4" />
            <div className="font-poppins text-xs md:text-sm uppercase tracking-[0.3em] text-tech-yellow mb-2">The Foundation</div>
            <div className="font-syne text-2xl md:text-4xl font-black text-white leading-tight">K. Ibrahim</div>
            <div className="font-nunito text-sm md:text-base text-white/80 mt-1">Founder · iBK Digital Tech</div>
          </div>
        </div>
      </div>
    ),
    eyebrow: "Meet the Founder",
    title: "The vision behind iBK Digital Tech",
    description:
      "Engineered by K. Ibrahim — a full-stack engineer and HCI specialist building digital products from the coast of Kenya to the world.",
    cta: { label: "View founder profile", to: "/profile" },
    panelClass: "bg-tech-yellow text-tech-navy",
    textClass: "text-tech-navy",
    ctaClass: "bg-tech-navy text-white hover:bg-tech-red",
  },
];

const SLIDE_DURATION = 8000;

const HeroSection = () => {
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (paused) return;
    setProgress(0);
    const start = Date.now();
    const tick = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(elapsed / SLIDE_DURATION, 1);
      setProgress(p);
      if (p >= 1) {
        setActive((a) => (a + 1) % slides.length);
      }
    }, 50);
    return () => clearInterval(tick);
  }, [active, paused]);

  const goPrev = () => {
    setActive((a) => (a - 1 + slides.length) % slides.length);
  };
  const goNext = () => {
    setActive((a) => (a + 1) % slides.length);
  };

  const slide = slides[active];

  return (
    <section id="home" className="relative bg-white dark:bg-background">
      <div className="relative">
        {/* ===== Image area ===== */}
        <div className="relative w-full h-[42vh] sm:h-[48vh] md:h-[58vh] overflow-hidden bg-tech-navy">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === active ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {s.custom ? (
                s.custom
              ) : (
                <>
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center top' }}
                  />
                  {/* Bottom gradient overlay for smooth blend into panel */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none" />
                  {/* Left-to-center text overlay */}
                  {s.imageOverlay && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent pointer-events-none" />
                      <div className="absolute inset-0 flex items-center">
                        <div className="container mx-auto px-6 md:px-10 lg:px-16 max-w-5xl">
                          <div className="max-w-xl text-left text-white">
                            <div className="font-poppins text-[11px] md:text-xs uppercase tracking-[0.3em] text-tech-yellow mb-3">
                              {s.imageOverlay.kicker}
                            </div>
                            <h2 className={`${s.imageOverlay.fontClass ?? 'font-syne'} text-2xl sm:text-3xl md:text-5xl font-black leading-[1.05] drop-shadow-lg`}>
                              {s.imageOverlay.heading}
                            </h2>
                            <p className="font-nunito text-sm md:text-base mt-3 text-white/90 max-w-md drop-shadow">
                              {s.imageOverlay.sub}
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        {/* ===== Bottom panel ===== */}
        <div className={`relative ${slide.panelClass} transition-colors duration-500`}>
          <div className="container mx-auto px-6 md:px-10 lg:px-16 py-10 md:py-14 lg:py-16 max-w-5xl">
            <div className="flex items-center gap-3 mb-4">
              <span className={`inline-block w-6 h-6 ${active === 0 ? 'bg-tech-blue' : active === 1 ? 'bg-tech-yellow' : active === 2 ? 'bg-tech-red' : active === 3 ? 'bg-tech-yellow' : 'bg-tech-red'}`} aria-hidden />
              <span className={`text-sm md:text-base font-bold uppercase tracking-wider font-poppins ${slide.textClass}`}>
                {slide.eyebrow}
              </span>
            </div>

            <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight font-syne mb-5 ${slide.textClass}`}>
              {slide.title}
            </h1>

            <p className={`text-base md:text-lg lg:text-xl leading-relaxed font-nunito font-medium mb-8 max-w-3xl ${slide.textClass} opacity-90`}>
              {slide.description}
            </p>

            <Link
              to={slide.cta.to}
              className={`inline-flex items-center justify-center w-full md:w-auto md:min-w-[280px] px-8 py-4 text-base md:text-lg font-bold font-poppins transition-colors ${slide.ctaClass}`}
            >
              {slide.cta.label}
            </Link>
          </div>

          {/* ===== Carousel controls ===== */}
          <div className="container mx-auto px-6 md:px-10 lg:px-16 max-w-5xl pb-8">
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={goPrev}
                aria-label="Previous slide"
                className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-colors ${
                  slide.panelClass.includes('navy') || slide.panelClass.includes('0a1628')
                    ? 'border-white/40 text-white hover:bg-white/10'
                    : 'border-tech-navy/40 text-tech-navy hover:bg-tech-navy/10'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Progress segments */}
              <div className="flex-1 flex items-center justify-center gap-2 max-w-xs">
                {slides.map((_, i) => (
                  <div
                    key={i}
                    className={`h-[3px] flex-1 max-w-[60px] overflow-hidden ${
                      slide.panelClass.includes('navy') || slide.panelClass.includes('0a1628')
                        ? 'bg-white/20'
                        : 'bg-tech-navy/20'
                    }`}
                  >
                    <div
                      className={`h-full transition-all ${
                        slide.panelClass.includes('navy') || slide.panelClass.includes('0a1628')
                          ? 'bg-white'
                          : 'bg-tech-navy'
                      }`}
                      style={{
                        width:
                          i < active ? '100%' : i === active ? `${progress * 100}%` : '0%',
                      }}
                    />
                  </div>
                ))}

                <button
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                  className={`ml-2 w-10 h-10 border-2 flex items-center justify-center transition-colors ${
                    slide.panelClass.includes('navy') || slide.panelClass.includes('0a1628')
                      ? 'border-white/40 text-white hover:bg-white/10'
                      : 'border-tech-navy/40 text-tech-navy hover:bg-tech-navy/10'
                  }`}
                >
                  {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
              </div>

              <button
                onClick={goNext}
                aria-label="Next slide"
                className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-colors ${
                  slide.panelClass.includes('navy') || slide.panelClass.includes('0a1628')
                    ? 'border-white/40 text-white hover:bg-white/10'
                    : 'border-tech-navy/40 text-tech-navy hover:bg-tech-navy/10'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
