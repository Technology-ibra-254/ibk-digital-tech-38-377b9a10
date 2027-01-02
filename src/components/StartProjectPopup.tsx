import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { heroButton, heroButtonOutline } from "@/components/PageHero";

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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[500] flex items-center justify-center bg-black/55 p-4 ${
        closing ? "animate-out fade-out duration-200" : "animate-in fade-in duration-200"
      }`}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hiring-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-h-[92dvh] w-full max-w-md flex-col overflow-y-auto rounded-2xl bg-[#f3f2f1] text-[#111] ${
          closing ? "animate-out slide-out-to-bottom-4 duration-200" : "animate-in slide-in-from-bottom-8 duration-500"
        }`}
      >
        <button
          onClick={close}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center text-[#111] [filter:drop-shadow(0_0_3px_#fff)_drop-shadow(0_0_2px_#fff)] hover:scale-110"
          aria-label="Close"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {/* Picture: the services you can sell */}
        <div className="relative aspect-[720/455] w-full shrink-0 bg-white">
          {SLIDES.map((s, i) => (
            <img
              key={s.name}
              src={s.img}
              alt={i === slide ? s.name : ""}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${i === slide ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div className="absolute inset-x-0 bottom-2 flex justify-center">
            {SLIDES.map((s, i) => (
              <button key={s.name} onClick={() => setSlide(i)} className="flex h-6 w-6 items-center justify-center" aria-label={`Show ${s.name}`}>
                <span className={`h-2.5 w-2.5 rounded-full border border-[#111] ${i === slide ? "bg-[#111]" : "bg-white"}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="slide-text px-6 pb-8 pt-6">
          <h2 id="hiring-title" className="text-2xl !leading-tight text-[#111]">
            Earn 30% commission as an Online Client Hunter
          </h2>
          <p className="mt-3 text-base leading-relaxed">
            We&apos;re hiring, remote and worldwide. Bring us clients and get paid the moment they pay their project deposit. No experience needed. Payouts via M-PESA, bank or Binance.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/apply" onClick={close} className={heroButton}>Apply now</Link>
            <button onClick={close} className={heroButtonOutline}>Maybe later</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartProjectPopup;
