import { useState, useEffect } from "react";
import ibkLogo from "@/assets/ibk-logo.jpg";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = useState(() => {
    // Only show if this is the first load (no session flag exists)
    return !sessionStorage.getItem('hasShownOpeningAnimation');
  });
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    // Mark that we've shown the animation
    sessionStorage.setItem('hasShownOpeningAnimation', 'true');

    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setIsVisible(false), 500);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center transition-all duration-500 ${
      fadeOut 
        ? 'bg-white opacity-0' 
        : 'bg-white opacity-100'
    }`}>
      <div className={`transition-all duration-500 ${
        fadeOut ? 'scale-150 opacity-0' : 'scale-100 opacity-100'
      }`}>
        {/* Logo Zoom Out Animation */}
        <div className="flex flex-col items-center space-y-6">
          <img 
            src={ibkLogo} 
            alt="IBK Digital Tech" 
            className="w-48 h-48 object-contain animate-pulse"
          />
        </div>
      </div>
    </div>
  );
};

export default OpeningAnimation;