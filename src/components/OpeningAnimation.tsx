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
          setTimeout(() => setIsVisible(false), 500);
        }, 2500);

        return () => clearTimeout(timer);
      }
    } else {
      // For other pages, always show spinner animation
      setIsVisible(true);
      
      const timer = setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => setIsVisible(false), 500);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [showWelcome]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center transition-all duration-500 ${
      fadeOut 
        ? 'bg-background/0 opacity-0' 
        : 'bg-background opacity-100'
    }`}>
      <div className={`transition-all duration-500 ${
        fadeOut ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
      }`}>
        {/* Cursor with Spinner */}
        <div className="flex flex-col items-center space-y-6">
          {/* Large Spinning Circle above cursor */}
          <div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
          
          {/* Larger Cursor */}
          <div className="text-foreground">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path 
                d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" 
                fill="currentColor" 
                stroke="currentColor" 
                strokeWidth="2"
              />
            </svg>
          </div>
          
          {/* Conditional Welcome Text */}
          {showWelcome && (
            <p className="text-foreground font-semibold text-xl tracking-wide">
              Welcome
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OpeningAnimation;