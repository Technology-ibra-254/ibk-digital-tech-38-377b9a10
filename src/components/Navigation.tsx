import * as React from "react";
import { X, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useChatbot } from "@/contexts/ChatbotContext";
import MobileQuickLinks from "./MobileQuickLinks";
import PromoBanner from "./PromoBanner";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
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
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const tiles = [
    { label: "Home", action: () => handleNavigation('/') },
    { label: "Services", action: () => handleNavigation('/services') },
    { label: "Projects", action: () => handleNavigation('/store') },
    { label: "Book", action: () => handleNavigation('/booking') },
    { label: "Profile", action: () => handleNavigation('/profile') },
    { label: "Apply", action: () => handleNavigation('/apply') },
  ];

  const groups = [
    {
      title: "Services",
      links: [
        { label: "Web development", action: () => handleNavigation('/service/personal-brand-website') },
        { label: "Mobile apps", action: () => handleNavigation('/service/mobile-app-development') },
        { label: "Graphics design", action: () => handleNavigation('/service/business-logo-branding') },
        { label: "Online services", action: () => handleNavigation('/service/online-it-services') },
        { label: "Computer training", action: () => handleNavigation('/training') },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Streaming hub", action: () => handleNavigation('/streaming') },
        { label: "Tech tips", action: () => handleNavigation('/tech-tips') },
        { label: "Tech stack", action: () => scrollToSection('tools') },
        { label: "FAQs", action: () => handleNavigation('/faq') },
        { label: "Terms of service", action: () => handleNavigation('/terms-of-service') },
      ],
    },
  ];

  return (
    <>
      <PromoBanner />
      <nav className="fixed top-9 w-full z-[300] bg-background border-b border-border">
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center relative h-16">
              <img
                src="/lovable-uploads/ibk-logo-light.png"
                alt="IBK Digital Tech"
                className="h-11 md:h-12 w-auto dark:bg-white dark:rounded-sm dark:px-1 object-contain"
              />

            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {[
                { label: "Services", action: () => scrollToSection('services') },
                { label: "Projects", action: () => handleNavigation('/store') },
                { label: "Training", action: () => handleNavigation('/training') },
                { label: "Profile", action: () => handleNavigation('/profile') },
                { label: "FAQs", action: () => handleNavigation('/faq') },
                { label: "Terms", action: () => handleNavigation('/terms-of-service') },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="text-sm font-normal text-foreground hover:text-primary hover:underline underline-offset-4 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNavigation('/booking')}
                className="h-9 px-4 rounded-sm bg-primary text-primary-foreground text-[13px] font-medium hover:bg-primary/90 transition-colors"
              >
                Book a service
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-9 h-9 rounded-sm text-foreground flex items-center justify-center hover:text-primary transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Start-style menu */}
      {isMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[6.25rem] z-[294] bg-black/40" onClick={() => setIsMenuOpen(false)} aria-hidden="true" />
      )}
      <div
        className={`fixed top-[6.25rem] right-0 z-[295] flex w-full max-h-[calc(100dvh-6.25rem)] flex-col bg-white text-[#1e1e1e] shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.1,0.9,0.2,1)] md:top-[6.75rem] md:right-4 md:w-[400px] md:max-h-[calc(100dvh-7.75rem)] border border-[#e5e5e5] md:rounded-lg md:overflow-hidden ${
          isMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="overflow-y-auto overscroll-contain p-4">
          <div>
            {tiles.map(({ label, action }) => (
              <button key={label} onClick={action} className="menu-row text-[15px] font-semibold">
                {label}
              </button>
            ))}
          </div>

          {groups.map((group) => (
            <div key={group.title} className="mt-3 border-t border-[#e5e5e5] pt-3">
              <p className="mb-1 px-3 text-xs font-semibold text-[#616161]">{group.title}</p>
              {group.links.map((link) => (
                <button key={link.label} onClick={link.action} className="menu-row text-sm">
                  {link.label}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="shrink-0 border-t border-[#e5e5e5] bg-[#f3f3f3] px-4 py-3 text-[13px]">
          <div className="flex justify-between gap-4 font-semibold">
            <a href="tel:+254757033657" className="hover:underline">+254 757 033657</a>
            <a href="mailto:ibrahktech@gmail.com" className="hover:underline">Email us</a>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[#616161]">
            {[
              { href: 'https://wa.me/254757033657', label: 'WhatsApp' },
              { href: 'https://www.facebook.com/share/1GGrTYQqWE/', label: 'Facebook' },
              { href: 'https://www.instagram.com/officialahim11.ke', label: 'Instagram' },
              { href: 'https://x.com/ibrahim11_tech', label: 'X' },
              { href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', label: 'LinkedIn' },
              { href: 'https://www.tiktok.com/@ibkdigitaltech', label: 'TikTok' },
            ].map(({ href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-[#0067b8] hover:underline">
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Quick Links - fixed position when menu is closed */}
      {!isMenuOpen && <MobileQuickLinks />}
    </>
  );
};

export default Navigation;