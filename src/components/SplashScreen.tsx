import * as React from 'react';

interface SplashScreenProps {
  isVisible: boolean;
  onComplete?: () => void;
}

const SplashScreen = ({ isVisible, onComplete }: SplashScreenProps) => {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (isVisible) {
      // Smooth progress animation
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 40);

      // Complete after animation
      const timer = setTimeout(() => {
        onComplete?.();
      }, 2200);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-tech-navy">
      <div className="text-center space-y-10">
        {/* Logo with elegant fade-in */}
        <div className="splash-logo">
          <img
            src="/lovable-uploads/c2eb3dd5-0813-4ae0-8a16-34b121f61955.png"
            alt="IBK Digital Tech"
            className="w-24 h-24 md:w-32 md:h-32 mx-auto object-contain"
          />
        </div>

        {/* Brand Text */}
        <div className="splash-text space-y-2">
          <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-wide">
            IBK Digital Tech
          </h1>
          <p className="text-white/50 text-xs tracking-[0.3em] uppercase">
            Digital Solutions
          </p>
        </div>

        {/* Professional Progress Bar */}
        <div className="splash-progress w-48 md:w-64 mx-auto">
          <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white/30 text-[10px] mt-3 tracking-widest">
            LOADING
          </p>
        </div>
      </div>

      <style>{`
        .splash-logo {
          opacity: 0;
          transform: translateY(10px);
          animation: splashFadeUp 0.6s ease-out 0.1s forwards;
        }
        
        .splash-text {
          opacity: 0;
          transform: translateY(10px);
          animation: splashFadeUp 0.6s ease-out 0.3s forwards;
        }
        
        .splash-progress {
          opacity: 0;
          animation: splashFadeIn 0.4s ease-out 0.5s forwards;
        }

        @keyframes splashFadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes splashFadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
