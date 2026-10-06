import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Star, Download, ExternalLink, Share2, Check, X } from "lucide-react";
import { toast } from "sonner";
import StoreHeader from "@/components/StoreHeader";
import SubpageFooter from "@/components/SubpageFooter";
import ApkDownloadModal from "@/components/ApkDownloadModal";
import { storeProjects } from "@/data/storeProjects";
import { Button } from "@/components/ui/button";


const StoreDetail = () => {
  const { projectId } = useParams();
  const project = storeProjects.find((p) => p.id === projectId);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [apkOpen, setApkOpen] = useState(false);
  
  

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <StoreHeader showBack />
        <main className="pt-14 md:pt-16 container mx-auto px-4 py-20 text-center">

          <h1 className="text-3xl mb-4">Project not found</h1>
          <Button asChild><Link to="/store">Browse projects</Link></Button>
        </main>
      </div>
    );
  }

  const handleAction = () => {
    if (project.apkUrl) {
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
      <StoreHeader showBack />

      <main className="pt-14 md:pt-16">

        {/* ===== Banner ===== */}
        <section className="bg-band border-b border-border">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:px-8 md:py-16 lg:grid-cols-2">
          <div className="flex flex-col gap-6 items-start">
            {/* Icon */}
            <div className={`w-20 h-20 md:w-24 md:h-24 ${project.iconBg} overflow-hidden flex-shrink-0 rounded-lg border border-border`}>
              <img src={project.icon} alt={project.title} className="w-full h-full object-cover" />
            </div>

            {/* Title block */}
            <div className="flex-1 min-w-0">
              <p className="mb-3 text-sm font-semibold text-primary">iBK Store / {project.category}</p>
              <h1 className="text-3xl md:text-4xl leading-tight text-foreground mb-2 break-words">
                {project.title}
              </h1>
              <p className="text-muted-foreground text-base mb-4 break-words">{project.developer}</p>

              {/* Stats row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-tech-yellow text-tech-yellow" />
                  <strong className="text-foreground">{project.rating}</strong>
                  <span className="text-xs">({project.reviews})</span>
                </span>
                <span><strong className="text-foreground">{project.category}</strong></span>
                <span className="text-sm">{project.size}</span>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 mt-5">
                <Button
                  onClick={handleAction}
                  className="rounded-sm px-6"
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
                </Button>
                <Button variant="outline"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(window.location.href);
                      toast.success('Link copied');
                    } catch {
                      toast.error('Unable to copy the link. Please share the address from your browser.');
                    }
                  }}
                  className="rounded-sm"
                >
                  <Share2 className="w-4 h-4" /> Share
                </Button>
              </div>
            </div>
          </div>
          <img src={project.banner} alt={`${project.title} preview`} className="aspect-video w-full rounded-lg object-contain bg-card" />
          </div>
        </section>

        {/* ===== About + Features ===== */}
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2">
              <h2 className="text-2xl text-foreground mb-4">About this {isApp ? 'app' : 'project'}</h2>
              <p className="text-muted-foreground leading-relaxed text-base mb-10 break-words">{project.description}</p>

              <h3 className="text-xl text-foreground mb-4">
                {project.screenshots && project.screenshots.length > 1 ? 'Screenshots' : 'Screenshot'}
              </h3>
              {(() => {
                const shots = project.screenshots && project.screenshots.length > 0
                  ? project.screenshots
                  : [project.banner];
                // Duplicate for seamless RTL marquee when more than 1
                const loop = shots.length > 1 ? [...shots, ...shots] : shots;
                return (
                  <div className="relative overflow-hidden">
                    <div
                      className={shots.length > 1 ? "flex w-max gap-4 animate-marquee-rtl motion-reduce:animate-none" : "flex gap-4"}
                      style={shots.length > 1 ? { width: 'max-content' } : undefined}
                    >
                      {loop.map((src, i) => (
                        <div
                          key={src + i}
                          className="flex-shrink-0 w-40 sm:w-48 md:w-56 aspect-[9/16] overflow-hidden rounded-lg border border-border bg-muted"
                        >
                          <img
                            src={src}
                            alt={`${project.title} screenshot ${i + 1}`}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            <aside>
              <h3 className="text-xl text-foreground mb-4">Features</h3>
              <ul className="space-y-2 mb-8">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-base text-muted-foreground">
                    <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <h3 className="text-xl text-foreground mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((t) => (
                  <span key={t} className="rounded-sm px-3 py-1 bg-muted text-muted-foreground text-sm">{t}</span>
                ))}
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-sm text-muted-foreground mb-1">Developer</p>
                <p className="font-semibold text-foreground">{project.developer}</p>
                <p className="text-xs text-muted-foreground mt-1">Coast, Kenya</p>
              </div>
            </aside>
          </div>
        </section>

        <SubpageFooter />
      </main>

      {previewOpen && project.link !== '#' && (
        <div role="dialog" aria-modal="true" aria-label={`${project.title} live preview`} className="fixed inset-0 z-[400] bg-background flex flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-background text-foreground">
            <div className="min-w-0">
              <p className="text-sm font-bold truncate">{project.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="sm" className="hidden rounded-sm sm:inline-flex"><a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Open in new tab
              </a></Button>
              <Button variant="ghost" size="icon"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="h-9 w-9 rounded-sm"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <iframe
            src={project.link}
            title={project.title}
            className="min-h-0 flex-1 w-full bg-background"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      )}

      {project.apkUrl && (
        <ApkDownloadModal
          open={apkOpen}
          onClose={() => setApkOpen(false)}
          url={project.apkUrl}
          filename={project.apkFilename || `${project.title}.apk`}
          totalSize={project.apkSize}
          appName={project.title}
          appIcon={project.icon}
        />
      )}
    </div>
  );
};

export default StoreDetail;
