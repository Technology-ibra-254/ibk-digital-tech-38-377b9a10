import * as React from 'react';

interface SplashScreenProps {
  isVisible: boolean;
  onComplete?: () => void;
}

const SplashScreen = ({ isVisible, onComplete }: SplashScreenProps) => {
  React.useEffect(() => {
    if (isVisible && onComplete) {
      const timer = setTimeout(onComplete, 2500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-tech-navy">
      <div className="text-center space-y-8 animate-fade-in">
        {/* Logo */}
        <div className="relative">
          <img
            src="/lovable-uploads/c2eb3dd5-0813-4ae0-8a16-34b121f61955.png"
            alt="IBK Digital Tech Logo"
            className="w-32 h-32 md:w-44 md:h-44 mx-auto object-contain animate-scale-in"
            style={{ animation: 'logoEntrance 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}
          />
        </div>
        
        <style>{`
          @keyframes logoEntrance {
            0% {
              transform: scale(0.3);
              opacity: 0;
            }
            50% {
              transform: scale(1.05);
              opacity: 1;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}</style>

        {/* Brand Name */}
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            IBK <span className="text-tech-yellow">Digital</span> Tech
          </h1>
          <p className="text-white/70 text-xs md:text-sm tracking-widest uppercase">
            Building • Design • Online Services
          </p>
        </div>

        {/* Loading dots */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <div 
            className="w-3 h-3 bg-tech-blue rounded-full animate-bounce" 
            style={{ animationDelay: '0ms' }} 
          />
          <div 
            className="w-3 h-3 bg-tech-red rounded-full animate-bounce" 
            style={{ animationDelay: '150ms' }} 
          />
          <div 
            className="w-3 h-3 bg-white rounded-full animate-bounce" 
            style={{ animationDelay: '300ms' }} 
          />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
