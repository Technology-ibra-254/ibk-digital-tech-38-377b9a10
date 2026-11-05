import * as React from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollReveal = () => {
  const location = useLocation();

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const observe = () => {
      const elements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .scroll-reveal-up, .scroll-reveal-fade, .scroll-reveal-card, .scroll-zoom-in, .scroll-zoom-in-strong, .scroll-zoom-settle, .reveal-left-to-right'
      );
      elements.forEach((el) => observer.observe(el));
    };

    const t1 = setTimeout(observe, 80);
    const t2 = setTimeout(observe, 400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      observer.disconnect();
    };
  }, [location.pathname]);
};

export default useScrollReveal;
