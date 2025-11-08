import { useEffect } from 'react';

export const useScrollReveal = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add visible class to trigger animation
          const element = entry.target as HTMLElement;
          
          // Add a small delay to create a smoother effect
          setTimeout(() => {
            element.classList.add('visible');
          }, 50);
          
          // Stop observing once animated
          observer.unobserve(element);
        }
      });
    }, observerOptions);

    const initObserver = () => {
      // Find all elements with scroll reveal classes
      const scrollElements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .scroll-reveal-fade'
      );
      
      scrollElements.forEach((el) => {
        // Immediately show elements already in viewport on initial load
        const rect = el.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
        
        if (isInViewport) {
          setTimeout(() => {
            el.classList.add('visible');
          }, 100);
        } else {
          observer.observe(el);
        }
      });
    };

    // Ensure DOM is ready before observing
    const timeoutId = setTimeout(initObserver, 100);

    return () => {
      clearTimeout(timeoutId);
      const scrollElements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .scroll-reveal-fade'
      );
      scrollElements.forEach((el) => observer.unobserve(el));
    };
  }, []);
};