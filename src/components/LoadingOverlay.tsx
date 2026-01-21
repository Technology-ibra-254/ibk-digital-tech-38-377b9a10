interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
}

const LoadingOverlay = ({ isVisible, message = "Loading..." }: LoadingOverlayProps) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center cursor-wait">
      {/* Enhanced Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-xl animate-fade-in" />
      
      {/* Loading Content */}
      <div className="relative z-10 flex flex-col items-center space-y-6 animate-scale-in">
        {/* Simplified Spinning Circle */}
        <div className="relative">
          <div className="w-6 h-6 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
        </div>
        
        {/* Simplified Cursor Pointer */}
        <div className="text-foreground">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="animate-pulse">
            <path 
              d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" 
              fill="currentColor" 
              stroke="currentColor" 
              strokeWidth="1"
            />
          </svg>
        </div>
        
        {/* Simplified Loading Message */}
        <p className="text-foreground font-medium text-base tracking-wide">
          {message}
        </p>
      </div>
    </div>
  );
};

export default LoadingOverlay;