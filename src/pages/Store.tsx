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
        {/* ===== Cinematic hero with background + ad slider ===== */}
        <section className="relative overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src="/lovable-uploads/store-hero-bg.jpg"
              alt=""
              className="w-full h-full object-cover"
              width={1920}
              height={1088}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/85 via-[#0a1628]/75 to-[#0a1628]" />
            <div
              className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-tech-red/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-tech-blue/20 blur-3xl pointer-events-none" />

          <div className="relative container mx-auto max-w-6xl px-4 py-12 md:py-20">
            {/* Heading */}
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/lovable-uploads/ibk-store-logo.jpg"
                alt="iBK Store"
                className="w-14 h-14 md:w-16 md:h-16 rounded-2xl object-cover ring-2 ring-white/20 shadow-2xl"
              />
              <div className="inline-flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-tech-yellow">
                <Sparkles className="w-3.5 h-3.5" />
                iBK Project Store
              </div>
            </div>
            <h1 className="font-archivo text-4xl md:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.95] text-white mb-4 max-w-3xl">
              Every project. <span className="text-tech-yellow">One</span> catalogue.
            </h1>
            <p className="font-outfit text-sm md:text-lg text-white/70 max-w-2xl leading-relaxed mb-8">
              A curated shelf of every app, website and platform built by iBK Digital Tech.
              Tap any tile to launch the live product or read the build story.
            </p>

            {/* Sliding ad banners */}
            <div className="relative rounded-2xl overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10 mb-8">
              <div className="relative aspect-[5/2] md:aspect-[16/5] bg-black">
                {ads.map((ad, i) => (
                  <a
                    key={ad.title}
                    href={ad.href}
                    className={`absolute inset-0 transition-opacity duration-700 ${i === adIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                  >
                    <img
                      src={ad.img}
                      alt={ad.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </a>
                ))}
                <button
                  onClick={() => setAdIdx((i) => (i - 1 + ads.length) % ads.length)}
                  className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
                  aria-label="Previous ad"
                >
                  <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <button
                  onClick={() => setAdIdx((i) => (i + 1) % ads.length)}
                  className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
                  aria-label="Next ad"
                >
                  <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {ads.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setAdIdx(i)}
                      className={`h-1.5 rounded-full transition-all ${i === adIdx ? 'w-6 bg-tech-yellow' : 'w-1.5 bg-white/60'}`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Search + chips */}
            <div className="space-y-4">
              <div className="relative max-w-2xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search apps, websites and tools…"
                  className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/15 rounded-lg text-white font-manrope text-sm placeholder:text-white/50 focus:outline-none focus:border-tech-yellow focus:bg-white/15 transition-colors backdrop-blur-sm"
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
                          ? 'bg-tech-yellow text-tech-navy border-tech-yellow'
                          : 'bg-white/5 text-white/80 border-white/15 hover:border-tech-yellow hover:text-tech-yellow'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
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
