import { useEffect, RefObject } from 'react';

export const useScrollZoom = (ref: RefObject<HTMLElement>, options = { startScale: 1.1, endScale: 1 }) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementCenter = rect.top + rect.height / 2;
      
      // Calculate progress: 0 when entering viewport, 1 when centered, then back to 0
      const progress = Math.max(0, Math.min(1, 1 - Math.abs(elementCenter - windowHeight / 2) / (windowHeight / 2)));
      
      // Interpolate scale based on progress
      const scale = options.startScale - (options.startScale - options.endScale) * progress;
      
      element.style.transform = `scale(${scale})`;
      element.style.transition = 'transform 0.3s ease-out';
    };

    // Initial check
    handleScroll();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref, options.startScale, options.endScale]);
};
