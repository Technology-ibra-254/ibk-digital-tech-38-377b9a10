import { Link } from "react-router-dom";
import { Search, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import StoreHeader from "@/components/StoreHeader";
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
      <StoreHeader />

      <main className="pt-14 md:pt-16">

        {/* ===== Hero with ad slider ===== */}
        <section className="bg-band border-b border-border">
          <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
            {/* Heading */}
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/lovable-uploads/ibk-store-logo.jpg"
                alt="iBK Store"
                className="w-12 h-12 md:w-14 md:h-14 rounded-lg object-cover border border-border"
              />
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">
                iBK Project Store
              </p>
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold text-foreground mb-4 max-w-2xl leading-tight">
              Every project. One catalogue.
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              A curated shelf of every app, website and platform built by iBK Digital Tech.
              Tap any tile to launch the live product or read the build story.
            </p>

            {/* Sliding ad banners */}
            <div className="relative rounded-lg overflow-hidden border border-border shadow-sm mb-8">
              <div className="relative aspect-[5/2] md:aspect-[16/5] bg-muted">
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
                  className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-background/90 hover:bg-background text-foreground border border-border flex items-center justify-center transition-colors"
                  aria-label="Previous ad"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setAdIdx((i) => (i + 1) % ads.length)}
                  className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-background/90 hover:bg-background text-foreground border border-border flex items-center justify-center transition-colors"
                  aria-label="Next ad"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {ads.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setAdIdx(i)}
                      className={`h-1.5 rounded-full transition-all ${i === adIdx ? 'w-6 bg-primary' : 'w-1.5 bg-white/70'}`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Search + chips */}
            <div className="space-y-4">
              <div className="relative max-w-2xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search apps, websites and tools…"
                  className="w-full pl-11 pr-4 py-2.5 bg-card border border-border rounded-sm text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>

              <div className="-mx-1 overflow-x-auto">
                <div className="flex gap-2 min-w-max px-1">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setActive(c)}
                      className={`px-3.5 py-1.5 text-xs font-semibold transition-colors rounded-sm border ${
                        active === c
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-card text-foreground border-border hover:border-primary hover:text-primary'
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
        <section className="py-10 md:py-14 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                {active === 'All' ? 'All projects' : active}
              </h2>
              <span className="text-xs text-muted-foreground">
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
                  <div className={`relative w-full aspect-square overflow-hidden rounded-lg ${p.iconBg} mb-2 border border-border transition-shadow duration-200 group-hover:shadow-md`}>
                    <img
                      src={p.icon}
                      alt={p.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-xs font-semibold text-foreground line-clamp-1 w-full group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Star className="w-2.5 h-2.5 fill-tech-yellow text-tech-yellow" />
                    {p.rating}
                  </div>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No projects match your search.</p>
            )}
          </div>
        </section>

        <SubpageFooter />
      </main>
    </div>
  );
};

export default Store;
