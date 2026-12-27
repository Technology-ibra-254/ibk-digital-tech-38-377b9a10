import * as React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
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
    action: "/services",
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

// Windows 11-style washes, one per slide
const WASHES = [
  "linear-gradient(135deg, #cde8ff 0%, #8ec5fc 55%, #b7c6ff 100%)",
  "linear-gradient(135deg, #eadcff 0%, #c3a6fb 55%, #f4bfee 100%)",
  "linear-gradient(135deg, #d2f7ee 0%, #86dfcd 55%, #a8d8ff 100%)",
  "linear-gradient(135deg, #ffe9c7 0%, #ffbe8a 55%, #ff9f9f 100%)",
  "linear-gradient(135deg, #ffdcec 0%, #ffa6cb 55%, #d3b0ff 100%)",
];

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

  const side = [slides[(active + 1) % slides.length], slides[(active + 2) % slides.length]];

  return (
    <section className="w-full bg-background px-0 py-6 md:px-8 md:py-10">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-3">
        <div className="relative isolate overflow-hidden rounded-none md:rounded-2xl lg:col-span-2">
          <SlideGradients gradients={WASHES} active={active} />
          <div className="grid md:grid-cols-2">
            <div className="order-2 flex flex-col justify-center p-6 md:order-1 md:p-10">
              <p className="text-sm font-semibold text-foreground">iBK Digital Tech</p>
              <h1 key={`t-${active}`} className="mt-2 text-3xl md:text-[2.5rem] animate-fade-in">{s.title}</h1>
              <p key={`p-${active}`} className="mt-3 text-base text-foreground/80">{s.sub}</p>
              <div className="mt-6">
                <Button onClick={() => navigate(s.action)} className="h-10 rounded px-6 font-semibold">
                  {s.cta}
                </Button>
              </div>
            </div>
            <div className="relative order-1 overflow-hidden md:order-2 md:block md:min-h-[560px]">
              <div
                className="flex transition-transform duration-[1800ms] ease-[cubic-bezier(0.65,0,0.35,1)] md:h-full"
                style={{ transform: `translateX(-${active * 100}%)` }}
              >
                {slides.map((sl, i) => (
                  <div key={sl.image} className="w-full shrink-0 md:h-full">
                    <img
                      src={sl.image}
                      width={1280}
                      height={960}
                      alt={i === active ? sl.title : ""}
                      className="mx-auto block h-auto w-full object-contain bg-card md:h-full"
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 border-t border-border/60 py-3">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded" onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)} aria-label="Previous slide">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            {slides.map((sl, i) => (
               <Button variant="ghost" size="icon" key={sl.image} onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}`} aria-pressed={i === active}
                 className="h-7 w-7 rounded">
                 <span className={`h-2.5 w-2.5 rounded-full border border-foreground/60 ${i === active ? "bg-foreground" : ""}`} />
               </Button>
            ))}
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded" onClick={() => setActive((a) => (a + 1) % slides.length)} aria-label="Next slide">
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <div className="grid gap-4">
          {side.map((sl) => (
             <Button variant="ghost" key={sl.image} onClick={() => navigate(sl.action)}
               className="group flex h-auto items-stretch justify-start gap-0 whitespace-normal overflow-hidden rounded-2xl overflow-hidden border border-border bg-card p-0 text-left text-card-foreground hover:bg-muted">
               <img src={sl.image} alt="" width={1280} height={960} className="w-2/5 object-cover object-top" loading="lazy" />
              <div className="flex flex-col justify-center p-5">
                <h3 className="text-lg">{sl.title}</h3>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:underline">
                  {sl.cta} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
             </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MsHero;
