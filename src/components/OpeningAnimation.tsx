import { useState, useEffect } from "react";

const OpeningAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    // Check if animation has already been shown in this session
    const hasSeenAnimation = sessionStorage.getItem('hasSeenOpeningAnimation');
    
    if (hasSeenAnimation) {
      setIsVisible(false);
    }
  }, []);

  const handleVideoEnd = () => {
    setVideoEnded(true);
    sessionStorage.setItem('hasSeenOpeningAnimation', 'true');
    setTimeout(() => {
      setIsVisible(false);
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-white transition-opacity duration-300 ${
      videoEnded ? 'opacity-0' : 'opacity-100'
    }`}>
      <video
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="w-full h-full object-cover"
      >
        <source src="/opening-animation.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default OpeningAnimation;
