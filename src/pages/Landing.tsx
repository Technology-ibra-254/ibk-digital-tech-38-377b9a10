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

  // Any scroll gesture fades the landing page into the homepage
  React.useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 4) enter();
    };
    let startY = 0;
    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (Math.abs(e.touches[0].clientY - startY) > 24) enter();
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "Space", " "].includes(e.key)) enter();
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [enter]);

  return (
    <main
      className={`bg-[#050d1a] text-white h-screen overflow-hidden transition-opacity duration-700 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <section className="relative h-screen overflow-hidden">
        {/* Welcome picture — full-screen background, no sliding */}
        <img
          src="/lovable-uploads/welcome-hero.jpg"
          alt="Welcome to iBK Digital Tech — K. Ibrahim presenting the iBK Digital Tech logo"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Legibility scrims */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#03080f]/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-[#050d1a] via-[#050d1a]/85 to-transparent" />

        <header className="absolute inset-x-0 top-0 px-5 sm:px-10 lg:px-16 pt-6 flex items-center justify-between">
          <img
            src="/lovable-uploads/ibk-logo-white.png"
            alt="iBK Digital Tech"
            className="h-12 md:h-14 w-auto object-contain"
          />
          <button
            onClick={enter}
            className="hidden sm:inline-flex items-center gap-2 bg-white px-5 py-2.5 font-poppins text-xs font-bold uppercase tracking-[0.14em] text-[#050d1a] hover:bg-white/90 transition-colors"
          >
            Skip intro
          </button>
        </header>

        {/* Copy — overlaid on the background */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="px-5 sm:px-10 lg:px-16 pt-6 pb-5 md:pt-8 md:pb-6 max-w-6xl mx-auto w-full">
            <div className="inline-flex items-center gap-3 mb-3 md:mb-4">
              <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
                <span className="w-2.5 h-2.5 bg-tech-red" />
                <span className="w-2.5 h-2.5 bg-tech-red" />
                <span className="w-2.5 h-2.5 bg-tech-red" />
                <span className="w-2.5 h-2.5 bg-tech-red" />
              </span>
              <span className="bg-tech-red px-4 py-1.5 font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Welcome
              </span>
            </div>

            <h1 className="font-syne text-3xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight">
              Welcome to
              <br />
              iBK Digital Tech
              <span className="text-tech-red">.</span>
            </h1>

            <p className="font-nunito text-sm sm:text-base md:text-lg mt-3 md:mt-4 text-white/80 max-w-2xl leading-relaxed">
              Websites, mobile apps, branding and tech support — engineered from Coast, Kenya, delivered worldwide.
            </p>

            <div className="mt-5 md:mt-6 flex flex-wrap items-center gap-3 md:gap-4">
              <button
                onClick={enter}
                className="inline-flex items-center gap-3 bg-tech-red px-7 md:px-8 py-3.5 md:py-4 font-poppins text-sm md:text-base font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Enter website
                <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
              </button>
              <button
                onClick={() => navigate("/booking")}
                className="inline-flex items-center gap-3 bg-white px-7 md:px-8 py-3.5 md:py-4 font-poppins text-sm md:text-base font-semibold text-[#050d1a] hover:bg-white/90 transition-colors"
              >
                Start a project
              </button>
            </div>

            <div className="mt-5 md:mt-7 flex flex-wrap items-center justify-between gap-3 md:gap-4">
              <div className="flex flex-wrap gap-x-6 md:gap-x-8 gap-y-2 md:gap-y-3">
                {trust.map((t) => (
                  <div key={t.title} className="flex items-center gap-2 md:gap-3">
                    <t.icon className="w-5 h-5 md:w-6 md:h-6 text-tech-red shrink-0" strokeWidth={2.5} />
                    <span className="font-poppins text-xs md:text-sm font-semibold text-white">{t.title}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={enter}
                className="inline-flex items-center gap-2 font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-white/70 hover:text-white transition-colors"
              >
                Scroll to enter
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
