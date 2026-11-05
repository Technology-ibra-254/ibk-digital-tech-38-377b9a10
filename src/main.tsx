import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { ThemeProvider } from "next-themes";
import { BrowserRouter } from "react-router-dom";
import App from './App.tsx'
import './index.css'

// Auto-recover from stale lazy-chunk imports after a redeploy.
// When the browser has an old index.html cached, dynamic import() of a route
// chunk fails with "Failed to fetch dynamically imported module". Reload once
// to pick up the new asset hashes.
if (typeof window !== 'undefined') {
  const RELOAD_KEY = 'ibk_chunk_reload_ts';
  const shouldReload = (msg: string) =>
    /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(msg);
  const tryReload = () => {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last > 10_000) {
      sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
      window.location.reload();
    }
  };
  window.addEventListener('error', (e) => {
    if (e?.message && shouldReload(e.message)) tryReload();
  });
  window.addEventListener('unhandledrejection', (e) => {
    const msg = (e?.reason && (e.reason.message || String(e.reason))) || '';
    if (shouldReload(msg)) tryReload();
  });
}

// Lock site: disable right-click, copy, and keyboard shortcuts for copy/save/inspect
if (typeof window !== 'undefined') {
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('copy', (e) => e.preventDefault());
  document.addEventListener('cut', (e) => e.preventDefault());
  document.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['c', 'x', 's', 'u', 'p'].includes(k)) {
      const t = e.target as HTMLElement;
      if (!t || !['INPUT', 'TEXTAREA'].includes(t.tagName)) e.preventDefault();
    }
    if (k === 'f12') e.preventDefault();
  });
  // Prevent pinch-zoom gesture (iOS Safari)
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('touchmove', (e) => {
    if ((e as TouchEvent).touches.length > 1) e.preventDefault();
  }, { passive: false });
}

// Service worker:
// - Enable only in production builds (prevents stale caching / blank screens in dev/preview)
// - In dev/preview, actively unregister any previously installed service worker
if ('serviceWorker' in navigator) {
  const isInIframe = (() => { try { return window.self !== window.top; } catch { return true; } })();
  const isPreview = window.location.hostname.includes('id-preview--') || window.location.hostname.includes('lovableproject.com');

  if (isPreview || isInIframe || !import.meta.env.PROD) {
    // Unregister service workers in preview/dev to prevent stale cache
    navigator.serviceWorker.getRegistrations().then((regs) =>
      Promise.all(regs.map((r) => r.unregister()))
    ).catch(() => {});
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js').then((reg) => {
        console.log('Service Worker registered', reg);
        // Check for updates every 60 seconds
        setInterval(() => reg.update(), 60_000);
        // When a new SW is waiting, tell it to activate immediately
        reg.addEventListener('updatefound', () => {
          const newSW = reg.installing;
          newSW?.addEventListener('statechange', () => {
            if (newSW.state === 'installed' && navigator.serviceWorker.controller) {
              newSW.postMessage({ type: 'SKIP_WAITING' });
            }
          });
        });
      }).catch((err) => console.error('SW registration failed', err));

      // Reload when the new service worker takes over
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });

      // Listen for update notification from SW
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data?.type === 'SW_UPDATED') {
          window.location.reload();
        }
      });
    });
  }
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false}>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
