import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X, Rocket, CheckCircle2, ArrowRight, Minus, Square } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import laptopServices from "@/assets/popup-laptop-services.png";

const SESSION_KEY = "ibk_start_project_popup_shown";

const StartProjectPopup = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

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

  const close = () => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 180);
  };

  if (!open) return null;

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
        <div className="flex items-center justify-between h-9 px-3 bg-gradient-to-b from-[#0000A3] to-[#000073] text-white border-b border-black/40">
          <div className="flex items-center gap-2 min-w-0">
            <div className="grid grid-cols-2 gap-[2px]" aria-hidden="true">
              <span className="block w-2 h-2 bg-white/95" />
              <span className="block w-2 h-2 bg-white/75" />
              <span className="block w-2 h-2 bg-white/75" />
              <span className="block w-2 h-2 bg-white/95" />
            </div>
            <span className="text-xs font-semibold tracking-wide truncate">
              iBK Digital Tech — New Project Wizard
            </span>
          </div>
          <div className="flex items-center">
            <button
              className="w-9 h-9 hover:bg-white/15 flex items-center justify-center"
              aria-label="Minimize"
              onClick={close}
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              className="w-9 h-9 hover:bg-white/15 flex items-center justify-center"
              aria-label="Maximize"
              onClick={(e) => e.preventDefault()}
            >
              <Square className="h-3 w-3" />
            </button>
            <button
              onClick={close}
              className="w-9 h-9 hover:bg-[#E81123] flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="bg-white px-6 py-6 text-[#1a1a1a]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-[#0000A3] text-white flex items-center justify-center rounded-sm shrink-0 shadow-md">
              <Rocket className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-xl md:text-2xl font-bold leading-tight tracking-tight">
                Do you want to start a project with us?
              </h2>
              <p className="text-sm text-black/65 mt-1">
                Let&apos;s turn your idea into a polished digital product — fast.
              </p>
            </div>
          </div>

          {/* Laptop preview — services on screen */}
          <div className="relative -mx-2 mb-4 bg-gradient-to-br from-[#eaf1ff] via-white to-[#e6ecff] rounded-sm border border-black/10 overflow-hidden">
            <img
              src={laptopServices}
              alt="iBK services preview"
              className="w-full h-36 sm:h-44 object-contain"
              loading="lazy"
            />
            <div className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wider bg-[#0000A3] text-white px-2 py-0.5 rounded-sm">
              Our Services
            </div>
          </div>

          <div className="bg-[#f3f6fb] border-l-4 border-[#0000A3] px-4 py-3 mb-4 text-sm leading-relaxed">
            Pick from our service catalogue or describe a custom build. Tell us
            what you want, your budget and timeline — we&apos;ll respond in under
            10 minutes, 24/7.
          </div>

          <ul className="space-y-2 mb-5 text-sm">
            {[
              "Browse services and pick a starting point",
              "Describe your idea, features and timeline",
              "Get a free quote in KES & USD",
              "We design, build and deploy — end to end",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#0000A3] mt-0.5 shrink-0" />
                <span className="text-black/80">{step}</span>
              </li>
            ))}
          </ul>

          {/* Action buttons — Windows style */}
          <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-black/10">
            <Link
              to="/#services"
              onClick={close}
              className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 bg-white border border-black/25 hover:border-[#0000A3] hover:bg-[#f3f6fb] text-[#1a1a1a] text-sm font-semibold rounded-sm transition-colors"
            >
              View Services
            </Link>
            <Link
              to="/send-message"
              onClick={close}
              className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 bg-[#0000A3] hover:bg-[#000073] text-white text-sm font-bold rounded-sm shadow-sm transition-colors"
            >
              Start a Project <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/254757033657?text=Hi%20iBK%20Digital%20Tech%2C%20I%27d%20like%20to%20start%20a%20new%20project."
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 bg-[#25D366] hover:bg-[#1fb855] text-white text-sm font-bold rounded-sm transition-colors"
            >
              <SiWhatsapp className="h-4 w-4" />
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Status bar */}
        <div className="h-7 bg-[#f3f3f3] border-t border-black/15 px-3 flex items-center justify-between text-[11px] text-black/55">
          <span>Ready</span>
          <span className="hidden sm:inline">Response time: &lt; 10 min · 24/7</span>
        </div>
      </div>
    </div>
  );
};

export default StartProjectPopup;
