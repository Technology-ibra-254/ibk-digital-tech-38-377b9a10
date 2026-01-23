import * as React from 'react';
import { useLocation } from 'react-router-dom';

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

  // Start loading on route change
  React.useEffect(() => {
    if (previousPath.current === location.pathname) {
      return;
    }
    
    previousPath.current = location.pathname;
    isLoading.current = true;
    window.NProgress?.start();
  }, [location.pathname]);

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
    window.NProgress?.start();
  }, [location.pathname]);
};
