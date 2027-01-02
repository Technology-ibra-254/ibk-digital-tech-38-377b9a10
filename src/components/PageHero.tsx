import * as React from "react";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { accentFor } from "@/lib/accents";

interface PageHeroProps {
  image?: string;
  alt?: string;
  /** Show the whole picture (for posters and screenshots) instead of cropping */
  contain?: boolean;
  /** On phones, show the picture edge to edge at its own height, with no side gaps or cropping */
  fullWidthMobile?: boolean;
  /** Which part of a cropped picture stays in view, as CSS object-position */
  position?: string;
  /** Keep the text below the picture, for posters that must stay fully visible */
  stacked?: boolean;
  /** Replaces the picture, e.g. a slideshow */
  media?: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
  /** Use pt-[7.5rem] on pages that sit under the fixed header */
  className?: string;
}

/** Inside-page hero: edge-to-edge picture, then a soft blue panel with heading, text and buttons. */
const PageHero = ({ image, alt = "", contain, fullWidthMobile, position = "50% 25%", stacked, media, title, children, className }: PageHeroProps) => {
  const accent = accentFor(useLocation().pathname);
  return (
  <section
    className={cn("accent-hero", accent.ink === "#ffffff" ? "on-dark" : "on-light", className)}
    style={{ "--hero-bg": accent.bg, "--hero-ink": accent.ink } as React.CSSProperties}
  >
    <div className={cn((image || media) && (stacked ? "md:grid md:grid-cols-2" : "hero-overlay"))}>
      {(image || media) && (
        <div className={cn("hero-media relative w-full overflow-hidden bg-white md:order-2 md:aspect-auto md:min-h-[26rem]", !fullWidthMobile && "aspect-[720/455]")}>
          {media ?? (
            <img
              src={image}
              style={{ objectPosition: position }}
              alt={alt}
              className={cn(
                fullWidthMobile ? "block h-auto w-full md:absolute md:inset-0 md:h-full" : "absolute inset-0 h-full w-full",
                contain ? "object-contain" : "object-cover",
              )}
            />
          )}
        </div>
      )}
      <div className="accent-panel flex min-w-0 flex-col justify-center px-5 pb-16 pt-10 md:px-10 md:py-16 lg:px-16">
        <h1 className="mb-5 break-words text-[1.6rem] !leading-tight text-[#111] md:text-[2.25rem]">{title}</h1>
        <div className="space-y-4 text-base leading-relaxed md:text-lg">{children}</div>
      </div>
    </div>
  </section>
  );
};

export const heroButton =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#0067b8] px-6 text-base font-semibold text-white hover:bg-[#005a9e] hover:text-white";
export const heroButtonOutline =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#111] px-6 text-base font-semibold text-[#111] hover:bg-white/40";

export default PageHero;
