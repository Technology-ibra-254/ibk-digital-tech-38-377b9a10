import React from "react";
import ibkLogo from "@/assets/ibk-logo.jpg";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = React.useState(true);
  const [fadeOut, setFadeOut] = React.useState(false);

  React.useEffect(() => {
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
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center transition-all duration-500 ${
      fadeOut 
        ? 'bg-white opacity-0' 
        : 'bg-white opacity-100'
    }`}>
      <div className={`transition-all duration-700 ${
        fadeOut ? 'scale-150 opacity-0' : 'scale-100 opacity-100'
      }`}>
        <img 
          src={ibkLogo} 
          alt="IBK Digital Tech" 
          className="w-48 h-48 object-contain rounded-lg animate-pulse"
        />
      </div>
    </div>
  );
};

export default OpeningAnimation;
