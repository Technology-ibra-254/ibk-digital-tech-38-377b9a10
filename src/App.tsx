import { StrictMode } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ChatbotProvider } from "@/contexts/ChatbotContext";
import ScrollToTop from "@/components/ScrollToTop";
import RouteProgress from "@/components/RouteProgress";
import Index from "./pages/Index";
import Streaming from "./pages/Streaming";
import SendMessage from "./pages/SendMessage";
import NotFound from "./pages/NotFound";
import Tools from "./pages/Tools";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import MyProjects from "./pages/MyProjects";
import FloatingChatbot from "./components/FloatingChatbot";
import ServiceDetail from "./pages/ServiceDetail";
import TechDetail from "./pages/TechDetail";
import TechTips from "./pages/TechTips";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ChatbotProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <ScrollToTop />
          <RouteProgress />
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
          <FloatingChatbot />
        </TooltipProvider>
      </ChatbotProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
