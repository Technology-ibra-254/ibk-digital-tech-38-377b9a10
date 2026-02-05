import * as React from "react";
import { Menu, X, Phone, Mail, ChevronDown, Facebook, Instagram, Linkedin } from "lucide-react";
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
      <nav className="fixed top-0 w-full z-[300] shadow-lg bg-white dark:bg-black">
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

            {/* Desktop Navigation - Professional with Capital Letters */}
            <div className="hidden md:flex items-center space-x-10">
              <button
                onClick={() => scrollToSection('home')}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-bold text-sm uppercase tracking-wider"
              >
                HOME
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-bold text-sm uppercase tracking-wider"
              >
                SERVICES
              </button>
              <button
                onClick={() => window.location.href = '/streaming'}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-bold text-sm uppercase tracking-wider"
              >
                STREAMING HUB
              </button>
              <button
                onClick={() => window.location.href = '/my-projects'}
                className="text-black dark:text-white hover:text-tech-orange transition-colors font-bold text-sm uppercase tracking-wider"
              >
                PROJECTS
              </button>
            </div>

            {/* Contact Bar - Professional styling */}
            <div className="hidden lg:flex items-center space-x-6 text-sm">
              <a
                href="https://wa.me/254757033657"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-black dark:text-white hover:text-tech-orange transition-colors font-semibold uppercase tracking-wide"
              >
                <Phone className="h-4 w-4" />
                <span>+254757033657</span>
              </a>
              <a
                href="mailto:ibrahktech@gmail.com"
                className="flex items-center space-x-2 text-black dark:text-white hover:text-tech-orange transition-colors font-semibold uppercase tracking-wide"
              >
                <Mail className="h-4 w-4" />
                <span>CONTACT</span>
              </a>
              <ThemeToggle />
            </div>

            {/* Mobile Menu Toggle - Dark Blue Professional Style */}
            <div className="flex items-center space-x-3 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-12 h-12 flex flex-col items-center justify-center rounded-xl bg-[#0a1628] hover:bg-[#0d1e36] transition-all duration-200 shadow-lg"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6 text-white" />
                ) : (
                  <div className="flex flex-col items-center justify-center space-y-1.5">
                    <span className="block w-6 h-0.5 bg-white rounded-full" />
                    <span className="block w-4 h-0.5 bg-tech-yellow rounded-full" />
                    <span className="block w-6 h-0.5 bg-white rounded-full" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - WordPress Style Professional Dark Blue */}
      {isMenuOpen && (
        <>
          {/* Backdrop with matching animation background */}
          <div 
            className="md:hidden fixed inset-0 bg-[#0a1628]/90 z-[400] animate-in fade-in duration-300"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Menu Drawer - Professional WordPress-style Dark Blue */}
          <div className="md:hidden fixed top-0 right-0 h-[70vh] max-h-[600px] w-[85%] max-w-[360px] z-[450] overflow-hidden shadow-2xl bg-[#0a1628] rounded-bl-2xl">
            
            {/* Animated Container */}
            <div className="h-full flex flex-col animate-in slide-in-from-right duration-300">
              
              {/* Header with logo and close button */}
              <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-[#071018]">
                <img 
                  src="/lovable-uploads/ibk-logo-header.png" 
                  alt="IBK Digital Tech" 
                  className="h-12 w-auto object-contain"
                />
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center text-white hover:bg-tech-yellow hover:text-[#0a1628] transition-all duration-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto py-4">
                {menuItems.map((item, index) => (
                  <div 
                    key={index}
                    className="animate-fade-in"
                    style={{ animationDelay: `${0.1 + index * 0.05}s`, animationFillMode: 'forwards' }}
                  >
                    {item.dropdown ? (
                      <>
                        {/* Dropdown Parent */}
                        <button
                          onClick={() => toggleDropdown(item.label)}
                          className="flex items-center justify-between w-full px-6 py-4 text-left group border-b border-white/5"
                        >
                          <span className="text-sm font-bold text-white uppercase tracking-widest">{item.label}</span>
                          <div className={`w-8 h-8 rounded-md flex items-center justify-center transition-all duration-300 ${openDropdown === item.label ? 'bg-tech-yellow text-[#0a1628] rotate-180' : 'bg-white/10 text-white'}`}>
                            <ChevronDown className="h-4 w-4" />
                          </div>
                        </button>
                        
                        {/* Dropdown Items */}
                        <div 
                          className={`overflow-hidden transition-all duration-400 ease-out bg-[#071018] ${
                            openDropdown === item.label 
                              ? 'max-h-80 opacity-100' 
                              : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="py-2 ml-4 border-l-2 border-tech-yellow">
                            {item.dropdown.map((subItem, subIndex) => (
                              <button
                                key={subIndex}
                                onClick={subItem.action}
                                className="block w-full pl-6 pr-4 py-3 text-left text-sm font-semibold text-white/70 hover:text-tech-yellow hover:bg-white/5 transition-all duration-200 uppercase tracking-wide"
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
                        className="flex items-center w-full px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-widest hover:text-tech-yellow hover:bg-white/5 transition-all duration-200 border-b border-white/5"
                      >
                        {item.label}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Contact Section */}
              <div className="px-6 py-5 border-t border-white/10 bg-[#071018]">
                <p className="text-xs font-bold text-tech-yellow uppercase tracking-widest mb-4">GET IN TOUCH</p>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/254757033657"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm font-semibold text-white/80 hover:text-tech-yellow transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span>+254 757 033657</span>
                  </a>
                  <a
                    href="mailto:ibrahktech@gmail.com"
                    className="flex items-center gap-3 text-sm font-semibold text-white/80 hover:text-tech-yellow transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>ibrahktech@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div className="px-6 py-5 border-t border-white/10 bg-[#050c14]">
                <p className="text-xs font-bold text-tech-yellow uppercase tracking-widest mb-4">FOLLOW US</p>
                <div className="flex items-center gap-3">
                  {[
                    { icon: SiWhatsapp, href: 'https://wa.me/254757033657', color: 'bg-[#25D366]', label: 'WhatsApp' },
                    { icon: Facebook, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'bg-[#1877F2]', label: 'Facebook' },
                    { icon: Instagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#FCAF45]', label: 'Instagram' },
                    { icon: SiX, href: 'https://x.com/ibrahim11_tech', color: 'bg-white/20', label: 'X' },
                    { icon: Linkedin, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'bg-[#0A66C2]', label: 'LinkedIn' },
                    { icon: SiTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'bg-white/20', label: 'TikTok' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-md ${social.color} flex items-center justify-center hover:scale-110 transition-transform duration-200`}
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5 text-white" />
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