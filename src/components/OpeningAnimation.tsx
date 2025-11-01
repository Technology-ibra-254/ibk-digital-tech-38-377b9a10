import { useState, useEffect } from "react";
import laptopImage from "@/assets/cartoon-laptop.png";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Show animation every time someone visits
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setIsVisible(false), 300);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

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
        {/* Computer, Cursor and Spinner Animation */}
        <div className="flex flex-col items-center space-y-6">
          {/* Computer Image */}
          <div className="relative">
            <img 
              src={laptopImage} 
              alt="Computer" 
              className="w-32 h-32 object-contain"
            />
          </div>
          
          {/* Small Spinning Circle */}
          <div className="relative">
            <div className="w-6 h-6 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
          </div>
          
          {/* Cursor Pointer */}
          <div className="text-foreground">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="transform rotate-12">
              <path 
                d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" 
                fill="currentColor" 
              />
            </svg>
          </div>
          
          {/* Welcome Text */}
          <p className="text-foreground/90 font-medium text-lg tracking-tight">
            Welcome
          </p>
        </div>
      </div>
    </div>
  );
};

export default OpeningAnimation;