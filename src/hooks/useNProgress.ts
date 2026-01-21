import * as React from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    NProgress: {
      start: () => void;
      done: () => void;
      configure: (options: Record<string, unknown>) => void;
    };
  }
}

export const useNProgress = () => {
  const location = useLocation();
  const isFirstRender = React.useRef(true);

  // Complete initial load
  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      // Small delay to ensure content is rendered
      const timer = setTimeout(() => {
        window.NProgress?.done();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  // Handle route changes
  React.useEffect(() => {
    window.NProgress?.start();
    
    // Complete after a short delay for smooth transition
    const timer = setTimeout(() => {
      window.NProgress?.done();
    }, 300);

    return () => clearTimeout(timer);
  }, [location.pathname]);
};
