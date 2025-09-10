import { useEffect, useState } from 'react';

export const useScrollBounce = () => {
  const [isAtEdge, setIsAtEdge] = useState(false);
  const [shouldBounce, setShouldBounce] = useState(false);

  useEffect(() => {
    let bounceTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Check if we're at the top (with small tolerance)
      const atTop = scrollTop <= 10;
      // Check if we're at the bottom (with small tolerance)
      const atBottom = scrollTop + windowHeight >= documentHeight - 10;
      
      const atEdge = atTop || atBottom;
      
      if (atEdge && !isAtEdge) {
        setIsAtEdge(true);
        setShouldBounce(true);
        
        // Reset bounce after animation completes
        bounceTimeout = setTimeout(() => {
          setShouldBounce(false);
        }, 600);
      } else if (!atEdge && isAtEdge) {
        setIsAtEdge(false);
        setShouldBounce(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (bounceTimeout) clearTimeout(bounceTimeout);
    };
  }, [isAtEdge]);

  return { isAtEdge, shouldBounce };
};