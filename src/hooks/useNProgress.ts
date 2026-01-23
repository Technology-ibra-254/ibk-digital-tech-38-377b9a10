import * as React from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

declare global {
  interface Window {
    NProgress: {
      start: () => void;
      done: () => void;
      set: (n: number) => void;
      inc: (amount?: number) => void;
      configure: (options: Record<string, unknown>) => void;
    };
  }
}

// Context to signal when a lazy component has finished loading
interface NProgressContextType {
  signalLoadComplete: () => void;
  startLoading: () => void;
}

const NProgressContext = React.createContext<NProgressContextType | null>(null);

export const NProgressProvider = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const isFirstRender = React.useRef(true);
  const previousPath = React.useRef(location.pathname);
  const isLoading = React.useRef(false);

  // Complete initial load - splash screen handles initial
  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      window.NProgress?.done();
    }
  }, []);

  // Start loading on route change - skip for back/forward (POP) navigation
  React.useEffect(() => {
    if (previousPath.current === location.pathname) {
      return;
    }
    
    previousPath.current = location.pathname;
    
    // Skip progress bar for back/forward navigation (pages are cached)
    if (navigationType === 'POP') {
      return;
    }
    
    isLoading.current = true;
    window.NProgress?.start();
  }, [location.pathname, navigationType]);

  const signalLoadComplete = React.useCallback(() => {
    if (isLoading.current) {
      isLoading.current = false;
      window.NProgress?.done();
    }
  }, []);

  const startLoading = React.useCallback(() => {
    isLoading.current = true;
    window.NProgress?.start();
  }, []);

  const value = React.useMemo(() => ({ signalLoadComplete, startLoading }), [signalLoadComplete, startLoading]);

  return React.createElement(
    NProgressContext.Provider,
    { value },
    children
  );
};

export const useNProgressSignal = () => {
  const context = React.useContext(NProgressContext);
  return context;
};

// Legacy hook for backward compatibility
export const useNProgress = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const isFirstRender = React.useRef(true);
  const previousPath = React.useRef(location.pathname);

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      window.NProgress?.done();
    }
  }, []);

  React.useEffect(() => {
    if (previousPath.current === location.pathname) {
      return;
    }
    
    previousPath.current = location.pathname;
    
    // Skip for back/forward navigation
    if (navigationType === 'POP') {
      return;
    }
    
    window.NProgress?.start();
  }, [location.pathname, navigationType]);
};
