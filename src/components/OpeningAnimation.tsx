import { useState, useEffect } from "react";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Detect network speed and adjust loading time
    const getLoadingTime = () => {
      if ('connection' in navigator) {
        const connection = (navigator as any).connection;
        const effectiveType = connection?.effectiveType;
        
        // Adjust time based on network speed
        switch (effectiveType) {
          case 'slow-2g':
          case '2g':
            return 3000; // Slower networks
          case '3g':
            return 2000;
          case '4g':
          default:
            return 1000; // Fast networks
        }
      }
      return 1200; // Default fallback
    };

    const loadingTime = getLoadingTime();
    
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setIsVisible(false), 300);
    }, loadingTime);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center transition-all duration-300 ${
      fadeOut 
        ? 'bg-background/0 opacity-0' 
        : 'bg-background opacity-100'
    }`}>
      <div className={`transition-all duration-300 ${
        fadeOut ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
      }`}>
        {/* Small Circle and Cursor */}
        <div className="flex items-center space-x-3">
          {/* Small Spinning Circle */}
          <div className="w-6 h-6 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
          
          {/* Cursor */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="animate-pulse">
            <path 
              d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" 
              fill="currentColor" 
              stroke="currentColor" 
              strokeWidth="1"
              className="text-foreground"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default OpeningAnimation;