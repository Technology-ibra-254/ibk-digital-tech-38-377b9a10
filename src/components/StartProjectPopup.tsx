import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X, Briefcase, CheckCircle2, Minus, Square, DollarSign, Clock, TrendingUp, Users, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import laptopServices from "@/assets/popup-laptop-services.png";
import slideBranding from "@/assets/popup-slide-branding.png";
import slideMobile from "@/assets/popup-slide-mobile.png";
import slideEcommerce from "@/assets/popup-slide-ecommerce.png";
import slideMarketing from "@/assets/popup-slide-marketing.png";
import slideWebsite from "@/assets/popup-slide-website.png";
import slideStreaming from "@/assets/popup-slide-streaming.png";

const SESSION_KEY = "ibk_hiring_popup_shown";

const SLIDES = [
  { img: laptopServices, name: "All Digital Services", tag: "Full Stack" },
  { img: slideWebsite, name: "Website Development", tag: "Web" },
  { img: slideMobile, name: "Mobile App Development", tag: "App" },
  { img: slideEcommerce, name: "E-Commerce Solutions", tag: "Store" },
  { img: slideBranding, name: "Branding & Logo Design", tag: "Brand" },
  { img: slideMarketing, name: "Digital Marketing", tag: "Marketing" },
  { img: slideStreaming, name: "Streaming Platforms", tag: "Stream" },
];

