import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, Home, Briefcase, Wrench, Calendar, Video, FolderKanban, Facebook, Instagram, Linkedin, Lightbulb } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import { Link, useNavigate } from "react-router-dom";
import { useChatbot } from "@/contexts/ChatbotContext";
import ThemeToggle from "./ThemeToggle";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isChatbotOpen } = useChatbot();
  const navigate = useNavigate();

  // Hide navigation when chatbot is open
  if (isChatbotOpen) {
    return null;
  }

  const scrollToSection = (id: string) => {
    // Check if we're on the home page
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };


  return (
    <>
      <nav className="fixed top-0 w-full z-[300] backdrop-blur-md shadow-lg header-3d border-b border-black/10 dark:border-white/10 bg-white dark:bg-gradient-to-r dark:from-black/95 dark:via-white/15 dark:to-black/95">
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3 relative">
              <div className="w-20 h-16 bg-transparent p-1 flex items-center justify-center relative">
                {/* Light mode logo */}
                <img 
                  src="/lovable-uploads/ibk-logo-light-mode.png" 
                  alt="IBK Digital Tech" 
                  className="w-18 h-14 object-contain rounded-lg dark:hidden"
                />
                {/* Dark mode logo */}
                <img 
                  src="/lovable-uploads/ibk-logo-header.png" 
                  alt="IBK Digital Tech" 
                  className="w-18 h-14 object-contain rounded-lg hidden dark:block"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-medium"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-medium"
              >
                Services
              </button>
              <button
                onClick={() => window.location.href = '/streaming'}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-medium"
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
                className="flex items-center space-x-1 text-black dark:text-white hover:text-tech-orange transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>+254757033657</span>
              </a>
              <a
                href="mailto:ibrahktech@gmail.com"
                className="flex items-center space-x-1 text-black dark:text-white hover:text-tech-orange transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>ibrahktech@gmail.com</span>
              </a>
              <ThemeToggle />
            </div>

            <div className="flex items-center space-x-2 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-black dark:text-white"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Outside nav */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="md:hidden fixed inset-0 bg-black/50 z-[400] animate-fade-in"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Menu Drawer */}
          <div className="md:hidden fixed top-0 left-0 bottom-0 w-[75%] z-[450] overflow-y-auto shadow-2xl animate-in slide-in-from-left duration-300 bg-gradient-to-b from-black/95 via-black/90 to-white/10">
            <div className="min-h-full">
              {/* Menu Items */}
              <div className="py-2 pt-20">
                <button
                  onClick={() => scrollToSection('home')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-white/10 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange animate-in fade-in slide-in-from-left-3 duration-300 delay-100"
                >
                  <Home className="h-5 w-5" />
                  <span className="font-semibold">Home</span>
                </button>

                <button
                  onClick={() => scrollToSection('services')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-white/10 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange animate-in fade-in slide-in-from-left-3 duration-300 delay-150"
                >
                  <Briefcase className="h-5 w-5" />
                  <span className="font-semibold">Services</span>
                </button>

                <button
                  onClick={() => scrollToSection('tools')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-white/10 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange animate-in fade-in slide-in-from-left-3 duration-300 delay-200"
                >
                  <Wrench className="h-5 w-5" />
                  <span className="font-semibold">Tech Stack</span>
                </button>

                <button
                  onClick={() => handleNavigation('/streaming')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-white/10 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange animate-in fade-in slide-in-from-left-3 duration-300 delay-300"
                >
                  <Video className="h-5 w-5" />
                  <span className="font-semibold">Streaming Hub</span>
                </button>

                <button
                  onClick={() => handleNavigation('/my-projects')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-white/10 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange animate-in fade-in slide-in-from-left-3 duration-300 delay-[350ms]"
                >
                  <FolderKanban className="h-5 w-5" />
                  <span className="font-semibold">My Live Projects</span>
                </button>

                <button
                  onClick={() => handleNavigation('/tech-tips')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-white/10 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange animate-in fade-in slide-in-from-left-3 duration-300 delay-[375ms]"
                >
                  <Lightbulb className="h-5 w-5" />
                  <span className="font-semibold">Tech Tips</span>
                </button>

                <button
                  onClick={() => handleNavigation('/send-message')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-white/10 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange animate-in fade-in slide-in-from-left-3 duration-300 delay-[400ms]"
                >
                  <Calendar className="h-5 w-5" />
                  <span className="font-semibold">Book Service</span>
                </button>
              </div>

              {/* Contact Section */}
              <div className="border-t border-white/20 bg-tech-navy/50 px-5 py-4 animate-in fade-in slide-in-from-bottom-3 duration-300 delay-500">
                <p className="text-xs font-semibold text-tech-orange uppercase tracking-wider mb-3">Get in Touch</p>
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 py-2 text-white/90 hover:text-tech-orange transition-colors duration-200"
                >
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">+254 757 033657</span>
                </a>
                <a
                  href="mailto:ibrahktech@gmail.com"
                  className="flex items-center space-x-3 py-2 text-white/90 hover:text-tech-orange transition-colors duration-200"
                >
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">ibrahktech@gmail.com</span>
                </a>
              </div>

              {/* Social Media Section */}
              <div className="border-t border-white/20 bg-tech-navy/50 px-5 py-4 animate-in fade-in slide-in-from-bottom-3 duration-300 delay-600">
                <p className="text-xs font-semibold text-tech-orange uppercase tracking-wider mb-3">Connect With Me</p>
                <div className="flex items-center space-x-4">
                  <a
                    href="https://wa.me/254757033657"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:scale-110 transition-all duration-300"
                    aria-label="WhatsApp"
                  >
                    <SiWhatsapp className="h-5 w-5 text-[#25D366] group-hover:text-white transition-colors" />
                  </a>
                  <a
                    href="https://www.facebook.com/ibrahim.khazri.12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:scale-110 transition-all duration-300"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5 text-[#1877F2] group-hover:text-white transition-colors" />
                  </a>
                  <a
                    href="https://www.instagram.com/officialahim11.ke"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:scale-110 transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5 text-[#E4405F] group-hover:text-white transition-colors" />
                  </a>
                  <a
                    href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:scale-110 transition-all duration-300"
                    aria-label="X (Twitter)"
                  >
                    <SiX className="h-5 w-5 text-white group-hover:text-gray-300 transition-colors" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:scale-110 transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5 text-[#0A66C2] group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navigation;