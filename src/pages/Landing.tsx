import * as React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, UsersRound, Timer, ShieldCheck, ChevronDown } from "lucide-react";

const trust = [
  { icon: UsersRound, title: "Expert Engineers" },
  { icon: Timer, title: "On-Time Delivery" },
  { icon: ShieldCheck, title: "Secure & Reliable" },
];

const Landing = () => {
  const [leaving, setLeaving] = React.useState(false);
  const navigate = useNavigate();

  const enter = React.useCallback(() => {
    setLeaving((l) => {
      if (l) return l;
      window.setTimeout(() => navigate("/home"), 650);
      return true;
    });
  }, [navigate]);

  return (
    <main
      className={`bg-[#0a1628] h-screen overflow-hidden transition-opacity duration-700 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <section className="relative h-screen overflow-hidden flex flex-col">
        {/* Welcome picture — full-bleed */}
        <div className="relative w-full h-[52%] md:h-full shrink-0 overflow-hidden">
          <img
            src="/lovable-uploads/welcome-hero.jpg"
            alt="K. Ibrahim of iBK Digital Tech working on a laptop at the iBK Digital Tech offices"
            className="absolute inset-0 w-full h-full object-cover object-top"
            loading="eager"
          />
          {/* Dark blue overlay — strong on desktop, light on mobile panel */}
          <div className="absolute inset-0 bg-[#0a1628]/25 md:bg-[#0a1628]/60" />
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0a1628] via-[#0a1628]/40 to-transparent" />
          <div className="hidden md:block absolute inset-y-0 left-0 w-[70%] bg-gradient-to-r from-[#0a1628]/80 via-[#0a1628]/30 to-transparent" />
        </div>

        {/* Copy — white panel on mobile, overlaid on desktop */}
        <div className="relative bg-white flex-1 md:flex-none md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent">
          <div className="px-6 sm:px-10 lg:px-16 pb-4 md:pb-12 pt-6 md:pt-0 max-w-6xl mx-auto w-full">
            <p className="hidden md:block font-poppins text-xs font-bold uppercase tracking-[0.25em] text-tech-yellow mb-4">
              iBK Digital Tech — Coast, Kenya
            </p>
            <h1 className="font-syne text-3xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight text-[#0a1628] md:text-white max-w-[16ch]">
              Welcome to
              <br />
              iBK Digital Tech
            </h1>

            <p className="font-nunito text-base sm:text-xl md:text-2xl mt-2 md:mt-4 font-semibold text-[#0a1628] md:text-white max-w-[22ch] sm:max-w-2xl leading-snug">
              Websites, mobile apps, branding and tech support —
            </p>
            <p className="font-nunito text-xs sm:text-base mt-1 md:mt-2 text-[#0a1628]/80 md:text-white/80 max-w-2xl">
              engineered from Coast, Kenya, delivered worldwide.
            </p>

            <div className="mt-4 md:mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                onClick={enter}
                className="w-[16rem] max-w-full inline-flex items-center justify-center gap-3 bg-tech-red px-8 py-3 md:py-4 font-poppins text-base font-bold text-white hover:opacity-90 transition-opacity"
              >
                Enter website
                <ArrowRight className="w-5 h-5" strokeWidth={2.75} />
              </button>
              <button
                onClick={() => navigate("/booking")}
                className="w-[16rem] max-w-full inline-flex items-center justify-center bg-white border-2 border-[#0a1628] md:border-white px-8 py-3 md:py-4 font-poppins text-base font-bold text-[#0a1628] hover:bg-[#0a1628] hover:text-white transition-colors"
              >
                Start a project
              </button>
            </div>

            <div className="mt-4 md:mt-8 flex flex-wrap gap-x-6 gap-y-2 max-w-lg">
              {trust.map((t) => (
                <div key={t.title} className="flex items-center gap-2">
                  <t.icon className="w-5 h-5 text-tech-red md:text-tech-yellow shrink-0" strokeWidth={2.75} />
                  <span className="font-poppins text-sm font-bold text-[#0a1628] md:text-white">{t.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-3 md:mt-8 flex justify-center sm:justify-start">
              <button
                onClick={enter}
                className="inline-flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-[0.2em] text-[#0a1628] md:text-white/80 hover:text-tech-red md:hover:text-white transition-colors"
              >
                Tap to enter
                <ChevronDown className="w-4 h-4 animate-bounce" strokeWidth={2.75} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Landing;
