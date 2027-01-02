import * as React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TextMotion from "./components/TextMotion";
import PageMotion from "./components/PageMotion";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ChatbotProvider } from "@/contexts/ChatbotContext";
import ScrollToTop from "@/components/ScrollToTop";
import FloatingChatbot from "./components/FloatingChatbot";

import LazyPage from "./components/LazyPage";
import CookiesBanner from "./components/CookiesBanner";

import { NProgressProvider } from "./hooks/useNProgress";

// Lazy load all pages
const Index = React.lazy(() => import("./pages/Index"));
const Streaming = React.lazy(() => import("./pages/Streaming"));

const NotFound = React.lazy(() => import("./pages/NotFound"));
const Tools = React.lazy(() => import("./pages/Tools"));
const Booking = React.lazy(() => import("./pages/Booking"));
const FAQ = React.lazy(() => import("./pages/FAQ"));
const Contact = React.lazy(() => import("./pages/Contact"));

const ServiceDetail = React.lazy(() => import("./pages/ServiceDetail"));
const Training = React.lazy(() => import("./pages/Training"));
const TechDetail = React.lazy(() => import("./pages/TechDetail"));
const TechTips = React.lazy(() => import("./pages/TechTips"));
const PrivacyPolicy = React.lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = React.lazy(() => import("./pages/TermsOfService"));
const Store = React.lazy(() => import("./pages/Store"));
const StoreDetail = React.lazy(() => import("./pages/StoreDetail"));
const Profile = React.lazy(() => import("./pages/Profile"));
const Apply = React.lazy(() => import("./pages/Apply"));
const queryClient = new QueryClient();

const AppContent = () => {
  return (
    <NProgressProvider>
      <Toaster />
      <Sonner />
      <ScrollToTop />
      <TextMotion />
      <PageMotion />
      <div>
        <React.Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<LazyPage><Index /></LazyPage>} />
            <Route path="/tools" element={<LazyPage><Tools /></LazyPage>} />
            <Route path="/services" element={<Navigate to="/#services" replace />} />
            <Route path="/training" element={<LazyPage><Training /></LazyPage>} />
            <Route path="/service/:serviceId" element={<LazyPage><ServiceDetail /></LazyPage>} />
            <Route path="/services/:serviceId" element={<LazyPage><ServiceDetail /></LazyPage>} />
            <Route path="/tech/:techId" element={<LazyPage><TechDetail /></LazyPage>} />
            <Route path="/booking" element={<LazyPage><Booking /></LazyPage>} />
            <Route path="/faq" element={<LazyPage><FAQ /></LazyPage>} />
            <Route path="/contact" element={<LazyPage><Contact /></LazyPage>} />
            
            <Route path="/tech-tips" element={<LazyPage><TechTips /></LazyPage>} />
            <Route path="/streaming" element={<LazyPage><Streaming /></LazyPage>} />
            <Route path="/privacy-policy" element={<LazyPage><PrivacyPolicy /></LazyPage>} />
            <Route path="/terms-of-service" element={<LazyPage><TermsOfService /></LazyPage>} />
            <Route path="/store" element={<LazyPage><Store /></LazyPage>} />
            <Route path="/store/:projectId" element={<LazyPage><StoreDetail /></LazyPage>} />
            <Route path="/profile" element={<LazyPage><Profile /></LazyPage>} />
            <Route path="/apply" element={<LazyPage><Apply /></LazyPage>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<LazyPage><NotFound /></LazyPage>} />
          </Routes>
        </React.Suspense>
      </div>
      <FloatingChatbot />
      <CookiesBanner />
    </NProgressProvider>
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
