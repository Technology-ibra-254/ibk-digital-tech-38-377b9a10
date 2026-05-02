import { Link } from "react-router-dom";
import { Star, Grid3x3, ArrowRight } from "lucide-react";
import { storeProjects } from "@/data/storeProjects";

const HomeStoreSection = () => {
  const featured = storeProjects.slice(0, 12);

  return (
    <section className="py-16 bg-tech-navy text-white relative overflow-hidden">
      {/* decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-tech-yellow flex items-center justify-center">
                <Grid3x3 className="w-4 h-4 text-tech-navy" />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-tech-yellow">iBK Project Store</span>
            </div>
            <h2 className="font-archivo text-3xl md:text-5xl uppercase tracking-tight leading-none">
              Apps &amp; Web Projects
            </h2>
            <p className="font-outfit text-white/75 mt-2 max-w-xl">
              Tap any tile to open its dashboard, view details, and launch the live project or download the app.
            </p>
          </div>
          <Link
            to="/store"
            className="inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-5 py-2.5 font-bold font-poppins hover:bg-white transition-colors"
          >
            Open Store <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Play Store style icon grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-4 md:gap-6">
          {featured.map((p) => (
            <Link
              key={p.id}
              to={`/store/${p.id}`}
              className="group flex flex-col items-center text-center"
            >
              <div className={`relative w-full aspect-square overflow-hidden ${p.iconBg} mb-2 transition-transform duration-200 group-active:scale-95 group-hover:-translate-y-1`}>
                <img src={p.icon} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                <span className="absolute top-1 right-1 px-1.5 py-0.5 bg-black/70 text-white text-[9px] font-mono uppercase">
                  {p.size}
                </span>
              </div>
              <h3 className="font-poppins text-xs md:text-sm font-semibold text-white line-clamp-1 w-full">
                {p.title}
              </h3>
              <div className="flex items-center gap-1 text-[11px] text-white/70 font-mono">
                <Star className="w-3 h-3 fill-tech-yellow text-tech-yellow" />
                {p.rating}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeStoreSection;
