import * as React from 'react';
import { useNProgressSignal } from '@/hooks/useNProgress';

interface LazyPageProps {
  children: React.ReactNode;
}

/**
 * Wrapper component for lazy-loaded pages that signals NProgress
 * when the component has finished loading and rendering.
 */
const LazyPage: React.FC<LazyPageProps> = ({ children }) => {
  const nprogress = useNProgressSignal();
  const hasSignaled = React.useRef(false);

  React.useEffect(() => {
    // Signal complete once mounted (lazy load finished)
    if (!hasSignaled.current) {
      hasSignaled.current = true;
      // Small delay to ensure content is painted
      requestAnimationFrame(() => {
        nprogress?.signalLoadComplete();
      });
    }
  }, [nprogress]);

  return <>{children}</>;
};

export default LazyPage;
