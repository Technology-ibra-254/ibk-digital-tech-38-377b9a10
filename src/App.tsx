import * as React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, useLocation } from "react-router-dom";
import { ChatbotProvider } from "@/contexts/ChatbotContext";
import ScrollToTop from "@/components/ScrollToTop";
import FloatingChatbot from "./components/FloatingChatbot";
import SplashScreen from "./components/SplashScreen";
import PageLoader from "./components/PageLoader";
import { useNProgress } from "./hooks/useNProgress";

// Lazy load all pages
const Index = React.lazy(() => import("./pages/Index"));
const Streaming = React.lazy(() => import("./pages/Streaming"));
const SendMessage = React.lazy(() => import("./pages/SendMessage"));
const NotFound = React.lazy(() => import("./pages/NotFound"));
const Tools = React.lazy(() => import("./pages/Tools"));
const Services = React.lazy(() => import("./pages/Services"));
const Booking = React.lazy(() => import("./pages/Booking"));
const FAQ = React.lazy(() => import("./pages/FAQ"));
const Contact = React.lazy(() => import("./pages/Contact"));
const MyProjects = React.lazy(() => import("./pages/MyProjects"));
const ServiceDetail = React.lazy(() => import("./pages/ServiceDetail"));
const TechDetail = React.lazy(() => import("./pages/TechDetail"));
const TechTips = React.lazy(() => import("./pages/TechTips"));

const queryClient = new QueryClient();

const AppContent = () => {
  const [showSplash, setShowSplash] = React.useState(true);
  const [hasSeenSplash, setHasSeenSplash] = React.useState(false);
  const [showContent, setShowContent] = React.useState(false);
  const [fromSplash, setFromSplash] = React.useState(false);
  const location = useLocation();
  const splashKey = 'hasSeenSplash_v2';
  
  // Initialize NProgress for route changes
  useNProgress();

  React.useEffect(() => {
    // Only show splash on first visit to homepage
    const seen = sessionStorage.getItem(splashKey);
    if (seen) {
      setShowSplash(false);
      setHasSeenSplash(true);
      setShowContent(true);
    }
  }, [splashKey]);

  // Preload Index page during splash screen
  React.useEffect(() => {
    if (showSplash && location.pathname === '/') {
      import("./pages/Index");
    }
  }, [showSplash, location.pathname]);

  const handleSplashComplete = () => {
    setFromSplash(true);
    setShowSplash(false);
    setHasSeenSplash(true);
    sessionStorage.setItem(splashKey, 'true');
    // Trigger content animation after a tiny delay
    setTimeout(() => setShowContent(true), 50);
    // Reset fromSplash after transition
    setTimeout(() => setFromSplash(false), 1000);
  };

  // Show splash only on homepage and first visit
  if (showSplash && location.pathname === '/' && !hasSeenSplash) {
    return <SplashScreen isVisible={true} onComplete={handleSplashComplete} />;
  }

  return (
    <>
      <Toaster />
      <Sonner />
      <ScrollToTop />
      <div 
        className={`transition-all duration-700 ease-out ${
          showContent 
            ? 'opacity-100 translate-y-0 scale-100' 
            : 'opacity-0 translate-y-8 scale-[0.98]'
        }`}
      >
        <React.Suspense fallback={fromSplash ? null : <PageLoader />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/services" element={<Services />} />
            <Route path="/service/:serviceId" element={<ServiceDetail />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/tech/:techId" element={<TechDetail />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/my-projects" element={<MyProjects />} />
            <Route path="/tech-tips" element={<TechTips />} />
            <Route path="/streaming" element={<Streaming />} />
            <Route path="/send-message" element={<SendMessage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </React.Suspense>
      </div>
      <FloatingChatbot />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ChatbotProvider>
      <TooltipProvider>
        <AppContent />
      </TooltipProvider>
    </ChatbotProvider>
  </QueryClientProvider>
);

export default App;
