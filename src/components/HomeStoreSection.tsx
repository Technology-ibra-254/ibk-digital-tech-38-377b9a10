import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { storeProjects } from "@/data/storeProjects";

const HomeStoreSection = () => {
  const featured = storeProjects.slice(0, 20);

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="scroll-reveal-up flex items-end justify-between mb-10 flex-wrap gap-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary mb-2">Projects</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">Apps &amp; web projects</h2>
            <p className="text-lg text-muted-foreground">
              Open any project to view details, launch it live or download the app.
            </p>
          </div>
          <Link
            to="/store"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold rounded-sm hover:bg-primary/90 transition-colors"
          >
            Open store <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {featured.map((p, index) => (
            <Link
              key={p.id}
              to={`/store/${p.id}`}
              style={{ transitionDelay: `${Math.min(index * 0.05, 0.5)}s` }}
              className="reveal-left-to-right group flex flex-col items-center text-center bg-card border border-border rounded-lg p-3 hover:shadow-md transition-shadow"
            >
              <div className={`w-full aspect-square overflow-hidden rounded-lg ${p.iconBg} mb-2`}>
                <img src={p.icon} alt={p.title} className="w-full h-full object-cover object-top" loading="lazy" />
              </div>
              <h3 className="text-xs font-semibold text-foreground line-clamp-1 w-full">{p.title}</h3>
              <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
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
