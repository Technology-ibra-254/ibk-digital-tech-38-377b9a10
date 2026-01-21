import { useState, useEffect } from "react";

const LoadingAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [codeLines, setCodeLines] = useState(0);

  useEffect(() => {
    // Simulate code typing animation
    const lineTimers = [
      setTimeout(() => setCodeLines(1), 300),
      setTimeout(() => setCodeLines(2), 600),
      setTimeout(() => setCodeLines(3), 900),
      setTimeout(() => setCodeLines(4), 1200),
      setTimeout(() => setCodeLines(5), 1500),
      setTimeout(() => {
        setCodeLines(6);
        setTimeout(() => setFadeOut(true), 400);
        setTimeout(() => setIsVisible(false), 1000);
      }, 1800),
    ];

    return () => lineTimers.forEach(clearTimeout);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-1000 ${
      fadeOut 
        ? 'bg-white/0 scale-110 opacity-0' 
        : 'bg-white scale-100 opacity-100'
    }`}>
      <div className={`text-center space-y-6 transition-all duration-800 ${
        fadeOut ? 'transform scale-95 opacity-0' : 'animate-fade-in'
      }`}>
        {/* Laptop with Code */}
        <div className="relative">
          {/* Laptop Screen */}
          <div className="w-64 h-44 bg-tech-navy rounded-t-lg border-4 border-gray-800 relative overflow-hidden shadow-2xl">
            {/* Screen Content - Code Editor */}
            <div className="absolute inset-2 bg-gray-900 rounded overflow-hidden">
              {/* Editor Header */}
              <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-800 border-b border-gray-700">
                <div className="w-2.5 h-2.5 rounded-full bg-tech-red"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-tech-yellow"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                <span className="ml-3 text-[10px] text-gray-400 font-mono">index.tsx</span>
              </div>
              
              {/* Code Lines */}
              <div className="p-3 font-mono text-[10px] leading-relaxed space-y-1">
                <div className={`transition-all duration-300 ${codeLines >= 1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                  <span className="text-purple-400">import</span>
                  <span className="text-white"> React </span>
                  <span className="text-purple-400">from</span>
                  <span className="text-green-400"> 'react'</span>
                </div>
                <div className={`transition-all duration-300 ${codeLines >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                  <span className="text-purple-400">const</span>
                  <span className="text-yellow-400"> App </span>
                  <span className="text-white">= () =&gt; {'{'}</span>
                </div>
                <div className={`transition-all duration-300 pl-3 ${codeLines >= 3 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                  <span className="text-purple-400">return</span>
                  <span className="text-white"> (</span>
                </div>
                <div className={`transition-all duration-300 pl-6 ${codeLines >= 4 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                  <span className="text-tech-blue">&lt;div&gt;</span>
                  <span className="text-white">Hello World</span>
                  <span className="text-tech-blue">&lt;/div&gt;</span>
                </div>
                <div className={`transition-all duration-300 pl-3 ${codeLines >= 5 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                  <span className="text-white">)</span>
                </div>
                <div className={`transition-all duration-300 ${codeLines >= 6 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                  <span className="text-white">{'}'}</span>
                </div>
              </div>
            </div>
            
            {/* Cursor */}
            <div className={`absolute bottom-6 right-6 transition-all duration-500 ${codeLines >= 6 ? 'opacity-100' : 'opacity-0'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="animate-pulse drop-shadow-lg">
                <path 
                  d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" 
                  fill="white" 
                  stroke="black" 
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>
          
          {/* Laptop Base */}
          <div className="w-72 h-3 bg-gray-300 rounded-b-lg mx-auto border-t-2 border-gray-400"></div>
          <div className="w-20 h-1 bg-gray-400 rounded-full mx-auto"></div>
        </div>
        
        {/* Loading Text */}
        <div className="flex items-center justify-center gap-2">
          <span className="text-tech-navy font-semibold text-sm">Loading</span>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-tech-blue animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-1.5 h-1.5 rounded-full bg-tech-red animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-1.5 h-1.5 rounded-full bg-tech-navy animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
