import * as React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, UsersRound, Timer, ShieldCheck, ChevronDown } from "lucide-react";

const trust = [
  { icon: UsersRound, title: "Expert Engineers" },
  { icon: ShieldCheck, title: "Secure & Reliable" },
  { icon: Timer, title: "On-Time Delivery" },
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
      <section className="relative h-screen overflow-hidden">
        {/* Welcome picture — full-bleed on all screens; lifted up on desktop so head-to-centre shows */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/lovable-uploads/welcome-hero.jpg"
            alt="K. Ibrahim of iBK Digital Tech holding a laptop at the iBK Digital Tech offices"
            className="absolute inset-0 w-full h-full object-cover object-top md:h-[125%] md:-translate-y-[14%]"
            loading="eager"
          />
          {/* Dark blue overlay */}
          <div className="absolute inset-0 bg-[#0a1628]/70" />
          <div className="absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-[#0a1628] via-[#0a1628]/50 to-transparent" />
        </div>

        {/* Copy — overlaid at the bottom on all screens */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="px-6 sm:px-10 lg:px-16 pb-8 md:pb-12 max-w-6xl mx-auto w-full">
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
            <div className="w-8 h-px bg-white/60 my-3" />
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
                  <t.icon className="w-6 h-6 text-tech-red shrink-0" strokeWidth={2.75} />
                  <span className="font-poppins text-xs font-bold text-white leading-tight">{t.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 md:mt-8 flex justify-center">
              <button
                onClick={enter}
                className="inline-flex items-center gap-2 font-poppins text-xs font-bold uppercase tracking-[0.25em] text-white/80 hover:text-white transition-colors"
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
