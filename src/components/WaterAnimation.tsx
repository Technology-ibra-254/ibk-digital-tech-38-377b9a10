import * as React from 'react';

const WaterAnimation = () => {
  const [isVisible, setIsVisible] = React.useState(true);

  React.useEffect(() => {
    // Hide animation after it completes
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  // Create multiple water droplets with varying delays and positions
  const droplets = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 0.8,
    duration: 1.2 + Math.random() * 0.6,
    size: 4 + Math.random() * 8,
    opacity: 0.4 + Math.random() * 0.4,
  }));

  // Create water streams
  const streams = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: `${10 + i * 12}%`,
    delay: i * 0.1,
    width: 2 + Math.random() * 3,
  }));

  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      {/* Water streams */}
      {streams.map((stream) => (
        <div
          key={`stream-${stream.id}`}
          className="absolute top-0 bg-gradient-to-b from-tech-blue/60 via-tech-blue/30 to-transparent animate-water-stream"
          style={{
            left: stream.left,
            width: `${stream.width}px`,
            height: '100%',
            animationDelay: `${stream.delay}s`,
          }}
        />
      ))}

      {/* Water droplets */}
      {droplets.map((droplet) => (
        <div
          key={`droplet-${droplet.id}`}
          className="absolute rounded-full bg-tech-blue/50 animate-water-drop"
          style={{
            left: droplet.left,
            top: '-20px',
            width: `${droplet.size}px`,
            height: `${droplet.size * 1.5}px`,
            animationDelay: `${droplet.delay}s`,
            animationDuration: `${droplet.duration}s`,
            opacity: droplet.opacity,
          }}
        />
      ))}

      {/* Splash effects at bottom */}
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={`splash-${i}`}
          className="absolute bottom-0 animate-water-splash"
          style={{
            left: `${15 + i * 18}%`,
            animationDelay: `${0.8 + i * 0.15}s`,
          }}
        >
          <div className="w-16 h-8 bg-gradient-radial from-tech-blue/40 to-transparent rounded-full blur-sm" />
        </div>
      ))}

      {/* Wave overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-tech-blue/20 to-transparent animate-water-wave" />
    </div>
  );
};

export default WaterAnimation;
