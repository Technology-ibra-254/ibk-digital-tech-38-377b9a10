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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
      <div className="text-center space-y-6 animate-fade-in">
        {/* Laptop + cursor opening animation */}
        <div className="relative">
          {/* Laptop Screen */}
          <div className="w-72 h-48 bg-tech-navy rounded-t-lg border-4 border-border relative overflow-hidden shadow-2xl">
            <div className="absolute inset-2 bg-muted rounded overflow-hidden">
              {/* Editor Header */}
              <div className="flex items-center gap-1.5 px-3 py-2 bg-background border-b border-border">
                <div className="w-2.5 h-2.5 rounded-full bg-tech-red" />
                <div className="w-2.5 h-2.5 rounded-full bg-tech-yellow" />
                <div className="w-2.5 h-2.5 rounded-full bg-tech-blue" />
                <span className="ml-3 text-[10px] text-muted-foreground font-mono">portfolio.tsx</span>
              </div>

              {/* Code */}
              <div className="p-3 font-mono text-[11px] leading-relaxed space-y-1">
                <div className="text-muted-foreground">
                  <span className="text-tech-blue">const</span> <span className="text-tech-yellow">brand</span> = <span className="text-tech-red">'IBK Digital Tech'</span>;
                </div>
                <div className="text-muted-foreground">
                  <span className="text-tech-blue">export</span> <span className="text-tech-blue">default</span> <span className="text-tech-yellow">function</span> <span className="text-tech-yellow">Portfolio</span>() {'{'}
                </div>
                <div className="pl-3 text-muted-foreground">
                  <span className="text-tech-blue">return</span> (&lt;<span className="text-tech-yellow">Hero</span> /&gt;)
                </div>
                <div className="text-muted-foreground">{'}'}</div>
              </div>
            </div>

            {/* Cursor Pointer */}
            <div className="absolute bottom-6 right-6 animate-pulse">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="drop-shadow-lg">
                <path
                  d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
                  fill="hsl(var(--foreground))"
                  stroke="hsl(var(--background))"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>

          {/* Laptop Base */}
          <div className="w-80 h-3 bg-muted rounded-b-lg mx-auto border-t border-border" />
          <div className="w-20 h-1 bg-border rounded-full mx-auto" />
        </div>

        {/* Brand */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight">
            IBK <span className="text-tech-yellow">Digital</span> Tech
          </h1>
          <p className="text-muted-foreground text-xs md:text-sm tracking-widest uppercase">
            Building • Design • Online Services
          </p>
        </div>

        {/* Loading dots */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-2.5 h-2.5 bg-tech-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2.5 h-2.5 bg-tech-red rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2.5 h-2.5 bg-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
