import { useEffect, useRef, useState } from 'react';

export const useScrollZoom = (options = { startScale: 1.05, endScale: 1, speed: 0.0003 }) => {
  const [scale, setScale] = useState(options.startScale);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) return;
      
      rafRef.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        
        // Calculate progress based on scroll position (0 to 1 over first viewport)
        const progress = Math.min(1, scrollY / windowHeight);
        
        // Smooth zoom out from startScale to endScale
        const newScale = options.startScale - (options.startScale - options.endScale) * progress;
        
        setScale(Math.max(options.endScale, newScale));
        rafRef.current = null;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [options.startScale, options.endScale]);

  return scale;
};
