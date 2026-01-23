import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { useNProgressSignal } from '@/hooks/useNProgress';

interface LazyPageProps {
  children: React.ReactNode;
}

/**
 * Wrapper component for lazy-loaded pages that signals NProgress
 * when the component has finished loading and rendering.
 * Responds to every route change, not just initial mount.
 */
const LazyPage: React.FC<LazyPageProps> = ({ children }) => {
  const nprogress = useNProgressSignal();
  const location = useLocation();

  React.useEffect(() => {
    // Signal complete on every route change (when this page mounts/updates)
    requestAnimationFrame(() => {
      nprogress?.signalLoadComplete();
    });
  }, [location.pathname, nprogress]);

  return <>{children}</>;
};

export default LazyPage;
