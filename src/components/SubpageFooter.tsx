import React from "react";

const SubpageFooter: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer aria-label="Subpage footer" className="bg-tech-navy border-t border-white/10">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white text-base text-center md:text-left font-black tracking-tight">
            © {year} <span className="text-tech-yellow">iBK Digital Tech</span>. All rights reserved.
          </p>
          <nav className="flex items-center gap-6 text-base">
            <a href="/privacy-policy" className="text-white/85 hover:text-tech-yellow transition-colors font-bold tracking-tight">
              Privacy Policy
            </a>
            <span className="text-white/40 hidden sm:inline">•</span>
            <a href="/terms-of-service" className="text-white/85 hover:text-tech-yellow transition-colors font-bold tracking-tight">
              Terms of Service
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default SubpageFooter;
