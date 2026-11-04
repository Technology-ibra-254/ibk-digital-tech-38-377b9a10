import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { useNProgressSignal } from '@/hooks/useNProgress';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface LazyPageProps {
  children: React.ReactNode;
}

/**
 * Windows Insider-style page transition: the new page's content fades up
 * (opacity 0 -> 1, translateY 60px -> 0 over .8s ease-in-out, exactly the
 * site's fade-up values). The wrapper clears its transform after the
 * animation so fixed headers inside pages keep working.
 */
const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [entered, setEntered] = React.useState(false);

  return (
    <div
      className={entered ? undefined : 'page-fade-in'}
      onAnimationEnd={() => setEntered(true)}
    >
      {children}
    </div>
  );
};

/**
 * Wrapper component for lazy-loaded pages that signals NProgress
 * when the component has finished loading and rendering.
 * Also enables scroll-reveal animations app-wide and replays the
 * page fade-up transition on every route change.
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

  return (
    <div key={location.pathname}>
      <PageTransition>{children}</PageTransition>
    </div>
  );
};

export default LazyPage;
