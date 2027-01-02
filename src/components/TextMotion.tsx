import { useEffect } from "react";

const TEXT = "h1, h2, h3, h4, p, li, blockquote";
// Header, dialogs and the home slider handle their own movement
const SKIP = "nav, [role='dialog'], [aria-roledescription='carousel']";

/** Glides text into place as it scrolls into view, on every page. */
const TextMotion = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const seen = new WeakSet<Element>();
    const inView = new IntersectionObserver(
      (entries) => {
        // Items that arrive together follow one another
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.animationDelay = `${Math.min(i, 5) * 80}ms`;
            el.dataset.tx = "in";
            inView.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -24px 0px" },
    );

    const collect = () => {
      document.querySelectorAll<HTMLElement>(TEXT).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (!el.textContent?.trim() || el.closest(SKIP) || el.parentElement?.closest("[data-tx]")) return;
        el.dataset.style = el.matches("h1, h2") ? "wipe" : el.matches("h3, h4") ? "slide" : el.matches("li") ? "step" : "glide";
        el.dataset.tx = "wait";
        inView.observe(el);
      });
    };

    // Pages load lazily, so pick up new text as it appears
    let queued = 0;
    const added = new MutationObserver(() => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(collect);
    });
    added.observe(document.body, { childList: true, subtree: true });
    collect();

    return () => {
      cancelAnimationFrame(queued);
      added.disconnect();
      inView.disconnect();
      document.querySelectorAll<HTMLElement>("[data-tx]").forEach((el) => delete el.dataset.tx);
    };
  }, []);

  return null;
};

export default TextMotion;
