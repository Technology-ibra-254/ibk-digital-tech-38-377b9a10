import { Link } from "react-router-dom";
import { Search, Star, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { storeProjects } from "@/data/storeProjects";

const categories = ['All', 'Web', 'App', 'Streaming', 'E-Commerce', 'Tools', 'Games', 'Fintech', 'Healthcare', 'Construction', 'Photography', 'Government', 'Audio'];

const Store = () => {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');
  const [adIdx, setAdIdx] = useState(0);

  const ads = [
    { img: '/lovable-uploads/store-ad-1.jpg', title: 'Web Development', href: '/services/web-development' },
    { img: '/lovable-uploads/store-ad-2.jpg', title: 'Mobile Apps', href: '/services/app-development' },
    { img: '/lovable-uploads/store-ad-3.jpg', title: 'Streaming Platforms', href: '/streaming' },
  ];

  useEffect(() => {
    const t = setInterval(() => setAdIdx((i) => (i + 1) % ads.length), 4500);
    return () => clearInterval(t);
  }, [ads.length]);

  const filtered = useMemo(() => {
    return storeProjects.filter((p) => {
      const matchesQ = query.trim() === '' ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(query.toLowerCase());
      const matchesC =
        active === 'All' ||
        (active === 'Web' && p.type === 'web') ||
        (active === 'App' && p.type === 'app') ||
        p.category === active;
      return matchesQ && matchesC;
    });
  }, [query, active]);

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>

      <main className="pt-[10rem] md:pt-[7.5rem]">
        {/* ===== Professional PC-style hero ===== */}
        <section className="relative bg-[#0a1628] py-10 md:py-16 px-3 md:px-6 overflow-hidden">
          {/* subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-tech-blue/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-tech-red/10 blur-3xl pointer-events-none" />

          <div className="relative container mx-auto max-w-6xl">
            <div className="bg-white dark:bg-[#161b22] rounded-xl overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-black/10">
              {/* Title bar */}
              <div className="flex items-center justify-between bg-[#f6f8fa] dark:bg-[#0d1117] border-b border-black/10 dark:border-white/10 h-10 px-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#57606a] dark:text-white/60 truncate">
                  <img src="/lovable-uploads/ibk-store-logo.jpg" alt="" className="w-4 h-4 rounded-sm object-cover" />
                  iBK Store — Product Catalogue
                </div>
                <div className="flex items-center gap-1 text-[#57606a] dark:text-white/60">
                  <Minus className="w-3.5 h-3.5" />
                  <Square className="w-3 h-3" />
                  <X className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Address bar */}
              <div className="flex items-center gap-2 bg-[#fbfcfd] dark:bg-[#0d1117] border-b border-black/5 dark:border-white/5 px-4 py-2">
                <div className="flex-1 bg-white dark:bg-[#0a0f16] border border-black/10 dark:border-white/10 rounded-md px-3 py-1.5 font-mono text-[11px] text-[#57606a] dark:text-white/60 truncate flex items-center gap-2">
                  <span className="text-emerald-500">●</span>
                  https://ibkdigitaltech.com/store
                </div>
              </div>

              {/* Body */}
              <div className="p-6 md:p-12 bg-white dark:bg-[#161b22]">
                <div className="grid md:grid-cols-[auto,1fr] gap-6 md:gap-10 items-center">
                  <img
                    src="/lovable-uploads/ibk-store-logo.jpg"
                    alt="iBK Store"
                    className="w-24 h-24 md:w-32 md:h-32 rounded-3xl object-cover shadow-xl ring-1 ring-black/10"
                  />
                  <div>
                    <div className="inline-flex items-center gap-2 mb-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-tech-blue">
                      <span className="w-6 h-px bg-tech-blue" />
                      iBK Project Store
                    </div>
                    <h1 className="font-archivo text-4xl md:text-6xl uppercase tracking-tight leading-[0.95] text-[#0a1628] dark:text-white mb-3">
                      Every project.<br />One catalogue.
                    </h1>
                    <p className="font-outfit text-sm md:text-lg text-[#57606a] dark:text-white/70 max-w-2xl leading-relaxed">
                      A curated shelf of every app, website and platform built by iBK Digital Tech.
                      Tap any tile to open its dashboard, launch the live product, or read the build story.
                    </p>
                  </div>
                </div>

                {/* Search + chips */}
                <div className="mt-8 md:mt-10 space-y-4">
                  <div className="relative max-w-2xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#57606a]" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search apps, websites and tools…"
                      className="w-full pl-11 pr-4 py-3 bg-[#f6f8fa] dark:bg-[#0d1117] border border-black/10 dark:border-white/10 rounded-lg text-[#0a1628] dark:text-white font-manrope text-sm placeholder:text-[#57606a] focus:outline-none focus:border-tech-blue focus:bg-white dark:focus:bg-[#0a0f16] transition-colors"
                    />
                  </div>

                  <div className="-mx-1 overflow-x-auto">
                    <div className="flex gap-2 min-w-max px-1">
                      {categories.map((c) => (
                        <button
                          key={c}
                          onClick={() => setActive(c)}
                          className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors font-mono rounded-full border ${
                            active === c
                              ? 'bg-[#0a1628] dark:bg-tech-blue text-white border-[#0a1628] dark:border-tech-blue'
                              : 'bg-white dark:bg-[#0d1117] text-[#57606a] dark:text-white/70 border-black/10 dark:border-white/10 hover:border-tech-blue hover:text-tech-blue'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between bg-[#f6f8fa] dark:bg-[#0d1117] border-t border-black/10 dark:border-white/10 px-4 py-2 font-mono text-[10px] text-[#57606a] dark:text-white/60">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {filtered.length} items indexed · Ready
                </span>
                <div className="flex items-center gap-3">
                  <Wifi className="w-3 h-3" />
                  <Volume2 className="w-3 h-3" />
                  <BatteryFull className="w-3.5 h-3.5" />
                  <span>iBK OS</span>
                </div>
              </div>
            </div>
          </div>
        </section>




        {/* ===== Grid ===== */}
        <section className="py-10 bg-[#fafaf7] dark:bg-[#0b0d12]">
          <div className="container mx-auto px-4">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="font-bebas text-2xl md:text-3xl tracking-wide text-foreground">
                {active === 'All' ? 'All Projects' : active}
              </h2>
              <span className="text-xs font-mono text-muted-foreground">
                {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3 md:gap-4">
              {filtered.map((p) => (
                <Link
                  key={p.id}
                  to={`/store/${p.id}`}
                  className="group flex flex-col items-center text-center"
                >
                  <div className={`relative w-full aspect-square overflow-hidden rounded-2xl ${p.iconBg} mb-2 transition-transform duration-200 group-active:scale-95 shadow-md`}>
                    <img
                      src={p.icon}
                      alt={p.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-poppins text-xs font-semibold text-foreground line-clamp-1 w-full">
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
                    <Star className="w-2.5 h-2.5 fill-tech-yellow text-tech-yellow" />
                    {p.rating}
                  </div>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground font-manrope py-12">No projects match your search.</p>
            )}
          </div>
        </section>

        <SubpageFooter />
      </main>
    </div>
  );
};

export default Store;
