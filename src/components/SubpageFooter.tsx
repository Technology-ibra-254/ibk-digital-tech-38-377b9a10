import React from "react";

const SubpageFooter: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer aria-label="Subpage footer" className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-foreground text-sm text-center md:text-left font-semibold">
            © {year} <span className="text-primary">iBK Digital Tech</span>. All rights reserved.
          </p>
          <nav className="flex items-center gap-6 text-sm">
            <a href="/privacy-policy" className="text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors">
              Privacy Policy
            </a>
            <span className="text-border hidden sm:inline">•</span>
            <a href="/terms-of-service" className="text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors">
              Terms of Service
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default SubpageFooter;
