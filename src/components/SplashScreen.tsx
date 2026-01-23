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
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ease-out ${
        isFadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Background Image - fully visible on mobile with mixed overlay */}
      <div 
        className="absolute inset-0 bg-contain md:bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(/lovable-uploads/ibi-digital-tech-hero.jpg)',
          backgroundColor: 'hsl(var(--tech-navy))'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-tech-navy/70 via-black/60 to-tech-navy/80"></div>
      </div>

      {/* Content container - above background */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Centered Logo with Zoom Animation */}
        <div className="splash-logo-container">
          <img
            src={ibkLogo}
            alt="IBK Digital Tech"
            className="splash-logo w-48 h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 object-contain"
          />
        </div>

        {/* Circular Spinning Dots Loader */}
        <div className="spinning-dots-container mt-8">
          <div className="relative w-12 h-12">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-white"
                style={{
                  top: '50%',
                  left: '50%',
                  marginTop: '-3px',
                  marginLeft: '-3px',
                  animation: `windowsCircle 2.5s cubic-bezier(0.5, 0, 0.5, 1) infinite`,
                  animationDelay: `${-0.25 * (5 - i)}s`,
                  transformOrigin: '3px 30px',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Watermark with entrance animation */}
      <div className="watermark-container absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <p className="text-white/70 text-sm tracking-wide">
          <span className="watermark-text">Powered by</span>{' '}
          <span className="font-bold watermark-letters">
            <span className="watermark-letter letter-i text-black">i</span>
            <span className="watermark-letter letter-b text-tech-red">B</span>
            <span className="watermark-letter letter-k text-tech-blue">K</span>
          </span>
        </p>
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
          animation: fadeInDots 0.3s ease-out forwards;
        }

        @keyframes fadeInDots {
          to {
            opacity: 1;
          }
        }

        @keyframes windowsCircle {
          0% {
            transform: rotate(0deg);
            opacity: 1;
          }
          50% {
            opacity: 0.4;
          }
          100% {
            transform: rotate(360deg);
            opacity: 1;
          }
        }

        .watermark-container {
          opacity: 0;
          animation: watermarkSlideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.3s;
        }

        @keyframes watermarkSlideUp {
          0% {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }

        .watermark-text {
          opacity: 0;
          animation: fadeInText 0.5s ease-out forwards;
          animation-delay: 0.4s;
        }

        @keyframes fadeInText {
          to {
            opacity: 1;
          }
        }

        .watermark-letters {
          display: inline-flex;
        }

        .watermark-letter {
          font-weight: 700;
          opacity: 0;
          transform: translateY(10px) scale(0.8);
          display: inline-block;
          text-shadow: 
            -0.5px -0.5px 0 white,
            0.5px -0.5px 0 white,
            -0.5px 0.5px 0 white,
            0.5px 0.5px 0 white;
        }

        .letter-i {
          animation: letterBounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          animation-delay: 0.5s;
        }

        .letter-b {
          animation: letterBounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          animation-delay: 0.65s;
        }

        .letter-k {
          animation: letterBounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          animation-delay: 0.8s;
        }

        @keyframes letterBounceIn {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.8);
          }
          60% {
            transform: translateY(-3px) scale(1.1);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
