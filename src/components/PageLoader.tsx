import * as React from 'react';

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-background">
      {/* Loading Content */}
      <div className="flex flex-col items-center space-y-6 animate-fade-in">
        {/* Spinning Circle */}
        <div className="relative">
          <div className="w-8 h-8 border-3 border-muted border-t-tech-yellow rounded-full animate-spin" />
        </div>
        
        {/* Loading dots */}
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-tech-yellow rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-1.5 h-1.5 bg-tech-blue rounded-full animate-bounce" style={{ animationDelay: '100ms' }} />
          <div className="w-1.5 h-1.5 bg-tech-red rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
