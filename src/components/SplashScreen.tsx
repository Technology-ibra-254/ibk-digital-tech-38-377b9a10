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

      {/* Spinning Dots Loader */}
      <div className="spinning-dots-container mt-8">
        <div className="spinning-dots">
          <div className="dot dot-1"></div>
          <div className="dot dot-2"></div>
          <div className="dot dot-3"></div>
          <div className="dot dot-4"></div>
          <div className="dot dot-5"></div>
          <div className="dot dot-6"></div>
          <div className="dot dot-7"></div>
          <div className="dot dot-8"></div>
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

        .spinning-dots-container {
          opacity: 0;
          animation: fadeInDots 0.5s ease-out 1.5s forwards;
        }

        @keyframes fadeInDots {
          to {
            opacity: 1;
          }
        }

        .spinning-dots {
          position: relative;
          width: 50px;
          height: 50px;
        }

        .dot {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: white;
          top: 50%;
          left: 50%;
          margin-top: -3px;
          margin-left: -3px;
          animation: spinDots 2.5s cubic-bezier(0.5, 0, 0.5, 1) infinite;
        }

        .dot-1 {
          animation-delay: 0s;
        }

        .dot-2 {
          animation-delay: -0.3125s;
        }

        .dot-3 {
          animation-delay: -0.625s;
        }

        .dot-4 {
          animation-delay: -0.9375s;
        }

        .dot-5 {
          animation-delay: -1.25s;
        }

        .dot-6 {
          animation-delay: -1.5625s;
        }

        .dot-7 {
          animation-delay: -1.875s;
        }

        .dot-8 {
          animation-delay: -2.1875s;
        }

        @keyframes spinDots {
          0% {
            transform: rotate(0deg) translateX(30px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(30px) rotate(-360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
