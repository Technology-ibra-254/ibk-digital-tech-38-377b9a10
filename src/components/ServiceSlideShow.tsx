import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ServiceSlideShowProps {
  services: Array<{
    title: string;
    description: string;
    images: string[];
    price?: string;
    features?: string[];
    icon?: React.ComponentType<any>;
    color?: string;
    action?: {
      text: string;
      href: string;
    };
  }>;
  autoplay?: boolean;
  autoplayDelay?: number;
}

const ServiceSlideShow = ({ 
  services, 
  autoplay = true, 
  autoplayDelay = 5000 
}: ServiceSlideShowProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoplay || services.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length);
    }, autoplayDelay);

    return () => clearInterval(interval);
  }, [autoplay, autoplayDelay, services.length]);

  if (services.length === 0) return null;

  const currentService = services[currentIndex];

  return (
    <div className="relative overflow-hidden rounded-2xl">
      <Card className="group relative bg-card/60 border-border/30 hover:border-border/60 transition-all duration-500 hover:shadow-elevated animate-slide-in overflow-hidden">
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${currentService.color || 'from-foreground/80 to-foreground/50'} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
        
        <CardContent className="p-8 relative z-10">
          <div className="flex items-start space-x-4 mb-6">
            {currentService.icon && (
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${currentService.color || 'from-foreground/80 to-foreground/50'} shadow-lg`}>
                <currentService.icon className="h-8 w-8 text-white" />
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-tech-accent transition-colors animate-shimmer">
                  {currentService.title}
                </h3>
                {currentService.price && (
                  <div className={`bg-gradient-to-r ${currentService.color || 'from-foreground/80 to-foreground/50'} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                    {currentService.price}
                  </div>
                )}
              </div>
              <p className="text-foreground/70 text-lg animate-shimmer">
                {currentService.description}
              </p>
            </div>
          </div>

          {/* Image Slideshow with Crossfade */}
          {currentService.images && currentService.images.length > 0 && (
            <div className="mb-6 relative overflow-hidden rounded-lg bg-background/5 h-48">
              {currentService.images.map((image, imgIndex) => (
                <div 
                  key={imgIndex} 
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    imgIndex === (currentIndex % currentService.images.length) 
                      ? 'opacity-100' 
                      : 'opacity-0'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${currentService.title} ${imgIndex + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                    loading="lazy"
                  />
                </div>
              ))}
              
              {/* Image indicators */}
              {currentService.images.length > 1 && (
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {currentService.images.map((_, imgIndex) => (
                    <div
                      key={imgIndex}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        imgIndex === (currentIndex % currentService.images.length) 
                          ? 'bg-tech-accent scale-110' 
                          : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Features */}
          {currentService.features && (
            <div className="space-y-2 mb-6">
              {currentService.features.map((feature, featureIndex) => (
                <div key={featureIndex} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-tech-accent rounded-full animate-glow"></div>
                  <span className="text-foreground/80 animate-shimmer">{feature}</span>
                </div>
              ))}
            </div>
          )}

          {/* Action Button */}
          {currentService.action && (
            <Button 
              variant="tech" 
              className="w-full group"
              asChild
            >
              <a 
                href={currentService.action.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {currentService.action.text}
              </a>
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Service indicators */}
      {services.length > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          {services.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-tech-accent scale-110' 
                  : 'bg-tech-navy/50 hover:bg-tech-navy/70'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ServiceSlideShow;