import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
          <div className="transition-all duration-300 ease-in-out">
            <Routes>
              <Route path="/" element={<div className="animate-fade-in transition-all duration-300 ease-out"><Index /></div>} />
              <Route path="/tools" element={<div className="animate-fade-in transition-all duration-300 ease-out"><Tools /></div>} />
              <Route path="/services" element={<div className="animate-fade-in transition-all duration-300 ease-out"><Services /></div>} />
              <Route path="/service/:serviceId" element={<div className="animate-fade-in transition-all duration-300 ease-out"><ServiceDetail /></div>} />
              <Route path="/tech/:techId" element={<div className="animate-fade-in transition-all duration-300 ease-out"><TechDetail /></div>} />
              <Route path="/booking" element={<div className="animate-fade-in transition-all duration-300 ease-out"><Booking /></div>} />
              <Route path="/faq" element={<div className="animate-fade-in transition-all duration-300 ease-out"><FAQ /></div>} />
              <Route path="/contact" element={<div className="animate-fade-in transition-all duration-300 ease-out"><Contact /></div>} />
              <Route path="/my-projects" element={<div className="animate-fade-in transition-all duration-300 ease-out"><MyProjects /></div>} />
              <Route path="/streaming" element={<div className="animate-fade-in transition-all duration-300 ease-out"><Streaming /></div>} />
              <Route path="/send-message" element={<div className="animate-fade-in transition-all duration-300 ease-out"><SendMessage /></div>} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<div className="animate-fade-in transition-all duration-300 ease-out"><NotFound /></div>} />
            </Routes>
          </div>
          <FloatingChatbot />
          </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
