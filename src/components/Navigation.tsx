import * as React from "react";
import { Phone, Mail, ChevronDown, ChevronUp, Facebook, Instagram, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX, SiTiktok } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { useChatbot } from "@/contexts/ChatbotContext";
import ThemeToggle from "./ThemeToggle";
import MobileQuickLinks from "./MobileQuickLinks";
import { SiWhatsapp, SiX, SiTiktok } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { useChatbot } from "@/contexts/ChatbotContext";
import ThemeToggle from "./ThemeToggle";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const { isChatbotOpen } = useChatbot();
  const navigate = useNavigate();

  // Close menu on scroll
  React.useEffect(() => {
    const handleScroll = () => {
      if (isMenuOpen) setIsMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMenuOpen]);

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
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <div className="flex items-center relative h-24">
              <img 
                src="/lovable-uploads/ibk-logo-light.png" 
                alt="IBK Digital Tech" 
                className="h-20 w-auto object-contain dark:hidden -mt-1"
              />
              <img 
                src="/lovable-uploads/ibk-logo-dark.png" 
                alt="IBK Digital Tech" 
                className="h-20 w-auto object-contain hidden dark:block -mt-1"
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

            {/* Mobile Menu Toggle - Windows Grid Style */}
            <div className="flex items-center space-x-3 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-12 h-12 flex items-center justify-center transition-all duration-200"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <ChevronUp className="h-6 w-6 text-foreground" />
                ) : (
                  <div className="grid grid-cols-2 gap-1">
                    <span className="block w-2.5 h-2.5 bg-tech-blue" />
                    <span className="block w-2.5 h-2.5 bg-tech-blue" />
                    <span className="block w-2.5 h-2.5 bg-tech-blue" />
                    <span className="block w-2.5 h-2.5 bg-tech-blue" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown - Pushes content down */}
      <div 
        className={`md:hidden fixed top-24 left-0 right-0 z-[295] bg-white dark:bg-gray-900 overflow-hidden transition-all duration-500 ease-out ${
          isMenuOpen ? 'max-h-[60vh] opacity-100 shadow-2xl' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="overflow-y-auto max-h-[60vh]">
          {/* Navigation Items */}
          <div className="py-3 px-4">
            {menuItems.map((item, index) => (
              <div 
                key={index}
                className={`transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[-10px]'}`}
                style={{ transitionDelay: isMenuOpen ? `${index * 0.07}s` : '0s' }}
              >
                {item.dropdown ? (
                  <div className="mb-1">
                    <button
                      onClick={() => toggleDropdown(item.label)}
                      className="flex items-center justify-between w-full px-4 py-3 text-left group transition-all duration-300"
                    >
                      <span className="text-sm font-bold text-tech-blue uppercase tracking-wider group-hover:text-tech-orange transition-colors">
                        {item.label}
                      </span>
                      <div className={`w-6 h-6 flex items-center justify-center transition-all duration-500 ${
                        openDropdown === item.label 
                          ? 'bg-tech-blue text-white rotate-180' 
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        <ChevronDown className="h-3.5 w-3.5" />
                      </div>
                    </button>
                    
                    <div 
                      className={`overflow-hidden transition-all duration-500 ease-out ${
                        openDropdown === item.label 
                          ? 'max-h-60 opacity-100' 
                          : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="ml-4 pl-4 border-l-2 border-tech-blue/50 space-y-1 py-1">
                        {item.dropdown.map((subItem, subIndex) => (
                          <button
                            key={subIndex}
                            onClick={subItem.action}
                            className="block w-full px-4 py-2.5 text-left text-xs font-bold text-tech-blue/60 hover:text-tech-blue hover:bg-tech-blue/10 transition-all duration-300 uppercase tracking-wide"
                          >
                            {subItem.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={item.action}
                    className="flex items-center w-full px-4 py-3 text-left text-sm font-bold text-tech-blue uppercase tracking-wider hover:text-tech-orange hover:bg-tech-blue/5 transition-all duration-300 mb-1"
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Contact & Social Row */}
          <div className="px-6 py-3 border-t border-gray-200">
            <div className="flex items-center justify-between gap-4 mb-3">
              <a
                href="https://wa.me/254757033657"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-[#25D366] transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>+254 757 033657</span>
              </a>
              <a
                href="mailto:ibrahktech@gmail.com"
                className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-tech-blue transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>
            <div className="flex items-center justify-center gap-4">
              {[
                { icon: SiWhatsapp, href: 'https://wa.me/254757033657', iconColor: 'text-[#25D366]', label: 'WhatsApp' },
                { icon: Facebook, href: 'https://www.facebook.com/share/1GGrTYQqWE/', iconColor: 'text-[#1877F2]', label: 'Facebook' },
                { icon: Instagram, href: 'https://www.instagram.com/officialahim11.ke', iconColor: 'text-[#E4405F]', label: 'Instagram' },
                { icon: SiX, href: 'https://x.com/ibrahim11_tech', iconColor: 'text-gray-800', label: 'X' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', iconColor: 'text-[#0A66C2]', label: 'LinkedIn' },
                { icon: SiTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', iconColor: 'text-[#ff0050]', label: 'TikTok' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-125 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className={`h-5 w-5 ${social.iconColor}`} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Quick Links - pushed below menu when open */}
      <MobileQuickLinks isMenuOpen={isMenuOpen} />
    </>
  );
};

export default Navigation;