import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { useNProgressSignal } from '@/hooks/useNProgress';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface LazyPageProps {
  children: React.ReactNode;
}

/**
 * Wrapper component for lazy-loaded pages that signals NProgress
 * when the component has finished loading and rendering.
 * Also enables scroll-reveal animations app-wide.
 */
const LazyPage: React.FC<LazyPageProps> = ({ children }) => {
  const nprogress = useNProgressSignal();
  const location = useLocation();
  useScrollReveal();

  React.useEffect(() => {
    requestAnimationFrame(() => {
      nprogress?.signalLoadComplete();
    });
  }, [location.pathname, nprogress]);

  return <>{children}</>;
};

export default LazyPage;
