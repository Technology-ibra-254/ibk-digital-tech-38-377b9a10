import { useNavigate, useLocation } from "react-router-dom";

interface MobileQuickLinksProps {
  inline?: boolean;
}

const MobileQuickLinks = ({ inline = false }: MobileQuickLinksProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { label: "Services", path: "/", scrollId: "services" },
    { label: "Training", path: "/training" },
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
      className={`md:hidden bg-background border-b border-border ${
        inline ? '' : 'fixed top-[6.25rem] left-0 right-0 z-[290]'
      }`}
    >
      <div className="flex items-center justify-start md:justify-center gap-0 px-1 md:px-2 py-2 overflow-x-auto scrollbar-hide">
        {links.map((link) => (
          <button
            key={link.label}
            onClick={() => handleClick(link)}
            className="text-foreground text-[13px] font-medium whitespace-nowrap px-2 py-1.5 md:px-3 hover:text-primary rounded transition-colors duration-200 tracking-wide"
          >
            {link.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileQuickLinks;
