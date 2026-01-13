import { useState, useEffect } from "react";
import ibkLogoWhite from "@/assets/ibk-logo-white.png";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('hasSeenOpeningAnimation');
    }
    return true;
  });
  const [stage, setStage] = useState(0);
  // Stages: 0=initial, 1=logo appears, 2=text reveals, 3=tagline, 4=fade out

  useEffect(() => {
    if (!isVisible) return;

    const timers: NodeJS.Timeout[] = [];

    // Stage 1: Logo scales in (300ms)
    timers.push(setTimeout(() => setStage(1), 100));
    
    // Stage 2: Text reveals (800ms)
    timers.push(setTimeout(() => setStage(2), 500));
    
    // Stage 3: Tagline appears (1200ms)
    timers.push(setTimeout(() => setStage(3), 1200));
    
    // Stage 4: Start fade out (2500ms)
    timers.push(setTimeout(() => {
      setStage(4);
      sessionStorage.setItem('hasSeenOpeningAnimation', 'true');
    }, 2500));

    // Hide completely (3000ms)
    timers.push(setTimeout(() => setIsVisible(false), 3200));

    return () => timers.forEach(t => clearTimeout(t));
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-black overflow-hidden transition-opacity duration-700 ${
        stage >= 4 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Animated background lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`absolute h-px bg-gradient-to-r from-transparent via-tech-yellow/30 to-transparent transition-all duration-1000 ${
              stage >= 1 ? 'w-full opacity-100' : 'w-0 opacity-0'
            }`}
            style={{
              top: `${20 + i * 15}%`,
              left: 0,
              transitionDelay: `${i * 100}ms`,
            }}
          />
        ))}
      </div>

      {/* Center content */}
      <div className="relative flex flex-col items-center z-10">
        
        {/* Logo container with reveal effect */}
        <div className={`relative transition-all duration-700 ease-out ${
          stage >= 1 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}>
          {/* Glow ring */}
          <div className={`absolute inset-0 rounded-full transition-all duration-1000 ${
            stage >= 2 ? 'opacity-100 scale-150' : 'opacity-0 scale-100'
          }`}>
            <div className="absolute inset-0 rounded-full bg-tech-yellow/20 blur-xl animate-pulse" />
          </div>
          
          {/* Logo */}
          <img 
            src={ibkLogoWhite} 
            alt="IBK Digital Tech" 
            className="w-28 h-28 md:w-36 md:h-36 object-contain relative z-10"
          />
        </div>

        {/* Brand name with letter reveal */}
        <div className={`mt-6 overflow-hidden transition-all duration-500 ${
          stage >= 2 ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="flex items-center justify-center gap-1">
            {['i', 'B', 'k'].map((letter, i) => (
              <span
                key={i}
                className={`text-4xl md:text-5xl font-bold transition-all duration-500 ${
                  stage >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } ${
                  letter === 'i' ? 'text-white' : 
                  letter === 'B' ? 'text-tech-red' : 'text-tech-blue'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {letter}
              </span>
            ))}
            <span 
              className={`text-2xl md:text-3xl font-light text-white/80 ml-2 transition-all duration-500 ${
                stage >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              Digital Tech
            </span>
          </div>
        </div>

        {/* Tagline with typewriter effect */}
        <div className={`mt-4 overflow-hidden transition-all duration-700 ${
          stage >= 3 ? 'max-h-10 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <p className={`text-sm md:text-base text-tech-yellow/90 tracking-widest uppercase transition-all duration-500 ${
            stage >= 3 ? 'translate-y-0' : 'translate-y-4'
          }`}>
            Innovation & Technology
          </p>
        </div>

        {/* Loading bar */}
        <div className={`mt-8 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden transition-opacity duration-300 ${
          stage >= 1 && stage < 4 ? 'opacity-100' : 'opacity-0'
        }`}>
          <div 
            className="h-full bg-gradient-to-r from-tech-yellow via-tech-red to-tech-blue rounded-full transition-all duration-2000 ease-out"
            style={{ 
              width: stage >= 3 ? '100%' : stage >= 2 ? '60%' : stage >= 1 ? '30%' : '0%',
            }}
          />
        </div>
      </div>

      {/* Corner decorations */}
      <div className={`absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-tech-yellow/30 transition-all duration-700 ${
        stage >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
      }`} />
      <div className={`absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-tech-yellow/30 transition-all duration-700 ${
        stage >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
      }`} style={{ transitionDelay: '100ms' }} />
    </div>
  );
};

export default OpeningAnimation;
