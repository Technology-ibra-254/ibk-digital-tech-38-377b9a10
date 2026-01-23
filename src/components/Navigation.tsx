import * as React from "react";
import { Menu, X, Phone, Mail, ChevronDown, ChevronUp, Facebook, Instagram, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX, SiTiktok } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { useChatbot } from "@/contexts/ChatbotContext";
import ThemeToggle from "./ThemeToggle";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const { isChatbotOpen } = useChatbot();
  const navigate = useNavigate();

  if (isChatbotOpen) {
    return null;
  }

  const scrollToSection = (id: string) => {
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
    setOpenDropdown(null);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const menuItems = [
    { label: "HOME", action: () => scrollToSection('home') },
    {
      label: "SERVICES",
      dropdown: [
        { label: "WEB DEVELOPMENT", action: () => handleNavigation('/service/personal-brand-website') },
        { label: "MOBILE APPS", action: () => handleNavigation('/service/mobile-app-development') },
        { label: "GRAPHICS DESIGN", action: () => handleNavigation('/service/business-logo-branding') },
        { label: "ONLINE SERVICES", action: () => handleNavigation('/service/online-it-services') },
      ]
    },
    {
      label: "EXPLORE",
      dropdown: [
        { label: "STREAMING HUB", action: () => handleNavigation('/streaming') },
        { label: "MY LIVE PROJECTS", action: () => handleNavigation('/my-projects') },
        { label: "TECH TIPS", action: () => handleNavigation('/tech-tips') },
        { label: "TECH STACK", action: () => scrollToSection('tools') },
      ]
    },
    { label: "BOOK SERVICE", action: () => handleNavigation('/send-message') },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-[300] shadow-lg header-3d border-b border-black/10 dark:border-transparent bg-white dark:bg-black">
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center relative h-20">
              <img 
                src="/lovable-uploads/ibk-logo-light-mode.png" 
                alt="IBK Digital Tech" 
                className="h-20 w-auto object-contain dark:hidden"
              />
              <img 
                src="/lovable-uploads/ibk-logo-header.png" 
                alt="IBK Digital Tech" 
                className="h-20 w-auto object-contain hidden dark:block"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              <button
                onClick={() => scrollToSection('home')}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-semibold text-base"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-semibold text-base"
              >
                Services
              </button>
              <button
                onClick={() => window.location.href = '/streaming'}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-semibold text-base"
              >
                Streaming Hub
              </button>
            </div>

            {/* Contact Bar */}
            <div className="hidden lg:flex items-center space-x-5 text-base">
              <a
                href="https://wa.me/254757033657"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-black dark:text-white hover:text-tech-orange transition-colors font-medium"
              >
                <Phone className="h-5 w-5" />
                <span>+254757033657</span>
              </a>
              <a
                href="mailto:ibrahktech@gmail.com"
                className="flex items-center space-x-2 text-black dark:text-white hover:text-tech-orange transition-colors font-medium"
              >
                <Mail className="h-5 w-5" />
                <span>ibrahktech@gmail.com</span>
              </a>
              <ThemeToggle />
            </div>

            <div className="flex items-center space-x-3 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-tech-navy text-white hover:bg-tech-navy/90 transition-all duration-200 shadow-md"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <>
          {/* Backdrop with blur */}
          <div 
            className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[400]"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Menu Drawer - Professional WordPress-style */}
          <div className="md:hidden fixed top-0 left-0 bottom-0 w-[85%] max-w-[340px] z-[450] overflow-hidden shadow-2xl bg-tech-navy">
            
            {/* Animated Container */}
            <div className="h-full flex flex-col animate-in slide-in-from-left duration-300">
              
              {/* Header with logo */}
              <div className="px-6 py-6 border-b border-white/10 flex items-center justify-between">
                <img 
                  src="/lovable-uploads/ibk-logo-header.png" 
                  alt="IBK Digital Tech" 
                  className="h-12 w-auto object-contain opacity-0 animate-fade-in"
                  style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
                />
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200 opacity-0 animate-fade-in"
                  style={{ animationDelay: '0.15s', animationFillMode: 'forwards' }}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation Items with staggered entrance */}
              <div className="flex-1 overflow-y-auto py-6">
                {menuItems.map((item, index) => (
                  <div 
                    key={index}
                    className="opacity-0 animate-fade-in"
                    style={{ animationDelay: `${0.2 + index * 0.08}s`, animationFillMode: 'forwards' }}
                  >
                    {item.dropdown ? (
                      <>
                        {/* Dropdown Parent */}
                        <button
                          onClick={() => toggleDropdown(item.label)}
                          className="flex items-center justify-between w-full px-6 py-4 text-left group"
                        >
                          <span className="text-base font-bold text-white uppercase tracking-wide group-hover:text-tech-yellow transition-colors">{item.label}</span>
                          <div className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-all duration-300 ${openDropdown === item.label ? 'bg-tech-yellow/20 rotate-180' : ''}`}>
                            <ChevronDown className={`h-4 w-4 ${openDropdown === item.label ? 'text-tech-yellow' : 'text-white/50'}`} />
                          </div>
                        </button>
                        
                        {/* Dropdown Items */}
                        <div 
                          className={`overflow-hidden transition-all duration-400 ease-out ${
                            openDropdown === item.label 
                              ? 'max-h-80 opacity-100' 
                              : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="py-2 mx-6 border-l-2 border-tech-yellow/50 bg-white/5 rounded-r-lg">
                            {item.dropdown.map((subItem, subIndex) => (
                              <button
                                key={subIndex}
                                onClick={subItem.action}
                                className="block w-full pl-5 pr-4 py-3 text-left text-sm font-medium text-white/70 hover:text-tech-yellow hover:bg-white/5 transition-all duration-200"
                                style={{ 
                                  opacity: openDropdown === item.label ? 1 : 0,
                                  transform: openDropdown === item.label ? 'translateX(0)' : 'translateX(-8px)',
                                  transition: `all 0.25s ease-out ${subIndex * 0.05}s`
                                }}
                              >
                                {subItem.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <button
                        onClick={item.action}
                        className="flex items-center w-full px-6 py-4 text-left text-base font-bold text-white uppercase tracking-wide hover:text-tech-yellow hover:bg-white/5 transition-all duration-200"
                      >
                        {item.label}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Contact Section */}
              <div 
                className="px-6 py-5 border-t border-white/10 opacity-0 animate-fade-in"
                style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
              >
                <p className="text-xs font-bold text-tech-yellow/80 uppercase tracking-widest mb-4">Get in Touch</p>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/254757033657"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm font-medium text-white/80 hover:text-tech-yellow transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>+254 757 033657</span>
                  </a>
                  <a
                    href="mailto:ibrahktech@gmail.com"
                    className="flex items-center gap-3 text-sm font-medium text-white/80 hover:text-tech-yellow transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>ibrahktech@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div 
                className="px-6 py-5 border-t border-white/10 opacity-0 animate-fade-in"
                style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}
              >
                <p className="text-xs font-bold text-tech-yellow/80 uppercase tracking-widest mb-4">Follow Us</p>
                <div className="flex items-center gap-3">
                  {[
                    { icon: SiWhatsapp, href: 'https://wa.me/254757033657', bg: 'bg-[#25D366]', label: 'WhatsApp' },
                    { icon: Facebook, href: 'https://www.facebook.com/share/1GGrTYQqWE/', bg: 'bg-[#1877F2]', label: 'Facebook' },
                    { icon: Instagram, href: 'https://www.instagram.com/officialahim11.ke', bg: 'bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#FCAF45]', label: 'Instagram' },
                    { icon: SiX, href: 'https://x.com/ibrahim11_tech', bg: 'bg-black ring-1 ring-white/20', label: 'X' },
                    { icon: Linkedin, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', bg: 'bg-[#0A66C2]', label: 'LinkedIn' },
                    { icon: SiTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', bg: 'bg-black ring-1 ring-white/20', label: 'TikTok' },
                  ].map((social, idx) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-9 h-9 rounded-lg ${social.bg} flex items-center justify-center hover:scale-110 transition-transform duration-200`}
                      aria-label={social.label}
                      style={{ 
                        opacity: 0,
                        animation: 'fade-in 0.3s ease-out forwards',
                        animationDelay: `${0.65 + idx * 0.05}s`
                      }}
                    >
                      <social.icon className="h-4 w-4 text-white" />
                    </a>
                  ))}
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