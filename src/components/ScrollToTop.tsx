import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to the top on a new page, or to the section named after "#" in the address. */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }

    // The home page loads lazily, so wait for the section to appear
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        // 120px keeps the section clear of the fixed header
        const top = target.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, left: 0, behavior: 'instant' });
      }
      if (target || ++tries > 50) window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToTop;
