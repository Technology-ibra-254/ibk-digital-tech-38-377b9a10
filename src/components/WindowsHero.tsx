import * as React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowRight as ArrowR, PlayCircle, UsersRound, Timer, ShieldCheck, LayoutGrid, Smartphone, Cloud, Shield } from "lucide-react";
import heroWelcomeIbk from "@/assets/hero-welcome-ibk.jpg";
import heroAgreement from "@/assets/hero-agreement.png";

const heroFounder = "/lovable-uploads/booking-hero-slide.jpg";
const heroBadge = "/lovable-uploads/ibk-badge-hero.jpg";

type Slide = {
  image: string;
  kicker: string;
  headingTop: string;
  headingBottom: string;
  sub: string;
  cta: { label: string; to: string; scrollId?: string };
  secondary: { label: string; to: string; scrollId?: string };
};

const slides: Slide[] = [
  {
    image: heroFounder,
    kicker: "Book a Service",
    headingTop: "Your Idea.",
    headingBottom: "Our Desk.",
    sub: "Reserve a build slot and let our engineers deliver it for you, end to end.",
    cta: { label: "Start a project", to: "/booking" },
    secondary: { label: "How it works", to: "/", scrollId: "services" },
  },
  {
    image: heroWelcomeIbk,
    kicker: "iBK Digital Tech",
    headingTop: "Innovation &",
    headingBottom: "Technology.",
    sub: "Websites, mobile apps, branding and tech support — engineered from Coast, Kenya, delivered worldwide.",
    cta: { label: "Explore services", to: "/", scrollId: "services" },
    secondary: { label: "View projects", to: "/store" },
  },
  {
    image: heroAgreement,
    kicker: "Service Agreement",
    headingTop: "Clear Terms.",
    headingBottom: "Honest Work.",
    sub: "Scope, timelines, deliverables and ownership — all written in plain language before we start.",
    cta: { label: "View our terms", to: "/terms-of-service" },
    secondary: { label: "Talk to us", to: "/booking" },
  },
  {
    image: heroBadge,
    kicker: "Our Portfolio",
    headingTop: "12+ Projects",
    headingBottom: "Shipped.",
    sub: "Construction, e-commerce, streaming, fintech and healthcare — explore the work we've delivered.",
    cta: { label: "View all projects", to: "/store" },
    secondary: { label: "Start a project", to: "/booking" },
  },
];

const trust = [
  { icon: UsersRound, title: "Expert Engineers", sub: "Skilled & Verified" },
  { icon: Timer, title: "On-Time Delivery", sub: "We respect deadlines" },
  { icon: ShieldCheck, title: "Secure & Reliable", sub: "Your data is safe" },
];

const pillars = [
  { icon: LayoutGrid, title: "Custom Solutions", sub: "Tailored software and web solutions to fit your business." },
  { icon: Smartphone, title: "Mobile Development", sub: "High performance mobile apps for Android and iOS." },
  { icon: Cloud, title: "Cloud & DevOps", sub: "Scalable, secure and reliable cloud infrastructure." },
  { icon: Shield, title: "Support & Maintenance", sub: "We stay with you even after delivery. Always available." },
];

const SLIDE_DURATION = 9000;

