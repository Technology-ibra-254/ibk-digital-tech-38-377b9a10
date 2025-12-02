import React from "react";
import { useTheme } from "next-themes";

const MouseCursor = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-black dark:text-tech-accent">
    <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" fill="currentColor" stroke="currentColor" strokeWidth="1"/>
  </svg>
);

const LoadingAnimation = () => {
  const [isVisible, setIsVisible] = React.useState(true);
  const [clickCount, setClickCount] = React.useState(0);
  const [fadeOut, setFadeOut] = React.useState(false);
  const { theme } = useTheme();

  React.useEffect(() => {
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
        ? 'bg-white/0 backdrop-blur-none scale-110 opacity-0' 
        : 'bg-white backdrop-blur-sm scale-100 opacity-100'
    }`}>
      <div className={`text-center space-y-8 transition-all duration-800 ${
        fadeOut ? 'transform scale-95 opacity-0' : 'animate-fade-in animate-scale-in'
      }`}>
        {/* Laptop with cursor and spinner on screen */}
        <div className={`flex flex-col items-center space-y-6 transition-all duration-500 ${
          fadeOut ? 'opacity-0 scale-95' : ''
        }`}>
          {/* Spinner */}
          <div className="w-12 h-12 border-4 border-gray-200 border-t-tech-navy rounded-full animate-spin"></div>
          
          {/* Cursor */}
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="animate-pulse">
            <path 
              d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" 
              fill="currentColor" 
              stroke="currentColor" 
              strokeWidth="1"
              className="text-tech-navy"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
