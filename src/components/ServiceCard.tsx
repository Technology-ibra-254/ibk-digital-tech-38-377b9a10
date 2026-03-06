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
  
  const getColorClasses = () => {
    switch (buttonColor) {
      case 'red': return {
        icon: 'text-tech-red',
        border: 'border-tech-red',
        bg: 'bg-tech-red',
        button: 'bg-tech-red hover:bg-tech-red/90 text-white',
        accent: 'bg-tech-red',
      };
      case 'yellow': return {
        icon: 'text-tech-yellow',
        border: 'border-tech-yellow',
        bg: 'bg-tech-yellow',
        button: 'bg-tech-yellow hover:bg-tech-yellow/90 text-black',
        accent: 'bg-tech-yellow',
      };
      case 'blue': return {
        icon: 'text-tech-blue',
        border: 'border-tech-blue',
        bg: 'bg-tech-blue',
        button: 'bg-tech-blue hover:bg-tech-blue/90 text-white',
        accent: 'bg-tech-blue',
      };
      case 'navy': return {
        icon: 'text-tech-navy',
        border: 'border-tech-navy',
        bg: 'bg-tech-navy',
        button: 'bg-tech-navy hover:bg-tech-navy/90 text-white',
        accent: 'bg-tech-navy',
      };
      default: return {
        icon: 'text-tech-red',
        border: 'border-tech-red',
        bg: 'bg-tech-red',
        button: 'bg-tech-red hover:bg-tech-red/90 text-white',
        accent: 'bg-tech-red',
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
      <div className="group relative bg-card border border-border overflow-hidden transition-all duration-400 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
        
        {/* Image Section with overlay */}
        <div className="relative h-52 overflow-hidden">
          {images.length > 0 && (
            <img 
              src={images[0]} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )}
          
          
          {/* Icon badge */}
          <div className={`absolute top-3 left-3 w-10 h-10 ${colors.bg} flex items-center justify-center`}>
            <IconComponent className="h-5 w-5 text-white" />
          </div>

        </div>
        
        {/* Content Section */}
        <div className="p-5">
          {/* Accent line */}
          <div className={`w-10 h-0.5 ${colors.bg} mb-3 group-hover:w-16 transition-all duration-300`} />
          
          <h3 className="text-base font-bold text-foreground mb-2 font-poppins line-clamp-1">
            {title}
          </h3>
          
          <p className="text-muted-foreground text-sm mb-4 font-nunito leading-relaxed line-clamp-2">
            {description}
          </p>
          
          <div className="flex items-center justify-between gap-3">
            {/* Price box */}
            {price && (
              <span className="inline-block px-4 py-2 text-sm font-bold border-2 border-border bg-transparent text-foreground">
                {price}
                {(() => {
                  const match = price.match(/KES\s*([\d,]+)(?:\s*[–-]\s*([\d,]+))?/);
                  if (!match) return null;
                  const rate = 130;
                  const low = Math.round(parseInt(match[1].replace(/,/g, '')) / rate);
                  const high = match[2] ? Math.round(parseInt(match[2].replace(/,/g, '')) / rate) : null;
                  return (
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      ≈ ${high ? `$${low} – $${high}` : `$${low}`} USD
                    </span>
                  );
                })()}
              </span>
            )}

            {/* Action button box */}
            <span 
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold border-2 ${colors.border} ${colors.icon} group-hover:${colors.bg} group-hover:text-white transition-all duration-300 font-nunito`}
            >
              {buttonText}
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;