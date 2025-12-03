import { useState, useEffect } from "react";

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
      <div className="relative">
        {/* Spinning circle */}
        <div 
          className="w-10 h-10 border-3 border-white/30 border-t-white rounded-full animate-spin"
          style={{ 
            borderWidth: '3px',
            animationDuration: '1s'
          }}
        />
      </div>
    </div>
  );
};

export default OpeningAnimation;
