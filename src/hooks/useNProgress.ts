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
  const previousPath = React.useRef(location.pathname);

  // Complete initial load
  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      // Don't start NProgress on initial load - splash screen handles it
      window.NProgress?.done();
      return;
    }
  }, []);

  // Handle route changes (not initial load)
  React.useEffect(() => {
    // Skip if this is the first render or coming from splash (homepage initial)
    if (isFirstRender.current) return;
    
    // Only trigger NProgress for actual navigation (path changed)
    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname;
      window.NProgress?.start();
      
      // Complete after a short delay for smooth transition
      const timer = setTimeout(() => {
        window.NProgress?.done();
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [location.pathname]);
};
