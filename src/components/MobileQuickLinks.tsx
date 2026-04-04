import { useNavigate, useLocation } from "react-router-dom";

interface MobileQuickLinksProps {
  inline?: boolean;
}

const MobileQuickLinks = ({ inline = false }: MobileQuickLinksProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { label: "Services", path: "/services", scrollId: "services" },
    { label: "Projects", path: "/my-projects" },
    { label: "Booking", path: "/send-message" },
    { label: "FAQs", path: "/faq", scrollId: "faq" },
    { label: "Terms", path: "/terms-of-service" },
  ];

  const handleClick = (link: typeof links[0]) => {
    if (link.scrollId && location.pathname === "/") {
      const el = document.getElementById(link.scrollId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate(link.path);
  };

  return (
    <div 
      className={`md:hidden bg-tech-red ${
        inline ? '' : 'fixed top-24 left-0 right-0 z-[290]'
      }`}
    >
      <div className="flex items-center justify-center gap-1 px-2 py-2 overflow-x-auto scrollbar-hide">
        {links.map((link) => (
          <button
            key={link.label}
            onClick={() => handleClick(link)}
            className="text-white text-xs font-semibold whitespace-nowrap px-3 py-1.5 hover:bg-white/20 rounded transition-colors duration-200 tracking-wide"
          >
            {link.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileQuickLinks;
