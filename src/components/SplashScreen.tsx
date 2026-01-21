import * as React from 'react';

interface SplashScreenProps {
  isVisible: boolean;
  onComplete?: () => void;
}

const SplashScreen = ({ isVisible, onComplete }: SplashScreenProps) => {
  React.useEffect(() => {
    if (isVisible && onComplete) {
      const timer = setTimeout(onComplete, 2000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Background Image - Same as Footer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-ken-burns"
        style={{ backgroundImage: 'url(/lovable-uploads/ibi-digital-tech-hero.jpg)' }}
      >
        <div className="absolute inset-0 bg-black/85" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center space-y-8 animate-fade-in">
        {/* Logo/Brand */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            IBK <span className="text-tech-yellow">Digital</span> Tech
          </h1>
          <p className="text-white/60 text-sm md:text-base tracking-widest uppercase">
            Innovation • Technology • Excellence
          </p>
        </div>
        
        {/* Loading Indicator */}
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-tech-yellow rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-tech-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-tech-red rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
