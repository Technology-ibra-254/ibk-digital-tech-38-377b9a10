import { useState, useEffect } from "react";
import ibkLogoWhite from "@/assets/ibk-logo-white.png";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = useState(() => {
    // Check if animation has already been shown in this session
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('hasSeenOpeningAnimation');
    }
    return true;
  });
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    // After 2.5 seconds, start fading out
    const timer = setTimeout(() => {
      setFadeOut(true);
      sessionStorage.setItem('hasSeenOpeningAnimation', 'true');
    }, 2500);

    // After 3 seconds total, hide completely
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-black transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Content */}
      <div className="flex flex-col items-center space-y-4 z-10">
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
      </div>
    </div>
  );
};

export default OpeningAnimation;
