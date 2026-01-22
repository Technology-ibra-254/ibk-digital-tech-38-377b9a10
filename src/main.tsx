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
  window.addEventListener('load', () => {
    if (import.meta.env.PROD) {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((reg) => console.log('Service Worker registered', reg))
        .catch((err) => console.error('Service Worker registration failed', err));
    } else {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => {
          // ignore
        });
    }
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
