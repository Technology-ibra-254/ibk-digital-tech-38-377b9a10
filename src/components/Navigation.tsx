import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, Home, Briefcase, Wrench, Users, MessageSquare, HelpCircle, Calendar, Video, Facebook, Instagram, Linkedin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useChatbot } from "@/contexts/ChatbotContext";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SiWhatsapp, SiX } from "react-icons/si";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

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
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 rounded-xl overflow-hidden animate-slide-in shadow-2xl border border-tech-orange/20">
            <div className="bg-gradient-to-b from-tech-navy to-tech-navy/95 backdrop-blur-xl">
              {/* Menu Items */}
              <div className="py-2">
                <button
                  onClick={() => scrollToSection('home')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                >
                  <Home className="h-5 w-5" />
                  <span className="font-semibold">Home</span>
                </button>

                <button
                  onClick={() => scrollToSection('about')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                >
                  <Users className="h-5 w-5" />
                  <span className="font-semibold">About</span>
                </button>

                <button
                  onClick={() => scrollToSection('services')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                >
                  <Briefcase className="h-5 w-5" />
                  <span className="font-semibold">Services</span>
                </button>

                <button
                  onClick={() => scrollToSection('tools')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                >
                  <Wrench className="h-5 w-5" />
                  <span className="font-semibold">Tech Stack</span>
                </button>

                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span className="font-semibold">Testimonials</span>
                </button>

                <button
                  onClick={() => handleNavigation('/streaming')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                >
                  <Video className="h-5 w-5" />
                  <span className="font-semibold">Streaming Hub</span>
                </button>

                <button
                  onClick={() => handleNavigation('/faq')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                >
                  <HelpCircle className="h-5 w-5" />
                  <span className="font-semibold">FAQ</span>
                </button>

                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                    >
                      <Mail className="h-5 w-5" />
                      <span className="font-semibold">Connect with Me</span>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 bg-tech-navy border-tech-orange/30 shadow-2xl">
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-tech-orange text-center">Let's Connect!</h3>
                      <div className="grid grid-cols-4 gap-4">
                        <a
                          href="https://wa.me/254757033657"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[hsl(var(--brand-whatsapp))] transition-all duration-300 hover:scale-110"
                          title="WhatsApp"
                        >
                          <SiWhatsapp className="h-6 w-6 text-[hsl(var(--brand-whatsapp))]" />
                          <span className="text-xs text-white/80">WhatsApp</span>
                        </a>
                        <a
                          href="https://www.facebook.com/ibrahim.khazri.12"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[hsl(var(--brand-facebook))] transition-all duration-300 hover:scale-110"
                          title="Facebook"
                        >
                          <Facebook className="h-6 w-6 text-[hsl(var(--brand-facebook))]" />
                          <span className="text-xs text-white/80">Facebook</span>
                        </a>
                        <a
                          href="https://www.instagram.com/officialahim11.ke"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[hsl(var(--brand-instagram))] transition-all duration-300 hover:scale-110"
                          title="Instagram"
                        >
                          <Instagram className="h-6 w-6 text-[hsl(var(--brand-instagram))]" />
                          <span className="text-xs text-white/80">Instagram</span>
                        </a>
                        <a
                          href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[hsl(var(--brand-x))] transition-all duration-300 hover:scale-110"
                          title="X (Twitter)"
                        >
                          <SiX className="h-6 w-6 text-[hsl(var(--brand-x))]" />
                          <span className="text-xs text-white/80">X</span>
                        </a>
                        <a
                          href="https://tiktok.com/@ibkdigitaltech"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[hsl(var(--brand-tiktok))] transition-all duration-300 hover:scale-110"
                          title="TikTok"
                        >
                          <TikTokIcon />
                          <span className="text-xs text-white/80">TikTok</span>
                        </a>
                        <a
                          href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[hsl(var(--brand-linkedin))] transition-all duration-300 hover:scale-110"
                          title="LinkedIn"
                        >
                          <Linkedin className="h-6 w-6 text-[hsl(var(--brand-linkedin))]" />
                          <span className="text-xs text-white/80">LinkedIn</span>
                        </a>
                        <a
                          href="mailto:ibrahktech@gmail.com"
                          className="flex flex-col items-center space-y-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-tech-orange transition-all duration-300 hover:scale-110"
                          title="Email"
                        >
                          <Mail className="h-6 w-6 text-tech-orange" />
                          <span className="text-xs text-white/80">Email</span>
                        </a>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>

                <button
                  onClick={() => handleNavigation('/send-message')}
                  className="flex items-center space-x-3 w-full px-5 py-3 text-white hover:bg-tech-orange/20 hover:text-tech-orange transition-all duration-300 border-l-4 border-transparent hover:border-tech-orange"
                >
                  <Calendar className="h-5 w-5" />
                  <span className="font-semibold">Book Service</span>
                </button>
              </div>

              {/* Contact Section */}
              <div className="border-t border-tech-orange/30 bg-tech-navy/50 px-5 py-4">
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
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;