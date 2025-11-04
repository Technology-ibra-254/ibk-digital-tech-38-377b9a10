import { useState, useEffect } from "react";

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
        ? 'bg-tech-navy/0 opacity-0' 
        : 'bg-tech-navy opacity-100'
    }`}>
      <div className={`transition-all duration-300 ${
        fadeOut ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
      }`}>
        {/* Spinner and Welcome Animation */}
        <div className="flex flex-col items-center space-y-6">
          {/* Large Spinning Circle */}
          <div className="relative">
            <div className="w-16 h-16 border-4 border-tech-orange/30 border-t-tech-orange rounded-full animate-spin"></div>
          </div>
          
          {/* Welcome Text */}
          <p className="text-white font-bold text-2xl tracking-tight animate-pulse">
            Welcome
          </p>
        </div>
      </div>
    </div>
  );
};

export default OpeningAnimation;