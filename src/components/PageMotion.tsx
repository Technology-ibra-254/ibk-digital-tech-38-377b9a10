import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ease = "cubic-bezier(0.1, 0.9, 0.2, 1)"; // Windows "decelerate" curve

/* Page changes take turns between these */
const pages: Keyframe[][] = [
  [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }],      // entrance
  [{ opacity: 0, transform: "translateX(40px)" }, { opacity: 1, transform: "none" }],      // slide from side
  [{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "none" }],           // drill in
];
/* Sections, cards and pictures as they scroll into view */
const sections: Keyframe[][] = [
  [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }],      // rise
  [{ opacity: 0.2, clipPath: "inset(0 0 25% 0)" }, { opacity: 1, clipPath: "inset(0)" }],  // unfold
];
const cards: Keyframe[][] = [
  [{ opacity: 0, transform: "scale(0.9)" }, { opacity: 1, transform: "none" }],            // pop
  [{ opacity: 0, transform: "translateX(-32px)" }, { opacity: 1, transform: "none" }],     // from left
  [{ opacity: 0, transform: "translateX(32px)" }, { opacity: 1, transform: "none" }],      // from right
  [{ opacity: 0, transform: "perspective(700px) rotateX(14deg) translateY(20px)" }, { opacity: 1, transform: "none" }], // tilt
];
const pictures: Keyframe[] = [{ opacity: 0, transform: "scale(1.08)" }, { opacity: 1, transform: "none" }]; // settle

const CARD = ".bg-card, article, li > a.group, .grid > a";
const SKIP = "nav, header, [role='dialog'], [aria-roledescription='carousel']";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Page, section, card and picture transitions. Content is never left hidden: each plays once and ends. */
const PageMotion = () => {
  const { pathname } = useLocation();
  const visits = useRef(0);

  useEffect(() => {
    if (still() || !("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const seen = new WeakSet<Element>();
    const frames = new WeakMap<Element, Keyframe[]>();
    let section = 0;
    let card = 0;

    const inView = new IntersectionObserver(
      (entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          inView.unobserve(e.target);
          e.target.animate(frames.get(e.target)!, {
            duration: 650, delay: Math.min(i, 5) * 70, easing: ease, fill: "backwards",
          });
        });
      },
      { rootMargin: "0px 0px -40px 0px" },
    );

    const watch = (el: Element, k: Keyframe[]) => {
      if (seen.has(el) || el.closest(SKIP)) return;
      seen.add(el);
      frames.set(el, k);
      inView.observe(el);
    };

    // Most pages wrap their content in <main>; the others are found through their hero
    const root = () => document.querySelector("main") ?? document.querySelector(".accent-hero")?.parentElement;

    const collect = () => {
      const page = root();
      if (!page) return;
      page.querySelectorAll("section").forEach((el) => {
        if (!seen.has(el)) watch(el, sections[section++ % sections.length]);
      });
      page.querySelectorAll(CARD).forEach((el) => {
        if (!seen.has(el)) watch(el, cards[card++ % cards.length]);
      });
      page.querySelectorAll("img").forEach((el) => watch(el, pictures));
    };

    // The page itself: wait for lazy content, then play the next page style
    const style = pages[visits.current++ % pages.length];
    let entered = false;
    const enter = () => {
      const page = root();
      if (entered || !page) return;
      entered = true;
      // Leave the header alone so it does not move with the page
      const parts = page.tagName === "MAIN" ? [page] : Array.from(page.children).filter((c) => !c.matches(SKIP));
      parts.forEach((part) => part.animate(style, { duration: 500, easing: ease }));
    };

    let queued = 0;
    const added = new MutationObserver(() => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(() => { enter(); collect(); });
    });
    added.observe(document.body, { childList: true, subtree: true });
    queued = requestAnimationFrame(() => { enter(); collect(); });

    return () => {
      cancelAnimationFrame(queued);
      added.disconnect();
      inView.disconnect();
    };
  }, [pathname]);

  return null;
};

export default PageMotion;
