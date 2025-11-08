import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

const MouseCursor = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-black dark:text-tech-accent">
    <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" fill="currentColor" stroke="currentColor" strokeWidth="1"/>
  </svg>
);

const LoadingAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [clickCount, setClickCount] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    // Simulate progressive loading stages
    const timer1 = setTimeout(() => setClickCount(1), 600);
    const timer2 = setTimeout(() => setClickCount(2), 1200);
    const timer3 = setTimeout(() => setClickCount(3), 1800);
    const timer4 = setTimeout(() => {
      setClickCount(4);
      // Start fade out animation
      setTimeout(() => setFadeOut(true), 400);
      // Hide component completely
      setTimeout(() => setIsVisible(false), 1000);
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-1000 ${
      fadeOut 
        ? 'bg-gradient-to-br from-transparent via-transparent to-transparent backdrop-blur-none scale-110 opacity-0' 
        : 'bg-gradient-to-br from-tech-navy via-background to-tech-violet/20 backdrop-blur-sm scale-100 opacity-100'
    }`}>
      <div className={`text-center space-y-8 transition-all duration-800 ${
        fadeOut ? 'transform scale-95 opacity-0' : 'animate-fade-in animate-scale-in'
      }`}>
        {/* Laptop with cursor and spinner on screen */}
        <div className={`flex flex-col items-center space-y-6 transition-all duration-500 ${
          fadeOut ? 'opacity-0 scale-95' : ''
        }`}>
          <div className="relative">
            {/* Laptop container */}
            <div className="relative bg-gray-800 rounded-t-lg p-3 border-2 border-gray-600 shadow-lg">
              {/* Laptop screen */}
              <div className="w-48 h-32 bg-gradient-to-br from-blue-900 via-gray-900 to-black rounded border-2 border-gray-400 relative overflow-hidden shadow-inner">
                {/* Screen content with spinner and welcome text */}
                <div className="absolute inset-2 flex flex-col items-center justify-center space-y-2">
                  {/* Spinner on screen */}
                  <div className="w-6 h-6 border-2 border-gray-400 border-t-tech-accent rounded-full animate-spin"></div>
                  {/* Loading text between spinner and cursor */}
                  <div className="text-white/90 text-xs tracking-wide uppercase">
                    {clickCount < 3 ? 'Loading...' : 'Home Loaded'}
                  </div>
                  {/* Click effect on screen */}
                  {clickCount > 0 && (
                    <div className="absolute bg-tech-accent/30 rounded-full animate-ping w-8 h-8"></div>
                  )}
                </div>
                {/* Cursor inside the screen */}
                <div className={`absolute bottom-2 right-2 transition-transform duration-200 ${clickCount > 0 ? 'scale-90' : 'scale-100'}`}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-black dark:text-white">
                    <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" fill="currentColor" stroke="currentColor" strokeWidth="1"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Cursor moved inside the screen */}
            
            {/* Laptop base */}
            <div className="w-56 h-3 bg-gray-700 rounded-b-lg border-x-2 border-b-2 border-gray-600"></div>
          </div>
          
          <p className="text-black/60 dark:text-white/60">One click to digital solutions</p>
          
          {/* Progress dots */}
          <div className="flex space-x-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`w-1 h-1 bg-black dark:bg-white rounded-full animate-bounce ${
                  clickCount > i ? 'opacity-100' : 'opacity-30'
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
