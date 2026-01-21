import * as React from 'react';

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-background">
      {/* Windows-style circular spinning dots */}
      <div className="relative w-12 h-12">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2.5 h-2.5 rounded-full bg-tech-blue"
            style={{
              top: '50%',
              left: '50%',
              marginTop: '-5px',
              marginLeft: '-5px',
              animation: `windowsCircle 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite`,
              animationDelay: `${-0.12 * (5 - i)}s`,
              transformOrigin: '5px 24px',
            }}
          />
        ))}
      </div>
      
      <style>{`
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
      `}</style>
    </div>
  );
};

export default PageLoader;
