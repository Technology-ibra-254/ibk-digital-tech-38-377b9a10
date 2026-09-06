import * as React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight, UsersRound, Timer, ShieldCheck, ChevronDown,
  Globe, Smartphone, Palette, Wrench, Star, Phone, Mail, MapPin,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const trust = [
  { icon: UsersRound, title: "Expert Engineers", color: "text-tech-red" },
  { icon: Timer, title: "On-Time Delivery", color: "text-tech-yellow" },
  { icon: ShieldCheck, title: "Secure & Reliable", color: "text-white" },
];

const services = [
  {
    icon: Globe,
    title: "Web Development",
    desc: "Fast, secure, SEO-ready websites — personal brands, business sites and e-commerce.",
    bar: "bg-tech-red",
    path: "/service/personal-brand-website",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "Android and cross-platform apps designed around real users, built to ship.",
    bar: "bg-tech-yellow",
    path: "/service/mobile-app-development",
  },
  {
    icon: Palette,
    title: "Branding & Design",
    desc: "Logos, brand identities and graphics that make your business unforgettable.",
    bar: "bg-tech-navy",
    path: "/service/business-logo-branding",
  },
  {
    icon: Wrench,
    title: "Tech Support",
    desc: "24/7 online IT services — setup, recovery, maintenance and guidance.",
    bar: "bg-tech-red",
    path: "/service/online-it-services",
  },
];

const stats = [
  { value: "12+", label: "Projects shipped", color: "text-tech-red" },
  { value: "24/7", label: "Tech support", color: "text-tech-yellow" },
  { value: "<10 min", label: "Response time", color: "text-white" },
  { value: "100%", label: "Client focus", color: "text-white" },
];

const testimonials = [
  {
    quote: "iBK Digital Tech delivered our company website ahead of schedule. Professional, responsive and the quality is outstanding.",
    name: "LecQay Ventures",
    role: "Construction, Kenya",
  },
  {
    quote: "From the logo to the full brand identity, everything felt considered. Our clients noticed the difference immediately.",
    name: "BazePlay",
    role: "Entertainment platform",
  },
];

