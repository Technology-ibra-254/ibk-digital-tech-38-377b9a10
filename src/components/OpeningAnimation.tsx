import { useState, useEffect } from "react";
import ibkLogoWhite from "@/assets/ibk-logo-white.png";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [showWhiteOverlay, setShowWhiteOverlay] = useState(false);

  useEffect(() => {
    // Check if animation has already been shown in this session
    const hasSeenAnimation = sessionStorage.getItem('hasSeenOpeningAnimation');
    
    if (hasSeenAnimation) {
      setIsVisible(false);
      return;
    }

    // After 2.5 seconds, start the white overlay transition
    const whiteOverlayTimer = setTimeout(() => {
      setShowWhiteOverlay(true);
    }, 2500);

    // After 3 seconds total, fade out completely
    const timer = setTimeout(() => {
      setFadeOut(true);
      sessionStorage.setItem('hasSeenOpeningAnimation', 'true');
      setTimeout(() => setIsVisible(false), 500);
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(whiteOverlayTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Dark blue base background */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ${
          showWhiteOverlay ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ backgroundColor: 'rgba(0, 31, 63, 1)' }}
      />
      
      {/* White overlay that fades in */}
      <div 
        className={`absolute inset-0 bg-white transition-opacity duration-500 ${
          showWhiteOverlay ? 'opacity-100' : 'opacity-0'
        }`}
      />
      
      {/* Black stripe animation overlay */}
      <div 
        className={`absolute inset-0 flex transition-transform duration-500 ease-in-out ${
          showWhiteOverlay ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="w-1/3 h-full bg-black transition-transform duration-300 delay-0" 
          style={{ transform: showWhiteOverlay ? 'scaleY(1)' : 'scaleY(0)', transformOrigin: 'bottom' }} 
        />
        <div className="w-1/3 h-full bg-white transition-transform duration-300 delay-75" 
          style={{ transform: showWhiteOverlay ? 'scaleY(1)' : 'scaleY(0)', transformOrigin: 'bottom' }} 
        />
        <div className="w-1/3 h-full bg-black transition-transform duration-300 delay-150" 
          style={{ transform: showWhiteOverlay ? 'scaleY(1)' : 'scaleY(0)', transformOrigin: 'bottom' }} 
        />
      </div>

      {/* Content */}
      <div className={`flex flex-col items-center space-y-4 z-10 transition-all duration-500 ${
        showWhiteOverlay ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
      }`}>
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
