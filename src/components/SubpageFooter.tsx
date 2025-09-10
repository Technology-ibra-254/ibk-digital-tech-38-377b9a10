import React from "react";

const SubpageFooter: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer aria-label="Subpage footer" className="bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-t border-border/30">
      <div className="container mx-auto px-4 py-8 text-center space-y-3">
        <p className="text-sm md:text-base font-semibold text-foreground">
          © {year} IBK DIGITAL TECH. All rights reserved.
        </p>
        <p className="text-xs md:text-sm text-foreground/80">
          Online services <span className="px-2">•</span> Secure payments <span className="px-2">•</span> Premium quality
        </p>
        <nav className="text-xs md:text-sm text-muted-foreground">
          <a className="hover:text-foreground transition-colors" href="/privacy">Privacy Policy</a>
          <span className="px-2">•</span>
          <a className="hover:text-foreground transition-colors" href="/terms">Terms of Service</a>
          <span className="px-2">•</span>
          <a className="hover:text-foreground transition-colors" href="/support">Support</a>
        </nav>
      </div>
    </footer>
  );
};

export default SubpageFooter;
