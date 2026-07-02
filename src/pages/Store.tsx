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
        {/* ===== Store header ===== */}
        <section className="bg-tech-blue text-white">
          <div className="container mx-auto px-4 py-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-white/15 flex items-center justify-center">
                <Grid3x3 className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.25em]">iBK Project Store</span>
            </div>
            <h1 className="font-archivo text-4xl md:text-6xl uppercase tracking-tight leading-none mb-3">
              Apps &amp; Web Projects
            </h1>
            <p className="font-outfit text-base md:text-lg text-white/85 max-w-2xl mb-6">
              Browse the full collection of products built by iBK Digital Tech. Tap any tile to open its dashboard, then launch the live project or download the app.
            </p>

            {/* Search */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-tech-navy" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps and projects"
                className="w-full pl-11 pr-4 py-3 bg-white text-tech-navy font-manrope text-sm placeholder:text-tech-navy/50 focus:outline-none"
              />
            </div>
          </div>

          {/* Category chips */}
          <div className="border-t border-white/15">
            <div className="container mx-auto px-4 py-3 overflow-x-auto">
              <div className="flex gap-2 min-w-max">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors font-mono ${
                      active === c
                        ? 'bg-white text-tech-blue'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {c}
                  </button>
                ))}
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