const Landing = () => {
  const navigate = useNavigate();

  // Landing-only scroll reveal
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("landing-visible");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".landing-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const enter = () => navigate("/home");

  return (
    <main className="bg-white text-[#0a1628]">
      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex flex-col overflow-hidden text-white">
        <div className="absolute inset-0">
          <img
            src="/lovable-uploads/welcome-hero.jpg"
            alt="K. Ibrahim of iBK Digital Tech holding a laptop at the iBK Digital Tech offices"
            className="absolute inset-0 w-full h-full object-cover object-top md:h-[125%] md:-translate-y-[14%]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-[#0a1628]/70" />
          <div className="absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-[#0a1628] via-[#0a1628]/50 to-transparent" />
        </div>

        {/* Tri-colour brand tab bar */}
        <div className="relative z-10 flex justify-center pt-6 px-6">
          <div className="flex items-center gap-0 border border-white/15 bg-[#0a1628]/80">
            <button
              onClick={() => document.getElementById("landing-services")?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 sm:px-6 py-2.5 font-poppins text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em] bg-tech-red text-white hover:opacity-90 transition-opacity"
            >
              Services
            </button>
            <button
              onClick={() => document.getElementById("landing-work")?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 sm:px-6 py-2.5 font-poppins text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em] bg-tech-yellow text-[#0a1628] hover:opacity-90 transition-opacity"
            >
              Work
            </button>
            <button
              onClick={() => document.getElementById("landing-contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-4 sm:px-6 py-2.5 font-poppins text-[11px] sm:text-xs font-bold uppercase tracking-[0.15em] bg-tech-navy text-white hover:opacity-90 transition-opacity"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Copy overlaid at the bottom */}
        <div className="relative z-10 mt-auto">
          <div className="px-6 sm:px-10 lg:px-16 pb-10 md:pb-14 max-w-6xl mx-auto w-full">
            <p className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-tech-red mb-3 md:mb-4 flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-tech-red" />
              Welcome to
            </p>
            <h1 className="font-syne text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight text-white max-w-[16ch]">
              iBK Digital Tech
            </h1>

            <p className="font-nunito text-lg sm:text-xl md:text-2xl mt-3 font-semibold text-white max-w-[22ch] sm:max-w-2xl leading-snug">
              Websites, mobile apps, branding and tech support
            </p>
            <div className="flex items-center gap-1 my-3">
              <span className="w-8 h-1 bg-tech-red" />
              <span className="w-8 h-1 bg-tech-yellow" />
              <span className="w-8 h-1 bg-tech-navy" />
            </div>
            <p className="font-nunito text-sm sm:text-base text-white/80 max-w-2xl">
              Engineered from the Coast of Kenya, delivered worldwide.
            </p>

            <div className="mt-6 md:mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4 max-w-md sm:max-w-none">
              <button
                onClick={enter}
                className="sm:w-[16rem] inline-flex items-center justify-center gap-3 bg-tech-red px-8 py-4 font-poppins text-base font-bold text-white hover:opacity-90 transition-opacity"
              >
                Explore Our Services
                <ArrowRight className="w-5 h-5" strokeWidth={2.75} />
              </button>
              <button
                onClick={() => navigate("/booking")}
                className="sm:w-[16rem] inline-flex items-center justify-center border-2 border-white px-8 py-4 font-poppins text-base font-bold text-white hover:bg-white hover:text-[#0a1628] transition-colors"
              >
                Start a Project
              </button>
            </div>

            <div className="mt-6 md:mt-8 bg-white/5 border border-white/10 px-4 py-4 grid grid-cols-3 max-w-lg">
              {trust.map((t, i) => (
                <div
                  key={t.title}
                  className={`flex flex-col items-center gap-2 text-center ${
                    i > 0 ? "border-l border-white/15" : ""
                  }`}
                >
                  <t.icon className={`w-6 h-6 ${t.color} shrink-0`} strokeWidth={2.75} />
                  <span className="font-poppins text-xs font-bold text-white leading-tight">{t.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 md:mt-8 flex justify-center">
              <button
                onClick={() => document.getElementById("landing-services")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-[0.25em] text-white/80 hover:text-white transition-colors"
              >
                Scroll to explore
                <ChevronDown className="w-4 h-4 animate-bounce" strokeWidth={2.75} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="landing-services" className="py-16 md:py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="landing-reveal">
            <p className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-tech-red mb-3 flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-tech-red" />
              What we do
            </p>
            <h2 className="font-syne text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-[18ch]">
              Digital services that move your business forward
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0a1628]/10 border border-[#0a1628]/10">
            {services.map((s) => (
              <button
                key={s.title}
                onClick={() => navigate(s.path)}
                className="landing-reveal group relative bg-white p-6 text-left hover:bg-[#f8fafc] transition-colors"
              >
                <span className={`absolute top-0 left-0 w-full h-1 ${s.bar}`} />
                <s.icon className="w-8 h-8 text-[#0a1628]" strokeWidth={2} />
                <h3 className="font-poppins text-base font-bold mt-4 text-[#0a1628] group-hover:text-tech-red transition-colors">
                  {s.title}
                </h3>
                <p className="font-nunito text-sm text-[#0a1628]/70 mt-2 leading-relaxed">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-wider text-[#0a1628]/60 group-hover:text-tech-red transition-colors">
                  Learn more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section id="landing-work" className="border-y border-[#0a1628]/10 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`landing-reveal px-6 py-10 text-center ${i > 0 ? "border-l border-[#0a1628]/10" : ""} ${i >= 2 ? "max-lg:border-t max-lg:border-[#0a1628]/10" : ""} ${i === 2 ? "max-lg:border-l-0" : ""}`}
            >
              <p className={`font-syne text-3xl md:text-4xl font-black ${s.color === "text-white" ? "text-tech-navy" : s.color}`}>{s.value}</p>
              <p className="font-poppins text-xs font-bold uppercase tracking-wider text-[#0a1628]/60 mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHY US / TESTIMONIALS ================= */}
      <section className="py-16 md:py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="landing-reveal">
            <p className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-tech-yellow mb-3 flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-tech-yellow" />
              Trusted by clients
            </p>
            <h2 className="font-syne text-3xl sm:text-4xl md:text-5xl font-black tracking-tight max-w-[18ch]">
              Work that speaks for itself
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="landing-reveal bg-white border border-[#0a1628]/10 p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-tech-yellow text-tech-yellow" />
                  ))}
                </div>
                <blockquote className="font-nunito text-base md:text-lg text-[#0a1628]/85 leading-relaxed">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="w-10 h-10 bg-tech-red flex items-center justify-center font-syne font-black text-white text-sm">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-poppins text-sm font-bold text-[#0a1628]">{t.name}</span>
                    <span className="block font-nunito text-xs text-[#0a1628]/60">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="landing-reveal mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={() => navigate("/store")}
              className="inline-flex items-center justify-center gap-3 bg-tech-yellow text-[#0a1628] px-8 py-4 font-poppins text-sm font-bold hover:opacity-90 transition-opacity"
            >
              View Our Projects
              <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
            </button>
            <button
              onClick={enter}
              className="inline-flex items-center justify-center gap-3 border-2 border-[#0a1628]/30 px-8 py-4 font-poppins text-sm font-bold text-[#0a1628] hover:border-[#0a1628] transition-colors"
            >
              Enter Full Website
            </button>
          </div>
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}
      <section id="landing-contact" className="bg-[#f8fafc] border-t border-[#0a1628]/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-16 md:py-20">
          <div className="landing-reveal grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="font-poppins text-xs font-bold uppercase tracking-[0.25em] text-tech-yellow mb-3 flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-tech-yellow" />
                Get in touch
              </p>
              <h2 className="font-syne text-3xl sm:text-4xl font-black tracking-tight">
                Ready to start your project?
              </h2>
              <p className="font-nunito text-[#0a1628]/80 mt-4 max-w-md leading-relaxed">
                Tell us what you're building — we respond in under 10 minutes, 24/7.
              </p>
              <div className="mt-6 space-y-3">
                <a href="tel:+254757033657" className="flex items-center gap-3 font-poppins text-sm font-bold text-[#0a1628]/90 hover:text-tech-red transition-colors">
                  <Phone className="w-4 h-4 text-tech-red" /> +254 757 033657
                </a>
                <a href="mailto:ibrahktech@gmail.com" className="flex items-center gap-3 font-poppins text-sm font-bold text-[#0a1628]/90 hover:text-tech-red transition-colors">
                  <Mail className="w-4 h-4 text-tech-yellow" /> ibrahktech@gmail.com
                </a>
                <p className="flex items-center gap-3 font-poppins text-sm font-bold text-[#0a1628]/90">
                  <MapPin className="w-4 h-4 text-tech-navy" /> Coast, Kenya
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/254757033657"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 font-poppins text-sm font-bold hover:opacity-90 transition-opacity"
              >
                <SiWhatsapp className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <button
                onClick={() => navigate("/booking")}
                className="inline-flex items-center justify-center gap-3 bg-tech-red text-white px-8 py-4 font-poppins text-sm font-bold hover:opacity-90 transition-opacity"
              >
                Book a Service
                <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mini footer strip */}
      <div className="bg-[#0a1628] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-poppins text-xs text-white/50">
            © {new Date().getFullYear()} iBK Digital Tech — Coast, Kenya
          </p>
          <div className="flex items-center gap-1">
            <span className="w-6 h-1 bg-tech-red" />
            <span className="w-6 h-1 bg-tech-yellow" />
            <span className="w-6 h-1 bg-tech-navy" />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Landing;