const WindowsHero = () => {
  const [active, setActive] = React.useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), SLIDE_DURATION);
    return () => clearTimeout(t);
  }, [active]);

  const slide = slides[active];

  const go = (e: React.MouseEvent, cta: { to: string; scrollId?: string }) => {
    e.preventDefault();
    if (cta.scrollId && location.pathname === "/") {
      document.getElementById(cta.scrollId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(cta.to);
    }
  };

  return (
    <section id="home" className="relative bg-[#f4f7fb] dark:bg-background px-3 sm:px-5 lg:px-8 pt-4 pb-24 md:pb-28">
      <div className="mx-auto max-w-6xl">
        {/* ===== Hero card ===== */}
        <div className="relative rounded-[22px] overflow-hidden bg-[#0a1628] min-h-[560px] md:min-h-[620px]">
          {slides.map((s, i) => (
            <div
              key={i}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
            >
              <img src={s.image} alt={s.headingTop} loading="lazy" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050d1a] via-[#050d1a]/85 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/70 via-transparent to-transparent" />
            </div>
          ))}

          {/* content */}
          <div className="relative z-10 px-6 sm:px-10 md:px-14 pt-14 md:pt-20 pb-40 md:pb-44 max-w-2xl text-white">
            <div key={`k-${active}`} className="inline-flex items-center gap-3 mb-6">
              <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
                <span className="w-2.5 h-2.5 bg-tech-blue rounded-[2px]" />
                <span className="w-2.5 h-2.5 bg-tech-blue rounded-[2px]" />
                <span className="w-2.5 h-2.5 bg-tech-blue rounded-[2px]" />
                <span className="w-2.5 h-2.5 bg-tech-blue rounded-[2px]" />
              </span>
              <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-poppins text-[11px] font-semibold uppercase tracking-[0.18em]">
                {slide.kicker}
              </span>
            </div>

            <h1 key={`h-${active}`} className="font-syne text-4xl sm:text-5xl md:text-6xl font-black leading-[1.02] tracking-tight">
              {slide.headingTop}
              <br />
              {slide.headingBottom}
              <span className="text-tech-blue">.</span>
            </h1>

            <p key={`s-${active}`} className="font-nunito text-base md:text-lg mt-6 text-white/80 max-w-md leading-relaxed">
              {slide.sub}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={slide.cta.to}
                onClick={(e) => go(e, slide.cta)}
                className="inline-flex items-center gap-3 rounded-xl bg-tech-blue px-7 py-4 font-poppins text-sm md:text-base font-semibold text-white hover:bg-tech-blue/90 transition-colors"
              >
                {slide.cta.label}
                <ArrowR className="w-4 h-4" />
              </a>
              <a
                href={slide.secondary.to}
                onClick={(e) => go(e, slide.secondary)}
                className="inline-flex items-center gap-3 rounded-xl border border-white/25 px-7 py-4 font-poppins text-sm md:text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                {slide.secondary.label}
              </a>
            </div>

            {/* trust row */}
            <div className="mt-12 border-t border-white/15 pt-6 flex flex-wrap gap-x-10 gap-y-5">
              {trust.map((t) => (
                <div key={t.title} className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center">
                    <t.icon className="w-4 h-4 text-white" />
                  </span>
                  <span>
                    <span className="block font-poppins text-sm font-semibold text-white">{t.title}</span>
                    <span className="block font-nunito text-xs text-white/70">{t.sub}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* arrows */}
          <div className="absolute bottom-1/2 right-5 md:right-8 z-20 flex items-center gap-3 translate-y-1/2 md:translate-y-0 md:bottom-44">
            <button
              onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="w-11 h-11 rounded-lg border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-tech-navy transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActive((a) => (a + 1) % slides.length)}
              aria-label="Next slide"
              className="w-11 h-11 rounded-lg border border-white/30 bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-tech-navy transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ===== Overlapping pillars card ===== */}
        <div className="relative z-20 -mt-24 md:-mt-28 mx-3 sm:mx-8 md:mx-12 rounded-[20px] bg-white dark:bg-[#0f172a] border border-black/5 dark:border-white/10 shadow-[0_30px_60px_-35px_rgba(2,12,30,0.45)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/5 dark:divide-white/10">
            {pillars.map((p) => (
              <div key={p.title} className="px-6 py-8 text-center">
                <span className="mx-auto mb-4 flex w-12 h-12 items-center justify-center rounded-xl bg-tech-blue/10">
                  <p.icon className="w-5 h-5 text-tech-blue" />
                </span>
                <h3 className="font-poppins text-sm font-bold text-tech-navy dark:text-white">{p.title}</h3>
                <p className="mt-2 font-nunito text-sm leading-relaxed text-tech-navy/60 dark:text-white/60">{p.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WindowsHero;
