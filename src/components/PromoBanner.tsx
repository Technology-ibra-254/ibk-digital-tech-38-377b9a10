import { Briefcase, ChevronRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const PromoBanner = () => {
  const message =
    "WE'RE HIRING — Online Client Hunters · Earn 30% commission on every project · The more clients you bring, the more commission you earn · NOTE: You will be paid immediately the client pays their project deposit.";

  return (
    <div className="fixed top-0 left-0 right-0 z-[400] h-9 bg-gradient-to-r from-[#0078D4] via-[#106EBE] to-[#005A9E] text-white shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_2px_6px_rgba(0,0,0,0.25)] border-b border-black/30 select-none">
      <div className="container mx-auto h-full px-3 flex items-center justify-between gap-3">
        {/* Left badge — Windows style */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:grid grid-cols-2 gap-[2px]" aria-hidden="true">
            <span className="block w-2 h-2 bg-white/95" />
            <span className="block w-2 h-2 bg-white/70" />
            <span className="block w-2 h-2 bg-white/70" />
            <span className="block w-2 h-2 bg-white/95" />
          </div>
          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] bg-tech-yellow text-tech-navy px-2 py-0.5 rounded-sm">
            <Briefcase className="h-3 w-3" />
            Career
          </span>
        </div>

        {/* Marquee message */}
        <div className="flex-1 overflow-hidden">
          <div className="promo-marquee whitespace-nowrap text-[12px] md:text-[13px] font-semibold tracking-wide">
            <span className="px-6">★ {message}</span>
            <span className="px-6">★ {message}</span>
            <span className="px-6">★ {message}</span>
          </div>
        </div>

        {/* CTA — Windows-style button */}
        <a
          href="https://wa.me/254757033657?text=Hi%20IBK%20Digital%20Tech%2C%20I%27m%20interested%20in%20the%20Online%20Client%20Hunter%20opportunity.%20Please%20share%20more%20details."
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 h-7 px-2.5 bg-white text-[#0078D4] hover:bg-tech-yellow hover:text-tech-navy text-[11px] md:text-xs font-bold uppercase tracking-wider rounded-[2px] border border-white/40 shadow-[0_1px_0_0_rgba(0,0,0,0.1)] transition-colors"
        >
          <SiWhatsapp className="h-3.5 w-3.5 text-[#25D366]" />
          <span className="hidden sm:inline">Apply Now</span>
          <span className="sm:hidden">Apply</span>
          <ChevronRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
};

export default PromoBanner;
