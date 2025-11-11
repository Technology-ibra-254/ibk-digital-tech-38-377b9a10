import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useChatbot } from "@/contexts/ChatbotContext";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isChatbotOpen } = useChatbot();

  // Hide navigation when chatbot is open
  if (isChatbotOpen) {
    return null;
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };


  return (
    <nav className="fixed top-0 w-full z-[300] bg-tech-navy backdrop-blur-md shadow-lg header-3d">
      <div className="container mx-auto px-4 relative">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 relative">
            <div className="w-20 h-16 bg-transparent p-1 flex items-center justify-center relative">
              <img 
                src="/lovable-uploads/ibk-logo-dark.png" 
                alt="IBK Digital Tech" 
                className="w-18 h-14 object-contain"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-tech-orange transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-white hover:text-tech-orange transition-colors font-medium"
            >
              Services
            </button>
            <button
              onClick={() => window.location.href = '/streaming'}
              className="text-white hover:text-tech-orange transition-colors font-medium"
            >
              Streaming Hub
            </button>
          </div>

          {/* Contact Bar */}
          <div className="hidden lg:flex items-center space-x-4 text-sm">
            <a
              href="https://wa.me/254757033657"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-white hover:text-tech-orange transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>+254757033657</span>
            </a>
            <a
              href="mailto:ibrahktech@gmail.com"
              className="flex items-center space-x-1 text-white hover:text-tech-orange transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>ibrahktech@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Center Title */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 flex items-center justify-center md:hidden">
          <span className="uppercase tracking-widest text-sm font-semibold text-tech-orange">PORTFOLIO</span>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3 animate-slide-in bg-tech-navy/95 rounded-lg shadow-lg">
            <div className="px-4 space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className="flex items-center w-full text-left px-4 py-3 rounded-lg text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-200"
              >
                <span className="font-medium">Home</span>
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="flex items-center w-full text-left px-4 py-3 rounded-lg text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-200"
              >
                <span className="font-medium">Services</span>
              </button>
              <button
                onClick={() => window.location.href = '/streaming'}
                className="flex items-center w-full text-left px-4 py-3 rounded-lg text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-200"
              >
                <span className="font-medium">Streaming Hub</span>
              </button>
              
              <div className="pt-3 border-t border-white/20 space-y-2">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 px-4 py-2 rounded-lg text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-200"
                >
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">+254757033657</span>
                </a>
                <a
                  href="mailto:ibrahktech@gmail.com"
                  className="flex items-center space-x-3 px-4 py-2 rounded-lg text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-200"
                >
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">ibrahktech@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;