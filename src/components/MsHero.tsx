import * as React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

type Slide = {
  image: string;
  title: string;
  sub: string;
  cta: string;
  action: string;
  panel: string;
};

const slides: Slide[] = [
  {
    image: "/lovable-uploads/website-development-hero.jpg",
    title: "Websites that win you clients",
    sub: "Mobile-first, fast and secure websites engineered from Coast, Kenya and delivered worldwide.",
    cta: "See services",
    action: "/services",
    panel: "from-[#eaf1fb] to-[#cfe0f5] dark:from-[#0d1a2c] dark:to-[#0a1424]",
  },
  {
    image: "/lovable-uploads/booking-hero-slide.jpg",
    title: "Your idea. Our desk.",
    sub: "Reserve a build slot and let our engineers deliver your project end to end.",
    cta: "Book a service",
    action: "/booking",
    panel: "from-[#0a2540] to-[#04101d] dark:from-[#08192b] dark:to-[#030b14]",
  },
  {
    image: "/lovable-uploads/ecommerce-development-hero.jpg",
    title: "12+ projects shipped",
    sub: "School and college design, construction, e-commerce, streaming, fintech and healthcare — explore the work we have delivered.",
    cta: "View projects",
    action: "/store",
    panel: "from-[#f6e9e9] to-[#e7c9c9] dark:from-[#2a0f10] dark:to-[#160708]",
  },
  {
    image: "/lovable-uploads/agreement-hero-slide.jpg",
    title: "Clear terms. Honest work.",
    sub: "Scope, timelines, deliverables and ownership — written in plain language and signed before we start.",
    cta: "View our terms",
    action: "/terms-of-service",
    panel: "from-[#eef3ea] to-[#d5e2cd] dark:from-[#101a0f] dark:to-[#070d07]",
  },
  {
    image: "/lovable-uploads/ibk-badge-hero.jpg",
    title: "The engineers behind the work",
    sub: "Led by K. Ibrahim — full-stack engineering and HCI design, backed by 24/7 support and a sub-10-minute response.",
    cta: "View our profile",
    action: "/profile",
    panel: "from-[#f4efe4] to-[#e2d6bd] dark:from-[#1c1608] dark:to-[#0d0a04]",
  },
];

const DURATION = 7000;

const MsHero = () => {
  const navigate = useNavigate();
  const [active, setActive] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);

  React.useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [active, playing]);

  const s = slides[active];
  const dark = active === 1;

  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-[#050b14]">
      {/* Image stage */}
      <div className="relative h-[38vh] min-h-[220px] md:h-[46vh] overflow-hidden">
        {slides.map((sl, i) => (
          <img
            key={sl.image}
            src={sl.image}
            alt={i === active ? sl.title : ""}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-[1400ms] ease-in-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      {/* Copy panel */}
      <div className={`bg-gradient-to-br ${s.panel} transition-colors duration-700`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-10 lg:px-16 py-10 md:py-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
              <span className="w-3 h-3 bg-tech-red" />
              <span className="w-3 h-3 bg-tech-yellow" />
              <span className="w-3 h-3 bg-tech-blue" />
              <span className="w-3 h-3 bg-tech-navy" />
            </span>
            <span
              className={`font-poppins text-lg md:text-xl font-semibold ${
                dark ? "text-white" : "text-[#0a1628] dark:text-white"
              }`}
            >
              iBK Digital Tech
            </span>
          </div>

          <h2
            key={`t-${active}`}
            className={`font-syne text-3xl md:text-5xl font-black tracking-tight leading-[1.05] max-w-3xl ${
              dark ? "text-white" : "text-[#0a1628] dark:text-white"
            }`}
          >
            {s.title}
          </h2>
          <p
            key={`p-${active}`}
            className={`font-nunito text-base md:text-lg mt-4 max-w-2xl leading-relaxed ${
              dark ? "text-white/80" : "text-[#0a1628]/75 dark:text-white/75"
            }`}
          >
            {s.sub}
          </p>

          <button
            onClick={() => navigate(s.action)}
            className="mt-8 w-full sm:w-auto sm:min-w-[320px] inline-flex items-center justify-center bg-tech-red px-10 py-4 font-poppins text-sm md:text-base font-semibold text-white hover:opacity-90 transition-opacity"
          >
            {s.cta}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-[#050b14] border-b border-black/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-10 lg:px-16 py-4 flex items-center justify-between">
          <button
            onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="w-11 h-11 border border-black/25 dark:border-white/30 flex items-center justify-center text-[#0a1628] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {slides.map((sl, i) => (
                <button
                  key={sl.image}
                  onClick={() => setActive(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-[3px] w-7 transition-colors ${
                    i === active ? "bg-tech-red" : "bg-black/20 dark:bg-white/25"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="w-11 h-11 border border-black/25 dark:border-white/30 flex items-center justify-center text-[#0a1628] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              {playing ? <Pause className="w-5 h-5" strokeWidth={2.5} /> : <Play className="w-5 h-5" strokeWidth={2.5} />}
            </button>
          </div>

          <button
            onClick={() => setActive((a) => (a + 1) % slides.length)}
            aria-label="Next slide"
            className="w-11 h-11 border border-black/25 dark:border-white/30 flex items-center justify-center text-[#0a1628] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default MsHero;
