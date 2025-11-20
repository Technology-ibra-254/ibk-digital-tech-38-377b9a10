import { useState, useEffect } from "react";
import LazyImage from "./LazyImage";

interface CrossfadeSlideshowProps {
  images: string[];
  title: string;
  autoplayDelay?: number;
}

const CrossfadeSlideshow = ({ images, title, autoplayDelay = 3000 }: CrossfadeSlideshowProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, autoplayDelay);

    return () => clearInterval(interval);
  }, [images.length, autoplayDelay]);

  if (images.length === 0) return null;

  return (
    <div className="relative aspect-video rounded-lg overflow-hidden cursor-pointer hover-scale">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <LazyImage 
            src={image} 
            alt={`${title} preview ${index + 1}`}
            className="w-full h-full rounded-lg"
          />
        </div>
      ))}
    </div>
  );
};

export default CrossfadeSlideshow;