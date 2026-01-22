import * as React from 'react';
import ibkLogo from '@/assets/ibk-logo-white.png';

interface SplashScreenProps {
  isVisible: boolean;
  onComplete?: () => void;
}

const SplashScreen = ({ isVisible, onComplete }: SplashScreenProps) => {
  React.useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-tech-navy overflow-hidden">
      {/* Centered Logo with Zoom Animation */}
      <div className="splash-logo-container">
        <img
          src={ibkLogo}
          alt="IBK Digital Tech"
          className="splash-logo w-48 h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 object-contain"
        />
      </div>

      <style>{`
        .splash-logo-container {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .splash-logo {
          opacity: 0;
          transform: scale(0.3);
          animation: logoZoomIn 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes logoZoomIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          30% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
