import * as React from 'react';

const PageLoader = () => {
  const dotColors = [
    'bg-tech-blue',
    'bg-tech-red',
    'bg-foreground',
    'bg-tech-blue',
    'bg-tech-red',
  ];

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-background">
      {/* Windows-style circular spinning dots */}
      <div className="relative w-20 h-20">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1.5 h-1.5 rounded-full ${dotColors[i]}`}
            style={{
              top: '50%',
              left: '50%',
              marginTop: '-3px',
              marginLeft: '-3px',
              animation: `windowsCircle 2.5s cubic-bezier(0.5, 0, 0.5, 1) infinite`,
              animationDelay: `${-0.25 * (5 - i)}s`,
              transformOrigin: '3px 40px',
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
