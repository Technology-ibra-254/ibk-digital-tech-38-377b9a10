import * as React from 'react';
import ibkLogo from '@/assets/ibk-logo-white.png';

interface SplashScreenProps {
  isVisible: boolean;
  onComplete?: () => void;
}

const SplashScreen = ({ isVisible, onComplete }: SplashScreenProps) => {
  const [isFadingOut, setIsFadingOut] = React.useState(false);

  React.useEffect(() => {
    if (isVisible) {
      // Start fade-out after 4.5 seconds (to allow 5s total with fade)
      const fadeTimer = setTimeout(() => {
        setIsFadingOut(true);
      }, 4500);

      // Complete after 5 seconds total
      const completeTimer = setTimeout(() => {
        onComplete?.();
      }, 5000);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-tech-navy overflow-hidden transition-opacity duration-500 ease-out ${
        isFadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Centered Logo with Zoom Animation */}
      <div className="splash-logo-container">
        <img
          src={ibkLogo}
          alt="IBK Digital Tech"
          className="splash-logo w-48 h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 object-contain"
        />
      </div>

      {/* Windows-style Cascading Dots Loader */}
      <div className="windows-dots-container mt-8">
        <div className="windows-dots">
          <div className="win-dot"></div>
          <div className="win-dot"></div>
          <div className="win-dot"></div>
          <div className="win-dot"></div>
          <div className="win-dot"></div>
        </div>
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

        .windows-dots-container {
          opacity: 0;
          animation: fadeInDots 0.5s ease-out 1.5s forwards;
        }

        @keyframes fadeInDots {
          to {
            opacity: 1;
          }
        }

        .windows-dots {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .win-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: white;
          opacity: 0;
          animation: windowsCascade 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .win-dot:nth-child(1) {
          animation-delay: 0s;
        }

        .win-dot:nth-child(2) {
          animation-delay: 0.15s;
        }

        .win-dot:nth-child(3) {
          animation-delay: 0.3s;
        }

        .win-dot:nth-child(4) {
          animation-delay: 0.45s;
        }

        .win-dot:nth-child(5) {
          animation-delay: 0.6s;
        }

        @keyframes windowsCascade {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          15% {
            opacity: 1;
            transform: translateY(0);
          }
          30% {
            opacity: 1;
            transform: translateY(0);
          }
          50% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 0;
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
