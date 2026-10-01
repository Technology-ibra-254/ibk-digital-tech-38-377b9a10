import * as React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

type Slide = {
  image: string;
  title: string;
  sub: string;
  cta: string;
  action: string;
};

const slides: Slide[] = [
  {
    image: "/lovable-uploads/website-development-hero.jpg",
    title: "Websites that win you clients",
    sub: "Mobile-first, fast and secure websites engineered from Coast, Kenya and delivered worldwide.",
    cta: "See services",
    action: "/services",
  },
  {
    image: "/lovable-uploads/booking-hero-slide.jpg",
    title: "Your idea. Our desk.",
    sub: "Reserve a build slot and let our engineers deliver your project end to end.",
    cta: "Book a service",
    action: "/booking",
  },
  {
    image: "/lovable-uploads/ecommerce-development-hero.jpg",
    title: "12+ projects shipped",
    sub: "School and college design, construction, e-commerce, streaming, fintech and healthcare — explore the work we have delivered.",
    cta: "View projects",
    action: "/store",
  },
  {
    image: "/lovable-uploads/agreement-hero-slide.jpg",
    title: "Clear terms. Honest work.",
    sub: "Scope, timelines, deliverables and ownership — written in plain language and signed before we start.",
    cta: "View our terms",
    action: "/terms-of-service",
  },
  {
    image: "/lovable-uploads/ibk-badge-hero.jpg",
    title: "The engineers behind the work",
    sub: "Led by K. Ibrahim — full-stack engineering and HCI design, backed by 24/7 support and a sub-10-minute response.",
    cta: "View our profile",
    action: "/profile",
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

  return (
    <section className="relative w-full overflow-hidden bg-background py-5 md:py-10">
      <div className="mx-auto w-full max-w-6xl bg-card border-y-8 border-tech-navy">
        <div className="flex gap-1.5 bg-tech-navy px-4 pt-3" aria-label={`Slide ${active + 1} of ${slides.length}`}>
          {slides.map((sl, i) => (
            <button
              key={sl.image}
              onClick={() => setActive(i)}
              aria-label={`Show slide ${i + 1}`}
              className="h-1 flex-1 bg-primary-foreground/30"
            >
              <span className={`block h-full transition-all duration-500 ${i === active ? "w-full bg-tech-red" : "w-0"}`} />
            </button>
          ))}
        </div>

        <header className="bg-card px-5 py-7 text-center md:px-10 md:py-9">
          <p className="font-poppins text-[clamp(3.3rem,10vw,7.5rem)] font-black uppercase leading-[0.78] text-tech-red">
            iBK
          </p>
          <p className="mt-4 font-poppins text-sm font-extrabold uppercase text-tech-navy md:text-xl">
            Digital Tech · Innovation &amp; Technology
          </p>
        </header>

        <div className="relative min-h-[420px] overflow-hidden border-t-8 border-tech-navy md:min-h-[570px]">
          {slides.map((sl, i) => (
            <img
              key={sl.image}
              src={sl.image}
              alt={i === active ? sl.title : ""}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-[1400ms] ease-in-out ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-tech-navy via-tech-navy/35 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 px-5 pb-32 pt-24 md:px-10 md:pb-36">
            <p className="mb-4 inline-block bg-tech-red px-4 py-2 font-poppins text-sm font-extrabold uppercase text-primary-foreground md:text-base">
              0{active + 1} / 0{slides.length}
            </p>
            <h1
              key={`t-${active}`}
              className="max-w-4xl font-poppins text-4xl font-black uppercase leading-[0.92] text-primary-foreground sm:text-5xl md:text-7xl"
            >
              {s.title}
            </h1>
          </div>

          <div className="absolute inset-x-4 bottom-0 z-10 translate-y-[58%] bg-tech-red px-5 py-5 md:inset-x-auto md:left-10 md:w-[72%] md:px-8 md:py-7">
            <p
              key={`p-${active}`}
              className="font-poppins text-lg font-extrabold leading-snug text-primary-foreground md:text-2xl"
            >
              {s.sub}
            </p>
          </div>
        </div>

        <div className="h-28 bg-card md:h-32" />

        <footer className="flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-4 md:px-8 md:py-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid shrink-0 grid-cols-2 gap-0.5" aria-hidden>
              <span className="h-2.5 w-2.5 bg-tech-red" />
              <span className="h-2.5 w-2.5 bg-tech-yellow" />
              <span className="h-2.5 w-2.5 bg-tech-blue" />
              <span className="h-2.5 w-2.5 bg-tech-navy" />
            </span>
            <span className="truncate font-poppins text-sm font-black uppercase text-tech-navy md:text-xl">iBK Digital Tech</span>
          </div>
          <Button
            onClick={() => navigate(s.action)}
            className="h-12 shrink-0 bg-tech-navy px-5 font-poppins text-sm font-black uppercase text-primary-foreground hover:bg-tech-navy/90 md:px-9 md:text-base"
          >
            {s.cta}
          </Button>
        </footer>

        <div className="flex items-center justify-between border-t border-border bg-card px-4 py-3 md:px-8">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="h-11 w-11 rounded-none border-tech-navy text-tech-navy"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className="h-11 w-11 rounded-none border-tech-navy text-tech-navy"
          >
            {playing ? <Pause className="w-5 h-5" strokeWidth={2.5} /> : <Play className="w-5 h-5" strokeWidth={2.5} />}
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setActive((a) => (a + 1) % slides.length)}
            aria-label="Next slide"
            className="h-11 w-11 rounded-none border-tech-navy text-tech-navy"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MsHero;
