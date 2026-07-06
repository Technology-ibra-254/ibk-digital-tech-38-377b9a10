import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Home, Search } from "lucide-react";

interface StoreHeaderProps {
  showBack?: boolean;
}

const StoreHeader = ({ showBack = false }: StoreHeaderProps) => {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-[300] bg-[#0a1628] border-b border-white/10 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          <div className="flex items-center gap-2">
            {showBack ? (
              <button
                onClick={() => navigate('/store')}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors"
                aria-label="Back to store"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : null}
            <Link to="/store" className="flex items-center gap-2">
              <img
                src="/lovable-uploads/ibk-store-logo.jpg"
                alt="iBK Store"
                className="w-8 h-8 md:w-9 md:h-9 rounded-lg object-cover ring-1 ring-white/20"
              />
              <div className="leading-tight">
                <div className="font-archivo text-white text-sm md:text-base font-black uppercase tracking-wide">
                  iBK <span className="text-tech-yellow">Store</span>
                </div>
                <div className="hidden md:block text-[10px] font-mono text-white/50 uppercase tracking-[0.2em]">
                  Project Catalogue
                </div>
              </div>
            </Link>
          </div>

          <nav className="flex items-center gap-1 md:gap-2">
            <Link
              to="/store"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider text-white/80 hover:text-tech-yellow hover:bg-white/5 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              Browse
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider bg-tech-yellow text-tech-navy hover:bg-white transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Main Site</span>
              <span className="sm:hidden">Home</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default StoreHeader;
