import { useEffect } from 'react';

export const useScrollReveal = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add staggered animation delay based on element class
          const element = entry.target as HTMLElement;
          const staggerClass = [...element.classList].find(cls => cls.startsWith('stagger-'));
          const delay = staggerClass ? parseInt(staggerClass.split('-')[1]) * 0.1 : 0;
          
          setTimeout(() => {
            element.classList.add('visible');
          }, delay * 1000);
        }
      });
    }, observerOptions);

    // Observe all elements with scroll-reveal class
    const scrollElements = document.querySelectorAll('.scroll-reveal');
    scrollElements.forEach((el) => observer.observe(el));

    return () => {
      scrollElements.forEach((el) => observer.unobserve(el));
    };
  }, []);
};