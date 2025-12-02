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

    const initObserver = () => {
      const scrollElements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .scroll-reveal-fade'
      );
      
      scrollElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // More generous viewport detection - show if any part is visible
        const isInViewport = (
          rect.top < windowHeight * 0.9 && 
          rect.bottom > 0 &&
          rect.top > -rect.height * 0.5
        );
        
        if (isInViewport) {
          // Immediately add visible class for elements in viewport
          el.classList.add('visible');
        } else {
          observer.observe(el);
        }
      });
    };

    // Initialize immediately and on load
    initObserver();
    window.addEventListener('load', initObserver);

    return () => {
      window.removeEventListener('load', initObserver);
      const scrollElements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .scroll-reveal-fade'
      );
      scrollElements.forEach((el) => observer.unobserve(el));
    };
  }, []);
};