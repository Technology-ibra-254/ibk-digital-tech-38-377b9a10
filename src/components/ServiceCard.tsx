import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  images: string[];
  isSpecial?: boolean;
  price?: string;
  index: number;
  buttonColor?: string;
  buttonText?: string;
  backgroundImage?: string;
}

const ServiceCard = ({ 
  icon: IconComponent, 
  title, 
  description, 
  images, 
  isSpecial, 
  price, 
  index, 
  buttonColor = 'red', 
  buttonText = 'Learn More', 
  backgroundImage 
}: ServiceCardProps) => {
  const serviceId = title.toLowerCase().replace(/&/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
  const scrollClass = 'scroll-zoom-in';
  
  const getAccentColor = () => {
    switch (buttonColor) {
      case 'red': return 'hsl(var(--tech-red))';
      case 'yellow': return 'hsl(var(--tech-yellow))';
      case 'blue': return 'hsl(var(--tech-blue))';
      case 'navy': return 'hsl(var(--tech-navy))';
      default: return 'hsl(var(--tech-red))';
    }
  };

  const getColorClasses = () => {
    switch (buttonColor) {
      case 'red': return {
        icon: 'text-tech-red',
        border: 'border-tech-red',
        bg: 'bg-tech-red',
        hoverBg: 'group-hover:bg-tech-red/10',
        button: 'bg-tech-red hover:bg-tech-red/90 text-white',
        overlayFrom: 'from-tech-red/40'
      };
      case 'yellow': return {
        icon: 'text-tech-yellow',
        border: 'border-tech-yellow',
        bg: 'bg-tech-yellow',
        hoverBg: 'group-hover:bg-tech-yellow/10',
        button: 'bg-tech-yellow hover:bg-tech-yellow/90 text-black',
        overlayFrom: 'from-tech-yellow/40'
      };
      case 'blue': return {
        icon: 'text-tech-blue',
        border: 'border-tech-blue',
        bg: 'bg-tech-blue',
        hoverBg: 'group-hover:bg-tech-blue/10',
        button: 'bg-tech-blue hover:bg-tech-blue/90 text-white',
        overlayFrom: 'from-tech-blue/40'
      };
      case 'navy': return {
        icon: 'text-tech-navy',
        border: 'border-tech-navy',
        bg: 'bg-tech-navy',
        hoverBg: 'group-hover:bg-tech-navy/10',
        button: 'bg-tech-navy hover:bg-tech-navy/90 text-white',
        overlayFrom: 'from-tech-navy/40'
      };
      default: return {
        icon: 'text-tech-red',
        border: 'border-tech-red',
        bg: 'bg-tech-red',
        hoverBg: 'group-hover:bg-tech-red/10',
        button: 'bg-tech-red hover:bg-tech-red/90 text-white',
        overlayFrom: 'from-tech-red/40'
      };
    }
  };

  const colors = getColorClasses();

  if (isSpecial) {
    return (
      <div className={`w-full md:col-span-2 lg:col-span-3 ${scrollClass}`} style={{ transitionDelay: `${index * 0.1}s` }}>
        <div className="group relative overflow-hidden bg-black h-64 md:h-72 transition-all duration-500 hover:shadow-2xl">
          {/* Background Image */}
          {backgroundImage && (
            <div className="absolute inset-0">
              <img 
                src={backgroundImage} 
                alt={title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            </div>
          )}
          
          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-center p-8 md:p-12 max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-tech-yellow/20 flex items-center justify-center">
                <IconComponent className="h-6 w-6 text-tech-yellow" />
              </div>
              <span className="text-tech-yellow text-sm font-semibold tracking-wider uppercase">Featured</span>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 font-poppins">
              {title}
            </h3>
            
            <p className="text-white/80 text-sm md:text-base mb-6 font-nunito leading-relaxed">
              {description}
            </p>
            
            <Button 
              size="lg" 
              className="w-fit bg-tech-yellow text-black hover:bg-tech-yellow/90 font-nunito font-bold transition-all duration-300 hover:translate-x-1"
              asChild
            >
              <Link to="/streaming" className="flex items-center gap-2">
                Stream Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link to={`/services/${serviceId}`} className={`block w-full ${scrollClass}`} style={{ transitionDelay: `${index * 0.1}s` }}>
      <div className="group relative bg-card border border-border/50 dark:border-transparent dark:bg-transparent overflow-hidden transition-all duration-500 hover:shadow-xl dark:hover:shadow-none hover:border-transparent hover:-translate-y-1 cursor-pointer">
        {/* Accent top border */}
        <div 
          className={`absolute top-0 left-0 right-0 h-1 ${colors.bg} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}
        />
        
        {/* Icon Badge - Top of card with round corners */}
        <div className="absolute top-4 left-4 z-10 w-12 h-12 rounded-full bg-card dark:bg-background shadow-lg flex items-center justify-center transform group-hover:scale-110 transition-all duration-300">
          <IconComponent className={`h-6 w-6 ${colors.icon}`} />
        </div>
        
        {/* Title & Description Overlay - Top of image */}
        <div className="absolute top-4 right-4 left-20 z-10 bg-black/70 p-3">
          <h3 className="text-sm font-bold text-white mb-1 font-poppins uppercase tracking-wide">
            {title}
          </h3>
          <p className="text-white/80 text-xs font-nunito leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>
        
        {/* Image Section */}
        <div className="relative h-48 overflow-hidden bg-muted dark:bg-transparent">
          {images.length > 0 && (
            <img 
              src={images[0]} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          )}
        </div>
        
        {/* Content Section */}
        <div className="p-6">
          <h3 className="text-lg font-bold text-foreground mb-2 font-poppins group-hover:text-tech-navy dark:group-hover:text-tech-yellow transition-colors duration-300">
            {title}
          </h3>
          
          <p className="text-muted-foreground text-sm mb-4 font-nunito leading-relaxed line-clamp-3">
            {description}
          </p>
          
          {/* Price Tag - Cookie Banner Style */}
          {price && (
            <div className="mb-4">
              <span className="inline-block px-4 py-2 text-xs font-bold border-2 border-gray-900 dark:border-white bg-white dark:bg-transparent text-gray-900 dark:text-white uppercase tracking-wide">
                {price}
              </span>
            </div>
          )}
          
          {/* Action Button */}
          <span 
            className={`inline-flex items-center gap-2 text-sm font-semibold ${colors.icon} hover:gap-3 transition-all duration-300 font-nunito`}
          >
            {buttonText}
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
