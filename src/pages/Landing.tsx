import * as React from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowRight,
  UsersRound,
  Timer,
  ShieldCheck,
  Code,
  Smartphone,
  ShoppingCart,
  PenTool,
  FileText,
  Landmark,
  Quote,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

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

const services = [
  {
    icon: Code,
    title: "Personal Brand Website",
    desc: "Mobile-first websites that turn visitors into paying clients.",
    image: "/lovable-uploads/card-banner-website.jpg",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Android and cross-platform apps with clean, fast interfaces.",
    image: "/lovable-uploads/card-banner-mobile.jpg",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    desc: "Online stores with secure checkout and smooth customer flow.",
    image: "/lovable-uploads/card-banner-ecommerce.jpg",
  },
  {
    icon: PenTool,
    title: "Logo & Branding",
    desc: "Distinct logos and brand kits that make you unmistakable.",
    image: "/lovable-uploads/card-banner-branding.jpg",
  },
  {
    icon: FileText,
    title: "Resume & Marketing",
    desc: "ATS-ready resumes, posters, flyers and business cards.",
    image: "/lovable-uploads/card-banner-resume.jpg",
  },
  {
    icon: Landmark,
    title: "Online Services",
    desc: "KRA PIN, eCitizen, company registration, AGPO and NCA.",
    image: "/lovable-uploads/card-banner-online-services.jpg",
  },
];

const testimonials = [
  {
    name: "Salim Lecqay",
    company: "Lecqay Ventures",
    avatar: "/lovable-uploads/salim-lecqay.jpg",
    text: "Outstanding work on our construction company website. The design perfectly showcases our projects and expertise.",
  },
  {
    name: "Amason Kadenge",
    company: "Pokoloko Photography",
    avatar: "/lovable-uploads/amason-kadenge.jpg",
    text: "An incredible portfolio website that beautifully displays our photography work. Exceptional attention to detail.",
  },
  {
    name: "Juma Kamah",
    company: "YB Printing Solutions",
    avatar: "/lovable-uploads/juma-kamah.jpg",
    text: "The e-commerce platform built for our printing business exceeded expectations. A true professional team.",
  },
  {
    name: "Daniel Musimbi",
    company: "Kirewe Hybrid Senior School",
    avatar: "/lovable-uploads/daniel-musimbi.jpg",
    text: "Our school website is now a powerful communication tool for parents and students. Excellent work!",
  },
];

const SLIDE_DURATION = 6000;

