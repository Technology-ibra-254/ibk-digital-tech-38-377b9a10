import * as React from "react";
import { Menu, X, Phone, Mail, ChevronDown, ChevronUp, Facebook, Instagram, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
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
    { label: "Home", action: () => scrollToSection('home') },
    { label: "Services", action: () => scrollToSection('services') },
    {
      label: "Explore",
      dropdown: [
        { label: "Streaming Hub", action: () => handleNavigation('/streaming') },
        { label: "My Live Projects", action: () => handleNavigation('/my-projects') },
        { label: "Tech Tips", action: () => handleNavigation('/tech-tips') },
        { label: "Tech Stack", action: () => scrollToSection('tools') },
      ]
    },
    { label: "Book Service", action: () => handleNavigation('/send-message') },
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
                className="text-black dark:text-white"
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
          <div className="md:hidden fixed top-0 left-0 bottom-0 w-[80%] max-w-[320px] z-[450] overflow-y-auto shadow-2xl animate-in slide-in-from-left duration-300 bg-white dark:bg-zinc-900">
            
            {/* Header */}
            <div className="sticky top-0 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-700 px-6 py-5 flex items-center justify-between">
              <span className="text-lg font-bold text-black dark:text-white tracking-tight">Menu</span>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-500 hover:text-black dark:hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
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
                        className="flex items-center justify-between w-full px-6 py-4 text-left text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                      >
                        <span className="text-[15px] font-medium">{item.label}</span>
                        {openDropdown === item.label ? (
                          <ChevronUp className="h-4 w-4 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-500" />
                        )}
                      </button>
                      
                      {/* Dropdown Items */}
                      {openDropdown === item.label && (
                        <div className="bg-gray-50 dark:bg-zinc-800/50 border-l-2 border-tech-orange ml-6">
                          {item.dropdown.map((subItem, subIndex) => (
                            <button
                              key={subIndex}
                              onClick={subItem.action}
                              className="block w-full px-6 py-3 text-left text-[14px] text-gray-600 dark:text-gray-300 hover:text-tech-orange hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors"
                            >
                              {subItem.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={item.action}
                      className="flex items-center w-full px-6 py-4 text-left text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-tech-orange transition-colors"
                    >
                      <span className="text-[15px] font-medium">{item.label}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-zinc-700 mx-6" />

            {/* Contact Section */}
            <div className="px-6 py-5">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Contact</p>
              <a
                href="https://wa.me/254757033657"
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-tech-orange transition-colors"
              >
                +254 757 033657
              </a>
              <a
                href="mailto:ibrahktech@gmail.com"
                className="block py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-tech-orange transition-colors"
              >
                ibrahktech@gmail.com
              </a>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-zinc-700 mx-6" />

            {/* Social Media */}
            <div className="px-6 py-5">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Follow</p>
              <div className="flex items-center space-x-5">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#25D366] transition-colors"
                  aria-label="WhatsApp"
                >
                  <SiWhatsapp className="h-5 w-5" />
                </a>
                <a
                  href="https://www.facebook.com/ibrahim.khazri.12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#1877F2] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/officialahim11.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#E4405F] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://x.com/ibrahim11_tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                  aria-label="X (Twitter)"
                >
                  <SiX className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-[#0A66C2] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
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