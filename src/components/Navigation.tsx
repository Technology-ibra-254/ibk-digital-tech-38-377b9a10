import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, LogOut, LogIn, User } from "lucide-react";
import { useTheme } from "next-themes";
import ThemeToggle from "./ThemeToggle";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme } = useTheme();
  const { user } = useAuth();

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Error signing out");
    } else {
      toast.success("Signed out successfully");
      setIsMenuOpen(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };


  return (
    <nav className="fixed top-0 w-full z-[300] bg-white dark:bg-[#2F2E2E] backdrop-blur-md shadow-lg header-3d">
      <div className="container mx-auto px-4 relative">
        <div className="flex items-center justify-between h-16">
          {/* Logo with Theme-based Swapping and Slogan */}
          <div className="flex items-center space-x-3 relative">
            <div className="w-20 h-16 bg-transparent p-1 flex items-center justify-center relative">
              {/* Light Mode Logo */}
              <img 
                src="/lovable-uploads/83f4abbc-6803-455c-ad77-2ad72fe162f6.png" 
                alt="IBK Digital Tech" 
                className={`w-18 h-14 object-contain absolute inset-0 m-auto logo-swap ${theme === 'light' ? 'show' : 'hide'}`}
              />
              {/* Dark Mode Logo */}
              <img 
                src="/lovable-uploads/ibk-logo-dark.png" 
                alt="IBK Digital Tech" 
                className={`w-18 h-14 object-contain absolute inset-0 m-auto logo-swap ${theme === 'dark' ? 'show' : 'hide'}`}
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-foreground hover:text-foreground/70 transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-foreground hover:text-foreground/70 transition-colors font-medium"
            >
              Services
            </button>
            <button
              onClick={() => window.location.href = '/streaming'}
              className="text-foreground hover:text-foreground/70 transition-colors font-medium"
            >
              Streaming Hub
            </button>
          </div>

          {/* Theme Toggle & Contact Bar */}
          <div className="hidden lg:flex items-center space-x-4 text-sm">
            <a
              href="https://wa.me/254757033657"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-foreground hover:text-foreground/70 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>+254757033657</span>
            </a>
            <a
              href="mailto:ibrahktech@gmail.com"
              className="flex items-center space-x-1 text-foreground hover:text-foreground/70 transition-colors"
            >
              <Mail className="h-4 w-4 text-foreground dark:text-white" />
              <span>ibrahktech@gmail.com</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Theme Toggle - Desktop */}
          <div className="hidden md:flex items-center">
            <ThemeToggle />
          </div>
        </div>

        {/* Center Title */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 flex items-center justify-center">
          <span className="uppercase tracking-widest text-sm font-semibold text-foreground">PORTFOLIO</span>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3 animate-slide-in bg-gradient-to-b from-background to-muted/20 rounded-lg shadow-lg">
            <div className="px-4 space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className="flex items-center w-full text-left px-4 py-3 rounded-lg text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
              >
                <span className="font-medium">Home</span>
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="flex items-center w-full text-left px-4 py-3 rounded-lg text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
              >
                <span className="font-medium">Services</span>
              </button>
              <button
                onClick={() => window.location.href = '/streaming'}
                className="flex items-center w-full text-left px-4 py-3 rounded-lg text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
              >
                <span className="font-medium">Streaming Hub</span>
              </button>
              
              <div className="pt-3 border-t border-border space-y-2">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 px-4 py-2 rounded-lg text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                >
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">+254757033657</span>
                </a>
                <a
                  href="mailto:ibrahktech@gmail.com"
                  className="flex items-center space-x-3 px-4 py-2 rounded-lg text-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                >
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">ibrahktech@gmail.com</span>
                </a>
              </div>

              {/* Auth Section */}
              <div className="pt-3 border-t border-border">
                {user ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 px-4 py-2 rounded-lg bg-accent/50">
                      <User className="h-4 w-4 text-foreground" />
                      <span className="text-sm font-medium text-foreground truncate">{user.email}</span>
                    </div>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-all duration-200"
                    >
                      <LogOut className="h-4 w-4" />
                      <span className="font-medium">Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      window.location.href = '/';
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-primary hover:bg-primary/10 transition-all duration-200"
                  >
                    <LogIn className="h-4 w-4" />
                    <span className="font-medium">Sign In</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;