import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Star, Download, ExternalLink, Share2, Check, ChevronLeft, X } from "lucide-react";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { storeProjects } from "@/data/storeProjects";
import ApkDownloadModal from "@/components/ApkDownloadModal";

const StoreDetail = () => {
  const { projectId } = useParams();
  const project = storeProjects.find((p) => p.id === projectId);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [apkOpen, setApkOpen] = useState(false);

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <div className="fixed top-0 left-0 right-0 z-[100]">
          <Navigation />
        </div>
        <main className="pt-[10rem] md:pt-[7.5rem] container mx-auto px-4 py-20 text-center">
          <h1 className="font-archivo text-3xl uppercase mb-4">Project not found</h1>
          <Link to="/store" className="text-tech-blue font-bold underline">Back to store</Link>
        </main>
      </div>
    );
  }

  const handleAction = () => {
    if (project.type === 'app' && project.apkUrl) {
      setApkOpen(true);
      return;
    }
    if (project.link === '#') {
      toast.info(`🚧 ${project.title} is currently in development. Stay tuned!`, { duration: 3000 });
      return;
    }
    setPreviewOpen(true);
  };

  const isApp = project.type === 'app';

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>

      <main className="pt-[10rem] md:pt-[7.5rem]">
        {/* ===== Banner ===== */}
        <section className="relative h-48 md:h-64 overflow-hidden bg-tech-navy">
          <img src={project.banner} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        </section>

        {/* ===== Header card ===== */}
        <section className="container mx-auto px-4 -mt-16 relative z-10">
          <Link to="/store" className="inline-flex items-center gap-1 text-sm font-bold text-foreground/70 hover:text-tech-blue mb-4 font-mono">
            <ChevronLeft className="w-4 h-4" /> STORE
          </Link>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Icon */}
            <div className={`w-28 h-28 md:w-36 md:h-36 ${project.iconBg} overflow-hidden flex-shrink-0 shadow-xl`}>
              <img src={project.icon} alt={project.title} className="w-full h-full object-cover" />
            </div>

            {/* Title block */}
            <div className="flex-1 min-w-0">
              <h1 className="font-archivo text-3xl md:text-5xl uppercase tracking-tight leading-none text-foreground mb-2">
                {project.title}
              </h1>
              <p className="font-outfit text-tech-blue font-bold text-sm mb-4">{project.developer}</p>

              {/* Stats row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground/70 font-mono">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-tech-yellow text-tech-yellow" />
                  <strong className="text-foreground">{project.rating}</strong>
                  <span className="text-xs">({project.reviews})</span>
                </span>
                <span><strong className="text-foreground">{project.category}</strong></span>
                <span className="px-2 py-0.5 bg-muted text-foreground text-xs uppercase">{project.size}</span>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 mt-5">
                <button
                  onClick={handleAction}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-tech-blue text-white font-bold font-poppins hover:bg-tech-blue/90 transition-colors"
                >
                  {isApp ? (
                    <>
                      <Download className="w-4 h-4" />
                      {project.link === '#' ? 'Coming Soon' : 'Install'}
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-4 h-4" />
                      {project.link === '#' ? 'Coming Soon' : 'Open Live'}
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    toast.success('Link copied');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 border-2 border-foreground/20 text-foreground font-bold font-poppins hover:border-tech-blue hover:text-tech-blue transition-colors"
                >
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===== About + Features ===== */}
        <section className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2">
              <h2 className="font-bebas text-2xl tracking-wide text-foreground mb-3">ABOUT THIS {isApp ? 'APP' : 'PROJECT'}</h2>
              <p className="font-manrope text-foreground/80 leading-relaxed text-base mb-8">{project.description}</p>

              <h3 className="font-bebas text-xl tracking-wide text-foreground mb-3">
                {project.screenshots && project.screenshots.length > 1 ? 'SCREENSHOTS' : 'SCREENSHOT'}
              </h3>
              {(() => {
                const shots = project.screenshots && project.screenshots.length > 0
                  ? project.screenshots
                  : [project.banner];
                // Duplicate for seamless RTL marquee when more than 1
                const loop = shots.length > 1 ? [...shots, ...shots] : shots;
                return (
                  <div className="relative overflow-hidden border border-border bg-muted">
                    <div
                      className={shots.length > 1 ? "flex gap-3 p-3 animate-marquee-rtl" : "flex gap-3 p-3"}
                      style={shots.length > 1 ? { width: 'max-content' } : undefined}
                    >
                      {loop.map((src, i) => (
                        <div
                          key={src + i}
                          className="flex-shrink-0 w-40 sm:w-48 md:w-56 aspect-[9/16] overflow-hidden border border-border bg-background"
                        >
                          <img
                            src={src}
                            alt={`${project.title} screenshot ${i + 1}`}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            <aside>
              <h3 className="font-bebas text-xl tracking-wide text-foreground mb-3">FEATURES</h3>
              <ul className="space-y-2 mb-8">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 font-outfit text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-tech-blue mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <h3 className="font-bebas text-xl tracking-wide text-foreground mb-3">TAGS</h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 bg-muted text-foreground text-xs font-mono uppercase">{t}</span>
                ))}
              </div>

              <div className="bg-muted p-4 border-l-4 border-tech-blue">
                <p className="text-xs font-mono uppercase text-muted-foreground mb-1">Developer</p>
                <p className="font-poppins font-bold text-foreground">{project.developer}</p>
                <p className="text-xs text-muted-foreground mt-1">Coast, Kenya</p>
              </div>
            </aside>
          </div>
        </section>

        <SubpageFooter />
      </main>

      {previewOpen && project.link !== '#' && (
        <div className="fixed inset-0 z-[400] bg-black/90 flex flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-3 bg-tech-navy text-white">
            <div className="min-w-0">
              <p className="text-sm font-bold truncate">{project.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Open in new tab
              </a>
              <button
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="w-9 h-9 flex items-center justify-center bg-tech-red hover:bg-tech-red/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <iframe
            src={project.link}
            title={project.title}
            className="flex-1 w-full bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      )}

      {project.apkUrl && (
        <ApkDownloadModal
          open={apkOpen}
          onClose={() => setApkOpen(false)}
          url={project.apkUrl}
          filename={project.apkFilename || `${project.id}.apk`}
          totalSize={project.apkSize}
          appName={project.title}
          appIcon={project.icon}
        />
      )}
    </div>
  );
};

export default StoreDetail;