const StartProjectPopup = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const onScroll = () => {
      if (window.scrollY > 250) {
        sessionStorage.setItem(SESSION_KEY, "1");
        setOpen(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 3200);
    return () => clearInterval(t);
  }, [open]);

  const close = () => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 180);
  };

  if (!open) return null;

  const waLink =
    "https://wa.me/254757033657?text=Hi%20iBK%20Digital%20Tech%2C%20I%27m%20interested%20in%20the%20Online%20Client%20Hunter%20opportunity.%20Please%20share%20more%20details.";

  return (
    <div
      className={`fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px] ${
        closing ? "animate-out fade-out duration-200" : "animate-in fade-in duration-200"
      }`}
      onClick={close}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg bg-[#f3f3f3] border border-black/20 rounded-md shadow-[0_24px_48px_rgba(0,0,0,0.45)] overflow-hidden ${
          closing ? "animate-out zoom-out-95 duration-200" : "animate-in zoom-in-95 duration-200"
        }`}
        style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
      >
        {/* Windows-style title bar */}
        <div className="flex items-center justify-between h-9 px-3 bg-gradient-to-b from-[#0078D4] to-[#005A9E] text-white border-b border-black/40">
          <div className="flex items-center gap-2 min-w-0">
            <div className="grid grid-cols-2 gap-[2px]" aria-hidden="true">
              <span className="block w-2 h-2 bg-white/95" />
              <span className="block w-2 h-2 bg-white/75" />
              <span className="block w-2 h-2 bg-white/75" />
              <span className="block w-2 h-2 bg-white/95" />
            </div>
            <span className="text-xs font-semibold tracking-wide truncate">
              iBK Digital Tech — Careers · Online Client Hunter
            </span>
          </div>
          <div className="flex items-center">
            <button className="w-9 h-9 hover:bg-white/15 flex items-center justify-center" aria-label="Minimize" onClick={close}>
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button className="w-9 h-9 hover:bg-white/15 flex items-center justify-center" aria-label="Maximize" onClick={(e) => e.preventDefault()}>
              <Square className="h-3 w-3" />
            </button>
            <button onClick={close} className="w-9 h-9 hover:bg-[#E81123] flex items-center justify-center transition-colors" aria-label="Close">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="bg-white px-6 py-5 text-[#1a1a1a] max-h-[75vh] overflow-y-auto">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-[#0078D4] text-white flex items-center justify-center rounded-sm shrink-0 shadow-md">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] bg-tech-yellow text-tech-navy px-2 py-0.5 rounded-sm mb-1.5">
                We&apos;re Hiring · Remote
              </div>
              <h2 className="text-xl md:text-2xl font-bold leading-tight tracking-tight">
                Earn 30% Commission as an Online Client Hunter
              </h2>
              <p className="text-sm text-black/65 mt-1">
                Bring us clients, get paid the moment they pay their deposit. Work from anywhere, no experience required.
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-[#f3f6fb] border border-[#0078D4]/20 rounded-sm p-2.5 text-center">
              <DollarSign className="h-4 w-4 text-[#0078D4] mx-auto mb-1" />
              <div className="text-base font-bold text-[#0078D4] leading-none">30%</div>
              <div className="text-[10px] text-black/60 uppercase tracking-wide mt-1">Commission</div>
            </div>
            <div className="bg-[#f3f6fb] border border-[#0078D4]/20 rounded-sm p-2.5 text-center">
              <Clock className="h-4 w-4 text-[#0078D4] mx-auto mb-1" />
              <div className="text-base font-bold text-[#0078D4] leading-none">Instant</div>
              <div className="text-[10px] text-black/60 uppercase tracking-wide mt-1">Payout</div>
            </div>
            <div className="bg-[#f3f6fb] border border-[#0078D4]/20 rounded-sm p-2.5 text-center">
              <TrendingUp className="h-4 w-4 text-[#0078D4] mx-auto mb-1" />
              <div className="text-base font-bold text-[#0078D4] leading-none">Unlimited</div>
              <div className="text-[10px] text-black/60 uppercase tracking-wide mt-1">Earnings</div>
            </div>
          </div>

          {/* Services slideshow */}
          <div className="relative -mx-2 mb-4 bg-gradient-to-br from-[#eaf1ff] via-white to-[#e6ecff] rounded-sm border border-black/10 overflow-hidden">
            <div className="relative h-40 sm:h-48">
              {SLIDES.map((s, i) => (
                <img
                  key={i}
                  src={s.img}
                  alt={s.name}
                  className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ease-out ${
                    i === slide ? "opacity-100" : "opacity-0"
                  }`}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wider bg-[#0078D4] text-white px-2 py-0.5 rounded-sm">
              Services You Can Sell
            </div>
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2">
              <div className="bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-sm truncate">
                {SLIDES[slide].name}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length)}
                  className="w-6 h-6 bg-white/90 hover:bg-white text-[#0078D4] rounded-sm flex items-center justify-center shadow"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setSlide((s) => (s + 1) % SLIDES.length)}
                  className="w-6 h-6 bg-white/90 hover:bg-white text-[#0078D4] rounded-sm flex items-center justify-center shadow"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="absolute top-2 right-2 flex gap-1">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === slide ? "w-5 bg-[#0078D4]" : "w-1.5 bg-black/25 hover:bg-black/40"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="bg-[#fff8e1] border-l-4 border-tech-yellow px-4 py-3 mb-4 text-sm leading-relaxed">
            <strong>NOTE:</strong> You get paid <strong>immediately</strong> the client pays their project deposit — no waiting, no delays. The more clients you bring, the more you earn.
          </div>

          {/* How it works */}
          <h3 className="text-xs font-bold uppercase tracking-wider text-black/55 mb-2">How It Works</h3>
          <ul className="space-y-2 mb-4 text-sm">
            {[
              "Refer businesses or individuals who need a website, app, branding or any of our services",
              "We close the deal, design and deliver the project end-to-end",
              "You earn 30% of the total project value the moment the deposit lands",
              "No cap on referrals — earn as much as you can hunt",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#0078D4] mt-0.5 shrink-0" />
                <span className="text-black/80">{step}</span>
              </li>
            ))}
          </ul>

          {/* Who can apply */}
          <div className="bg-[#f3f3f3] border border-black/10 rounded-sm p-3 mb-4">
            <div className="flex items-center gap-2 mb-1.5">
              <Users className="h-4 w-4 text-[#0078D4]" />
              <span className="text-xs font-bold uppercase tracking-wider">Who Can Apply</span>
            </div>
            <p className="text-xs text-black/70 leading-relaxed">
              Students, freelancers, marketers, social media users — anyone with a network. Work remotely from anywhere in the world. Payouts via M-PESA, Bank or Binance.
            </p>
          </div>

          {/* Action buttons — Windows style */}
          <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-black/10">
            <button
              onClick={close}
              className="sm:flex-none inline-flex items-center justify-center h-10 px-4 bg-white border border-black/25 hover:bg-[#f3f6fb] text-[#1a1a1a] text-sm font-semibold rounded-sm transition-colors"
            >
              Maybe Later
            </button>
            <Link
              to="/apply"
              onClick={close}
              className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 bg-[#0078D4] hover:bg-[#005A9E] text-white text-sm font-bold rounded-sm shadow-sm transition-colors"
            >
              <FileText className="h-4 w-4" />
              Apply Now — Fill Form
            </Link>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="sm:flex-none inline-flex items-center justify-center gap-2 h-10 px-4 bg-[#25D366] hover:bg-[#1fb855] text-white text-sm font-bold rounded-sm shadow-sm transition-colors"
            >
              <SiWhatsapp className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Status bar */}
        <div className="h-7 bg-[#f3f3f3] border-t border-black/15 px-3 flex items-center justify-between text-[11px] text-black/55">
          <span>iBK Careers · Ready</span>
          <span className="hidden sm:inline">Response: &lt; 10 min · 24/7</span>
        </div>
      </div>
    </div>
  );
};

export default StartProjectPopup;
