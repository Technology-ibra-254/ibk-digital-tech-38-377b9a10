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
      <nav className="fixed top-0 w-full z-[300] backdrop-blur-md shadow-lg header-3d border-b border-black/10 dark:border-white/10 bg-white dark:bg-black">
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
                className="text-black dark:text-tech-navy"
              >
                {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="md:hidden fixed inset-0 bg-black/60 z-[400] animate-fade-in"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Menu Drawer - WordPress-style modern design */}
          <div className="md:hidden fixed top-0 left-0 bottom-0 w-[80%] max-w-[320px] z-[450] overflow-y-auto shadow-2xl animate-in slide-in-from-left duration-300 bg-tech-navy">
            
            {/* Header */}
            <div className="sticky top-0 bg-tech-navy border-b border-white/20 px-6 py-5 flex items-center justify-between">
              <span className="text-xl font-extrabold text-white tracking-tight uppercase">Menu</span>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="h-7 w-7" />
              </button>
            </div>

            {/* Navigation Items */}
            <div className="py-4">
              {menuItems.map((item, index) => (
                <div key={index}>
                  {item.dropdown ? (
                    <>
                      {/* Dropdown Parent */}
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="flex items-center justify-between w-full px-6 py-4 text-left text-white hover:bg-white/10 transition-all duration-200"
                      >
                        <span className="text-[15px] font-extrabold uppercase tracking-wider">{item.label}</span>
                        <div className={`transition-transform duration-300 ease-out ${openDropdown === item.label ? 'rotate-180' : 'rotate-0'}`}>
                          <ChevronDown className="h-5 w-5 text-tech-yellow" />
                        </div>
                      </button>
                      
                      {/* Dropdown Items with smooth animation */}
                      <div 
                        className={`overflow-hidden transition-all duration-300 ease-out ${
                          openDropdown === item.label 
                            ? 'max-h-96 opacity-100' 
                            : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="bg-white/5 border-l-4 border-tech-yellow ml-6">
                          {item.dropdown.map((subItem, subIndex) => (
                            <button
                              key={subIndex}
                              onClick={subItem.action}
                              className="block w-full px-6 py-3 text-left text-[13px] font-bold uppercase tracking-wide text-white/80 hover:text-tech-yellow hover:bg-white/10 transition-all duration-200"
                              style={{ 
                                transitionDelay: openDropdown === item.label ? `${subIndex * 50}ms` : '0ms',
                                transform: openDropdown === item.label ? 'translateX(0)' : 'translateX(-10px)',
                                opacity: openDropdown === item.label ? 1 : 0,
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
                      className="flex items-center w-full px-6 py-4 text-left text-white hover:bg-white/10 hover:text-tech-yellow transition-all duration-200"
                    >
                      <span className="text-[15px] font-extrabold uppercase tracking-wider">{item.label}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-white/20 mx-6" />

            {/* Contact Section */}
            <div className="px-6 py-5">
              <p className="text-xs font-extrabold text-tech-yellow uppercase tracking-wider mb-4">Contact</p>
              <a
                href="https://wa.me/254757033657"
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 text-sm font-bold text-white/90 hover:text-tech-yellow transition-colors"
              >
                +254 757 033657
              </a>
              <a
                href="mailto:ibrahktech@gmail.com"
                className="block py-2 text-sm font-bold text-white/90 hover:text-tech-yellow transition-colors"
              >
                ibrahktech@gmail.com
              </a>
            </div>

            {/* Divider */}
            <div className="border-t border-white/20 mx-6" />

            {/* Social Media */}
            <div className="px-6 py-5">
              <p className="text-xs font-extrabold text-tech-yellow uppercase tracking-wider mb-4">Follow</p>
              <div className="flex items-center space-x-4">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center hover:scale-110 transition-transform duration-200"
                  aria-label="WhatsApp"
                >
                  <SiWhatsapp className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://www.facebook.com/share/1GGrTYQqWE/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#1877F2] flex items-center justify-center hover:scale-110 transition-transform duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://www.instagram.com/officialahim11.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#FCAF45] flex items-center justify-center hover:scale-110 transition-transform duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://x.com/ibrahim11_tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-black flex items-center justify-center hover:scale-110 transition-transform duration-200"
                  aria-label="X (Twitter)"
                >
                  <SiX className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#0A66C2] flex items-center justify-center hover:scale-110 transition-transform duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://www.tiktok.com/@ibkdigitaltech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-black flex items-center justify-center hover:scale-110 transition-transform duration-200"
                  aria-label="TikTok"
                >
                  <SiTiktok className="h-5 w-5 text-white" />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navigation;