const SectionTitle = ({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) => (
  <div className="mb-10">
    <span className="inline-block bg-tech-red px-4 py-1.5 font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-white">
      {kicker}
    </span>
    <h2 className="font-syne text-3xl md:text-5xl font-black tracking-tight mt-5 text-white">
      {title}
      <span className="text-tech-red">.</span>
    </h2>
    {sub && <p className="font-nunito text-base md:text-lg text-white/70 mt-3 max-w-2xl">{sub}</p>}
  </div>
);

const Landing = () => {
  const [active, setActive] = React.useState(0);
  const navigate = useNavigate();

  React.useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), SLIDE_DURATION);
    return () => clearTimeout(t);
  }, [active]);

  const slide = slides[active];

  return (
    <main className="bg-[#050d1a] text-white">
      {/* ---------- HERO ---------- */}
      <section className="relative h-screen overflow-hidden">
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
              className="hidden sm:inline-flex items-center gap-2 bg-white px-5 py-2.5 font-poppins text-xs font-bold uppercase tracking-[0.14em] text-[#050d1a] hover:bg-white/90 transition-colors"
            >
              Skip intro
            </button>
          </header>

          <div className="flex-1 flex items-center px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl">
              <div key={`k-${active}`} className="inline-flex items-center gap-3 mb-6">
                <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
                  <span className="w-2.5 h-2.5 bg-tech-red" />
                  <span className="w-2.5 h-2.5 bg-tech-red" />
                  <span className="w-2.5 h-2.5 bg-tech-red" />
                  <span className="w-2.5 h-2.5 bg-tech-red" />
                </span>
                <span className="bg-tech-red px-4 py-1.5 font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                  {slide.kicker}
                </span>
              </div>

              <h1 key={`h-${active}`} className="font-syne text-4xl sm:text-6xl md:text-7xl font-black leading-[1.02] tracking-tight">
                {slide.headingTop}
                <br />
                {slide.headingBottom}
                <span className="text-tech-red">.</span>
              </h1>

              <p key={`s-${active}`} className="font-nunito text-base md:text-lg mt-6 text-white/80 max-w-md leading-relaxed">
                {slide.sub}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate("/home")}
                  className="inline-flex items-center gap-3 bg-tech-red px-8 py-4 font-poppins text-sm md:text-base font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  Enter website
                  <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
                </button>
                <button
                  onClick={() => navigate("/booking")}
                  className="inline-flex items-center gap-3 bg-white px-8 py-4 font-poppins text-sm md:text-base font-semibold text-[#050d1a] hover:bg-white/90 transition-colors"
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
                  <t.icon className="w-6 h-6 text-tech-red shrink-0" strokeWidth={2.5} />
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
                  className={`h-1.5 transition-all ${i === active ? "w-10 bg-tech-red" : "w-5 bg-white/30 hover:bg-white"}`}
                />
              ))}
            </div>
          </footer>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="px-5 sm:px-10 lg:px-16 py-20 md:py-28 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle
              kicker="About Us"
              title="Engineering digital growth from Coast, Kenya"
              sub="iBK Digital Tech builds websites, mobile apps, brands and online government solutions for businesses that want to be taken seriously online."
            />
            <div className="space-y-4 font-nunito text-white/75 leading-relaxed">
              <p>
                We combine software engineering with human-centred design, so every product we ship is fast,
                accessible and easy to use — on any device, on any budget.
              </p>
              <p>
                From the first conversation to launch day and beyond, we keep the scope clear, the timeline
                honest and the support running 24/7.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { n: "12+", l: "Projects Shipped" },
                { n: "24/7", l: "Tech Support" },
                { n: "<10 min", l: "Response Time" },
              ].map((s) => (
                <div key={s.l} className="bg-[#0a1628] border-l-4 border-tech-red p-4">
                  <div className="font-syne text-2xl md:text-3xl font-black">{s.n}</div>
                  <div className="font-poppins text-[11px] uppercase tracking-wider text-white/60 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="/lovable-uploads/ibk-badge-hero.jpg"
              alt="iBK Digital Tech workspace"
              className="w-full h-[420px] object-cover object-top"
              loading="lazy"
            />
            <div className="absolute -bottom-5 -left-5 hidden md:block bg-tech-red px-6 py-4 font-poppins text-sm font-bold uppercase tracking-wider">
              Since 2021
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="px-5 sm:px-10 lg:px-16 py-20 md:py-28 bg-[#03080f] border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            kicker="Services"
            title="What we offer"
            sub="End-to-end digital solutions delivered with quality, affordability and speed."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <article key={s.title} className="bg-[#0a1628] border border-white/10 hover:border-tech-red transition-colors">
                <img src={s.image} alt={s.title} className="w-full h-40 object-cover object-top" loading="lazy" />
                <div className="p-6">
                  <s.icon className="w-7 h-7 text-tech-red mb-4" strokeWidth={2.5} />
                  <h3 className="font-syne text-lg font-bold">{s.title}</h3>
                  <p className="font-nunito text-sm text-white/70 mt-2 leading-relaxed">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-3 mt-10 bg-white px-8 py-4 font-poppins text-sm font-semibold text-[#050d1a] hover:bg-white/90 transition-colors"
          >
            View all services
            <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
          </Link>
        </div>
      </section>

      {/* ---------- PROFILE ---------- */}
      <section id="profile" className="px-5 sm:px-10 lg:px-16 py-20 md:py-28 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 relative">
            <img
              src="/lovable-uploads/booking-hero-slide.jpg"
              alt="K. Ibrahim, Founder of iBK Digital Tech"
              className="w-full h-[440px] object-cover object-top"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle
              kicker="The Founder"
              title="K. Ibrahim"
              sub="Full-stack Software Engineer & Human-Computer Interaction specialist."
            />
            <div className="space-y-4 font-nunito text-white/75 leading-relaxed">
              <p>
                K. Ibrahim leads iBK Digital Tech, designing and engineering the products our clients rely on —
                from personal brand websites to full streaming and e-commerce platforms.
              </p>
              <p>
                His work blends clean engineering with interface design that ordinary people actually enjoy using.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              {["React", "TypeScript", "Node.js", "Supabase", "Figma", "Tailwind"].map((t) => (
                <span key={t} className="bg-[#0a1628] border border-white/15 px-4 py-2 font-poppins text-xs font-semibold uppercase tracking-wider">
                  {t}
                </span>
              ))}
            </div>
            <Link
              to="/profile"
              className="inline-flex items-center gap-3 mt-9 bg-tech-red px-8 py-4 font-poppins text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              View full profile
              <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section id="testimonials" className="px-5 sm:px-10 lg:px-16 py-20 md:py-28 bg-[#03080f] border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker="Testimonials" title="What clients say" sub="Trusted by businesses to deliver exceptional digital solutions." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="bg-[#0a1628] border-t-4 border-tech-red p-6 flex flex-col">
                <Quote className="w-7 h-7 text-tech-red mb-4" strokeWidth={2.5} />
                <blockquote className="font-nunito text-sm text-white/80 leading-relaxed flex-1">{t.text}</blockquote>
                <figcaption className="flex items-center gap-3 mt-6 pt-5 border-t border-white/10">
                  <img src={t.avatar} alt={t.name} className="w-11 h-11 object-cover" loading="lazy" />
                  <div>
                    <div className="font-poppins text-sm font-bold">{t.name}</div>
                    <div className="font-nunito text-xs text-white/60">{t.company}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="px-5 sm:px-10 lg:px-16 py-20 md:py-28 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          <div>
            <SectionTitle kicker="Contact" title="Let's build something" sub="Tell us what you need and we'll respond in under 10 minutes." />
            <div className="space-y-5">
              {[
                { icon: Phone, label: "Call / WhatsApp", value: "+254 757 033 657", href: "https://wa.me/254757033657" },
                { icon: Mail, label: "Email", value: "info@ibkdigitaltech.com", href: "mailto:info@ibkdigitaltech.com" },
                { icon: MapPin, label: "Location", value: "Coast, Kenya", href: undefined },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <c.icon className="w-6 h-6 text-tech-red shrink-0 mt-0.5" strokeWidth={2.5} />
                  <div>
                    <div className="font-poppins text-[11px] uppercase tracking-wider text-white/55">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="font-nunito text-lg font-semibold hover:text-tech-red transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <div className="font-nunito text-lg font-semibold">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0a1628] border border-white/10 p-8">
            <h3 className="font-syne text-2xl font-black">Ready to start?</h3>
            <p className="font-nunito text-white/70 mt-3 leading-relaxed">
              Book a service slot, chat with us on WhatsApp, or browse our completed projects first.
            </p>
            <div className="flex flex-col gap-3 mt-7">
              <button
                onClick={() => navigate("/booking")}
                className="inline-flex items-center justify-center gap-3 bg-tech-red px-8 py-4 font-poppins text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Book a service
                <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
              </button>
              <a
                href="https://wa.me/254757033657"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-white px-8 py-4 font-poppins text-sm font-semibold text-[#050d1a] hover:bg-white/90 transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2.75} />
                Chat on WhatsApp
              </a>
              <Link
                to="/home"
                className="inline-flex items-center justify-center gap-3 border border-white/20 px-8 py-4 font-poppins text-sm font-semibold text-white hover:border-white transition-colors"
              >
                Enter full website
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="px-5 sm:px-10 lg:px-16 py-8 border-t border-white/10 text-center font-nunito text-xs text-white/50">
        © {new Date().getFullYear()} iBK Digital Tech — Coast, Kenya. All rights reserved.
      </div>
    </main>
  );
};

export default Landing;
