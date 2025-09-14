import { useState, useEffect } from "react";

interface OpeningAnimationProps {
  showWelcome?: boolean;
}

const OpeningAnimation = ({ showWelcome = false }: OpeningAnimationProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // For homepage with welcome text, check if first visit
    if (showWelcome) {
      const hasSeenOpening = sessionStorage.getItem('hasSeenOpeningAnimation');
      
      if (!hasSeenOpening) {
        setIsVisible(true);
        sessionStorage.setItem('hasSeenOpeningAnimation', 'true');
        
        const timer = setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setIsVisible(false), 300);
        }, 1500);

        return () => clearTimeout(timer);
      }
    } else {
      // For other pages, always show spinner animation
      setIsVisible(true);
      
      const timer = setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => setIsVisible(false), 300);
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [showWelcome]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center transition-all duration-300 ${
      fadeOut 
        ? 'bg-background/0 opacity-0' 
        : 'bg-background/95 backdrop-blur-sm opacity-100'
    }`}>
      <div className={`transition-all duration-300 ${
        fadeOut ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
      }`}>
        {/* Modern Loading Animation */}
        <div className="flex flex-col items-center space-y-6">
          {/* Elegant Spinner */}
          <div className="relative">
            <div className="w-8 h-8 border-2 border-foreground/10 rounded-full"></div>
            <div className="absolute top-0 left-0 w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin"></div>
          </div>
          
          {/* Simplified Cursor */}
          <div className="text-foreground/80 animate-pulse">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transform rotate-12">
              <path 
                d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" 
                fill="currentColor" 
              />
            </svg>
          </div>
          
          {/* Welcome Text with Modern Typography */}
          {showWelcome && (
            <p className="text-foreground/90 font-medium text-lg tracking-tight">
              Welcome
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OpeningAnimation;