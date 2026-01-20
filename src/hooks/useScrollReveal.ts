import { useEffect } from 'react';

export const useScrollReveal = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          element.classList.add('visible');
          observer.unobserve(element);
        }
      });
    }, observerOptions);

    const selectors = [
      '.scroll-reveal',
      '.scroll-reveal-left', 
      '.scroll-reveal-right',
      '.scroll-reveal-scale',
      '.scroll-reveal-fade',
      '.scroll-reveal-up'
    ].join(', ');

    const initObserver = () => {
      const scrollElements = document.querySelectorAll(selectors);
      
      scrollElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Show elements already in viewport
        if (rect.top < windowHeight * 0.85 && rect.bottom > 0) {
          el.classList.add('visible');
        } else {
          observer.observe(el);
        }
      });
    };

    // Small delay to ensure DOM is ready
    requestAnimationFrame(() => {
      initObserver();
    });

    window.addEventListener('load', initObserver);

    return () => {
      window.removeEventListener('load', initObserver);
      document.querySelectorAll(selectors).forEach((el) => observer.unobserve(el));
    };
  }, []);
};