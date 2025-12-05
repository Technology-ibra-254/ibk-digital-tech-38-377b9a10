import { useState, useEffect } from "react";
import ibkLogoWhite from "@/assets/ibk-logo-white.png";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Check if animation has already been shown in this session
    const hasSeenAnimation = sessionStorage.getItem('hasSeenOpeningAnimation');
    
    if (hasSeenAnimation) {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setFadeOut(true);
      sessionStorage.setItem('hasSeenOpeningAnimation', 'true');
      setTimeout(() => setIsVisible(false), 500);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[200] flex items-center justify-center cursor-pointer transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ backgroundColor: 'rgba(0, 31, 63, 1)' }}
    >
      <div className="flex flex-col items-center space-y-4">
        {/* Logo */}
        <img 
          src={ibkLogoWhite} 
          alt="IBK Digital Tech" 
          className="w-24 h-24 object-contain animate-fade-in"
        />
        {/* Spinning circle */}
        <div 
          className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"
          style={{ animationDuration: '1s' }}
        />
        {/* Cursor pointer */}
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="white" 
          className="opacity-80"
        >
          <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
        </svg>
      </div>
    </div>
  );
};

export default OpeningAnimation;
