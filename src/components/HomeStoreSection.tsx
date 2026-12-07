import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storeProjects } from "@/data/storeProjects";

const HomeStoreSection = () => {
  const featured = storeProjects.slice(0, 20);

  return (
    <section className="bg-background py-12 md:py-16">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="scroll-reveal-up mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold text-primary">Projects</p>
            <h2 className="mb-3 text-3xl font-semibold text-foreground md:text-4xl">Apps &amp; web projects</h2>
            <p className="text-base text-muted-foreground md:text-lg">
              Open any project to view details, launch it live or download the app.
            </p>
          </div>
          <Button asChild size="sm" className="rounded-sm">
            <Link to="/store">
              Open store <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="border-y border-border">
          {featured.map((p, index) => (
            <Link
              key={p.id}
              to={`/store/${p.id}`}
              style={{ transitionDelay: `${Math.min(index * 0.05, 0.5)}s` }}
              className="scroll-reveal-card group grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4 border-b border-border px-2 py-4 transition-colors last:border-b-0 hover:bg-band/50 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 sm:px-4 sm:py-5 lg:grid-cols-[15rem_minmax(0,1fr)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-muted">
                <img
                  src={p.banner || p.icon}
                  alt={`${p.title} project preview`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="flex min-w-0 flex-col justify-center gap-1.5 sm:gap-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted-foreground">
                  <span>{p.category}</span>
                  <span>{p.type === "app" ? "App" : "Website"}</span>
                </div>
                <div className="flex min-w-0 items-start justify-between gap-2">
                  <h3 className="line-clamp-2 min-w-0 text-base font-semibold text-foreground group-hover:text-primary sm:text-lg">
                    {p.title}
                  </h3>
                  <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground sm:text-sm">
                    <Star aria-hidden="true" className="h-3.5 w-3.5 fill-tech-yellow text-tech-yellow" />
                    {p.rating}
                  </span>
                </div>
                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground sm:line-clamp-3 sm:text-base">
                  {p.shortDescription || p.description}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  View project <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeStoreSection;
