import { useNavigate, useLocation } from "react-router-dom";

interface MobileQuickLinksProps {
  inline?: boolean;
}

const MobileQuickLinks = ({ inline = false }: MobileQuickLinksProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { label: "Services", path: "/", scrollId: "services" },
    { label: "Projects", path: "/store" },
    { label: "Profile", path: "/profile" },
    { label: "Booking", path: "/booking" },
    { label: "FAQs", path: "/faq", scrollId: "faq" },
    { label: "Terms", path: "/terms-of-service" },
  ];

  const handleClick = (link: typeof links[0]) => {
    if (link.scrollId) {
      if (location.pathname === "/") {
        const el = document.getElementById(link.scrollId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return;
        }
      } else {
        navigate("/");
        setTimeout(() => {
          const el = document.getElementById(link.scrollId!);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 150);
        return;
      }
    }
    navigate(link.path);
  };

  return (
    <div 
      className={`bg-tech-red ${
        inline ? '' : 'fixed top-[7.25rem] left-0 right-0 z-[290]'
      }`}
    >
      <div className="flex items-center justify-start md:justify-center gap-0 px-1 md:px-2 py-2 overflow-x-auto scrollbar-hide">
        {links.map((link) => (
          <button
            key={link.label}
            onClick={() => handleClick(link)}
            className="text-white text-xs font-semibold whitespace-nowrap px-2 py-1.5 md:px-3 hover:bg-white/20 rounded transition-colors duration-200 tracking-wide"
          >
            {link.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileQuickLinks;
