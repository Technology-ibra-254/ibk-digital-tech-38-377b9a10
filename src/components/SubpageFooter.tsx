import React from "react";

const SubpageFooter: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer aria-label="Subpage footer" className="bg-tech-navy border-t border-white/10" style={{ backgroundColor: 'rgba(0, 15, 35, 0.98)' }}>
      <div className="container mx-auto px-4 py-8 text-center space-y-3">
        <p className="text-sm md:text-base font-extrabold text-white">
          © {year} IBK DIGITAL TECH. All rights reserved.
        </p>
        <p className="text-xs md:text-sm text-white/90">
          Online services <span className="px-2">•</span> Secure payments <span className="px-2">•</span> Premium quality
        </p>
        <nav className="text-xs md:text-sm text-white/80">
          <a className="hover:text-tech-orange transition-colors" href="/privacy-policy">Privacy Policy</a>
          <span className="px-2">•</span>
          <a className="hover:text-tech-orange transition-colors" href="/terms-of-service">Terms of Service</a>
          <span className="px-2">•</span>
          <a className="hover:text-tech-orange transition-colors" href="/support">Support</a>
        </nav>
      </div>
    </footer>
  );
};

export default SubpageFooter;
