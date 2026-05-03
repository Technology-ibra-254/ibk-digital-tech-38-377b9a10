import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { ThemeProvider } from "next-themes";
import { BrowserRouter } from "react-router-dom";
import App from './App.tsx'
import './index.css'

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
      <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false}>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
