import * as React from "react";
import { X, Menu, Search, ChevronDown } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { storeProjects } from "@/data/storeProjects";
import { useChatbot } from "@/contexts/ChatbotContext";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { isChatbotOpen } = useChatbot();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // Which drop panel is open besides the main menu
  const [panel, setPanel] = React.useState<"search" | "pages" | null>(null);
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    setPanel(null);
    setQuery("");
  }, [pathname]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(null);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
    { label: "Services", action: () => handleNavigation('/#services') },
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

  const pages = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/#services" },
    { label: "Computer training", path: "/training" },
    { label: "Projects", path: "/store" },
    { label: "Book a service", path: "/booking" },
    { label: "Company profile", path: "/profile" },
    { label: "Careers", path: "/apply" },
    { label: "FAQs", path: "/faq" },
    { label: "Terms of service", path: "/terms-of-service" },
  ];
  const section =
    pages.find((p) => p.path !== "/" && pathname.startsWith(p.path))?.label ??
    (pathname.startsWith("/service/") ? "Services" : "iBK Digital Tech");

  const searchable = [
    ...pages,
    { label: "Web development", path: "/service/personal-brand-website" },
    { label: "Mobile apps", path: "/service/mobile-app-development" },
    { label: "E-commerce", path: "/service/e-commerce-solutions" },
    { label: "Resume design", path: "/service/professional-resume-design" },
    { label: "Logo and graphics design", path: "/service/business-logo-branding" },
    { label: "Marketing materials", path: "/service/marketing-materials" },
    { label: "Online services (KRA, eCitizen)", path: "/service/online-services" },
    { label: "Streaming hub", path: "/streaming" },
    { label: "Tech tips", path: "/tech-tips" },
    ...storeProjects.map((p) => ({ label: p.title, path: `/store/${p.id}` })),
  ];
  const q = query.trim().toLowerCase();
  const results = (q ? searchable.filter((r) => r.label.toLowerCase().includes(q)) : pages).slice(0, 9);

  const go = (path: string) => {
    setPanel(null);
    setQuery("");
    handleNavigation(path);
  };

  const iconButton = "flex h-10 w-10 items-center justify-center text-[#1a1a1a] hover:text-primary";

  return (
    <>
      <nav className="fixed top-0 z-[300] w-full bg-white text-[#1a1a1a]">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          {/* Row 1: menu + search, centred logo, profile */}
          <div className="relative flex h-[4.5rem] items-center justify-between border-b border-[#e6e6e6]">
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setPanel(null); setIsMenuOpen(!isMenuOpen); }}
                className={iconButton}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="h-7 w-7" strokeWidth={1.5} /> : <Menu className="h-7 w-7" strokeWidth={1.5} />}
              </button>
              <button
                onClick={() => { setIsMenuOpen(false); setPanel(panel === "search" ? null : "search"); }}
                className={iconButton}
                aria-label="Search"
                aria-expanded={panel === "search"}
              >
                <Search className="h-6 w-6 -scale-x-100" strokeWidth={1.5} />
              </button>
            </div>

            {location.pathname === "/" && (
            <button onClick={() => go("/")} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-label="Home">
              <img src="/lovable-uploads/ibk-logo-light.png" alt="iBK Digital Tech" className="h-12 md:h-14 w-auto max-w-[46vw] object-contain" />
            </button>
            )}

            <button
              onClick={() => go("/profile")}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1a1a1a] text-sm hover:bg-[#f2f2f2]"
              aria-label="Company profile"
            >
              iBK
            </button>
          </div>

          {/* Row 2: current section, opens the page list */}
          <div className="flex h-12 items-center justify-between border-b border-[#e6e6e6] px-1">
            <button
              onClick={() => { setIsMenuOpen(false); setPanel(panel === "pages" ? null : "pages"); }}
              className="flex items-center gap-2 text-base font-semibold"
              aria-expanded={panel === "pages"}
            >
              {section}
              <ChevronDown className={`h-4 w-4 transition-transform ${panel === "pages" ? "rotate-180" : ""}`} strokeWidth={1.5} />
            </button>
            <div className="hidden md:flex items-center gap-7 text-sm">
              {pages.slice(1, 7).map((p) => (
                <button key={p.path} onClick={() => go(p.path)} className="hover:text-primary hover:underline underline-offset-4">
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {panel && (
        <>
          <div className="fixed inset-x-0 bottom-0 top-[7.5rem] z-[296] bg-black/40" onClick={() => setPanel(null)} aria-hidden="true" />
          <div className="fixed inset-x-0 top-[7.5rem] z-[297] max-h-[calc(100dvh-7.5rem)] overflow-y-auto bg-white text-[#1a1a1a] shadow-xl">
            <div className="mx-auto max-w-7xl p-4 md:px-8">
              {panel === "search" && (
                <form onSubmit={(e) => { e.preventDefault(); if (q && results[0]) go(results[0].path); }}>
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search services and projects"
                    aria-label="Search services and projects"
                    className="mb-3 h-11 w-full rounded border border-[#8a8a8a] bg-white px-3 text-base outline-none focus:border-[#0067b8]"
                  />
                </form>
              )}
              {(panel === "pages" ? pages : results).map((item) => (
                <button key={item.path} onClick={() => go(item.path)} className="menu-row text-[15px]">
                  {item.label}
                </button>
              ))}
              {panel === "search" && results.length === 0 && <p className="px-3 py-2 text-sm text-[#616161]">No matches found.</p>}
            </div>
          </div>
        </>
      )}

      {/* Start-style menu */}
      {isMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[7.5rem] z-[294] bg-black/40" onClick={() => setIsMenuOpen(false)} aria-hidden="true" />
      )}
      <div
        className={`fixed top-[7.5rem] left-0 z-[295] flex w-full max-h-[calc(100dvh-7.5rem)] flex-col bg-white text-[#1e1e1e] shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.1,0.9,0.2,1)] md:top-[8rem] md:left-4 md:w-[400px] md:max-h-[calc(100dvh-9rem)] border border-[#e5e5e5] md:rounded-lg md:overflow-hidden ${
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
    </>
  );
};

export default Navigation;