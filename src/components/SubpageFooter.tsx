import React from "react";

const SubpageFooter: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer aria-label="Subpage footer" className="bg-tech-navy/90 border-t border-white/20" style={{ backgroundColor: 'rgba(0, 31, 63, 0.95)' }}>
      <div className="container mx-auto px-4 py-8 text-center space-y-3">
        <p className="text-sm md:text-base font-semibold text-white">
          © {year} IBK DIGITAL TECH. All rights reserved.
        </p>
        <p className="text-xs md:text-sm text-white/90">
          Online services <span className="px-2">•</span> Secure payments <span className="px-2">•</span> Premium quality
        </p>
        <nav className="text-xs md:text-sm text-white/80">
          <a className="hover:text-tech-orange transition-colors" href="/privacy">Privacy Policy</a>
          <span className="px-2">•</span>
          <a className="hover:text-tech-orange transition-colors" href="/terms">Terms of Service</a>
          <span className="px-2">•</span>
          <a className="hover:text-tech-orange transition-colors" href="/support">Support</a>
        </nav>
      </div>
    </footer>
  );
};

export default SubpageFooter;
