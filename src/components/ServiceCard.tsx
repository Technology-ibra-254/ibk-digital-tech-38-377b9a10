import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

type IconType = LucideIcon | string;

interface ServiceCardProps {
  icon: IconType;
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

const renderIcon = (icon: IconType, className: string) => {
  if (typeof icon === 'string') {
    return <img src={icon} alt="" className={className + ' object-contain'} loading="lazy" />;
  }
  const Cmp = icon;
  return <Cmp className={className} />;
};

const ServiceCard = ({ 
  icon, 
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
  const scrollClass = 'scroll-reveal-up';
  
  const getColorClasses = () => {
    switch (buttonColor) {
      case 'red': return {
        icon: 'text-tech-red',
        border: 'border-tech-red',
        bg: 'bg-tech-red',
        button: 'bg-tech-red hover:bg-tech-red/90 text-white',
        accent: 'bg-tech-red',
        iconBg: 'bg-tech-red/10',
      };
      case 'yellow': return {
        icon: 'text-tech-yellow',
        border: 'border-tech-yellow',
        bg: 'bg-tech-yellow',
        button: 'bg-tech-yellow hover:bg-tech-yellow/90 text-black',
        accent: 'bg-tech-yellow',
        iconBg: 'bg-tech-yellow/10',
      };
      case 'blue': return {
        icon: 'text-tech-blue',
        border: 'border-tech-blue',
        bg: 'bg-tech-blue',
        button: 'bg-tech-blue hover:bg-tech-blue/90 text-white',
        accent: 'bg-tech-blue',
        iconBg: 'bg-tech-blue/10',
      };
      case 'navy': return {
        icon: 'text-tech-navy',
        border: 'border-tech-navy',
        bg: 'bg-tech-navy',
        button: 'bg-tech-navy hover:bg-tech-navy/90 text-white',
        accent: 'bg-tech-navy',
        iconBg: 'bg-tech-navy/10',
      };
      default: return {
        icon: 'text-tech-red',
        border: 'border-tech-red',
        bg: 'bg-tech-red',
        button: 'bg-tech-red hover:bg-tech-red/90 text-white',
        accent: 'bg-tech-red',
        iconBg: 'bg-tech-red/10',
      };
    }
  };

  const colors = getColorClasses();

  if (isSpecial) {
    return (
      <div className={`w-full md:col-span-2 lg:col-span-3 ${scrollClass}`} style={{ transitionDelay: `${index * 0.1}s` }}>
        <div className="group relative overflow-hidden bg-black h-64 md:h-72 transition-all duration-500 hover:shadow-2xl">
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
          
          <div className="relative z-10 h-full flex flex-col justify-center p-8 md:p-12 max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-tech-yellow/20 flex items-center justify-center">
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
      <div className="group relative bg-card border border-border overflow-hidden transition-all duration-400 hover:shadow-2xl hover:-translate-y-2 cursor-pointer">
        
        {/* Image Section */}
        <div className="relative h-48 overflow-hidden">
          {images.length > 0 && (
            <img 
              src={images[0]} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          )}
          {/* Dark gradient at bottom of image */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Price tag on image */}
          {price && (
            <div className="absolute bottom-3 right-3 bg-white dark:bg-card px-3 py-1.5 shadow-lg">
              <span className="text-sm font-extrabold text-foreground font-poppins">{price}</span>
              {(() => {
                const match = price.match(/KES\s*([\d,]+)(?:\s*[–-]\s*([\d,]+))?/);
                if (!match) return null;
                const rate = 130;
                const low = Math.round(parseInt(match[1].replace(/,/g, '')) / rate);
                const high = match[2] ? Math.round(parseInt(match[2].replace(/,/g, '')) / rate) : null;
                return (
                  <span className="block text-[10px] text-muted-foreground font-semibold">
                    ≈ ${high ? `$${low} – $${high}` : `$${low}`} USD
                  </span>
                );
              })()}
            </div>
          )}
        </div>
        
        {/* Content Section */}
        <div className="p-5 relative">
          {/* Icon + Title row */}
          <div className="flex items-start gap-3 mb-3">
            <div className={`w-10 h-10 ${colors.iconBg} flex items-center justify-center flex-shrink-0`}>
              <IconComponent className={`h-5 w-5 ${colors.icon}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold text-foreground font-poppins line-clamp-1">
                {title}
              </h3>
              {/* Accent line under title */}
              <div className={`w-8 h-0.5 ${colors.bg} mt-1.5 group-hover:w-full transition-all duration-500`} />
            </div>
          </div>
          
          <p className="text-muted-foreground text-sm mb-5 font-nunito leading-relaxed line-clamp-2">
            {description}
          </p>
          
          {/* Action button - full width */}
          <div 
            className={`flex items-center justify-center gap-2 w-full py-2.5 text-sm font-bold ${colors.button} transition-all duration-300 font-nunito`}
          >
            {buttonText}
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>

        {/* Left accent bar */}
        <div className={`absolute top-0 left-0 w-1 h-0 ${colors.bg} group-hover:h-full transition-all duration-500`} />
      </div>
    </Link>
  );
};

export default ServiceCard;
