import { Link } from "react-router-dom";
import { Search, Star, Minus, Square, X, Wifi, Volume2, BatteryFull } from "lucide-react";
import { useState, useMemo } from "react";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { storeProjects } from "@/data/storeProjects";

const categories = ['All', 'Web', 'App', 'Streaming', 'E-Commerce', 'Tools', 'Games', 'Fintech', 'Healthcare', 'Construction', 'Photography', 'Government', 'Audio'];

const Store = () => {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');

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
        {/* ===== PC-style window hero ===== */}
        <section className="bg-gradient-to-b from-[#0067c0] via-[#0078d4] to-[#004a8f] py-8 md:py-14 px-3 md:px-6 relative overflow-hidden">
          {/* faux desktop wallpaper glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_60%)] pointer-events-none" />

          <div className="relative container mx-auto max-w-6xl">
            {/* Window frame */}
            <div className="bg-[#f3f3f3] dark:bg-[#202020] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] border border-black/10 rounded-lg overflow-hidden">
              {/* Title bar */}
              <div className="flex items-center justify-between bg-[#e5e5e5] dark:bg-[#2b2b2b] border-b border-black/10 h-9 px-3">
                <div className="flex items-center gap-2">
                  <img src="/lovable-uploads/ibk-store-logo.jpg" alt="iBK Store" className="w-5 h-5 rounded-sm object-cover" />
                  <span className="font-mono text-[11px] text-[#202020] dark:text-white/90">iBK Store — Apps &amp; Web Projects</span>
                </div>
                <div className="flex items-center">
                  <button className="w-10 h-9 flex items-center justify-center hover:bg-black/10"><Minus className="w-3.5 h-3.5" /></button>
                  <button className="w-10 h-9 flex items-center justify-center hover:bg-black/10"><Square className="w-3 h-3" /></button>
                  <button className="w-10 h-9 flex items-center justify-center hover:bg-red-500 hover:text-white"><X className="w-3.5 h-3.5" /></button>
                </div>
              </div>

              {/* Address / toolbar strip */}
              <div className="flex items-center gap-2 bg-[#f9f9f9] dark:bg-[#252525] border-b border-black/10 px-3 py-2">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                  <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2 h-2 rounded-full bg-[#28c941]" />
                </div>
                <div className="flex-1 bg-white dark:bg-[#1a1a1a] border border-black/10 rounded px-3 py-1 font-mono text-[11px] text-[#606060] dark:text-white/60 truncate">
                  ibkdigitaltech.com › store › apps
                </div>
              </div>

              {/* Window body */}
              <div className="p-5 md:p-10 bg-white dark:bg-[#1c1c1c]">
                <div className="flex items-start gap-4 md:gap-6 mb-6">
                  <img
                    src="/lovable-uploads/ibk-store-logo.jpg"
                    alt="iBK Store"
                    className="w-20 h-20 md:w-28 md:h-28 rounded-2xl object-cover shadow-lg border border-black/5 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#0067c0] mb-2">
                      iBK Project Store
                    </div>
                    <h1 className="font-archivo text-3xl md:text-5xl uppercase tracking-tight leading-none text-[#202020] dark:text-white mb-2">
                      Apps &amp; Web Projects
                    </h1>
                    <p className="font-outfit text-sm md:text-base text-[#5a5a5a] dark:text-white/70 max-w-2xl">
                      Browse every product built by iBK Digital Tech. Tap a tile to open its dashboard, launch the live project, or install the app.
                    </p>
                  </div>
                </div>

                {/* Search */}
                <div className="relative max-w-xl">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#606060]" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search apps and projects…"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#f3f3f3] dark:bg-[#2b2b2b] border border-black/10 rounded-md text-[#202020] dark:text-white font-manrope text-sm placeholder:text-[#808080] focus:outline-none focus:border-[#0078d4] focus:bg-white"
                  />
                </div>

                {/* Category chips */}
                <div className="mt-5 -mx-1 overflow-x-auto">
                  <div className="flex gap-2 min-w-max px-1">
                    {categories.map((c) => (
                      <button
                        key={c}
                        onClick={() => setActive(c)}
                        className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors font-mono rounded-md border ${
                          active === c
                            ? 'bg-[#0078d4] text-white border-[#0078d4]'
                            : 'bg-white dark:bg-[#2b2b2b] text-[#404040] dark:text-white/80 border-black/10 hover:bg-[#f0f6ff]'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between bg-[#e5e5e5] dark:bg-[#2b2b2b] border-t border-black/10 px-3 py-1.5 font-mono text-[10px] text-[#404040] dark:text-white/70">
                <span>{filtered.length} items · Ready</span>
                <div className="flex items-center gap-3">
                  <Wifi className="w-3 h-3" />
                  <Volume2 className="w-3 h-3" />
                  <BatteryFull className="w-3.5 h-3.5" />
                  <span>iBK OS · {new Date().toLocaleDateString()}</span>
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
