import * as React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import SlideGradients from "@/components/SlideGradients";
import { Button } from "@/components/ui/button";
import webWorkspace from "@/assets/hero-digital-presence.jpg";
import projectPlanning from "@/assets/hero-booking-service.jpg";
import digitalProjects from "@/assets/hero-tech-projects.jpg";
import serviceAgreement from "@/assets/hero-agreement-poster.jpg";
import founderPhoto from "@/assets/hero-expert-dev.jpg";

type Slide = {
  image: string;
  title: string;
  sub: string;
  cta: string;
  action: string;
};

const slides: Slide[] = [
  {
    image: webWorkspace,
    title: "Websites that win you clients",
    sub: "Mobile-first, fast and secure websites engineered from Coast, Kenya and delivered worldwide.",
    cta: "See services",
    action: "/#services",
  },
  {
    image: projectPlanning,
    title: "Your idea. Our desk.",
    sub: "Reserve a build slot and let our engineers deliver your project end to end.",
    cta: "Book a service",
    action: "/booking",
  },
  {
    image: digitalProjects,
    title: "12+ projects shipped",
    sub: "School and college design, construction, e-commerce, streaming, fintech and healthcare — explore the work we have delivered.",
    cta: "View projects",
    action: "/store",
  },
  {
    image: serviceAgreement,
    title: "Clear terms. Honest work.",
    sub: "Scope, timelines, deliverables and ownership — written in plain language and signed before we start.",
    cta: "View our terms",
    action: "/terms-of-service",
  },
  {
    image: founderPhoto,
    title: "The engineers behind the work",
    sub: "Led by K. Ibrahim — full-stack engineering and HCI design, backed by 24/7 support and a sub-10-minute response.",
    cta: "View our profile",
    action: "/profile",
  },
];

const DURATION = 7000;

// Backdrop behind the card and the card tint, one pair per slide
const BACKDROPS = [
  "linear-gradient(180deg, #ab92f7 0%, #7fb4fa 100%)",
  "linear-gradient(180deg, #6fc3f7 0%, #7fe0cf 100%)",
  "linear-gradient(180deg, #7f9cf7 0%, #b79cf8 100%)",
  "linear-gradient(180deg, #ffb487 0%, #f79bb4 100%)",
  "linear-gradient(180deg, #f59ac8 0%, #a99cf7 100%)",
];
const TINTS = ["#ebf5fe", "#e9f9f6", "#f0eefe", "#fff2e8", "#fdeef6"];

const MsHero = () => {
  const navigate = useNavigate();
  const [active, setActive] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const touchX = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [active, playing]);

  const step = (d: number) => setActive((a) => (a + d + slides.length) % slides.length);
  const control = "flex h-10 w-10 items-center justify-center rounded-full text-[#111] hover:bg-white/40";

  return (
    <section className="relative isolate w-full px-4 pb-5 pt-4 md:px-8 md:pt-8" aria-roledescription="carousel">
      <SlideGradients gradients={BACKDROPS} active={active} />

      <div
        className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl shadow-sm"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {/* Slides share one grid cell, so the card keeps the same height */}
        {slides.map((s, i) => {
          const Title = i === 0 ? "h1" : "h2";
          return (
            <article
              key={s.image}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 flex flex-col transition-[opacity,visibility] duration-700 md:grid md:grid-cols-2 ${
                i === active ? "visible opacity-100" : "invisible opacity-0"
              }`}
              style={{ backgroundColor: TINTS[i] }}
            >
              <div className="relative md:order-2">
                <img
                  src={s.image}
                  alt=""
                  width={1254}
                  height={1254}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="aspect-square w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="hero-fade pointer-events-none absolute inset-x-0 bottom-0 h-10 md:inset-y-0 md:right-auto md:h-auto md:w-14"
                  style={{ "--tint": TINTS[i] } as React.CSSProperties}
                />
              </div>
              <div className={`${i === active ? "slide-text " : ""}flex flex-1 flex-col px-6 pb-10 pt-4 text-[#111] md:order-1 md:justify-center md:p-12`}>
                <Title className="text-[1.75rem] !leading-tight md:text-[2.75rem]">{s.title}</Title>
                <p className="mt-4 text-base leading-relaxed md:text-lg">{s.sub}</p>
                <div className="mt-7">
                  <Button onClick={() => navigate(s.action)} className="h-12 rounded-md px-6 text-base font-semibold">
                    {s.cta}
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-1">
        <button className={control} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#111]">
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </span>
        </button>
        <button className={control} onClick={() => step(-1)} aria-label="Previous slide">
          <ChevronLeft className="h-8 w-8" strokeWidth={1.25} />
        </button>
        {slides.map((s, i) => (
          <button key={s.image} className="flex h-10 w-7 items-center justify-center" onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}`} aria-pressed={i === active}>
            <span className={`h-3 w-3 rounded-full border-[1.5px] border-[#111] ${i === active ? "bg-[#111]" : ""}`} />
          </button>
        ))}
        <button className={control} onClick={() => step(1)} aria-label="Next slide">
          <ChevronRight className="h-8 w-8" strokeWidth={1.25} />
        </button>
      </div>
    </section>
  );
};

export default MsHero;
